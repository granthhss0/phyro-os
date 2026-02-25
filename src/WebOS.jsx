import { useState, useRef, useCallback, useEffect } from "react";

// ── SVG Icon System ───────────────────────────────────────────────────────────
const Icon = ({ name, size = 16, color = "currentColor", sw = 1.5 }) => {
  const s = { width: size, height: size, flexShrink: 0, display: "block" };
  const p = { fill: "none", stroke: color, strokeWidth: sw, strokeLinecap: "round", strokeLinejoin: "round" };
  const map = {
    browser:    <svg style={s} viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    vscode:     <svg style={s} viewBox="0 0 24 24" {...p}><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
    terminal:   <svg style={s} viewBox="0 0 24 24" {...p}><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>,
    settings:   <svg style={s} viewBox="0 0 24 24" {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    appstore:   <svg style={s} viewBox="0 0 24 24" {...p}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>,
    files:      <svg style={s} viewBox="0 0 24 24" {...p}><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>,
    calculator: <svg style={s} viewBox="0 0 24 24" {...p}><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><circle cx="8" cy="11" r="0.6" fill={color} stroke="none"/><circle cx="12" cy="11" r="0.6" fill={color} stroke="none"/><circle cx="16" cy="11" r="0.6" fill={color} stroke="none"/><circle cx="8" cy="15" r="0.6" fill={color} stroke="none"/><circle cx="12" cy="15" r="0.6" fill={color} stroke="none"/><circle cx="16" cy="15" r="0.6" fill={color} stroke="none"/><circle cx="8" cy="19" r="0.6" fill={color} stroke="none"/><circle cx="12" cy="19" r="0.6" fill={color} stroke="none"/><circle cx="16" cy="19" r="0.6" fill={color} stroke="none"/></svg>,
    notepad:    <svg style={s} viewBox="0 0 24 24" {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
    back:       <svg style={s} viewBox="0 0 24 24" {...p}><polyline points="15 18 9 12 15 6"/></svg>,
    forward:    <svg style={s} viewBox="0 0 24 24" {...p}><polyline points="9 18 15 12 9 6"/></svg>,
    refresh:    <svg style={s} viewBox="0 0 24 24" {...p}><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>,
    search:     <svg style={s} viewBox="0 0 24 24" {...p}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    lock:       <svg style={s} viewBox="0 0 24 24" {...p}><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
    folder:     <svg style={s} viewBox="0 0 24 24" fill={color} fillOpacity="0.15" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>,
    file:       <svg style={s} viewBox="0 0 24 24" {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
    close:      <svg style={s} viewBox="0 0 24 24" {...p}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    minus:      <svg style={s} viewBox="0 0 24 24" {...p}><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    maximize:   <svg style={s} viewBox="0 0 24 24" {...p}><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>,
    restore:    <svg style={s} viewBox="0 0 24 24" {...p}><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="10" y1="14" x2="21" y2="3"/><line x1="3" y1="21" x2="14" y2="10"/></svg>,
    shield:     <svg style={s} viewBox="0 0 24 24" {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    grid:       <svg style={s} viewBox="0 0 24 24" {...p}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
    tab:        <svg style={s} viewBox="0 0 24 24" {...p}><rect x="2" y="3" width="20" height="18" rx="2"/><line x1="2" y1="9" x2="22" y2="9"/><line x1="9" y1="3" x2="9" y2="9"/></svg>,
    home:       <svg style={s} viewBox="0 0 24 24" {...p}><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
  };
  return map[name] || null;
};

// ── Global styles ─────────────────────────────────────────────────────────────
const Styles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=DM+Mono:wght@400;500&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { overflow: hidden; width: 100%; height: 100%; background: #08080c; }
    body { font-family: 'DM Sans', ui-sans-serif, sans-serif; -webkit-font-smoothing: antialiased; }
    button, input, textarea, select { font-family: inherit; }
    ::-webkit-scrollbar { width: 5px; height: 5px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.09); border-radius: 10px; }
    ::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.16); }
    input:focus, textarea:focus { outline: none; }
    @keyframes winOpen {
      from { opacity: 0; transform: scale(0.96) translateY(5px); }
      to   { opacity: 1; transform: scale(1)    translateY(0);   }
    }
    @keyframes fadeIn {
      from { opacity: 0; } to { opacity: 1; }
    }
  `}</style>
);

// ── Design tokens ─────────────────────────────────────────────────────────────
const C = {
  bg:          "rgba(16, 16, 20, 0.95)",
  sidebar:     "rgba(12, 12, 16, 0.9)",
  titlebar:    "rgba(20, 20, 26, 0.92)",
  surface:     "rgba(255,255,255,0.04)",
  surfaceHov:  "rgba(255,255,255,0.075)",
  border:      "rgba(255,255,255,0.07)",
  borderHov:   "rgba(255,255,255,0.14)",
  text:        "rgba(255,255,255,0.90)",
  textMid:     "rgba(255,255,255,0.44)",
  textDim:     "rgba(255,255,255,0.20)",
  accent:      "#2D7EF8",
  accentHov:   "#4A93FF",
  red:         "#FF453A",
  yellow:      "#FFD60A",
  green:       "#32D74B",
  orange:      "#FF9F0A",
  mono:        "'DM Mono', 'Cascadia Code', 'Fira Code', monospace",
};

// ── App registry ──────────────────────────────────────────────────────────────
const APPS = [
  { id: "browser",    name: "Browser",     icon: "browser"    },
  { id: "vscode",     name: "Code",        icon: "vscode"     },
  { id: "terminal",   name: "Terminal",    icon: "terminal"   },
  { id: "files",      name: "Files",       icon: "files"      },
  { id: "appstore",   name: "App Store",   icon: "appstore"   },
  { id: "settings",   name: "Settings",    icon: "settings"   },
  { id: "notepad",    name: "Notes",       icon: "notepad"    },
  { id: "calculator", name: "Calculator",  icon: "calculator" },
];

const DEFAULT_SIZES = {
  browser:    { w: 960, h: 600 },
  vscode:     { w: 880, h: 570 },
  terminal:   { w: 700, h: 440 },
  settings:   { w: 680, h: 520 },
  appstore:   { w: 780, h: 560 },
  files:      { w: 740, h: 500 },
  calculator: { w: 330, h: 500 },
  notepad:    { w: 660, h: 480 },
};

let _uid = 0;

// ── Window control buttons ────────────────────────────────────────────────────
function WinControls({ onClose, onMin, onMax, isMax, showLabels }) {
  const btns = [
    { color: C.red,    icon: "close",                     fn: onClose, title: "Close"    },
    { color: C.yellow, icon: "minus",                     fn: onMin,   title: "Minimize" },
    { color: C.green,  icon: isMax ? "restore" : "maximize", fn: onMax, title: isMax ? "Restore" : "Maximize" },
  ];
  return (
    <div style={{ display: "flex", gap: 7, alignItems: "center", flexShrink: 0 }}>
      {btns.map(({ color, icon, fn, title }) => (
        <button key={title} onClick={e => { e.stopPropagation(); fn(); }} title={title}
          style={{ width: 13, height: 13, borderRadius: "50%", background: color, border: "none", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", transition: "opacity 0.12s, transform 0.12s",
            boxShadow: `0 0 0 0.5px rgba(0,0,0,0.3) inset` }}
          onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
          onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          onMouseDown={e => e.currentTarget.style.transform = "scale(0.88)"}
          onMouseUp={e => e.currentTarget.style.transform = "scale(1)"}>
          {showLabels && <Icon name={icon} size={7} color="rgba(0,0,0,0.6)" sw={2.5} />}
        </button>
      ))}
    </div>
  );
}

// ── Window chrome ─────────────────────────────────────────────────────────────
function Win({ win, onClose, onMin, onFocus, focused, title, children }) {
  const [pos, setPos]   = useState(win.pos);
  const [sz, setSz]     = useState(win.size);
  const [max, setMax]   = useState(false);
  const [hov, setHov]   = useState(false);
  const prev            = useRef(null);

  const startDrag = useCallback(e => {
    if (max || e.target.closest("button")) return;
    e.preventDefault();
    const ox = e.clientX - pos.x, oy = e.clientY - pos.y;
    const mv = me => setPos({ x: me.clientX - ox, y: Math.max(0, me.clientY - oy) });
    const up = () => { removeEventListener("mousemove", mv); removeEventListener("mouseup", up); };
    addEventListener("mousemove", mv);
    addEventListener("mouseup", up);
  }, [pos, max]);

  const toggleMax = () => {
    if (max) { setPos(prev.current.pos); setSz(prev.current.sz); setMax(false); }
    else { prev.current = { pos, sz }; setPos({ x: 0, y: 0 }); setSz({ w: window.innerWidth, h: window.innerHeight - 64 }); setMax(true); }
  };

  const boxStyle = max
    ? { position: "fixed", top: 0, left: 0, right: 0, bottom: 64, zIndex: 1000 + win.z, borderRadius: 0 }
    : { position: "fixed", top: pos.y, left: pos.x, width: sz.w, height: sz.h, zIndex: 1000 + win.z, borderRadius: 12 };

  return (
    <div onMouseDown={onFocus} style={{
      ...boxStyle, overflow: "hidden", display: "flex", flexDirection: "column",
      background: C.bg, backdropFilter: "blur(48px) saturate(1.5)",
      border: `1px solid ${focused ? C.borderHov : C.border}`,
      boxShadow: focused
        ? "0 32px 80px rgba(0,0,0,0.7), 0 0 0 0.5px rgba(0,0,0,0.5)"
        : "0 14px 40px rgba(0,0,0,0.55), 0 0 0 0.5px rgba(0,0,0,0.35)",
      animation: "winOpen 0.2s cubic-bezier(0.34, 1.1, 0.64, 1)",
      transition: "box-shadow 0.2s, border-color 0.2s",
    }}>
      {/* Title bar */}
      <div onMouseDown={startDrag} onDoubleClick={toggleMax}
        onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
        style={{ display: "flex", alignItems: "center", height: 40, padding: "0 14px", userSelect: "none", cursor: "default", flexShrink: 0,
          background: focused ? "rgba(255,255,255,0.025)" : "transparent",
          borderBottom: `1px solid ${C.border}` }}>
        <WinControls onClose={onClose} onMin={onMin} onMax={toggleMax} isMax={max} showLabels={hov} />
        <span style={{ flex: 1, textAlign: "center", fontSize: 13, fontWeight: 500, letterSpacing: "0.01em",
          color: focused ? C.textMid : C.textDim, marginRight: 59 }}>
          {title}
        </span>
      </div>
      <div style={{ flex: 1, overflow: "hidden" }}>{children}</div>
    </div>
  );
}

// ── Browser (Ultraviolet) ─────────────────────────────────────────────────────
const UV_PREFIX = "/uv/service/";

function encodeUV(url) {
  // XOR encode matching uv.config.js
  if (typeof window !== "undefined" && window.__uv$config?.encodeUrl) {
    try { return window.__uv$config.encodeUrl(url); } catch {}
  }
  // Fallback: simple base64
  return btoa(url);
}

function BrowserApp() {
  const [url,       setUrl]       = useState("");
  const [bar,       setBar]       = useState("");
  const [uvReady,   setUvReady]   = useState(false);
  const [loading,   setLoading]   = useState(false);
  const [tabs,      setTabs]      = useState([{ id: 1, title: "New Tab", url: "" }]);
  const [activeTab, setActiveTab] = useState(1);
  const iframeRef = useRef(null);

  // Register UV service worker
  useEffect(() => {
    if (!navigator.serviceWorker) return;
    navigator.serviceWorker
      .register("/uv/uv.sw.js", { scope: UV_PREFIX })
      .then(() => setUvReady(true))
      .catch(() => setUvReady(false));
  }, []);

  const navigate = (target) => {
    let dest = (target || bar).trim();
    if (!dest) return;

    // Determine if it's a search query or URL
    const looksLikeUrl = /^https?:\/\//.test(dest) || /^[\w-]+(\.[\w-]+)+(\/.*)?$/.test(dest);
    if (!looksLikeUrl) {
      dest = `https://www.google.com/search?q=${encodeURIComponent(dest)}`;
    } else if (!/^https?:\/\//.test(dest)) {
      dest = "https://" + dest;
    }

    const proxied = UV_PREFIX + encodeUV(dest);
    setUrl(proxied);
    setBar(dest.replace(/^https?:\/\//, ""));
    setLoading(true);
    setTabs(prev => prev.map(t => t.id === activeTab ? { ...t, title: dest.replace(/^https?:\/\//, "").split("/")[0], url: dest } : t));
  };

  const ibStyle = {
    flex: 1, background: "rgba(255,255,255,0.06)", border: `1px solid ${C.border}`,
    borderRadius: 7, color: C.text, padding: "5px 12px", fontSize: 13,
    transition: "border-color 0.15s",
  };
  const nbStyle = {
    background: "none", border: "none", color: C.textMid, cursor: "pointer",
    padding: "5px 7px", display: "flex", alignItems: "center", borderRadius: 6,
    transition: "background 0.1s, color 0.1s",
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: "#0c0c10" }}>
      {/* Tab bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 2, padding: "6px 10px 0", background: "rgba(0,0,0,0.25)", borderBottom: `1px solid ${C.border}`, overflowX: "auto" }}>
        {tabs.map(tab => (
          <div key={tab.id} onClick={() => setActiveTab(tab.id)}
            style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 12px", borderRadius: "7px 7px 0 0", cursor: "pointer", fontSize: 12.5, whiteSpace: "nowrap", minWidth: 100, maxWidth: 200,
              background: tab.id === activeTab ? "rgba(255,255,255,0.07)" : "transparent",
              color: tab.id === activeTab ? C.text : C.textMid,
              borderTop: tab.id === activeTab ? `1px solid ${C.borderHov}` : "1px solid transparent",
              borderLeft: tab.id === activeTab ? `1px solid ${C.borderHov}` : "1px solid transparent",
              borderRight: tab.id === activeTab ? `1px solid ${C.borderHov}` : "1px solid transparent",
            }}>
            <Icon name="tab" size={12} color={C.textMid} />
            <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis" }}>{tab.title}</span>
            <button onClick={e => { e.stopPropagation(); if (tabs.length > 1) setTabs(prev => prev.filter(t => t.id !== tab.id)); }}
              style={{ background: "none", border: "none", cursor: "pointer", color: C.textDim, padding: "0 1px", lineHeight: 1, borderRadius: 3 }}>
              <Icon name="close" size={10} color={C.textDim} />
            </button>
          </div>
        ))}
        <button onClick={() => { const id = Date.now(); setTabs(prev => [...prev, { id, title: "New Tab", url: "" }]); setActiveTab(id); }}
          style={{ ...nbStyle, marginLeft: 2, marginBottom: 2, padding: "4px 8px", fontSize: 18, lineHeight: 1 }}>+</button>
      </div>

      {/* Nav bar */}
      <div style={{ display: "flex", gap: 4, padding: "7px 10px", alignItems: "center", background: "rgba(0,0,0,0.15)", borderBottom: `1px solid ${C.border}` }}>
        <button style={nbStyle} onClick={() => iframeRef.current?.contentWindow?.history?.back()}
          onMouseEnter={e => { e.currentTarget.style.background = C.surface; e.currentTarget.style.color = C.text; }}
          onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = C.textMid; }}>
          <Icon name="back" size={14} />
        </button>
        <button style={nbStyle} onClick={() => iframeRef.current?.contentWindow?.history?.forward()}
          onMouseEnter={e => { e.currentTarget.style.background = C.surface; e.currentTarget.style.color = C.text; }}
          onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = C.textMid; }}>
          <Icon name="forward" size={14} />
        </button>
        <button style={nbStyle} onClick={() => navigate(bar)}
          onMouseEnter={e => { e.currentTarget.style.background = C.surface; e.currentTarget.style.color = C.text; }}
          onMouseLeave={e => { e.currentTarget.style.background = "none"; e.currentTarget.style.color = C.textMid; }}>
          <Icon name={loading ? "close" : "refresh"} size={13} />
        </button>

        {/* URL bar */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 7, background: "rgba(255,255,255,0.06)", border: `1px solid ${C.border}`, borderRadius: 8, padding: "0 10px", transition: "border-color 0.15s" }}
          onFocus={e => e.currentTarget.style.borderColor = C.accent}
          onBlur={e => e.currentTarget.style.borderColor = C.border}>
          <Icon name={url ? "lock" : "search"} size={13} color={url ? C.green : C.textDim} />
          <input value={bar} onChange={e => setBar(e.target.value)}
            onKeyDown={e => e.key === "Enter" && navigate()}
            onFocus={e => e.target.select()}
            style={{ flex: 1, background: "none", border: "none", color: C.text, fontSize: 13, padding: "6px 0" }}
            placeholder="Search or enter a URL..." />
        </div>

        <button onClick={() => navigate()} style={{ background: C.accent, border: "none", borderRadius: 7, color: "#fff", padding: "6px 14px", fontSize: 13, fontWeight: 500, cursor: "pointer", transition: "background 0.15s" }}
          onMouseEnter={e => e.currentTarget.style.background = C.accentHov}
          onMouseLeave={e => e.currentTarget.style.background = C.accent}>
          Go
        </button>
      </div>

      {/* Content */}
      {!url ? (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24, padding: 40 }}>
          <div style={{ color: C.textDim, fontSize: 13 }}>
            {uvReady ? (
              <span style={{ color: C.green }}>Ultraviolet proxy active</span>
            ) : (
              <span style={{ color: C.orange }}>Proxy not available — direct browsing mode</span>
            )}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", maxWidth: 500 }}>
            {["google.com","youtube.com","wikipedia.org","github.com","reddit.com","discord.com"].map(site => (
              <button key={site} onClick={() => { setBar(site); navigate(site); }}
                style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 8, color: C.textMid, padding: "8px 14px", fontSize: 13, cursor: "pointer", transition: "all 0.15s" }}
                onMouseEnter={e => { e.currentTarget.style.background = C.surfaceHov; e.currentTarget.style.color = C.text; e.currentTarget.style.borderColor = C.borderHov; }}
                onMouseLeave={e => { e.currentTarget.style.background = C.surface; e.currentTarget.style.color = C.textMid; e.currentTarget.style.borderColor = C.border; }}>
                {site}
              </button>
            ))}
          </div>
          <p style={{ color: C.textDim, fontSize: 12, textAlign: "center", maxWidth: 360, lineHeight: 1.6 }}>
            Type a URL or search query above. With the Ultraviolet proxy server running, blocked sites will be accessible through the proxy.
          </p>
        </div>
      ) : (
        <iframe ref={iframeRef} src={url}
          onLoad={() => setLoading(false)}
          style={{ flex: 1, border: "none" }}
          title="browser-content"
        />
      )}
    </div>
  );
}

// ── Code Editor ───────────────────────────────────────────────────────────────
const CODE = `// WebOS — core module
// A browser-based desktop OS

interface AppConfig {
  id: string;
  name: string;
  icon: string;
}

interface OSState {
  version: string;
  apps: AppConfig[];
  uvProxy: boolean;
}

const state: OSState = {
  version: "1.0.0",
  apps: [
    { id: "browser",  name: "Browser",  icon: "browser"  },
    { id: "terminal", name: "Terminal", icon: "terminal" },
    { id: "vscode",   name: "Code",     icon: "vscode"   },
  ],
  uvProxy: true,
};

async function init(os: OSState): Promise<void> {
  console.log(\`WebOS v\${os.version} booting...\`);
  for (const app of os.apps) {
    await loadModule(app.id);
  }
  console.log("Ready.");
}

init(state);
`;

function CodeEditorApp() {
  const [code, setCode] = useState(CODE);
  const [activeFile, setActiveFile] = useState("main.ts");
  const files = [
    { name: "main.ts",       tag: "TS",   col: "#3178c6" },
    { name: "index.html",    tag: "HTML", col: "#e44d26" },
    { name: "style.css",     tag: "CSS",  col: "#1572b6" },
    { name: "server.js",     tag: "JS",   col: "#f7df1e" },
    { name: "README.md",     tag: "MD",   col: "#555"    },
  ];
  return (
    <div style={{ display: "flex", height: "100%", fontFamily: C.mono }}>
      {/* Activity sidebar */}
      <div style={{ width: 44, background: "rgba(0,0,0,0.28)", display: "flex", flexDirection: "column", alignItems: "center", padding: "12px 0", gap: 16, borderRight: `1px solid ${C.border}` }}>
        {["files","search","vscode","settings"].map(ic => (
          <button key={ic} style={{ background: "none", border: "none", cursor: "pointer", color: C.textMid, padding: 6, borderRadius: 7, transition: "color 0.15s, background 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.color = C.text; e.currentTarget.style.background = C.surface; }}
            onMouseLeave={e => { e.currentTarget.style.color = C.textMid; e.currentTarget.style.background = "none"; }}>
            <Icon name={ic} size={17} />
          </button>
        ))}
      </div>
      {/* File tree */}
      <div style={{ width: 195, background: "rgba(0,0,0,0.16)", borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "10px 14px 6px", color: C.textDim, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.12em" }}>Explorer</div>
        <div style={{ padding: "3px 12px 8px", display: "flex", alignItems: "center", gap: 6, color: C.textMid, fontSize: 12.5 }}>
          <Icon name="folder" size={13} color={C.accent} /> web-os
        </div>
        {files.map(f => (
          <div key={f.name} onClick={() => setActiveFile(f.name)}
            style={{ padding: "6px 14px 6px 20px", cursor: "pointer", fontSize: 12.5, display: "flex", alignItems: "center", gap: 7,
              color: activeFile === f.name ? C.text : C.textMid,
              background: activeFile === f.name ? C.surface : "transparent",
              borderLeft: activeFile === f.name ? `2px solid ${C.accent}` : "2px solid transparent",
              transition: "background 0.1s, color 0.1s" }}
            onMouseEnter={e => { if (activeFile !== f.name) e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
            onMouseLeave={e => { if (activeFile !== f.name) e.currentTarget.style.background = "transparent"; }}>
            <span style={{ fontSize: 9, fontWeight: 700, color: f.col, background: f.col + "22", padding: "1px 4px", borderRadius: 3, flexShrink: 0 }}>{f.tag}</span>
            {f.name}
          </div>
        ))}
      </div>
      {/* Editor */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "8px 16px", background: "rgba(0,0,0,0.12)", borderBottom: `1px solid ${C.border}`, fontSize: 12.5, color: C.textMid, display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 9, fontWeight: 700, color: files.find(f => f.name === activeFile)?.col || "#888", background: (files.find(f => f.name === activeFile)?.col || "#888") + "22", padding: "1px 4px", borderRadius: 3 }}>
            {files.find(f => f.name === activeFile)?.tag || "?"}
          </span>
          {activeFile}
        </div>
        <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
          <div style={{ padding: "14px 8px 14px 12px", color: C.textDim, fontSize: 12.5, lineHeight: 1.65, textAlign: "right", userSelect: "none", background: "rgba(0,0,0,0.1)", fontFamily: C.mono, minWidth: 42, borderRight: `1px solid ${C.border}` }}>
            {code.split("\n").map((_, i) => <div key={i}>{i + 1}</div>)}
          </div>
          <textarea value={code} onChange={e => setCode(e.target.value)} spellCheck={false}
            style={{ flex: 1, background: "transparent", color: "#c9d1d9", border: "none", padding: "14px 16px", fontSize: 12.5, fontFamily: C.mono, resize: "none", lineHeight: 1.65 }} />
        </div>
        <div style={{ display: "flex", gap: 14, padding: "4px 14px", background: "rgba(0,0,0,0.2)", borderTop: `1px solid ${C.border}`, fontSize: 11, color: C.textDim }}>
          <span>TypeScript</span><span>UTF-8</span><span>LF</span>
          <span style={{ marginLeft: "auto" }}>WebOS Code 1.0</span>
        </div>
      </div>
    </div>
  );
}

// ── Terminal ──────────────────────────────────────────────────────────────────
function TerminalApp() {
  const [lines, setLines] = useState([
    { t: "sys", v: "WebOS Terminal  v1.0.0" },
    { t: "sys", v: 'Type "help" for available commands.' },
    { t: "gap" },
  ]);
  const [input, setInput] = useState("");
  const [hist,  setHist]  = useState([]);
  const [hi,    setHi]    = useState(-1);
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [lines]);

  const exec = () => {
    const cmd = input.trim(); if (!cmd) return;
    const args = cmd.split(" ");
    let out;
    switch (args[0]) {
      case "help":     out = "help  ls  pwd  echo  date  whoami  uname  neofetch  clear"; break;
      case "ls":       out = "Applications/   Documents/   Downloads/   Pictures/\nmain.ts         README.md      package.json   server.js"; break;
      case "pwd":      out = "/home/user"; break;
      case "echo":     out = args.slice(1).join(" "); break;
      case "date":     out = new Date().toString(); break;
      case "whoami":   out = "user"; break;
      case "uname":    out = "WebOS 1.0.0  x86_64  Chromium"; break;
      case "neofetch": out = `\n        OS:  WebOS 1.0.0\n      Host:  Browser\n     Shell:  websh 1.0\n      Arch:  x86_64\n       Res:  ${window.innerWidth}×${window.innerHeight}\n     Theme:  Dark Glass\n     Proxy:  Ultraviolet\n`; break;
      case "clear":    setLines([]); setInput(""); setHi(-1); return;
      default:         out = `websh: command not found: ${args[0]}`;
    }
    setLines(l => [...l, { t: "in", v: cmd }, { t: "out", v: out }, { t: "gap" }]);
    setHist(h => [cmd, ...h]);
    setInput(""); setHi(-1);
  };

  const onKey = e => {
    if (e.key === "Enter") exec();
    else if (e.key === "ArrowUp") { const i = Math.min(hi + 1, hist.length - 1); setHi(i); setInput(hist[i] || ""); e.preventDefault(); }
    else if (e.key === "ArrowDown") { const i = Math.max(hi - 1, -1); setHi(i); setInput(i === -1 ? "" : hist[i]); e.preventDefault(); }
  };

  return (
    <div style={{ height: "100%", background: "#0c0c0c", fontFamily: C.mono, display: "flex", flexDirection: "column", padding: "16px 18px" }}>
      <div style={{ flex: 1, overflowY: "auto" }}>
        {lines.map((l, i) => (
          <div key={i} style={{ fontSize: 13, lineHeight: l.t === "gap" ? "0.6" : 1.75, whiteSpace: "pre-wrap",
            color: l.t === "in" ? C.text : l.t === "sys" ? C.textDim : "rgba(160,210,160,0.85)" }}>
            {l.t === "in"
              ? <><span style={{ color: C.accent, fontWeight: 500 }}>user</span><span style={{ color: "rgba(255,255,255,0.25)" }}>@webos</span><span style={{ color: C.textDim }}>:~$</span> {l.v}</>
              : l.t === "gap" ? "\u00A0" : l.v}
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <div style={{ display: "flex", gap: 6, alignItems: "center", paddingTop: 8, borderTop: `1px solid rgba(255,255,255,0.05)`, marginTop: 4 }}>
        <span style={{ color: C.accent, fontSize: 13, fontWeight: 500 }}>user</span>
        <span style={{ color: "rgba(255,255,255,0.25)", fontSize: 13 }}>@webos</span>
        <span style={{ color: C.textDim, fontSize: 13 }}>:~$</span>
        <input autoFocus value={input} onChange={e => setInput(e.target.value)} onKeyDown={onKey}
          style={{ flex: 1, background: "none", border: "none", color: C.text, fontSize: 13, fontFamily: C.mono, caretColor: C.accent }} />
      </div>
    </div>
  );
}

// ── Settings ──────────────────────────────────────────────────────────────────
function SettingsApp() {
  const [tab,   setTab]   = useState("General");
  const [vol,   setVol]   = useState(72);
  const [notif, setNotif] = useState(true);
  const [dark,  setDark]  = useState(true);
  const [proxy, setProxy] = useState(true);
  const tabs = ["General", "Display", "Network", "Privacy", "About"];

  const Toggle = ({ on, set }) => (
    <div onClick={() => set(!on)} style={{ width: 40, height: 24, borderRadius: 12, background: on ? C.accent : "rgba(255,255,255,0.1)", cursor: "pointer", position: "relative", transition: "background 0.2s", flexShrink: 0 }}>
      <div style={{ position: "absolute", top: 3, left: on ? 19 : 3, width: 18, height: 18, borderRadius: "50%", background: "#fff", transition: "left 0.18s cubic-bezier(0.34,1.56,0.64,1)", boxShadow: "0 1px 4px rgba(0,0,0,0.3)" }} />
    </div>
  );

  const Row = ({ label, sub, children }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "13px 0", borderBottom: `1px solid ${C.border}` }}>
      <div>
        <div style={{ color: C.text, fontSize: 14 }}>{label}</div>
        {sub && <div style={{ color: C.textDim, fontSize: 12, marginTop: 2 }}>{sub}</div>}
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>{children}</div>
    </div>
  );

  return (
    <div style={{ display: "flex", height: "100%" }}>
      <div style={{ width: 195, background: C.sidebar, borderRight: `1px solid ${C.border}`, padding: "10px 0" }}>
        {tabs.map(t => (
          <div key={t} onClick={() => setTab(t)}
            style={{ padding: "10px 18px", cursor: "pointer", fontSize: 13.5, display: "flex", alignItems: "center", gap: 10,
              color: tab === t ? C.text : C.textMid, background: tab === t ? C.surface : "transparent",
              borderLeft: tab === t ? `2px solid ${C.accent}` : "2px solid transparent", transition: "all 0.12s" }}>
            <Icon name={["General","Display"].includes(t) ? "settings" : t === "Network" ? "browser" : t === "Privacy" ? "shield" : "grid"} size={14} color={tab === t ? C.accent : C.textDim} />
            {t}
          </div>
        ))}
      </div>
      <div style={{ flex: 1, padding: "22px 26px", overflowY: "auto" }}>
        <h2 style={{ color: C.text, fontSize: 18, fontWeight: 600, marginBottom: 20 }}>{tab}</h2>
        {tab === "General" && <>
          <Row label="Volume">
            <input type="range" min={0} max={100} value={vol} onChange={e => setVol(+e.target.value)} style={{ accentColor: C.accent, width: 110, cursor: "pointer" }} />
            <span style={{ color: C.textMid, fontSize: 13, width: 30, textAlign: "right" }}>{vol}%</span>
          </Row>
          <Row label="Notifications" sub="System-wide alerts"><Toggle on={notif} set={setNotif} /></Row>
          <Row label="Dark Mode"><Toggle on={dark} set={setDark} /></Row>
          <Row label="Language"><span style={{ color: C.textMid, fontSize: 13 }}>English (US)</span></Row>
        </>}
        {tab === "Display" && <Row label="Theme" sub="More themes coming soon"><span style={{ color: C.textMid, fontSize: 13 }}>Dark Glass</span></Row>}
        {tab === "Network" && <>
          <Row label="Connection Status"><span style={{ color: C.green, fontSize: 13 }}>Online</span></Row>
          <Row label="Ultraviolet Proxy" sub="Routes browser traffic through a proxy server"><Toggle on={proxy} set={setProxy} /></Row>
          <Row label="Bare Server" sub="localhost:3000/bare/"><span style={{ color: C.textMid, fontSize: 13, fontFamily: C.mono }}>auto-detect</span></Row>
        </>}
        {tab === "Privacy" && <>
          <Row label="Block Trackers" sub="Coming soon"><Toggle on={true} set={() => {}} /></Row>
          <Row label="Clear History"><button style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 7, color: C.text, padding: "5px 14px", cursor: "pointer", fontSize: 13 }}>Clear</button></Row>
        </>}
        {tab === "About" && (
          [["OS","WebOS 1.0.0"],["Build","2025.02"],["Platform","Web / Vercel"],["Proxy","Ultraviolet v3"],["Renderer","Chromium"],["Kernel","WebOS-Core 1.0"]].map(([k,v]) => (
            <Row key={k} label={k}><span style={{ color: C.textMid, fontSize: 13, fontFamily: C.mono }}>{v}</span></Row>
          ))
        )}
      </div>
    </div>
  );
}

// ── App Store ─────────────────────────────────────────────────────────────────
const STORE = [
  { name: "Spotify",  cat: "Music",        r: "4.8", color: "#1db954" },
  { name: "Discord",  cat: "Social",       r: "4.7", color: "#5865f2", installed: true },
  { name: "Figma",    cat: "Design",       r: "4.9", color: "#f24e1e" },
  { name: "Notion",   cat: "Productivity", r: "4.6", color: "#ddd",    installed: true },
  { name: "GitHub",   cat: "Dev Tools",    r: "4.9", color: "#6e40c9", installed: true },
  { name: "YouTube",  cat: "Video",        r: "4.5", color: "#ff0000" },
  { name: "Slack",    cat: "Work",         r: "4.3", color: "#611f69" },
  { name: "Linear",   cat: "Dev Tools",    r: "4.8", color: "#5e6ad2" },
  { name: "VS Code",  cat: "Dev Tools",    r: "4.9", color: "#007acc", installed: true },
  { name: "Vercel",   cat: "Dev Tools",    r: "4.7", color: "#eee" },
];

function AppStoreApp() {
  const [apps, setApps] = useState(STORE);
  const [q, setQ] = useState("");
  const filtered = apps.filter(a => a.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "10px 14px", borderBottom: `1px solid ${C.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: C.surface, borderRadius: 8, padding: "6px 11px", border: `1px solid ${C.border}` }}>
          <Icon name="search" size={14} color={C.textDim} />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search apps..."
            style={{ background: "none", border: "none", color: C.text, fontSize: 13, flex: 1 }} />
        </div>
      </div>
      <div style={{ flex: 1, overflowY: "auto", padding: 14 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(172px, 1fr))", gap: 10 }}>
          {filtered.map((app, i) => (
            <div key={i} style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: 16, transition: "background 0.15s, transform 0.15s, border-color 0.15s" }}
              onMouseEnter={e => { e.currentTarget.style.background = C.surfaceHov; e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.borderColor = C.borderHov; }}
              onMouseLeave={e => { e.currentTarget.style.background = C.surface; e.currentTarget.style.transform = "none"; e.currentTarget.style.borderColor = C.border; }}>
              <div style={{ width: 46, height: 46, background: app.color, borderRadius: 11, marginBottom: 10 }} />
              <div style={{ color: C.text, fontWeight: 500, fontSize: 13.5 }}>{app.name}</div>
              <div style={{ color: C.textDim, fontSize: 11.5, marginBottom: 10 }}>{app.cat}  ·  {app.r}</div>
              <button onClick={() => setApps(apps.map((a, j) => j === i ? { ...a, installed: !a.installed } : a))}
                style={{ padding: "5px 14px", borderRadius: 20, border: app.installed ? `1px solid ${C.border}` : "none", cursor: "pointer", fontSize: 12, fontWeight: 600, transition: "all 0.15s",
                  background: app.installed ? "transparent" : C.accent, color: app.installed ? C.textMid : "#fff" }}>
                {app.installed ? "Installed" : "Get"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Files ─────────────────────────────────────────────────────────────────────
const FILES = [
  { name: "Applications", t: "folder", mod: "Today"     },
  { name: "Documents",    t: "folder", mod: "Today"     },
  { name: "Downloads",    t: "folder", mod: "Yesterday" },
  { name: "Pictures",     t: "folder", mod: "Jan 20"    },
  { name: "README.md",    t: "file",   sz: "2 KB",   mod: "Today"     },
  { name: "main.ts",      t: "file",   sz: "1.2 KB", mod: "Today"     },
  { name: "package.json", t: "file",   sz: "840 B",  mod: "Today"     },
  { name: "server.js",    t: "file",   sz: "1.1 KB", mod: "Today"     },
  { name: "notes.txt",    t: "file",   sz: "512 B",  mod: "Yesterday" },
];

function FilesApp() {
  const [sel, setSel] = useState(null);
  const sidebar = ["Recents","Documents","Downloads","Desktop","Pictures","Applications"];
  return (
    <div style={{ display: "flex", height: "100%" }}>
      <div style={{ width: 165, background: C.sidebar, borderRight: `1px solid ${C.border}`, padding: "8px 0" }}>
        <div style={{ padding: "5px 14px 8px", color: C.textDim, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>Favorites</div>
        {sidebar.map(s => (
          <div key={s} style={{ padding: "7px 14px", cursor: "pointer", fontSize: 13, color: C.textMid, display: "flex", alignItems: "center", gap: 8, transition: "color 0.1s, background 0.1s" }}
            onMouseEnter={e => { e.currentTarget.style.color = C.text; e.currentTarget.style.background = C.surface; }}
            onMouseLeave={e => { e.currentTarget.style.color = C.textMid; e.currentTarget.style.background = "transparent"; }}>
            <Icon name="folder" size={14} color={C.accent} /> {s}
          </div>
        ))}
      </div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "7px 14px", borderBottom: `1px solid ${C.border}`, display: "flex", gap: 4, alignItems: "center" }}>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: C.textMid, padding: 4 }}><Icon name="back" size={13} /></button>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: C.textMid, padding: 4 }}><Icon name="forward" size={13} /></button>
          <span style={{ color: C.textMid, fontSize: 13, marginLeft: 4 }}>/home/user</span>
        </div>
        <div style={{ flex: 1, overflowY: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr>
                {["Name","Size","Modified"].map(h => (
                  <th key={h} style={{ padding: "7px 16px", textAlign: h !== "Name" ? "right" : "left", color: C.textDim, fontWeight: 500, fontSize: 11, borderBottom: `1px solid ${C.border}`, position: "sticky", top: 0, background: "rgba(16,16,20,0.95)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {FILES.map((item, i) => (
                <tr key={i} onClick={() => setSel(i)}
                  style={{ background: sel === i ? "rgba(45,126,248,0.12)" : "transparent", cursor: "default", transition: "background 0.1s" }}
                  onMouseEnter={e => { if (sel !== i) e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
                  onMouseLeave={e => { if (sel !== i) e.currentTarget.style.background = "transparent"; }}>
                  <td style={{ padding: "8px 16px", color: C.text }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Icon name={item.t} size={15} color={item.t === "folder" ? "#5eadf5" : C.textMid} />
                      {item.name}
                    </div>
                  </td>
                  <td style={{ padding: "8px 16px", color: C.textDim, textAlign: "right" }}>{item.sz || "—"}</td>
                  <td style={{ padding: "8px 16px", color: C.textDim, textAlign: "right" }}>{item.mod}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ padding: "5px 16px", borderTop: `1px solid ${C.border}`, color: C.textDim, fontSize: 11 }}>
          {FILES.length} items{sel !== null ? `  ·  "${FILES[sel].name}" selected` : ""}
        </div>
      </div>
    </div>
  );
}

// ── Calculator ────────────────────────────────────────────────────────────────
function CalculatorApp() {
  const [disp, setDisp] = useState("0");
  const [expr, setExpr] = useState("");
  const press = v => {
    if (v === "C") { setDisp("0"); setExpr(""); return; }
    if (v === "=") {
      try { const r = Function('"use strict";return(' + expr + disp + ')')(); setDisp(String(parseFloat(r.toFixed(10)))); setExpr(""); }
      catch { setDisp("Error"); setExpr(""); }
      return;
    }
    if (["+","−","×","÷"].includes(v)) { const m = {"−":"-","×":"*","÷":"/"}; setExpr(expr + disp + (m[v] || v)); setDisp("0"); return; }
    if (v === ".") { if (!disp.includes(".")) setDisp(disp + "."); return; }
    if (v === "+/−") { setDisp(disp.startsWith("-") ? disp.slice(1) : "-" + disp); return; }
    if (v === "%")   { setDisp(String(parseFloat(disp) / 100)); return; }
    setDisp(disp === "0" ? v : disp + v);
  };
  const ROWS = [["C","+/−","%","÷"],["7","8","9","×"],["4","5","6","−"],["1","2","3","+"],[{v:"0",s:2},".",{v:"=",s:1}]];
  const isOp  = v => ["÷","×","−","+","="].includes(v);
  const isTop = v => ["C","+/−","%"].includes(v);
  return (
    <div style={{ height: "100%", background: "#1a1a1e", padding: 14, display: "flex", flexDirection: "column", gap: 5 }}>
      <div style={{ textAlign: "right", color: C.textDim, fontSize: 12, minHeight: 18, fontFamily: C.mono }}>{expr}</div>
      <div style={{ textAlign: "right", color: C.text, fontSize: disp.length > 9 ? 28 : 46, fontWeight: 200, letterSpacing: "-0.02em", lineHeight: 1, marginBottom: 10, overflow: "hidden", fontFamily: C.mono }}>{disp}</div>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 5 }}>
        {ROWS.map((row, ri) => (
          <div key={ri} style={{ display: "flex", gap: 5, flex: 1 }}>
            {row.map((b, bi) => {
              const v = typeof b === "object" ? b.v : b;
              const s = typeof b === "object" ? b.s : 1;
              return (
                <button key={bi} onClick={() => press(v)}
                  style={{ flex: s, borderRadius: 10, border: "none", cursor: "pointer", fontSize: 20, fontWeight: 400, fontFamily: "inherit", transition: "filter 0.08s, transform 0.08s",
                    background: isOp(v) ? C.accent : isTop(v) ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.08)",
                    color: isOp(v) ? "#fff" : C.text }}
                  onMouseDown={e => { e.currentTarget.style.filter = "brightness(0.8)"; e.currentTarget.style.transform = "scale(0.96)"; }}
                  onMouseUp={e => { e.currentTarget.style.filter = "brightness(1)"; e.currentTarget.style.transform = "scale(1)"; }}>
                  {v}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Notes ─────────────────────────────────────────────────────────────────────
function NotepadApp() {
  const [text, setText] = useState("Untitled\n\nStart typing...\n");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return (
    <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", gap: 14, padding: "7px 16px", borderBottom: `1px solid ${C.border}` }}>
        {["File","Edit","Format","View"].map(m => (
          <span key={m} style={{ fontSize: 13, color: C.textMid, cursor: "default", transition: "color 0.1s" }}
            onMouseEnter={e => e.target.style.color = C.text} onMouseLeave={e => e.target.style.color = C.textMid}>{m}</span>
        ))}
      </div>
      <textarea value={text} onChange={e => setText(e.target.value)}
        style={{ flex: 1, border: "none", padding: "22px 26px", fontSize: 15, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.8, resize: "none", background: "rgba(255,255,255,0.015)", color: C.text }} />
      <div style={{ padding: "5px 16px", borderTop: `1px solid ${C.border}`, color: C.textDim, fontSize: 11 }}>
        {words} words  ·  {text.length} chars
      </div>
    </div>
  );
}

// ── App component map ─────────────────────────────────────────────────────────
const APP_COMPS = {
  browser:    BrowserApp,
  vscode:     CodeEditorApp,
  terminal:   TerminalApp,
  settings:   SettingsApp,
  appstore:   AppStoreApp,
  files:      FilesApp,
  calculator: CalculatorApp,
  notepad:    NotepadApp,
};

// ── Dock Item ─────────────────────────────────────────────────────────────────
function DockItem({ app, isOpen, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, position: "relative" }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      {hov && (
        <div style={{ position: "absolute", bottom: "calc(100% + 10px)", left: "50%", transform: "translateX(-50%)",
          background: "rgba(24,24,30,0.95)", backdropFilter: "blur(16px)", border: `1px solid ${C.borderHov}`,
          borderRadius: 8, padding: "4px 10px", color: C.text, fontSize: 12, fontWeight: 500, whiteSpace: "nowrap",
          pointerEvents: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.5)", animation: "fadeIn 0.1s ease" }}>
          {app.name}
        </div>
      )}
      <div onClick={onClick}
        style={{ width: 54, height: 54, borderRadius: 15, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
          background: hov ? C.surfaceHov : C.surface,
          border: `1px solid ${hov ? C.borderHov : C.border}`,
          transform: hov ? "scale(1.15) translateY(-6px)" : "scale(1) translateY(0)",
          transition: "transform 0.18s cubic-bezier(0.34,1.56,0.64,1), background 0.15s, border-color 0.15s",
          boxShadow: hov ? "0 8px 24px rgba(0,0,0,0.4)" : "none" }}>
        <Icon name={app.icon} size={26} color={hov ? "#fff" : "rgba(255,255,255,0.68)"} />
      </div>
      <div style={{ width: 4, height: 4, borderRadius: "50%", background: isOpen ? C.accent : "transparent", transition: "background 0.25s" }} />
    </div>
  );
}

// ── System clock widget in dock ───────────────────────────────────────────────
function DockClock({ clock }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 1, padding: "0 6px", minWidth: 60, height: 54 }}>
      <span style={{ color: C.text, fontSize: 14, fontWeight: 500, fontVariantNumeric: "tabular-nums", letterSpacing: "0.02em" }}>
        {clock.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
      </span>
      <span style={{ color: C.textDim, fontSize: 10 }}>
        {clock.toLocaleDateString([], { month: "short", day: "numeric" })}
      </span>
    </div>
  );
}

// ── Wallpaper options ─────────────────────────────────────────────────────────
const WALLPAPERS = [
  // Deep blue-midnight
  [
    "radial-gradient(ellipse 100% 80% at 10% -5%, rgba(15,35,90,0.9) 0%, transparent 50%)",
    "radial-gradient(ellipse 70% 60% at 90% 105%, rgba(10,45,80,0.7) 0%, transparent 50%)",
    "linear-gradient(170deg, rgba(6,6,12,1) 0%, rgba(10,12,20,1) 100%)",
  ].join(", "),
  // Warm dark
  [
    "radial-gradient(ellipse 80% 70% at 5% -5%, rgba(60,20,20,0.8) 0%, transparent 50%)",
    "radial-gradient(ellipse 60% 60% at 95% 100%, rgba(40,15,50,0.6) 0%, transparent 50%)",
    "linear-gradient(160deg, rgba(8,6,6,1) 0%, rgba(12,8,10,1) 100%)",
  ].join(", "),
  // Teal
  [
    "radial-gradient(ellipse 90% 70% at 15% -10%, rgba(5,45,55,0.9) 0%, transparent 55%)",
    "radial-gradient(ellipse 60% 50% at 85% 110%, rgba(5,30,50,0.6) 0%, transparent 50%)",
    "linear-gradient(170deg, rgba(4,8,10,1) 0%, rgba(6,12,14,1) 100%)",
  ].join(", "),
  // Pure dark
  "linear-gradient(180deg, #090909 0%, #0c0c0c 100%)",
];

// ── Main OS ───────────────────────────────────────────────────────────────────
export default function WebOS() {
  const [wins,  setWins]  = useState([]);
  const [mins,  setMins]  = useState({});
  const [focus, setFocus] = useState(null);
  const [clock, setClock] = useState(new Date());
  const [wp,    setWp]    = useState(0);
  const zRef = useRef(0);

  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const openApp = id => {
    const existing = wins.find(w => w.appId === id);
    if (existing) { focusWin(existing.id); return; }
    const wid = ++_uid;
    const s   = DEFAULT_SIZES[id] || { w: 720, h: 520 };
    const off = (wins.length % 6) * 22;
    zRef.current++;
    setWins(prev => [...prev, {
      id: wid, appId: id,
      pos:  { x: Math.max(30, (window.innerWidth  - s.w) / 2 + off), y: Math.max(10, (window.innerHeight - 64 - s.h) / 2 + off) },
      size: s, z: zRef.current,
    }]);
    setFocus(wid);
    setMins(m => ({ ...m, [wid]: false }));
  };

  const closeWin = id => setWins(prev => prev.filter(w => w.id !== id));
  const minWin   = id => setMins(m => ({ ...m, [id]: true }));
  const focusWin = id => {
    zRef.current++;
    setFocus(id);
    setMins(m => ({ ...m, [id]: false }));
    setWins(prev => prev.map(w => w.id === id ? { ...w, z: zRef.current } : w));
  };

  const visible = wins.filter(w => !mins[w.id]);

  return (
    <>
      <Styles />
      <div style={{ width: "100vw", height: "100vh", overflow: "hidden", background: WALLPAPERS[wp], position: "relative" }}>

        {/* Desktop hint */}
        {wins.length === 0 && (
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
            <span style={{ color: "rgba(255,255,255,0.05)", fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500 }}>
              Click an app to get started
            </span>
          </div>
        )}

        {/* Windows */}
        {visible.map(w => {
          const Comp = APP_COMPS[w.appId];
          const app  = APPS.find(a => a.id === w.appId);
          return (
            <Win key={w.id} win={w} title={app?.name} focused={focus === w.id}
              onClose={() => closeWin(w.id)} onMin={() => minWin(w.id)} onFocus={() => focusWin(w.id)}>
              <Comp />
            </Win>
          );
        })}

        {/* Taskbar / Dock */}
        <div style={{ position: "fixed", bottom: 8, left: "50%", transform: "translateX(-50%)", zIndex: 9999,
          display: "flex", gap: 4, padding: "6px 10px", alignItems: "flex-end",
          background: "rgba(255,255,255,0.045)", backdropFilter: "blur(36px) saturate(1.9)",
          borderRadius: 22, border: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 8px 48px rgba(0,0,0,0.6), 0 1px 0 rgba(255,255,255,0.06) inset" }}>

          {/* App icons */}
          {APPS.map(app => (
            <DockItem key={app.id} app={app} isOpen={wins.some(w => w.appId === app.id)} onClick={() => openApp(app.id)} />
          ))}

          {/* Divider */}
          <div style={{ width: 1, height: 40, background: "rgba(255,255,255,0.1)", margin: "0 4px", alignSelf: "center" }} />

          {/* Wallpaper switcher */}
          <div onClick={() => setWp(p => (p + 1) % WALLPAPERS.length)} title="Change wallpaper"
            style={{ width: 54, height: 54, borderRadius: 15, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
              background: C.surface, border: `1px solid ${C.border}`, transition: "all 0.18s cubic-bezier(0.34,1.56,0.64,1)" }}
            onMouseEnter={e => { e.currentTarget.style.background = C.surfaceHov; e.currentTarget.style.transform = "scale(1.1) translateY(-4px)"; e.currentTarget.style.borderColor = C.borderHov; }}
            onMouseLeave={e => { e.currentTarget.style.background = C.surface; e.currentTarget.style.transform = "none"; e.currentTarget.style.borderColor = C.border; }}>
            <Icon name="grid" size={22} color="rgba(255,255,255,0.6)" />
          </div>

          {/* Clock */}
          <DockClock clock={clock} />
        </div>
      </div>
    </>
  );
}
