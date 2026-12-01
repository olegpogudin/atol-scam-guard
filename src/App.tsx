import React, { useState } from 'react';
import {
  ShieldCheck, ShieldAlert, ShieldX, Link2, Sparkles, ClipboardPaste,
  Trash2, KeyRound, History, ExternalLink, AlertTriangle, CheckCircle2
} from 'lucide-react';
import {
  ScamCategory, ScamResult, HistoryItem,
  checkScam, getSavedKey, setSavedKey, loadHistory, saveToHistory
} from './api';
import { COPY, LANGUAGES, LangCode, detectLang } from './i18n';

const CAT_ORDER: ScamCategory[] = ['links', 'messages', 'jobs', 'marketplace', 'business'];

export default function App() {
  const [lang, setLang] = useState<LangCode>(detectLang);
  const [cat, setCat] = useState<ScamCategory>('links');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<ScamResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>(loadHistory);
  const [apiKey, setApiKey] = useState(getSavedKey);
  const [keyInput, setKeyInput] = useState(getSavedKey);
  const [keyOpen, setKeyOpen] = useState(false);

  const t = COPY[lang];

  const changeLang = (next: LangCode) => {
    setLang(next);
    try { localStorage.setItem('atol_scam_lang', next); } catch {}
  };

  const handlePaste = async () => {
    try {
      const clip = await navigator.clipboard.readText();
      if (clip) { setText(clip); setError(''); }
    } catch {
      setError('Clipboard blocked by browser — paste manually into the box.');
    }
  };

  const handleScan = async (overrideText?: string) => {
    const payload = (overrideText ?? text).trim();
    if (!payload || loading) return;
    setLoading(true);
    setError('');
    try {
      const res = await checkScam(payload, cat, lang);
      setResult(res);
      setHistory(saveToHistory(payload, cat, res));
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveKey = () => {
    setSavedKey(keyInput);
    setApiKey(keyInput.trim());
    setKeyOpen(false);
  };

  const riskColor = !result ? '#38bdf8'
    : result.risk_level === 'DANGER' ? '#ef4444'
    : result.risk_level === 'SUSPICIOUS' ? '#f59e0b'
    : '#10b981';

  const riskLabel = !result ? ''
    : result.risk_level === 'DANGER' ? t.danger
    : result.risk_level === 'SUSPICIOUS' ? t.suspicious
    : t.safe;

  return (
    <div style={{ minHeight: '100vh', background: '#070b14', color: '#f8fafc', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <div style={{ maxWidth: 560, margin: '0 auto', padding: '16px 14px 48px' }}>
        <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg,#0ea5e9,#10b981)', display: 'grid', placeItems: 'center' }}>
              <ShieldCheck size={24} color="#041019" strokeWidth={2.5} />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 17, letterSpacing: '-0.01em' }}>ATOL Scam &amp; Link Guard</div>
              <div style={{ fontSize: 11, color: '#94a3b8' }}>by ATOL SHIELD AI</div>
            </div>
          </div>

          <button
            onClick={() => setKeyOpen(!keyOpen)}
            style={{
              display: 'flex', alignItems: 'center', gap: 6, padding: '7px 11px', borderRadius: 10,
              border: `1px solid ${apiKey ? '#10b98155' : '#334155'}`,
              background: apiKey ? '#10b98118' : '#0f172a', color: apiKey ? '#34d399' : '#cbd5e1',
              fontSize: 12, fontWeight: 700, cursor: 'pointer'
            }}
          >
            <KeyRound size={14} />
            {apiKey ? 'PRO' : 'FREE'}
          </button>
        </header>

        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 8, marginBottom: 10 }}>
          {LANGUAGES.map((item) => (
            <button
              key={item.code}
              onClick={() => changeLang(item.code)}
              style={{
                padding: '5px 10px', borderRadius: 8, fontSize: 12, fontWeight: 700, cursor: 'pointer', flexShrink: 0,
                border: lang === item.code ? '1px solid #38bdf8' : '1px solid #1e293b',
                background: lang === item.code ? '#0ea5e926' : '#0f172a',
                color: lang === item.code ? '#38bdf8' : '#94a3b8'
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <p style={{ fontSize: 13.5, color: '#cbd5e1', lineHeight: 1.45, margin: '0 0 14px' }}>{t.tagline}</p>

        {keyOpen && (
          <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 14, padding: 12, marginBottom: 14 }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{t.proKey}</div>
            <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 8 }}>{t.proHint}</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <input
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="atol_..."
                style={{ flex: 1, padding: '8px 10px', borderRadius: 9, border: '1px solid #334155', background: '#070b14', color: '#f8fafc', fontSize: 13 }}
              />
              <button onClick={handleSaveKey} style={{ padding: '8px 14px', borderRadius: 9, border: 'none', background: '#10b981', color: '#041019', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
                {t.save}
              </button>
            </div>
            <a href="https://atolshield.online" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 8, fontSize: 12, color: '#38bdf8', textDecoration: 'none' }}>
              {t.getPro} <ExternalLink size={12} />
            </a>
          </div>
        )}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 8, marginBottom: 10 }}>
          {CAT_ORDER.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              style={{
                padding: '7px 11px', borderRadius: 10, fontSize: 12.5, fontWeight: 700, cursor: 'pointer', flexShrink: 0,
                border: cat === c ? '1px solid #10b981' : '1px solid #1e293b',
                background: cat === c ? '#10b98122' : '#0f172a',
                color: cat === c ? '#34d399' : '#94a3b8'
              }}
            >
              {t.cats[c]}
            </button>
          ))}
        </div>

        <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 16, padding: 12, marginBottom: 14 }}>
          <textarea
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t.placeholder}
            style={{
              width: '100%', boxSizing: 'border-box', background: '#070b14', color: '#f8fafc',
              border: '1px solid #1e293b', borderRadius: 11, padding: 10, fontSize: 14, lineHeight: 1.45, resize: 'vertical'
            }}
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 8 }}>
            <button
              onClick={() => { setText(t.sampleScam); handleScan(t.sampleScam); }}
              style={{ padding: '8px 10px', borderRadius: 9, border: '1px solid #ef444444', background: '#ef444418', color: '#fca5a5', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
            >
              {t.testScam}
            </button>
            <button
              onClick={() => { setText(t.sampleSafe); handleScan(t.sampleSafe); }}
              style={{ padding: '8px 10px', borderRadius: 9, border: '1px solid #10b98144', background: '#10b98118', color: '#6ee7b7', fontSize: 12.5, fontWeight: 700, cursor: 'pointer' }}
            >
              {t.testSafe}
            </button>
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <button
              onClick={handlePaste}
              style={{
                flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                padding: '9px 12px', borderRadius: 10, border: '1px solid #334155', background: '#1e293b', color: '#e2e8f0', fontSize: 13, fontWeight: 700, cursor: 'pointer'
              }}
            >
              <ClipboardPaste size={15} /> {t.paste}
            </button>
            {text && (
              <button
                onClick={() => { setText(''); setResult(null); setError(''); }}
                aria-label={t.clear}
                style={{ padding: '9px 12px', borderRadius: 10, border: '1px solid #334155', background: '#0f172a', color: '#94a3b8', cursor: 'pointer' }}
              >
                <Trash2 size={15} />
              </button>
            )}
          </div>

          <button
            onClick={() => handleScan()}
            disabled={loading || !text.trim()}
            style={{
              width: '100%', marginTop: 10, padding: '12px 16px', borderRadius: 12, border: 'none',
              background: loading || !text.trim() ? '#1e293b' : 'linear-gradient(135deg,#0ea5e9,#10b981)',
              color: loading || !text.trim() ? '#64748b' : '#041019', fontSize: 15, fontWeight: 800,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: loading || !text.trim() ? 'not-allowed' : 'pointer'
            }}
          >
            <Sparkles size={17} /> {loading ? t.scanning : t.scanBtn}
          </button>
        </div>

        {error && (
          <div style={{ background: '#ef44441f', border: '1px solid #ef444466', color: '#fecaca', borderRadius: 12, padding: 12, fontSize: 13, marginBottom: 14 }}>
            {error}
          </div>
        )}

        {result && (
          <div style={{ background: '#0f172a', border: `1px solid ${riskColor}66`, borderRadius: 16, padding: 14, marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {result.risk_level === 'DANGER' ? <ShieldX size={24} color={riskColor} />
                  : result.risk_level === 'SUSPICIOUS' ? <ShieldAlert size={24} color={riskColor} />
                  : <CheckCircle2 size={24} color={riskColor} />}
                <div>
                  <div style={{ fontWeight: 800, fontSize: 15, color: riskColor }}>{riskLabel}</div>
                  <div style={{ fontSize: 12, color: '#94a3b8' }}>{result.scam_type}</div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: riskColor }}>{result.scam_score}%</div>
                <div style={{ fontSize: 10.5, color: '#94a3b8' }}>{t.riskScore}</div>
              </div>
            </div>

            <div style={{ height: 7, borderRadius: 99, background: '#1e293b', overflow: 'hidden', marginBottom: 12 }}>
              <div style={{ width: `${Math.min(100, Math.max(4, result.scam_score))}%`, height: '100%', background: riskColor, transition: 'width 0.3s ease' }} />
            </div>

            {result.red_flags?.length > 0 && (
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 5 }}>
                  <AlertTriangle size={13} color={riskColor} /> {t.redFlags}
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.5, color: '#e2e8f0' }}>
                  {result.red_flags.map((f, idx) => <li key={idx} style={{ marginBottom: 3 }}>{f}</li>)}
                </ul>
              </div>
            )}

            <div style={{ background: '#070b14', border: '1px solid #1e293b', borderRadius: 11, padding: 10, marginBottom: result.links?.length ? 12 : 0 }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: '#38bdf8', marginBottom: 4 }}>{t.advice}</div>
              <div style={{ fontSize: 13.5, lineHeight: 1.5, color: '#f1f5f9' }}>{result.advice}</div>
            </div>

            {result.links && result.links.length > 0 && (
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 5 }}>
                  <Link2 size={13} /> {t.linkXray} ({result.links.length})
                </div>
                {result.links.map((lk, i) => (
                  <div key={i} style={{ background: '#070b14', border: '1px solid #1e293b', borderRadius: 10, padding: 9, marginBottom: 6, fontSize: 12 }}>
                    <div style={{ fontWeight: 700, color: lk.risk === 'HIGH' ? '#f87171' : lk.risk === 'MEDIUM' ? '#fbbf24' : '#34d399', wordBreak: 'break-all' }}>
                      {lk.domain || lk.raw}
                    </div>
                    {lk.flags?.length > 0 && <div style={{ color: '#94a3b8', marginTop: 3 }}>{lk.flags.join(' · ')}</div>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {history.length > 0 && (
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#94a3b8', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
              <History size={13} /> {t.history}
            </div>
            {history.slice(0, 5).map((h) => (
              <button
                key={h.id}
                onClick={() => { setText(h.snippet); setCat(h.category); setResult(h.result); }}
                style={{
                  width: '100%', textAlign: 'left', background: '#0f172a', border: '1px solid #1e293b',
                  borderRadius: 11, padding: '9px 11px', marginBottom: 6, color: '#cbd5e1', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8
                }}
              >
                <span style={{ fontSize: 12.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{h.snippet}</span>
                <span style={{
                  fontSize: 11, fontWeight: 800, flexShrink: 0,
                  color: h.result.risk_level === 'DANGER' ? '#ef4444' : h.result.risk_level === 'SUSPICIOUS' ? '#f59e0b' : '#10b981'
                }}>
                  {h.result.scam_score}%
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
