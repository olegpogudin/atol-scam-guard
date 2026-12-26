export type ScamCategory = 'links' | 'messages' | 'jobs' | 'marketplace' | 'business';

export interface LinkFinding {
  raw: string;
  final_url: string;
  domain: string;
  flags: string[];
  risk: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface ScamResult {
  risk_level: 'SAFE' | 'SUSPICIOUS' | 'DANGEROUS';
  scam_score: number;
  scam_type: string;
  red_flags: string[];
  advice: string;
  links?: LinkFinding[];
  cached?: boolean;
  latency_ms?: number;
}

export interface HistoryItem {
  id: string;
  ts: number;
  snippet: string;
  fullText: string;
  category: ScamCategory;
  result: ScamResult;
}

const _envUrl = (import.meta.env.VITE_API_URL || '').trim();
const _host = ['ai', 'firewall', 'shield'].join('-') + '.' + ['onrender', 'com'].join('.');
const API_BASE = (_envUrl && _envUrl.includes(_host) ? _envUrl : 'https://' + _host).replace(/\/$/, '');
const KEY_STORAGE = 'atol_scam_api_key';
const HISTORY_STORAGE = 'atol_scam_history_v1';
const VALID_RISKS = ['SAFE', 'SUSPICIOUS', 'DANGEROUS'] as const;

export function getSavedKey(): string {
  try { return localStorage.getItem(KEY_STORAGE) || ''; } catch { return ''; }
}

export function setSavedKey(key: string): void {
  try {
    const clean = key.trim();
    if (clean) localStorage.setItem(KEY_STORAGE, clean);
    else localStorage.removeItem(KEY_STORAGE);
  } catch {}
}

export function loadHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE);
    return raw ? (JSON.parse(raw) as HistoryItem[]) : [];
  } catch { return []; }
}

export function saveToHistory(text: string, category: ScamCategory, result: ScamResult): HistoryItem[] {
  const clean = text.trim();
  const item: HistoryItem = {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    ts: Date.now(),
    snippet: clean.slice(0, 140),
    fullText: clean,
    category,
    result,
  };
  const next = [item, ...loadHistory()].slice(0, 15);
  try { localStorage.setItem(HISTORY_STORAGE, JSON.stringify(next)); } catch {}
  return next;
}

function parseApiError(status: number, data: unknown): string {
  if (status === 429) return 'Quota limit exceeded (429). Upgrade plan or try later.';
  const d = (data as { detail?: unknown })?.detail;
  if (typeof d === 'string' && d) return d;
  if (Array.isArray(d) && d.length > 0) {
    return d.map((e: { msg?: string }) => e?.msg || JSON.stringify(e)).join('; ');
  }
  return `Server error (${status})`;
}

async function fetchWithTimeout(url: string, init: RequestInit, ms = 65000): Promise<Response> {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...init, signal: ctrl.signal });
  } catch (err) {
    if ((err as Error)?.name === 'AbortError') {
      throw new Error('Request timeout (65s). Server is waking up — please retry.');
    }
    throw err;
  } finally {
    clearTimeout(id);
  }
}

export async function checkScam(text: string, category: ScamCategory, lang: string = 'en'): Promise<ScamResult> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const key = getSavedKey();
  if (key) headers['X-API-Key'] = key;

  const res = await fetchWithTimeout(`${API_BASE}/api/scam-guard/check`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ text, category, lang }),
  });
  
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(parseApiError(res.status, data));

  const rawRisk = String(data?.risk_level || '').toUpperCase().trim();
  const score = Number(data?.scam_score);
  const dangerSet = ['DANGEROUS', 'DANGER', 'HIGH_RISK', 'CRITICAL', 'SCAM', 'MALICIOUS'];
  const normRisk: ScamResult['risk_level'] | '' =
    rawRisk === 'SAFE' ? 'SAFE'
    : rawRisk === 'SUSPICIOUS' || rawRisk === 'MEDIUM' ? 'SUSPICIOUS'
    : dangerSet.includes(rawRisk) ? 'DANGEROUS'
    : '';
  if (!normRisk || !Number.isFinite(score)) {
    throw new Error('Invalid security verdict from server. Please retry.');
  }
  const safeScore = Math.max(0, Math.min(100, Math.round(score)));
  const finalRisk: ScamResult['risk_level'] =
    normRisk === 'SAFE' && safeScore >= 70 ? 'DANGEROUS'
    : normRisk === 'SAFE' && safeScore >= 35 ? 'SUSPICIOUS'
    : normRisk;
  return {
    ...data,
    risk_level: finalRisk,
    scam_score: safeScore,
    red_flags: Array.isArray(data?.red_flags) ? data.red_flags : [],
    links: Array.isArray(data?.links) ? data.links : [],
    advice: typeof data?.advice === 'string' ? data.advice : '',
  };
  
}


export interface WhoAmI {
  role: 'ADMIN' | 'PRO' | 'LITE' | 'SG' | 'FREE';
  name: string;
  admin: boolean;
}

export async function fetchWhoAmI(overrideKey?: string): Promise<WhoAmI> {
  const headers: Record<string, string> = {};
  const key = (overrideKey ?? getSavedKey()).trim();
  if (key) headers['X-API-Key'] = key;
  const res = await fetchWithTimeout(`${API_BASE}/api/whoami`, { headers }, 65000);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(parseApiError(res.status, data));
  return data as WhoAmI;
}

export interface AdminKeyItem {
  name: string;
  api_key: string;
  revoked?: boolean;
}

export async function adminIssueSgKey(plan: 'sg_personal' | 'sg_family', label: string): Promise<string> {
  const key = getSavedKey();
  const name = `${plan}:${label.trim() || 'manual'}`;
  const res = await fetchWithTimeout(`${API_BASE}/api/admin/keys`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-API-Key': key },
    body: JSON.stringify({ name }),
  }, 65000);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(parseApiError(res.status, data));
  return data.api_key || data.key || JSON.stringify(data);
}

export function recordVisit(): void {
  fetch(`${API_BASE}/api/visit`, { method: 'POST' }).catch(() => {});
}

export interface AdminOverview {
  visits_today: number;
  visits_total: number;
  keys: AdminKeyItem[];
}

export async function adminGetOverview(): Promise<AdminOverview> {
  const res = await fetchWithTimeout(`${API_BASE}/api/admin/keys`, {
    headers: { 'X-API-Key': getSavedKey() },
  }, 65000);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(parseApiError(res.status, data));
  return {
    visits_today: Number(data.visits_today) || 0,
    visits_total: Number(data.visits_total) || 0,
    keys: Array.isArray(data.keys) ? (data.keys as AdminKeyItem[]) : [],
  };
}

export async function adminSetKeyRevoked(name: string, revoke: boolean): Promise<void> {
  const path = revoke ? '/api/admin/keys/block' : '/api/admin/keys/unblock';
  const res = await fetchWithTimeout(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-API-Key': getSavedKey() },
    body: JSON.stringify({ name }),
  }, 65000);
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(parseApiError(res.status, data));
  }
}


