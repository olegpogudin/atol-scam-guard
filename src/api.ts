export type ScamCategory = 'links' | 'messages' | 'jobs' | 'marketplace' | 'business';

export interface LinkFinding {
  raw: string;
  final_url: string;
  domain: string;
  flags: string[];
  risk: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface ScamResult {
  risk_level: 'SAFE' | 'SUSPICIOUS' | 'DANGER';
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
  category: ScamCategory;
  result: ScamResult;
}

const API_BASE = (import.meta.env.VITE_API_URL || 'https://ai-firewall-shield.onrender.com').replace(/\/$/, '');
const KEY_STORAGE = 'atol_scam_api_key';
const HISTORY_STORAGE = 'atol_scam_history';

export function getSavedKey(): string {
  try {
    return localStorage.getItem(KEY_STORAGE) || '';
  } catch {
    return '';
  }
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
  } catch {
    return [];
  }
}

export function saveToHistory(snippet: string, category: ScamCategory, result: ScamResult): HistoryItem[] {
  const item: HistoryItem = {
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    ts: Date.now(),
    snippet: snippet.trim().slice(0, 140),
    category,
    result
  };
  const next = [item, ...loadHistory()].slice(0, 15);
  try {
    localStorage.setItem(HISTORY_STORAGE, JSON.stringify(next));
  } catch {}
  return next;
}

export async function checkScam(text: string, category: ScamCategory, lang: string): Promise<ScamResult> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  const key = getSavedKey();
  if (key) headers['X-API-Key'] = key;

  const res = await fetch(`${API_BASE}/api/scam-guard/check`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ text, category, lang })
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.detail || `Server error (${res.status})`);
  }
  return data as ScamResult;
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
  const res = await fetch(`${API_BASE}/api/whoami`, { headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.detail || `Key error (${res.status})`);
  return data as WhoAmI;
}

export async function adminIssueSgKey(plan: 'sg_personal' | 'sg_family', label: string): Promise<string> {
  const key = getSavedKey();
  const name = `${plan}:${label.trim() || Date.now()}`;
  const res = await fetch(`${API_BASE}/api/admin/keys`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-API-Key': key },
    body: JSON.stringify({ name })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.detail || `Admin error (${res.status})`);
  return data.api_key || data.key || JSON.stringify(data);
}
