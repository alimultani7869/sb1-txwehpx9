import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════════════════
   ROLLFORMING FACTORY FRAMEWORK  v7  ·  FORGE DESIGN SYSTEM
   ├─ Auth: admin / manager / user (role-based access control)
   ├─ Operator Management: A / M / I team builder
   ├─ Hamburger Side Drawer navigation (10 grouped sections)
   ├─ Project Panel: fast create + admin-only delete
   └─ AI Assistant: NVIDIA Llama 3.3 70B (toggle ⚡)
═══════════════════════════════════════════════════════════════════════════ */

// ── GLOBAL STYLES ──────────────────────────────────────────────────────────────
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Instrument+Serif:ital@0;1&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { -webkit-tap-highlight-color: transparent; }
  body { overscroll-behavior: none; }
  :root {
    --bg:#FAFAF8; --surface:#FFFFFF; --surface2:#F2F1EE; --surface3:#E8E7E3;
    --border:rgba(0,0,0,0.08); --border2:rgba(0,0,0,0.14);
    --text:#1A1917; --text2:#5C5A55; --text3:#9E9B94;
    --accent:#1A1917; --accent-bg:rgba(26,25,23,0.07);
    --red:#C53030; --red-bg:rgba(197,48,48,0.08);
    --amber:#92400E; --amber-bg:rgba(146,64,14,0.08);
    --green:#166534; --green-bg:rgba(22,101,52,0.08);
    --blue:#1D4ED8; --blue-bg:rgba(29,78,216,0.08);
    --violet:#5B21B6; --violet-bg:rgba(91,33,182,0.08);
    --cyan:#0E7490; --cyan-bg:rgba(14,116,144,0.08);
    --shadow-sm:0 1px 3px rgba(0,0,0,0.06),0 1px 2px rgba(0,0,0,0.04);
    --shadow-md:0 4px 12px rgba(0,0,0,0.08),0 2px 4px rgba(0,0,0,0.04);
    --shadow-lg:0 12px 32px rgba(0,0,0,0.12),0 4px 8px rgba(0,0,0,0.06);
    --radius-sm:8px; --radius-md:14px; --radius-lg:20px;
    --font:'DM Sans',system-ui,sans-serif;
    --font-serif:'Instrument Serif',Georgia,serif;
    --transition:color 0.2s,background 0.2s,border-color 0.2s,box-shadow 0.2s,opacity 0.2s;
  }
  [data-theme="dark"] {
    --bg:#111110; --surface:#1C1C1A; --surface2:#252523; --surface3:#2E2E2B;
    --border:rgba(255,255,255,0.07); --border2:rgba(255,255,255,0.12);
    --text:#EEECEA; --text2:#9E9B94; --text3:#5C5A55;
    --accent:#EEECEA; --accent-bg:rgba(238,236,234,0.08);
    --red:#FC8181; --red-bg:rgba(252,129,129,0.1);
    --amber:#FBB96A; --amber-bg:rgba(251,185,106,0.1);
    --green:#68D391; --green-bg:rgba(104,211,145,0.1);
    --blue:#63B3ED; --blue-bg:rgba(99,179,237,0.1);
    --violet:#B794F4; --violet-bg:rgba(183,148,244,0.1);
    --cyan:#67E8F9; --cyan-bg:rgba(103,232,249,0.1);
    --shadow-sm:0 1px 3px rgba(0,0,0,0.3);
    --shadow-md:0 4px 12px rgba(0,0,0,0.4);
    --shadow-lg:0 12px 32px rgba(0,0,0,0.5);
  }
  * { transition: var(--transition); }
  ::-webkit-scrollbar { width:3px; height:3px; }
  ::-webkit-scrollbar-thumb { background:var(--surface3); border-radius:99px; }
  .rff-root { font-family:var(--font); background:var(--bg); color:var(--text); min-height:100vh; max-width:600px; margin:0 auto; font-size:14px; line-height:1.5; -webkit-font-smoothing:antialiased; }
  .rff-input { width:100%; background:var(--surface2); border:1px solid var(--border); color:var(--text); border-radius:var(--radius-sm); padding:10px 13px; font-size:14px; font-family:var(--font); outline:none; appearance:none; }
  select.rff-input { background-image:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%239E9B94' stroke-width='2'><polyline points='6 9 12 15 18 9'/></svg>"); background-repeat:no-repeat; background-position:right 12px center; padding-right:28px; }
  .rff-input:focus { border-color:var(--border2); background:var(--surface); box-shadow:0 0 0 3px var(--accent-bg); }
  .rff-input::placeholder { color:var(--text3); }
  @keyframes slideUp { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
  @keyframes slideInLeft { from{transform:translateX(-100%);opacity:0} to{transform:translateX(0);opacity:1} }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
  .slide-up      { animation:slideUp 0.22s cubic-bezier(0.34,1.56,0.64,1) both; }
  .fade-in       { animation:fadeIn 0.15s ease both; }
  .slide-in-left { animation:slideInLeft 0.24s cubic-bezier(0.34,1.2,0.64,1) both; }
  .ai-pulse      { animation:pulse 1.8s ease-in-out infinite; }
  .card-press { cursor:pointer; }
  .card-press:active { transform:scale(0.985); }
  @media (hover:hover) { .card-press:hover { background:var(--surface2) !important; } }
`;

function injectStyles() {
  if (document.getElementById("rff-styles")) return;
  const s = document.createElement("style");
  s.id = "rff-styles"; s.textContent = GLOBAL_CSS;
  document.head.appendChild(s);
}

// ── STORAGE ───────────────────────────────────────────────────────────────────
const DB = {
  get:  (k,fb) => { try { const v=localStorage.getItem(k); return v!==null?JSON.parse(v):fb; } catch { return fb; } },
  set:  (k,v)  => { try { localStorage.setItem(k,JSON.stringify(v)); } catch {} },
};
const ts = () => new Date().toISOString();

// ═══════════════════════════════════════════════════════════════════════════════
// ── AUTH SYSTEM ───────────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
const SYSTEM_USERS = [
  { id:"admin",   name:"Administrator", password:"admin321",   role:"admin",   avatar:"A" },
  { id:"manager", name:"Manager",       password:"manager321", role:"manager", avatar:"M" },
  { id:"user",    name:"User",          password:"user456",    role:"user",    avatar:"U" },
];

// Role permissions — what each role CAN do
const PERMS = {
  admin:   ["view","edit","create_machine","delete_machine","create_part","delete_part","run_qc","manage_operators","export","import","clear_data","manage_tolerances","manage_users"],
  manager: ["view","edit","create_part","delete_part","run_qc","manage_operators","export","manage_tolerances"],
  user:    ["view","update_status","run_qc"],
};
function can(user, perm) {
  if (!user) return false;
  return (PERMS[user.role] && PERMS[user.role].includes(perm)) || false;
}

// ── LOGIN SCREEN ──────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err,      setErr]      = useState("");
  const [show,     setShow]     = useState(false);

  const attempt = () => {
    const u = SYSTEM_USERS.find(u => u.id === username.toLowerCase().trim() && u.password === password);
    if (u) { setErr(""); onLogin(u); }
    else    { setErr("Invalid username or password"); }
  };

  return (
    <div style={{ minHeight:"100vh", background:"var(--bg)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:24, fontFamily:"var(--font)" }}>
      <div className="slide-up" style={{ width:"100%", maxWidth:360 }}>
        {/* Logo */}
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", fontSize:32, color:"var(--text)", letterSpacing:-1 }}>Forge</div>
          <div style={{ fontSize:12, color:"var(--text3)", fontWeight:500, marginTop:4 }}>Roll Forming Factory Framework</div>
        </div>

        {/* Card */}
        <div style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"var(--radius-lg)", padding:24, boxShadow:"var(--shadow-lg)" }}>
          <div style={{ fontSize:18, fontWeight:600, color:"var(--text)", marginBottom:20 }}>Sign In</div>
          <div style={{ marginBottom:14 }}>
            <label style={{ display:"block", fontSize:12, color:"var(--text2)", marginBottom:5, fontWeight:500 }}>Username</label>
            <input value={username} onChange={e=>setUsername(e.target.value)} onKeyDown={e=>e.key==="Enter"&&attempt()}
              placeholder="admin / manager / user" autoFocus autoCapitalize="none" autoCorrect="off"
              className="rff-input" style={{ letterSpacing:0.2 }} />
          </div>
          <div style={{ marginBottom:20 }}>
            <label style={{ display:"block", fontSize:12, color:"var(--text2)", marginBottom:5, fontWeight:500 }}>Password</label>
            <div style={{ position:"relative" }}>
              <input value={password} onChange={e=>setPassword(e.target.value)} onKeyDown={e=>e.key==="Enter"&&attempt()}
                type={show?"text":"password"} placeholder="Enter password"
                className="rff-input" style={{ paddingRight:42 }} />
              <button onClick={()=>setShow(s=>!s)} style={{ position:"absolute", right:12, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", color:"var(--text3)", padding:2 }}>
                <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round"><path d={show?"M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24":"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"}/>{!show&&<><line x1="1" y1="1" x2="23" y2="23"/></>}</svg>
              </button>
            </div>
          </div>
          {err && <div style={{ fontSize:12, color:"var(--red)", marginBottom:14, padding:"8px 12px", background:"var(--red-bg)", borderRadius:"var(--radius-sm)" }}>{err}</div>}
          <button onClick={attempt} style={{ width:"100%", background:"var(--accent)", color:"var(--bg)", border:"none", borderRadius:"var(--radius-md)", padding:"12px 0", fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"var(--font)", letterSpacing:0.2 }}>
            Sign In
          </button>
          <div style={{ marginTop:16, padding:"12px 14px", background:"var(--surface2)", borderRadius:"var(--radius-sm)", fontSize:11, color:"var(--text3)", lineHeight:1.7 }}>
            <strong style={{ color:"var(--text2)" }}>admin</strong> / admin321 · All rights<br/>
            <strong style={{ color:"var(--text2)" }}>manager</strong> / manager321 · Edit rights<br/>
            <strong style={{ color:"var(--text2)" }}>user</strong> / user456 · View + QC
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ── NVIDIA / LLAMA AI ENGINE ──────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
const NVIDIA_BASE = "https://integrate.api.nvidia.com/v1";
const NVIDIA_MODEL = "meta/llama-3.3-70b-instruct";
// Key stored in localStorage under "rff_nvidia_key"

async function callLlama(prompt, systemPrompt = "", apiKey = "") {
  if (!apiKey) throw new Error("No API key configured");
  const res = await fetch(`${NVIDIA_BASE}/chat/completions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: NVIDIA_MODEL,
      messages: [
        ...(systemPrompt ? [{ role: "system", content: systemPrompt }] : []),
        { role: "user", content: prompt }
      ],
      temperature: 0.5,
      max_tokens: 800,
    }),
  });
  if (!res.ok) { const e = await res.text(); throw new Error(`API error ${res.status}: ${e}`); }
  const data = await res.json();
  return (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || "No response";
}

const AI_SYSTEM = `You are a manufacturing assistant for a roll forming machine factory. You analyze production data and give concise, actionable insights. Always respond in under 200 words. Use bullet points. Be direct and specific to the factory context.`;

// ── AI PANEL ──────────────────────────────────────────────────────────────────
function AIPanel({ machines, parts, qcRecords, feedback, onClose }) {
  const [apiKey,    setApiKey]    = useState(() => { const saved=DB.get("rff_nvidia_key",""); if(!saved){ const k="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"; DB.set("rff_nvidia_key",k); return k; } return saved; });
  const [question,  setQuestion]  = useState("");
  const [response,  setResponse]  = useState("");
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState("");
  const [history,   setHistory]   = useState([]);
  const [keyVisible,setKeyVisible]= useState(false);
  const chatRef = useRef(null);

  const saveKey = () => { DB.set("rff_nvidia_key", apiKey); setKeyVisible(false); };

  const buildContext = () => {
    const active  = machines.filter(m=>m.status!=="Dispatch").length;
    const overdue = machines.filter(m=>m.status!=="Dispatch"&&new Date(m.targetDate)<new Date()).length;
    const qcFail  = parts.filter(p=>p.qcStatus==="Failed").length;
    const partsDone = parts.filter(p=>p.status==="Done").length;
    const openIss = feedback.filter(f=>f.status!=="Closed").length;
    return `Factory status: ${active} active machines, ${overdue} overdue, ${parts.length} parts total (${partsDone} done), ${qcFail} QC failures, ${openIss} open issues. QC pass rate: ${qcRecords.length?Math.round(qcRecords.filter(q=>q.passed).length/qcRecords.length*100):0}%. Machines: ${machines.map(m=>`${m.customer}(${m.status},due:${m.targetDate})`).join("; ")}.`;
  };

  const QUICK = [
    "Analyse current production status and list top 3 risks",
    "Estimate completion time for all active machines",
    "Which operator has the highest workload? Suggest rebalancing",
    "List all overdue tasks and suggest priority actions",
    "Summarise QC failures and root cause patterns",
  ];

  const ask = async (q = question) => {
    if (!q.trim()) return;
    const key = DB.get("rff_nvidia_key","");
    if (!key) { setError("Configure NVIDIA API key first"); return; }
    setLoading(true); setError(""); setResponse("");
    const prompt = `${buildContext()}\n\nQuestion: ${q}`;
    try {
      const ans = await callLlama(prompt, AI_SYSTEM, key);
      const entry = { q, a: ans, ts: new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"}) };
      setHistory(h=>[entry,...h.slice(0,9)]);
      setResponse(ans); setQuestion("");
    } catch(e) { setError(e.message); }
    setLoading(false);
    setTimeout(()=>{ chatRef.current && chatRef.current.scrollTo(0,0); },100);
  };

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%" }}>
      {/* API Key config */}
      {keyVisible ? (
        <div style={{ background:"var(--amber-bg)", borderRadius:"var(--radius-sm)", padding:12, marginBottom:14, border:"1px solid var(--amber-bg)" }}>
          <div style={{ fontSize:12, fontWeight:600, color:"var(--amber)", marginBottom:8 }}>⚡ NVIDIA API Key Required</div>
          <div style={{ fontSize:11, color:"var(--text3)", marginBottom:8 }}>Get free key at platform.openai.com → nvidia.com/nim</div>
          <div style={{ display:"flex", gap:8 }}>
            <input value={apiKey} onChange={e=>setApiKey(e.target.value)} placeholder="nvapi-xxxxxxxxxxxx"
              className="rff-input" style={{ flex:1, fontSize:12, fontFamily:"monospace" }} />
            <button onClick={saveKey} disabled={!apiKey.trim()} style={{ background:"var(--accent)", color:"var(--bg)", border:"none", borderRadius:"var(--radius-sm)", padding:"8px 14px", fontSize:12, fontWeight:700, cursor:"pointer", fontFamily:"var(--font)", opacity:!apiKey.trim()?0.4:1 }}>Save</button>
          </div>
        </div>
      ) : (
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
          <div style={{ fontSize:11, color:"var(--text3)" }}>Model: Llama 3.3 70B · NVIDIA NIM</div>
          <button onClick={()=>setKeyVisible(true)} style={{ fontSize:11, color:"var(--blue)", background:"none", border:"none", cursor:"pointer", fontFamily:"var(--font)" }}>Change Key</button>
        </div>
      )}

      {/* Quick prompts */}
      <div style={{ marginBottom:12 }}>
        <div style={{ fontSize:11, color:"var(--text3)", fontWeight:600, marginBottom:8, letterSpacing:0.5 }}>QUICK ANALYSIS</div>
        <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
          {QUICK.map((q,i)=>(
            <button key={i} onClick={()=>ask(q)} disabled={loading} style={{ textAlign:"left", background:"var(--surface2)", border:"1px solid var(--border)", borderRadius:"var(--radius-sm)", padding:"8px 12px", fontSize:12, color:"var(--text2)", cursor:loading?"not-allowed":"pointer", fontFamily:"var(--font)", display:"flex", alignItems:"center", gap:8, opacity:loading?0.5:1 }}>
              <span style={{ fontSize:14 }}>⚡</span>{q}
            </button>
          ))}
        </div>
      </div>

      {/* Response */}
      <div ref={chatRef} style={{ flex:1, overflowY:"auto", marginBottom:12 }}>
        {loading && (
          <div style={{ padding:"16px 0", textAlign:"center" }}>
            <div className="ai-pulse" style={{ fontSize:13, color:"var(--text3)" }}>⚡ Llama 3.3 70B is thinking...</div>
          </div>
        )}
        {error && <div style={{ fontSize:12, color:"var(--red)", padding:"10px 12px", background:"var(--red-bg)", borderRadius:"var(--radius-sm)", marginBottom:10 }}>Error: {error}</div>}
        {history.map((h,i)=>(
          <div key={i} style={{ marginBottom:14 }}>
            <div style={{ fontSize:12, color:"var(--text3)", marginBottom:4, display:"flex", justifyContent:"space-between" }}>
              <span style={{ fontWeight:600 }}>You</span><span>{h.ts}</span>
            </div>
            <div style={{ fontSize:13, color:"var(--text2)", marginBottom:8, padding:"8px 12px", background:"var(--surface2)", borderRadius:"var(--radius-sm)" }}>{h.q}</div>
            <div style={{ fontSize:11, color:"var(--text3)", marginBottom:4, fontWeight:600 }}>⚡ Llama 3.3 70B</div>
            <div style={{ fontSize:13, color:"var(--text)", lineHeight:1.7, whiteSpace:"pre-wrap", padding:"10px 12px", background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"var(--radius-md)" }}>{h.a}</div>
          </div>
        ))}
        {!loading && !history.length && !error && (
          <div style={{ textAlign:"center", padding:"24px 0", color:"var(--text3)" }}>
            <div style={{ fontSize:28, marginBottom:8 }}>⚡</div>
            <div style={{ fontSize:13 }}>Ask the AI to analyse production, estimate timelines, or suggest optimisations.</div>
          </div>
        )}
      </div>

      {/* Input */}
      <div style={{ display:"flex", gap:8, borderTop:"1px solid var(--border)", paddingTop:12 }}>
        <input value={question} onChange={e=>setQuestion(e.target.value)} onKeyDown={e=>e.key==="Enter"&&!loading&&ask()}
          placeholder="Ask about production, delays, QC..." disabled={loading}
          className="rff-input" style={{ flex:1 }} />
        <button onClick={()=>ask()} disabled={loading||!question.trim()} style={{ background:"var(--accent)", color:"var(--bg)", border:"none", borderRadius:"var(--radius-sm)", padding:"10px 14px", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"var(--font)", opacity:loading||!question.trim()?0.4:1 }}>
          Send
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ── OPERATOR MANAGEMENT ───────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
const OPERATOR_TEAM_TYPES = [
  { id:"M", label:"Machinist",   color:"var(--amber)", desc:"CNC, turning, grinding, milling" },
  { id:"A", label:"Assembly",    color:"var(--violet)", desc:"Frame, roll stations, drive system" },
  { id:"I", label:"Inspector/QC",color:"var(--green)", desc:"Quality inspection, measurements" },
];

function OperatorManager({ operators, setOperators, currentUser }) {
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ id:"", name:"", team:"M", role:"", skills:"" });
  const f = v => setForm(p=>({...p,...v}));
  const canEdit = can(currentUser,"manage_operators");

  const add = () => {
    if (!form.id || !form.name || !form.role) return;
    const op = {
      id: form.id.toUpperCase().replace(/\s/g,""),
      name: form.name, team: form.team === "M" ? "Machining" : form.team === "I" ? "QC" : "Assembly",
      role: form.role, teamType: form.team,
      skills: form.skills.split(",").map(s=>s.trim()).filter(Boolean),
    };
    const u = [...operators, op]; setOperators(u); DB.set("rff_operators",u); setShowAdd(false);
    setForm({ id:"", name:"", team:"M", role:"", skills:"" });
  };

  const remove = (id) => {
    if (!window.confirm(`Remove operator ${id}?`)) return;
    const u = operators.filter(o=>o.id!==id); setOperators(u); DB.set("rff_operators",u);
  };

  const grouped = OPERATOR_TEAM_TYPES.map(tt => ({
    ...tt, ops: operators.filter(o => o.teamType === tt.id || (tt.id==="M"&&o.team==="Machining"&&!o.teamType) || (tt.id==="A"&&o.team==="Assembly"&&!o.teamType) || (tt.id==="I"&&o.team==="QC"&&!o.teamType))
  }));

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
        <div style={{ fontSize:13, color:"var(--text3)" }}>{operators.length} operators configured</div>
        {canEdit && <Btn onClick={()=>setShowAdd(true)} variant="primary" size="sm" iconLeft="plus">Add Operator</Btn>}
      </div>

      {grouped.map(g => g.ops.length > 0 && (
        <div key={g.id} style={{ marginBottom:20 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
            <div style={{ width:8, height:8, borderRadius:"50%", background:g.color }} />
            <span style={{ fontSize:12, fontWeight:600, color:"var(--text2)", letterSpacing:0.3 }}>{g.label.toUpperCase()}</span>
            <span style={{ fontSize:11, color:"var(--text3)" }}>({g.id})</span>
          </div>
          <div style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"var(--radius-md)", overflow:"hidden", boxShadow:"var(--shadow-sm)" }}>
            {g.ops.map((op,i) => (
              <div key={op.id} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 16px", borderTop:i>0?"1px solid var(--border)":"none" }}>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ width:36, height:36, borderRadius:"50%", background:"var(--surface3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"var(--text2)", flexShrink:0 }}>
                    {op.name.split(" ").map(w=>w[0]).join("").slice(0,2)}
                  </div>
                  <div>
                    <div style={{ fontSize:14, fontWeight:500, color:"var(--text)" }}>{op.name}</div>
                    <div style={{ fontSize:11, color:"var(--text3)" }}>{op.id} · {op.role}</div>
                    {op.skills && op.skills.length>0 && <div style={{ fontSize:10, color:"var(--text3)", marginTop:2 }}>{op.skills.join(" · ")}</div>}
                  </div>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <span style={{ fontSize:11, fontWeight:700, color:g.color, background:g.id==="M"?"var(--amber-bg)":g.id==="A"?"var(--violet-bg)":"var(--green-bg)", padding:"3px 9px", borderRadius:99 }}>{g.id}</span>
                  {canEdit && (
                    <button onClick={()=>remove(op.id)} style={{ width:28, height:28, borderRadius:8, background:"var(--red-bg)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", color:"var(--red)" }}>
                      <Icon name="trash" size={13} color="currentColor" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {!canEdit && <div style={{ fontSize:12, color:"var(--text3)", textAlign:"center", padding:"8px 0", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}><Icon name="lock" size={13} color="var(--text3)" />Manager+ required to modify operators</div>}

      {showAdd && (
        <Modal title="Add Operator" onClose={()=>setShowAdd(false)}>
          <Field label="Operator ID (e.g. M4, A3, I1)"><Inp value={form.id} onChange={v=>f({id:v})} placeholder="M4" /></Field>
          <Field label="Full Name"><Inp value={form.name} onChange={v=>f({name:v})} placeholder="e.g. Sunil K." /></Field>
          <Field label="Team Type">
            <Sel value={form.team} onChange={v=>f({team:v})} options={OPERATOR_TEAM_TYPES.map(t=>({value:t.id,label:`${t.id} — ${t.label}`}))} />
          </Field>
          <Field label="Role / Specialisation"><Inp value={form.role} onChange={v=>f({role:v})} placeholder="e.g. Shafts, Profile Rollers" /></Field>
          <Field label="Skills (comma-separated)" hint="e.g. Turning, Grinding, CNC"><Inp value={form.skills} onChange={v=>f({skills:v})} placeholder="Turning, Grinding" /></Field>
          <div style={{ display:"flex", gap:8, marginTop:4 }}>
            <Btn onClick={()=>setShowAdd(false)} variant="secondary" full>Cancel</Btn>
            <Btn onClick={add} variant="primary" full disabled={!form.id||!form.name||!form.role}>Add Operator</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ── PROJECT PANEL (fast create + admin-only delete) ───────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
function ProjectPanel({ machines, setMachines, parts, setParts, qcRecords, setQcRecords, currentUser, onNavigate }) {
  const [showNew, setShowNew] = useState(false);
  const [form, setForm] = useState({ type:"", customer:"", startDate:new Date().toISOString().slice(0,10), targetDate:"", notes:"" });
  const f = v => setForm(p=>({...p,...v}));
  const [search, setSearch] = useState("");
  const canCreate = can(currentUser,"create_machine");
  const canDelete = can(currentUser,"delete_machine");

  function genId() { const yr=new Date().getFullYear(); const nums=machines.filter(m=>m.id.startsWith(`RFM-${yr}`)).map(m=>parseInt(m.id.split("-")[2])||0); return `RFM-${yr}-${(Math.max(0,...nums)+1).toString().padStart(3,"0")}`; }

  const create = () => {
    if (!form.type||!form.customer||!form.targetDate) return;
    const m = { ...form, id:genId(), status:"Design", createdAt:ts(), updatedAt:ts(), updatedBy:currentUser.id, createdBy:currentUser.id };
    const u = [m,...machines]; setMachines(u); DB.set("rff_machines",u);
    setShowNew(false); setForm({ type:"", customer:"", startDate:new Date().toISOString().slice(0,10), targetDate:"", notes:"" });
  };

  const deleteProject = (machineId) => {
    if (!window.confirm(`DELETE project ${machineId} and all its parts? This cannot be undone.`)) return;
    const um = machines.filter(m=>m.id!==machineId); setMachines(um); DB.set("rff_machines",um);
    const up = parts.filter(p=>p.machineId!==machineId); setParts(up); DB.set("rff_parts",up);
    const uq = qcRecords.filter(q=>{ const part=parts.find(p=>p.id===q.partId); return !part||part.machineId!==machineId; }); setQcRecords(uq); DB.set("rff_qcrecords",uq);
  };

  const filtered = machines.filter(m => !search || m.customer.toLowerCase().includes(search.toLowerCase()) || m.id.toLowerCase().includes(search.toLowerCase()) || m.type.toLowerCase().includes(search.toLowerCase()));

  const STATUS_COLORS = { Design:"var(--blue)", Machining:"var(--amber)", Assembly:"var(--violet)", Testing:"var(--cyan)", Dispatch:"var(--green)" };

  return (
    <div>
      <div style={{ display:"flex", gap:8, marginBottom:14, alignItems:"center" }}>
        <div style={{ flex:1 }}><Inp value={search} onChange={setSearch} placeholder="Search projects..." /></div>
        {canCreate && <Btn onClick={()=>setShowNew(true)} variant="primary" size="sm" iconLeft="plus">New Project</Btn>}
      </div>

      {/* Stats bar */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:6, marginBottom:18 }}>
        {["Design","Machining","Assembly","Testing","Dispatch"].map(s=>{
          const count = machines.filter(m=>m.status===s).length;
          return (
            <div key={s} style={{ textAlign:"center", padding:"10px 4px", background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"var(--radius-md)", boxShadow:"var(--shadow-sm)" }}>
              <div style={{ fontSize:20, fontWeight:700, color:STATUS_COLORS[s] }}>{count}</div>
              <div style={{ fontSize:9, color:"var(--text3)", fontWeight:600, letterSpacing:0.3, marginTop:2 }}>{s.slice(0,4).toUpperCase()}</div>
            </div>
          );
        })}
      </div>

      {filtered.map(m => {
        const mp = parts.filter(p=>p.machineId===m.id);
        const dn = mp.filter(p=>p.status==="Done").length;
        const ov = m.status!=="Dispatch" && new Date(m.targetDate)<new Date();
        const pct = {Design:5,Machining:30,Assembly:75,Testing:92,Dispatch:100}[m.status]||0;
        return (
          <div key={m.id} style={{ background:"var(--surface)", border:"1px solid "+String(ov?"var(--red-bg)":"var(--border)"), borderRadius:"var(--radius-md)", padding:"14px 16px", marginBottom:8, boxShadow:"var(--shadow-sm)" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
              <div style={{ flex:1, minWidth:0, paddingRight:10, cursor:"pointer" }} onClick={()=>onNavigate&&onNavigate("machines",m.id)}>
                <div style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", fontSize:17, color:"var(--text)", marginBottom:2 }}>{m.customer}</div>
                <div style={{ fontSize:11, color:"var(--text3)", fontFamily:"monospace" }}>{m.id}</div>
                <div style={{ fontSize:12, color:"var(--text3)", marginTop:4 }}>{m.type} · Due {m.targetDate}{ov&&<span style={{ color:"var(--red)", fontWeight:600 }}> · Overdue</span>}</div>
              </div>
              <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:6 }}>
                <span style={{ fontSize:12, fontWeight:700, color:STATUS_COLORS[m.status], background:m.status==="Machining"?"var(--amber-bg)":m.status==="Assembly"?"var(--violet-bg)":m.status==="Testing"?"var(--cyan-bg)":m.status==="Dispatch"?"var(--green-bg)":"var(--blue-bg)", padding:"4px 10px", borderRadius:99 }}>{m.status}</span>
                {canDelete && (
                  <button onClick={()=>deleteProject(m.id)} style={{ padding:"4px 8px", borderRadius:7, background:"var(--red-bg)", border:"none", cursor:"pointer", display:"flex", alignItems:"center", gap:4, color:"var(--red)", fontSize:11, fontWeight:600, fontFamily:"var(--font)" }}>
                    <Icon name="trash" size={12} color="currentColor" />Delete
                  </button>
                )}
              </div>
            </div>
            <div style={{ background:"var(--surface3)", borderRadius:99, height:4, overflow:"hidden", marginBottom:4 }}>
              <div style={{ width:String(pct)+"%", height:"100%", background:STATUS_COLORS[m.status], borderRadius:99, transition:"width 0.4s" }} />
            </div>
            <div style={{ fontSize:11, color:"var(--text3)" }}>{dn}/{mp.length} parts done · {pct}%</div>
          </div>
        );
      })}
      {filtered.length===0 && <div style={{ textAlign:"center", color:"var(--text3)", padding:"40px 0" }}>No projects found</div>}
      {!canDelete && !canCreate && <div style={{ fontSize:12, color:"var(--text3)", textAlign:"center", padding:"8px 0", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}><Icon name="lock" size={13} color="var(--text3)" />Admin required to create or delete projects</div>}

      {showNew && (
        <Modal title="New Project" onClose={()=>setShowNew(false)}>
          <Field label="Machine Type">
            <Sel value={form.type} onChange={v=>f({type:v})} options={["Cable Tray","Strut Channel","Custom"].map(t=>({value:t,label:t}))} placeholder="Select type" />
          </Field>
          <Field label="Customer Name"><Inp value={form.customer} onChange={v=>f({customer:v})} placeholder="Customer or project name" /></Field>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            <Field label="Start Date"><Inp type="date" value={form.startDate} onChange={v=>f({startDate:v})} /></Field>
            <Field label="Target Dispatch"><Inp type="date" value={form.targetDate} onChange={v=>f({targetDate:v})} /></Field>
          </div>
          <Field label="Notes (optional)"><Inp value={form.notes} onChange={v=>f({notes:v})} placeholder="Any project notes..." /></Field>
          <div style={{ display:"flex", gap:8, marginTop:4 }}>
            <Btn onClick={()=>setShowNew(false)} variant="secondary" full>Cancel</Btn>
            <Btn onClick={create} variant="primary" full disabled={!form.type||!form.customer||!form.targetDate}>Create Project</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── MONOCHROME SVG ICON SYSTEM ────────────────────────────────────────────────
const Icon = ({ name, size=18, color="currentColor", style={} }) => {
  const p = {
    home:      <><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1V9.5z"/><path d="M9 21V12h6v9" fill="none"/></>,
    work:      <><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></>,
    machine:   <><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></>,
    list:      <><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/></>,
    check:     <><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/></>,
    target:    <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>,
    ruler:     <><path d="M2 20l18-18M9 3l12 12M3 9l12 12"/></>,
    alert:     <><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
    chart:     <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><rect x="2" y="20" width="20" height="1"/></>,
    save:      <><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></>,
    qr:        <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="5" y="5" width="3" height="3"/><rect x="16" y="5" width="3" height="3"/><rect x="5" y="16" width="3" height="3"/><path d="M14 14h3v3M17 14v3h3M14 17h3M14 20h3"/></>,
    scan:      <><path d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/></>,
    sun:       <><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></>,
    moon:      <><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></>,
    close:     <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    chevron_r: <><polyline points="9 18 15 12 9 6"/></>,
    chevron_l: <><polyline points="15 18 9 12 15 6"/></>,
    plus:      <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    lock:      <><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></>,
    ok:        <><polyline points="20 6 9 17 4 12"/></>,
    reject:    <><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></>,
    user:      <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    users:     <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></>,
    download:  <><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>,
    upload:    <><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></>,
    trash:     <><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></>,
    menu:      <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>,
    lightning: <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></>,
    settings:  <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></>,
    logout:    <><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
    flow:      <><path d="M5 3a2 2 0 00-2 2v4a2 2 0 002 2h4a2 2 0 002-2V5a2 2 0 00-2-2H5z"/><path d="M15 13a2 2 0 00-2 2v4a2 2 0 002 2h4a2 2 0 002-2v-4a2 2 0 00-2-2h-4z"/><path d="M9 9v1a3 3 0 003 3h1"/></>,
    station:   <><rect x="2" y="3" width="6" height="4" rx="1"/><rect x="16" y="3" width="6" height="4" rx="1"/><rect x="9" y="10" width="6" height="4" rx="1"/><path d="M5 7v4h14V7M12 14v3"/></>,
    warn:      <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>,
    board:     <><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></>,
    play:      <><polygon points="5 3 19 12 5 21 5 3"/></>,
    done_all:  <><path d="M2 12l5 5L22 4M7 12l5 5"/></>,
    print:     <><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></>,
    copy:      <><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></>,
    arrow_r:   <><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></>,
    refresh:   <><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></>,
    project:   <><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0, ...style }}>
      {p[name]||<circle cx="12" cy="12" r="4"/>}
    </svg>
  );
};

// ── CONSTANTS (dynamic operators loaded from storage) ─────────────────────────
const DEFAULT_OPERATORS = [
  { id:"M1", name:"Ramesh K.",  team:"Machining", role:"Shafts",        teamType:"M", skills:["Turning","Grinding"]   },
  { id:"M2", name:"Suresh P.",  team:"Machining", role:"Rollers",       teamType:"M", skills:["Grinding","Boring"]    },
  { id:"M3", name:"Dinesh V.",  team:"Machining", role:"Plates",        teamType:"M", skills:["Milling","Fabrication"]},
  { id:"A1", name:"Ankit S.",   team:"Assembly",  role:"Frame",         teamType:"A", skills:["Welding"]              },
  { id:"A2", name:"Vijay R.",   team:"Assembly",  role:"Roll Stations", teamType:"A", skills:["Assembly","Alignment"] },
  { id:"A3", name:"Mahesh T.",  team:"Assembly",  role:"Drive System",  teamType:"A", skills:["Assembly"]             },
  { id:"A4", name:"Prakash N.", team:"Assembly",  role:"Testing",       teamType:"A", skills:["Testing"]              },
  { id:"I1", name:"Ravi S.",    team:"QC",        role:"QC Inspector",  teamType:"I", skills:["Measurement","Quality"]},
];
const MACHINE_TYPES    = ["Cable Tray","Strut Channel","Custom"];
const PROCESSES        = ["Turning","Milling","Grinding","Boring","Fabrication","Heat Treatment","Welding"];
const MACHINE_STAGES   = ["Design","Machining","Assembly","Testing","Dispatch"];
const PART_STATUSES    = ["Pending","In Progress","Done"];
const PART_FLOW_STAGES = ["Machining","Machining QC","Assembly","Assembly QC","Done"];
const QC_PARAMS = {
  Machining:["Diameter","Runout","Surface Ra","Length","Bore","Thread Pitch","Hardness HRC"],
  Assembly: ["Shaft Alignment","Bearing Fit","Gear Mesh","Axial Play","Rotation","Torque"],
  Profile:  ["Width","Height","Flange Width","Bend Angle","Twist","Bow","Camber","Wall Thickness"],
  Final:    ["Profile Width","Profile Height","Speed","Noise Level","Vibration","Roll Force"],
};
const PROFILE_BANDS = {
  Width:{min:-0.5,max:0.5,unit:"mm"},Height:{min:-0.3,max:0.3,unit:"mm"},
  "Flange Width":{min:-0.5,max:0.5,unit:"mm"},"Bend Angle":{min:-0.5,max:0.5,unit:"deg"},
  Twist:{min:0,max:2.0,unit:"mm/m"},Bow:{min:0,max:3.0,unit:"mm/m"},
  Camber:{min:0,max:2.0,unit:"mm/m"},"Wall Thickness":{min:-0.05,max:0.05,unit:"mm"},
};

// ── SEED DATA ─────────────────────────────────────────────────────────────────
const SEED_TOLERANCES = [
  {id:"T001",partType:"Shaft",       feature:"OD Ø50",      standard:"g6",      min:-0.025,max:-0.009,process:"Grinding",     baseSize:50, toleranceClass:"clearance"},
  {id:"T002",partType:"Shaft",       feature:"OD Ø40",      standard:"g6",      min:-0.025,max:-0.009,process:"Grinding",     baseSize:40, toleranceClass:"clearance"},
  {id:"T003",partType:"Shaft",       feature:"Runout",       standard:"GD&T",    min:0,     max:0.020, process:"Grinding",     baseSize:0,  toleranceClass:"geometric"},
  {id:"T004",partType:"Housing Bore",feature:"Bore Ø50",     standard:"H7",      min:0,     max:0.025, process:"Boring",       baseSize:50, toleranceClass:"transition"},
  {id:"T005",partType:"Housing Bore",feature:"Bore Ø40",     standard:"H7",      min:0,     max:0.020, process:"Boring",       baseSize:40, toleranceClass:"transition"},
  {id:"T006",partType:"Roller",      feature:"Profile OD",   standard:"±0.02",   min:-0.02, max:0.02,  process:"Grinding",     baseSize:0,  toleranceClass:"symmetric"},
  {id:"T007",partType:"Roller",      feature:"Bore H7",      standard:"H7",      min:0,     max:0.021, process:"Boring",       baseSize:40, toleranceClass:"transition"},
  {id:"T008",partType:"Frame",       feature:"Hole Dia",     standard:"General", min:-0.2,  max:0.2,   process:"Fabrication",  baseSize:0,  toleranceClass:"general"},
  {id:"T009",partType:"Frame",       feature:"Length",       standard:"General", min:-0.5,  max:0.5,   process:"Fabrication",  baseSize:0,  toleranceClass:"general"},
  {id:"T010",partType:"Plate",       feature:"Flatness",     standard:"General", min:0,     max:0.1,   process:"Milling",      baseSize:0,  toleranceClass:"form"},
  {id:"T011",partType:"Shaft",       feature:"Surface Ra",   standard:"Ra0.8",   min:0,     max:0.8,   process:"Grinding",     baseSize:0,  toleranceClass:"surface"},
  {id:"T012",partType:"Roller",      feature:"Hardness HRC", standard:"55-60HRC",min:55,    max:60,    process:"Heat Treatment",baseSize:0, toleranceClass:"material"},
];
const SEED_MACHINES = [
  {id:"RFM-2025-001",type:"Cable Tray",   customer:"Al-Rashid Infra",     startDate:"2025-01-10",targetDate:"2025-02-15",status:"Assembly", createdAt:ts(),updatedAt:ts(),updatedBy:"admin"},
  {id:"RFM-2025-002",type:"Strut Channel",customer:"Rajasthan Steel Works",startDate:"2025-01-20",targetDate:"2025-03-01",status:"Machining",createdAt:ts(),updatedAt:ts(),updatedBy:"admin"},
  {id:"RFM-2025-003",type:"Custom",       customer:"Gulf Cables LLC",      startDate:"2025-02-01",targetDate:"2025-03-20",status:"Design",   createdAt:ts(),updatedAt:ts(),updatedBy:"admin"},
];
const SEED_PARTS = [
  {id:"RFM-001-SHAFT-Ø50-REV-A",  machineId:"RFM-2025-001",name:"Main Drive Shaft", qty:1,process:"Grinding",  assignedTo:"M1",toleranceId:"T001",status:"Done",       flowStage:"Done",     qcStatus:"Passed",priority:"High",  machiningQcPassed:true, assemblyQcPassed:true, createdBy:"admin",updatedBy:"M1",createdAt:ts(),updatedAt:ts()},
  {id:"RFM-001-ROLLER-Ø120-REV-A",machineId:"RFM-2025-001",name:"Profile Roller #1",qty:8,process:"Grinding",  assignedTo:"M2",toleranceId:"T006",status:"Done",       flowStage:"Done",     qcStatus:"Passed",priority:"High",  machiningQcPassed:true, assemblyQcPassed:true, createdBy:"admin",updatedBy:"M2",createdAt:ts(),updatedAt:ts()},
  {id:"RFM-001-PLATE-BASE-REV-A", machineId:"RFM-2025-001",name:"Base Plate",        qty:2,process:"Milling",   assignedTo:"M3",toleranceId:"T010",status:"In Progress",flowStage:"Machining",qcStatus:"Pending",priority:"Medium",machiningQcPassed:false,assemblyQcPassed:false,createdBy:"admin",updatedBy:"M3",createdAt:ts(),updatedAt:ts()},
  {id:"RFM-002-SHAFT-Ø40-REV-A",  machineId:"RFM-2025-002",name:"Idle Shaft",        qty:4,process:"Turning",   assignedTo:"M1",toleranceId:"T002",status:"In Progress",flowStage:"Machining",qcStatus:"Pending",priority:"High",  machiningQcPassed:false,assemblyQcPassed:false,createdBy:"admin",updatedBy:"M1",createdAt:ts(),updatedAt:ts()},
  {id:"RFM-002-HOUSING-Ø50-REV-A",machineId:"RFM-2025-002",name:"Bearing Housing",   qty:8,process:"Boring",    assignedTo:"M3",toleranceId:"T004",status:"Pending",    flowStage:"Machining",qcStatus:"Pending",priority:"Medium",machiningQcPassed:false,assemblyQcPassed:false,createdBy:"admin",updatedBy:"M3",createdAt:ts(),updatedAt:ts()},
];
const SEED_QC = [
  {id:"QC-001",partId:"RFM-001-SHAFT-Ø50-REV-A",  level:"Machining",inspector:"I1",date:"2025-01-18",passed:true, checks:[{param:"Diameter",  target:50, actual:49.991,toleranceId:"T001",deviation:-0.009,result:"OK"},{param:"Runout",target:0,actual:0.012,toleranceId:"T003",deviation:0.012,result:"OK"}]},
  {id:"QC-002",partId:"RFM-001-ROLLER-Ø120-REV-A",level:"Machining",inspector:"I1",date:"2025-01-20",passed:true, checks:[{param:"Profile OD",target:120,actual:120.015,toleranceId:"T006",deviation:0.015,result:"OK"},{param:"Bore",target:40,actual:40.018,toleranceId:"T007",deviation:0.018,result:"OK"}]},
];
const SEED_ROLL_STATIONS = [
  {id:"RS-001-01",machineId:"RFM-2025-001",stationNo:1,rollerSet:"RS-SET-A",shaftId:"RFM-001-SHAFT-Ø50-REV-A",alignmentStatus:"OK",    gapSetting:1.5,profileQcPassed:true, notes:""},
  {id:"RS-001-02",machineId:"RFM-2025-001",stationNo:2,rollerSet:"RS-SET-B",shaftId:"RFM-001-SHAFT-Ø50-REV-A",alignmentStatus:"Adjust",gapSetting:1.5,profileQcPassed:false,notes:"Slight misalignment"},
];

// ── ENGINE FUNCTIONS ──────────────────────────────────────────────────────────
function evalQCCheck(target,actual,toleranceId,tolerances){const a=(actual===""||actual==null)?null:parseFloat(actual);const tg=parseFloat(target);if(a===null||isNaN(a)||isNaN(tg))return{deviation:null,result:""};const deviation=parseFloat((a-tg).toFixed(4));const tol=tolerances.find(x=>x.id===toleranceId);if(!tol)return{deviation,result:"OK"};return{deviation,result:(deviation>=tol.min&&deviation<=tol.max)?"OK":"REJECT"};}
function evalProfileCheck(param,target,actual){const a=(actual===""||actual==null)?null:parseFloat(actual);const tg=parseFloat(target);if(a===null||isNaN(a))return{deviation:null,result:""};const deviation=parseFloat((a-tg).toFixed(4));const band=PROFILE_BANDS[param];if(!band)return{deviation,result:"OK"};return{deviation,result:(deviation>=band.min&&deviation<=band.max)?"OK":"REJECT"};}
function canMarkDone(partId,qcRecords){const r=qcRecords.filter(q=>q.partId===partId);return r.length>0&&r.every(q=>q.passed);}
function canAdvanceMachine(machineId,parts,qcRecords,currentStage){const mp=parts.filter(p=>p.machineId===machineId);if(mp.length===0)return false;if(currentStage==="Machining")return mp.every(p=>p.machiningQcPassed===true&&p.status!=="Pending");return mp.every(p=>p.status==="Done"&&p.qcStatus==="Passed");}
function calcPriority(targetDate,qcFailCount=0,isBlocking=false){const days=targetDate?Math.ceil((new Date(targetDate)-new Date())/86400000):999;let s=0;if(days<0)s+=100;else if(days<=3)s+=80;else if(days<=7)s+=50;else if(days<=14)s+=20;s+=qcFailCount*30;if(isBlocking)s+=40;return s>=80?"High":s>=30?"Medium":"Low";}
function smartPriority(d){return calcPriority(d,0,false);}
function operatorLoad(opId,parts){return parts.reduce((s,p)=>{if(p.assignedTo!==opId)return s;if(p.status==="Done")return s;if(p.qcStatus==="Failed")return s+3;if(p.status==="In Progress")return s+2;return s+1;},0);}
function suggestOperator(process,parts,operators){
  const pool=["Fabrication","Welding"].includes(process)
    ?operators.filter(o=>o.team==="Assembly"||o.teamType==="A")
    :operators.filter(o=>o.team==="Machining"||o.teamType==="M");
  const first=pool[0]||operators[0];
  if(!first)return "";
  return pool.reduce((b,op)=>(operatorLoad(op.id,parts)<operatorLoad(b.id,parts)?op:b),first).id||"";
}
function buildAutoIssue(partId,qcRecord,parts,machines){const part=parts.find(p=>p.id===partId);const failedChecks=qcRecord.checks.filter(c=>c.result==="REJECT");const issueDesc=`QC FAIL — ${failedChecks.map(c=>`${c.param}: dev ${c.deviation>=0?"+":""}${c.deviation}`).join("; ")}`;return{id:`FB-AUTO-${Date.now()}`,date:new Date().toISOString().slice(0,10),machineId:(part && part.machineId)||"",partId,issue:issueDesc,rootCause:"",fix:"",severity:"High",status:"Open",source:"auto-qc"};}
function getProgress(s){return{Design:5,Machining:30,Assembly:75,Testing:92,Dispatch:100}[s]||0;}
function isOverdue(d){return d&&new Date(d)<new Date();}
function daysUntil(d){return Math.ceil((new Date(d)-new Date())/86400000);}
function genPartId(machineId,partType,name){const mid=machineId.split("-")[2]||"000";const t=(partType||"PART").replace(/\s/g,"").toUpperCase().slice(0,6);const n=(name||"X").replace(/[^A-Za-z0-9Ø]/g,"").toUpperCase().slice(0,6);return `RFM-${mid}-${t}-${n}-REV-A`;}
function fmtTime(iso){if(!iso)return"—";const d=new Date(iso);return d.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})+" · "+d.toLocaleDateString("en-IN",{day:"2-digit",month:"short"});}
function fmtDate(iso){if(!iso)return"—";return new Date(iso).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"2-digit"});}
function qrPayload(part){return JSON.stringify({type:"part",id:part.id,m:part.machineId});}
function qrPayloadMachine(m){return JSON.stringify({type:"machine",id:m.id});}
function parseQR(text){try{const d=JSON.parse(text);if(d.type)return{nav:d.type,id:d.id,machineId:d.m};}catch{}if(text&&text.startsWith("RFM-"))return{nav:"part",id:text};return null;}
function qrImageUrl(data,size=200){return `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(data)}&size=${size}x${size}&margin=4`;}
function buildQCReportHTML(machines,parts,qcRecords){const date=new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});const total=qcRecords.length,passed=qcRecords.filter(q=>q.passed).length;const rows=qcRecords.map(q=>{const part=parts.find(p=>p.id===q.partId)||{};const mach=machines.find(m=>m.id===part.machineId)||{};return`<div style="border:1px solid ${q.passed?"#d1fae5":"#fee2e2"};border-radius:8px;margin-bottom:10px;overflow:hidden"><div style="display:flex;justify-content:space-between;padding:9px 13px;background:${q.passed?"#f0fdf4":"#fff1f2"}"><div><b>${part.name||q.partId}</b><div style="font-size:11px;color:#666">${q.date} · ${q.inspector} · ${q.level}</div></div><b style="color:${q.passed?"#166534":"#C53030"}">${q.passed?"✓ PASS":"✗ FAIL"}</b></div><table style="width:100%;border-collapse:collapse">${q.checks.map(c=>`<tr><td style="padding:5px 12px;border-top:1px solid #f0f0f0">${c.param}</td><td>${c.target}</td><td>${c.actual}</td><td style="color:${c.result==="OK"?"#166534":"#C53030"};font-weight:600">${c.deviation>=0?"+":""}${c.deviation||""}</td></tr>`).join("")}</table></div>`;}).join("");return`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>QC Report</title><style>body{font-family:'DM Sans',system-ui,sans-serif;padding:20px;font-size:12px}button{padding:8px 16px;background:#1A1917;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:700;float:right}@media print{button{display:none}}</style></head><body><button onclick="window.print()">Print PDF</button><h1>QC Report — ${date}</h1><p>${total} records · ${Math.round(passed/total*100)||0}% pass rate</p>${rows}</body></html>`;}
function buildMachineReportHTML(machines,parts){const date=new Date().toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});const rows=machines.map(m=>{const mp=parts.filter(p=>p.machineId===m.id),dn=mp.filter(p=>p.status==="Done").length,qcF=mp.filter(p=>p.qcStatus==="Failed").length;return`<div style="border:1px solid #e5e7eb;border-radius:8px;margin-bottom:12px;padding:12px"><div style="display:flex;justify-content:space-between"><div><b>${m.customer}</b><div style="font-size:11px;color:#666">${m.id} · ${m.type} · Due ${m.targetDate}</div></div><b style="color:#1D4ED8">${m.status}</b></div><div style="margin-top:8px;font-size:11px;color:#666">${dn}/${mp.length} done${qcF>0?` · ${qcF} QC fail`:""}</div></div>`;}).join("");return`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Machine Report</title><style>body{font-family:'DM Sans',system-ui,sans-serif;padding:20px;font-size:13px}button{padding:8px 16px;background:#1A1917;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:700;float:right}@media print{button{display:none}}</style></head><body><button onclick="window.print()">Print PDF</button><h1>Machine Report — ${date}</h1>${rows}</body></html>`;}
function printReport(html){const w=window.open("","_blank","width=900,height=700");if(!w){alert("Allow popups");return;}w.document.write(html);w.document.close();}
function exportAllData(machines,parts,tolerances,qcRecords,feedback,rollStations){const blob=new Blob([JSON.stringify({version:"v7",exportedAt:new Date().toISOString(),machines,parts,tolerances,qcRecords,feedback,rollStations},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`rff-backup-${new Date().toISOString().slice(0,10)}.json`;a.click();URL.revokeObjectURL(url);}
function importDataFromJSON(text){try{const d=JSON.parse(text);if(!d.machines||!d.parts)throw new Error();return d;}catch{return null;}}

// ── DESIGN SYSTEM ─────────────────────────────────────────────────────────────
const STATUS_COLORS={Done:{color:"var(--green)",bg:"var(--green-bg)"},"In Progress":{color:"var(--amber)",bg:"var(--amber-bg)"},Pending:{color:"var(--text3)",bg:"var(--surface3)"},Design:{color:"var(--blue)",bg:"var(--blue-bg)"},Machining:{color:"var(--amber)",bg:"var(--amber-bg)"},Assembly:{color:"var(--violet)",bg:"var(--violet-bg)"},Testing:{color:"var(--cyan)",bg:"var(--cyan-bg)"},Dispatch:{color:"var(--green)",bg:"var(--green-bg)"},OK:{color:"var(--green)",bg:"var(--green-bg)"},REJECT:{color:"var(--red)",bg:"var(--red-bg)"},High:{color:"var(--red)",bg:"var(--red-bg)"},Medium:{color:"var(--amber)",bg:"var(--amber-bg)"},Low:{color:"var(--text3)",bg:"var(--surface3)"},Passed:{color:"var(--green)",bg:"var(--green-bg)"},Failed:{color:"var(--red)",bg:"var(--red-bg)"},Open:{color:"var(--amber)",bg:"var(--amber-bg)"},Closed:{color:"var(--text3)",bg:"var(--surface3)"},"Machining QC":{color:"var(--blue)",bg:"var(--blue-bg)"},"Assembly QC":{color:"var(--violet)",bg:"var(--violet-bg)"}};

function Chip({ label, dot }) {
  const s = STATUS_COLORS[label] || { color: "var(--text3)", bg: "var(--surface3)" };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: s.bg, color: s.color, fontSize: 11, fontWeight: 600, padding: "3px 9px", borderRadius: 99, whiteSpace: "nowrap", letterSpacing: 0.2 }}>
      {dot && <span style={{ width: 5, height: 5, borderRadius: "50%", background: s.color, flexShrink: 0 }} />}
      {label}
    </span>
  );
}

function Modal({ title, onClose, children, wide }) {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 300, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <div onClick={onClose} className="fade-in" style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)" }} />
      <div className="slide-up" style={{ position: "relative", width: "100%", maxWidth: wide ? 620 : 540, background: "var(--surface)", borderRadius: "var(--radius-lg) var(--radius-lg) 0 0", maxHeight: "92vh", overflowY: "auto", boxShadow: "var(--shadow-lg)" }}>
        <div style={{ position: "sticky", top: 0, background: "var(--surface)", borderBottom: "1px solid var(--border)", padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 10 }}>
          <span style={{ fontWeight: 600, fontSize: 15, color: "var(--text)" }}>{title}</span>
          <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 99, background: "var(--surface2)", border: "none", color: "var(--text2)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="close" size={15} />
          </button>
        </div>
        <div style={{ padding: "16px 16px 24px" }}>{children}</div>
      </div>
    </div>
  );
}

function Field({label,children,hint}){return (<div style={{marginBottom:14}}><label style={{display:"block",fontSize:12,color:"var(--text2)",marginBottom:5,fontWeight:500}}>{label}</label>{children}{hint&&<div style={{fontSize:11,color:"var(--text3)",marginTop:4}}>{hint}</div>}</div>);}

function Sel({value,onChange,options,placeholder}){
  return (
    <select value={value} onChange={e=>onChange(e.target.value)} className="rff-input" style={{appearance:"none",paddingRight:28}}>
      {placeholder&&<option value="">{placeholder}</option>}
      {options.map(o=>(
        <option key={o.value!=null?o.value:o} value={o.value!=null?o.value:o}>{o.label!=null?o.label:o}</option>
      ))}
    </select>
  );
}

function Inp({ value, onChange, placeholder, type = "text" }) {
  return (
    <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="rff-input" />
  );
}

const BCLR={primary:{bg:"var(--accent)",color:"var(--bg)"},secondary:{bg:"var(--surface2)",color:"var(--text)",border:"1px solid var(--border)"},danger:{bg:"var(--red-bg)",color:"var(--red)",border:"1px solid var(--red-bg)"},success:{bg:"var(--green-bg)",color:"var(--green)"},amber:{bg:"var(--amber-bg)",color:"var(--amber)"},blue:{bg:"var(--blue-bg)",color:"var(--blue)"},violet:{bg:"var(--violet-bg)",color:"var(--violet)"},ghost:{bg:"transparent",color:"var(--text2)",border:"1px solid var(--border)"}};
function Btn({ onClick, children, variant = "primary", size = "md", disabled, full, iconLeft, iconRight }) {
  const v = BCLR[variant] || BCLR.primary;
  const pad = size === "xs" ? "4px 10px" : size === "sm" ? "7px 13px" : "10px 16px";
  const fz  = size === "xs" ? 11 : size === "sm" ? 12 : 14;
  const br  = size === "xs" ? 7  : size === "sm" ? 9  : 10;
  const iSz = size === "xs" ? 12 : size === "sm" ? 14 : 16;
  return (
    <button onClick={onClick} disabled={disabled}
      style={{ ...v, border: v.border || "none", padding: pad, fontSize: fz, borderRadius: br, fontFamily: "var(--font)", fontWeight: 600, cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.4 : 1, width: full ? "100%" : "auto", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 6, letterSpacing: 0.1 }}>
      {iconLeft  && <Icon name={iconLeft}  size={iSz} color="currentColor" />}
      {children}
      {iconRight && <Icon name={iconRight} size={iSz} color="currentColor" />}
    </button>
  );
}

function Card({ children, onClick, overdue, warn, highlight, faded, flat, style = {} }) {
  const border = overdue ? "1px solid var(--red-bg)" : warn ? "1px solid var(--amber-bg)" : highlight ? "1px solid var(--blue-bg)" : "1px solid var(--border)";
  return (
    <div onClick={onClick} className={onClick ? "card-press" : ""} style={{ background: "var(--surface)", border, borderRadius: "var(--radius-md)", padding: "14px 16px", marginBottom: 8, boxShadow: flat ? "none" : "var(--shadow-sm)", opacity: faded ? 0.5 : 1, ...style }}>
      {children}
    </div>
  );
}

function ProgressBar({ pct, h = 5, color }) {
  const c = color || (pct >= 100 ? "var(--green)" : pct >= 75 ? "var(--violet)" : pct >= 30 ? "var(--amber)" : "var(--blue)");
  return (
    <div style={{ background: "var(--surface3)", borderRadius: 99, height: h, overflow: "hidden" }}>
      <div style={{ width:String(Math.min(pct,100))+"%", height: "100%", background: c, borderRadius: 99, transition: "width 0.4s" }} /></div>);}

function SectionLabel({ text, action }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, marginTop: 4 }}>
      <span style={{ fontSize: 11, color: "var(--text3)", fontWeight: 600, letterSpacing: 0.8, textTransform: "uppercase" }}>{text}</span>
      {action}
    </div>
  );
}

function LockBanner({ msg, type = "error" }) {
  const clr = type === "warn"
    ? { bg: "var(--amber-bg)", color: "var(--amber)", icon: "warn" }
    : { bg: "var(--red-bg)", color: "var(--red)", icon: "lock" };
  return (
    <div style={{ background: clr.bg, borderRadius: "var(--radius-sm)", padding: "9px 12px", fontSize: 12, color: clr.color, fontWeight: 500, marginBottom: 10, display: "flex", alignItems: "center", gap: 7 }}>
      <Icon name={clr.icon} size={14} color="currentColor" />
      {msg}
    </div>
  );
}

function TraceRow({ part }) {
  if (!part || !part.updatedBy) return null;
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginTop: 8, paddingTop: 8, borderTop: "1px solid var(--border)" }}>
      <Icon name="user" size={12} color="var(--text3)" />
      <span style={{ fontSize: 11, color: "var(--text3)" }}>By {part.createdBy} · {fmtDate(part.createdAt)}</span>
      <span style={{ fontSize: 11, color: "var(--text3)" }}>Upd {part.updatedBy} · {fmtTime(part.updatedAt)}</span>
      {part.qcStatus !== "Pending" && <Chip label={part.qcStatus} />}
    </div>
  );
}

function FlowStagePill({ flowStage }) {
  const MAP = { "Machining": { color: "var(--amber)", bg: "var(--amber-bg)" }, "Machining QC": { color: "var(--blue)", bg: "var(--blue-bg)" }, "Assembly": { color: "var(--violet)", bg: "var(--violet-bg)" }, "Assembly QC": { color: "var(--blue)", bg: "var(--blue-bg)" }, "Done": { color: "var(--green)", bg: "var(--green-bg)" } };
  const s = MAP[flowStage] || { color: "var(--text3)", bg: "var(--surface3)" };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: s.bg, color: s.color, fontSize: 11, fontWeight: 600, padding: "3px 9px", borderRadius: 99, whiteSpace: "nowrap" }}>
      <Icon name="flow" size={11} color="currentColor" />
      {flowStage}
    </span>
  );
}

function FlowBar({ flowStage }) {
  const idx = PART_FLOW_STAGES.indexOf(flowStage);
  const pct = Math.round((idx / (PART_FLOW_STAGES.length - 1)) * 100);
  return (
    <div style={{ marginBottom: 4 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
        {PART_FLOW_STAGES.map((s, i) => (
          <div key={s} style={{ textAlign: "center", flex: 1 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: i <= idx ? "var(--blue)" : "var(--surface3)", margin: "0 auto 3px", transition: "background 0.3s" }} />
            <div style={{ fontSize: 7, color: i <= idx ? "var(--blue)" : "var(--text3)", fontWeight: 600, letterSpacing: 0.2 }}>
              {s.split(" QC").join("QC")}
            </div>
          </div>
        ))}
      </div>
      <ProgressBar pct={pct} h={3} color="var(--blue)" />
    </div>
  );
}

function PriorityChip({ targetDate, qcFailCount = 0 }) {
  const p = calcPriority(targetDate, qcFailCount, false);
  const days = targetDate ? daysUntil(targetDate) : null;
  const dayLabel = days === null ? null : days < 0 ? (Math.abs(days) + "d late") : (days + "d");
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
      <Chip label={p} dot />
      {dayLabel !== null && <span style={{ fontSize: 11, color: "var(--text3)" }}>{dayLabel}</span>}
    </div>
  );
}

function LoadBar({ opId, parts }) {
  const load = operatorLoad(opId, parts);
  const pct = Math.min((load / 10) * 100, 100);
  const color = pct > 70 ? "var(--red)" : pct > 40 ? "var(--amber)" : "var(--green)";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ flex: 1, background: "var(--surface3)", borderRadius: 99, height: 3 }}>
        <div style={{ width: pct + "%", height: "100%", background: color, borderRadius: 99, transition: "width 0.4s" }} />
      </div>
      <span style={{ fontSize: 11, color, fontWeight: 600, minWidth: 20 }}>{load}</span>
    </div>
  );
}

// QR components
function QRCodeDisplay({data,size=160}){
  const[err,setErr]=useState(false);
  const url=qrImageUrl(data,size);
  if(err) return (<div style={{width:size,height:size,background:"var(--surface2)",borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,color:"var(--text3)",textAlign:"center",padding:12}}>QR available online</div>);
  return (<img src={url} width={size} height={size} onError={()=>setErr(true)} style={{borderRadius:12,display:"block",border:"1px solid var(--border)"}} alt="QR"/>);
}

function QRCodeModal({ item, type, onClose }) {
  const data = type === "part" ? qrPayload(item) : qrPayloadMachine(item);
  const name = type === "part" ? item.name : item.customer;
  return (
    <Modal title="QR Code" onClose={onClose}>
      <div style={{ textAlign: "center", paddingBottom: 8 }}>
        <div style={{ display: "inline-block", padding: 16, background: "var(--surface2)", borderRadius: 16, marginBottom: 14 }}>
          <QRCodeDisplay data={data} size={180} />
        </div>
        <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 20, color: "var(--text)", marginBottom: 4 }}>{name}</div>
        <div style={{ fontSize: 12, color: "var(--text3)", fontFamily: "monospace", marginBottom: 16 }}>{item.id}</div>
        <Btn onClick={() => { if (navigator.clipboard) navigator.clipboard.writeText(item.id); }} variant="secondary" size="sm" iconLeft="copy">Copy ID</Btn>
        <p style={{ fontSize: 11, color: "var(--text3)", marginTop: 12 }}>Scan to open job card</p>
      </div>
    </Modal>
  );
}

function QRScanner({ onScan, onClose }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(null);
  const [status,   setStatus]   = useState("init");
  const [errMsg,   setErrMsg]   = useState("");
  const [manualId, setManualId] = useState("");

  useEffect(() => { startCamera(); return () => stopCamera(); }, []);

  const stopCamera = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 640 }, height: { ideal: 480 } } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        if (typeof BarcodeDetector !== "undefined") {
          setStatus("scanning");
          const det = new BarcodeDetector({ formats: ["qr_code"] });
          const scan = async () => {
            if (!videoRef.current || videoRef.current.readyState < 2) { rafRef.current = requestAnimationFrame(scan); return; }
            try {
              const codes = await det.detect(videoRef.current);
              if (codes.length > 0) { stopCamera(); onScan(parseQR(codes[0].rawValue), codes[0].rawValue); return; }
            } catch(e) {}
            rafRef.current = requestAnimationFrame(scan);
          };
          rafRef.current = requestAnimationFrame(scan);
        } else {
          setStatus("manual");
        }
      }
    } catch(e) {
      setStatus("error");
      setErrMsg(e.name === "NotAllowedError" ? "Camera permission denied" : "Camera unavailable");
    }
  };

  const handleGo = () => { if (manualId.trim()) onScan(parseQR(manualId.trim()), manualId.trim()); };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 400, background: "#000", display: "flex", flexDirection: "column", fontFamily: "var(--font)" }}>
      <div style={{ background: "rgba(10,10,10,0.95)", padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Icon name="scan" size={16} color="#fff" />
          <span style={{ fontWeight: 600, fontSize: 14, color: "#fff" }}>Scan QR Code</span>
        </div>
        <button onClick={() => { stopCamera(); onClose(); }} style={{ width: 30, height: 30, borderRadius: 99, background: "rgba(255,255,255,0.1)", border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="close" size={15} color="#fff" />
        </button>
      </div>
      {(status === "init" || status === "scanning") && (
        <div style={{ flex: 1, position: "relative", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <video ref={videoRef} style={{ width: "100%", maxHeight: "calc(100vh - 200px)", objectFit: "cover" }} playsInline muted />
          <div style={{ position: "absolute", width: 220, height: 220, boxShadow: "0 0 0 9999px rgba(0,0,0,0.6)", borderRadius: 16, pointerEvents: "none" }}>
            <div style={{ position: "absolute", inset: 0, border: "2px solid rgba(255,255,255,0.8)", borderRadius: 16 }} />
            {[{top:0,left:0},{top:0,right:0},{bottom:0,left:0},{bottom:0,right:0}].map((pos, i) => (
              <div key={i} style={{ position: "absolute", width: 22, height: 22, borderTop: i < 2 ? "3px solid #fff" : "none", borderBottom: i >= 2 ? "3px solid #fff" : "none", borderLeft: i % 2 === 0 ? "3px solid #fff" : "none", borderRight: i % 2 === 1 ? "3px solid #fff" : "none", ...pos }} />
            ))}
            <div style={{ position: "absolute", top: "50%", left: 10, right: 10, height: 1, background: "rgba(255,255,255,0.4)", transform: "translateY(-50%)" }} />
          </div>
        </div>
      )}
      {(status === "error" || status === "manual") && (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, padding: 24 }}>
          <Icon name={status === "error" ? "reject" : "scan"} size={40} color="rgba(255,255,255,0.4)" />
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", textAlign: "center" }}>{status === "error" ? errMsg : "Enter Part ID below"}</div>
        </div>
      )}
      <div style={{ background: "rgba(10,10,10,0.97)", padding: "14px 16px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", fontWeight: 500, marginBottom: 8 }}>PART ID</div>
        <div style={{ display: "flex", gap: 8 }}>
          <input value={manualId} onChange={e => setManualId(e.target.value)} onKeyDown={e => e.key === "Enter" && handleGo()}
            placeholder="RFM-001-SHAFT-REV-A" autoFocus
            style={{ flex: 1, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", borderRadius: 10, padding: "10px 12px", fontSize: 13, outline: "none", fontFamily: "monospace" }} />
          <button onClick={handleGo} disabled={!manualId.trim()} style={{ background: "#fff", color: "#000", border: "none", borderRadius: 10, padding: "10px 16px", fontWeight: 700, fontSize: 14, cursor: "pointer", opacity: !manualId.trim() ? 0.4 : 1, fontFamily: "var(--font)" }}>Go</button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ── HAMBURGER SIDE DRAWER ─────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════
const NAV_GROUPS = [
  { label:"Production",  items:[{id:"dashboard",label:"Overview",icon:"home"},{id:"workboard",label:"My Work",icon:"work"},{id:"machines",label:"Machines",icon:"machine"},{id:"projects",label:"Projects",icon:"project"}] },
  { label:"Engineering", items:[{id:"bom",label:"Bill of Materials",icon:"list"},{id:"tolerance",label:"Tolerance Master",icon:"ruler"},{id:"stations",label:"Roll Stations",icon:"station"}] },
  { label:"Quality",     items:[{id:"qc",label:"QC Inspection",icon:"check"},{id:"issues",label:"Issues & Feedback",icon:"alert"}] },
  { label:"Management",  items:[{id:"operators",label:"Operators",icon:"users"},{id:"reports",label:"Reports",icon:"chart"},{id:"sync",label:"Data & Sync",icon:"save"}] },
];

function SideDrawer({ tab, setTab, onClose, currentUser, onLogout, openIss, qcFails, theme, setTheme, aiEnabled, setAiEnabled, offline }) {
  const allItems = NAV_GROUPS.flatMap(g=>g.items);
  return (
    <>
      {/* Backdrop */}
      <div className="fade-in" onClick={onClose} style={{ position:"fixed", inset:0, zIndex:200, background:"rgba(0,0,0,0.45)", backdropFilter:"blur(4px)" }} />
      {/* Drawer */}
      <div className="slide-in-left" style={{ position:"fixed", top:0, left:0, bottom:0, width:280, zIndex:201, background:"var(--surface)", borderRight:"1px solid var(--border)", display:"flex", flexDirection:"column", overflowY:"auto", boxShadow:"var(--shadow-lg)" }}>
        {/* User header */}
        <div style={{ padding:"20px 16px 14px", borderBottom:"1px solid var(--border)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:12 }}>
            <div style={{ width:40, height:40, borderRadius:"50%", background:"var(--surface3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, fontWeight:700, color:"var(--text2)" }}>
              {currentUser.avatar}
            </div>
            <div>
              <div style={{ fontSize:14, fontWeight:600, color:"var(--text)" }}>{currentUser.name}</div>
              <div style={{ fontSize:11, color:"var(--text3)", textTransform:"uppercase", letterSpacing:0.5 }}>{currentUser.role}</div>
            </div>
          </div>
          <div style={{ display:"flex", gap:6 }}>
            {/* Theme toggle */}
            <button onClick={()=>setTheme(t=>t==="dark"?"light":"dark")} style={{ flex:1, height:32, borderRadius:8, background:"var(--surface2)", border:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"center", gap:6, cursor:"pointer", fontSize:12, color:"var(--text2)", fontFamily:"var(--font)" }}>
              <Icon name={theme==="dark"?"sun":"moon"} size={14} color="currentColor" />
              {theme==="dark"?"Light":"Dark"}
            </button>
            {/* AI toggle */}
            <button onClick={()=>setAiEnabled(a=>!a)} style={{ flex:1, height:32, borderRadius:8, background:aiEnabled?"var(--amber-bg)":"var(--surface2)", border:"1px solid "+String(aiEnabled?"var(--amber-bg)":"var(--border)"), display:"flex", alignItems:"center", justifyContent:"center", gap:6, cursor:"pointer", fontSize:12, color:aiEnabled?"var(--amber)":"var(--text2)", fontFamily:"var(--font)" }}>
              <Icon name="lightning" size={14} color="currentColor" className={aiEnabled?"ai-pulse":""} />
              AI {aiEnabled?"ON":"OFF"}
            </button>
          </div>
        </div>

        {/* Navigation groups */}
        <div style={{ flex:1, padding:"10px 8px" }}>
          {NAV_GROUPS.map(g=>(
            <div key={g.label} style={{ marginBottom:16 }}>
              <div style={{ fontSize:10, color:"var(--text3)", fontWeight:700, letterSpacing:1, textTransform:"uppercase", padding:"0 8px", marginBottom:4 }}>{g.label}</div>
              {g.items.map(item=>{
                const isActive = tab===item.id;
                const hasAlert = (item.id==="issues"&&openIss>0)||(item.id==="qc"&&qcFails>0);
                return (
                  <button key={item.id} onClick={()=>{setTab(item.id);onClose();}}
                    style={{ width:"100%", display:"flex", alignItems:"center", gap:10, padding:"9px 10px", borderRadius:10, border:"none", cursor:"pointer", fontFamily:"var(--font)", background:isActive?"var(--accent-bg)":"transparent", color:isActive?"var(--text)":"var(--text2)", marginBottom:1, textAlign:"left", fontSize:13, fontWeight:isActive?600:400 }}>
                    <Icon name={item.icon} size={16} color={isActive?"var(--text)":"var(--text3)"} />
                    <span style={{ flex:1 }}>{item.label}</span>
                    {hasAlert && <div style={{ width:6, height:6, borderRadius:"50%", background:"var(--red)" }} />}
                    {isActive && <Icon name="chevron_r" size={13} color="var(--text3)" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ padding:"10px 8px", borderTop:"1px solid var(--border)" }}>
          <div style={{ display:"flex", alignItems:"center", gap:6, padding:"6px 10px", marginBottom:4 }}>
            <div style={{ width:6, height:6, borderRadius:"50%", background:offline?"var(--amber)":"var(--green)" }} />
            <span style={{ fontSize:11, color:"var(--text3)" }}>{offline?"Offline · Data local":"Online"}</span>
          </div>
          <button onClick={onLogout} style={{ width:"100%", display:"flex", alignItems:"center", gap:10, padding:"9px 10px", borderRadius:10, border:"none", cursor:"pointer", fontFamily:"var(--font)", background:"transparent", color:"var(--red)", fontSize:13, fontWeight:500, textAlign:"left" }}>
            <Icon name="logout" size={16} color="var(--red)" />Sign Out
          </button>
        </div>
      </div>
    </>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ── PAGE COMPONENTS ───────────────────────────────────────────────────────────
// ═══════════════════════════════════════════════════════════════════════════════


// ── DASHBOARD ─────────────────────────────────────────────────────────────────
function Dashboard({ machines, parts, qcRecords, feedback, setTab, setActiveOp, operators }) {
  const active   = machines.filter(m => m.status !== "Dispatch").length;
  const delayed  = machines.filter(m => isOverdue(m.targetDate) && m.status !== "Dispatch").length;
  const qcFail   = parts.filter(p => p.qcStatus === "Failed").length;
  const qcPass   = qcRecords.length ? Math.round(qcRecords.filter(q => q.passed).length / qcRecords.length * 100) : 0;
  const needsQC  = parts.filter(p => p.status === "In Progress" && p.qcStatus === "Pending").length;
  const openIss  = feedback.filter(f => f.status !== "Closed").length;
  const alerts   = [
    delayed > 0 && (delayed + " machine" + (delayed > 1 ? "s" : "") + " overdue"),
    qcFail  > 0 && (qcFail + " QC failures require rework"),
    needsQC > 0 && (needsQC + " parts awaiting QC"),
  ].filter(Boolean);

  const kpis = [
    { label: "Active",      value: active,        icon: "machine", color: "var(--blue)"  },
    { label: "Overdue",     value: delayed,       icon: "alert",   color: delayed > 0 ? "var(--red)" : "var(--green)" },
    { label: "Pass Rate",   value: qcPass + "%",  icon: "check",   color: qcPass > 80 ? "var(--green)" : "var(--amber)" },
    { label: "Open Issues", value: openIss,       icon: "warn",    color: openIss > 0 ? "var(--amber)" : "var(--green)" },
  ];

  return (
    <div>
      {alerts.length > 0 && (
        <div style={{ background: "var(--red-bg)", border: "1px solid var(--red-bg)", borderRadius: "var(--radius-md)", padding: "12px 14px", marginBottom: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 8 }}>
            <Icon name="alert" size={14} color="var(--red)" />
            <span style={{ fontSize: 12, fontWeight: 700, color: "var(--red)", letterSpacing: 0.3 }}>ALERTS</span>
          </div>
          {alerts.map((a, i) => (
            <div key={i} style={{ fontSize: 13, color: "var(--text2)", marginBottom: i < alerts.length - 1 ? 4 : 0 }}>· {a}</div>
          ))}
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 22 }}>
        {kpis.map(s => (
          <div key={s.label} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: "16px 14px", boxShadow: "var(--shadow-sm)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ fontSize: 28, fontWeight: 700, color: s.color, lineHeight: 1.1, letterSpacing: -1 }}>{s.value}</div>
              <Icon name={s.icon} size={16} color="var(--text3)" />
            </div>
            <div style={{ fontSize: 12, color: "var(--text3)", marginTop: 6, fontWeight: 500 }}>{s.label}</div>
          </div>
        ))}
      </div>
      <SectionLabel text="Machines" action={
        <button onClick={() => setTab("machines")} style={{ background: "none", border: "none", color: "var(--blue)", fontSize: 12, cursor: "pointer", fontFamily: "var(--font)", fontWeight: 500, display: "flex", alignItems: "center", gap: 3 }}>
          All <Icon name="chevron_r" size={13} color="var(--blue)" />
        </button>
      } />
      {machines.slice(0, 3).map(m => {
        const pct  = getProgress(m.status);
        const ov   = isOverdue(m.targetDate) && m.status !== "Dispatch";
        const mp   = parts.filter(p => p.machineId === m.id);
        const dn   = mp.filter(p => p.status === "Done").length;
        const qcF  = mp.filter(p => p.qcStatus === "Failed").length;
        return (
          <Card key={m.id} overdue={ov}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "var(--text)", marginBottom: 2 }}>{m.customer}</div>
                <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "monospace" }}>{m.id}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 6, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 12, color: "var(--text3)" }}>{m.type}</span>
                  <PriorityChip targetDate={m.targetDate} qcFailCount={qcF} />
                </div>
              </div>
              <Chip label={m.status} dot />
            </div>
            <ProgressBar pct={pct} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text3)", marginTop: 6 }}>
              <span>{dn}/{mp.length} parts</span>
              <span>Due {m.targetDate} · {pct}%</span>
            </div>
          </Card>
        );
      })}
      <SectionLabel text="Team" />
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", overflow: "hidden", boxShadow: "var(--shadow-sm)" }}>
        {operators.slice(0, 5).map((op, i) => {
          const mp   = parts.filter(p => p.assignedTo === op.id);
          const dn   = mp.filter(p => p.status === "Done").length;
          const act  = mp.filter(p => p.status === "In Progress").length;
          const fail = mp.filter(p => p.qcStatus === "Failed").length;
          return (
            <div key={op.id} style={{ padding: "10px 16px", borderTop: i > 0 ? "1px solid var(--border)" : "none" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>{op.name}</div>
                  <div style={{ fontSize: 11, color: "var(--text3)" }}>{op.id} · {op.role}</div>
                </div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  {fail > 0 && <span style={{ fontSize: 11, color: "var(--red)", fontWeight: 600 }}>{fail}✗</span>}
                  {act  > 0 && <span style={{ fontSize: 11, color: "var(--amber)", fontWeight: 600 }}>{act} active</span>}
                  <span style={{ fontSize: 11, color: "var(--green)", fontWeight: 600 }}>{dn} done</span>
                  <button onClick={() => { setActiveOp(op.id); setTab("workboard"); }}
                    style={{ background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text2)", fontSize: 11, padding: "4px 9px", borderRadius: 7, cursor: "pointer", fontFamily: "var(--font)", fontWeight: 500 }}>
                    Board
                  </button>
                </div>
              </div>
              <LoadBar opId={op.id} parts={parts} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── WORKBOARD ─────────────────────────────────────────────────────────────────
function Workboard({ parts, setParts, qcRecords, machines, tolerances, activeOp, setActiveOp, onOpenQC, onShowQR, operators }) {
  const myParts = parts.filter(p => p.assignedTo === activeOp);
  const pending = myParts.filter(p => p.status === "Pending");
  const active  = myParts.filter(p => p.status === "In Progress");
  const done    = myParts.filter(p => p.status === "Done");
  const op      = operators.find(o => o.id === activeOp);
  const mute    = (id, fields) => {
    const u = parts.map(p => p.id === id ? { ...p, ...fields, updatedBy: activeOp, updatedAt: ts() } : p);
    setParts(u); DB.set("rff_parts", u);
  };

  return (
    <div>
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: "14px 16px", marginBottom: 18, boxShadow: "var(--shadow-sm)" }}>
        <div style={{ fontSize: 11, color: "var(--text3)", fontWeight: 600, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 10 }}>Operator</div>
        <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
          {operators.map(o => {
            const load     = operatorLoad(o.id, parts);
            const isActive = activeOp === o.id;
            return (
              <button key={o.id} onClick={() => setActiveOp(o.id)}
                style={{ padding: "7px 13px", borderRadius: 99, fontSize: 12, fontWeight: 500, border: "1px solid " + (isActive ? "var(--accent)" : "var(--border)"), cursor: "pointer", fontFamily: "var(--font)", background: isActive ? "var(--accent)" : "var(--surface2)", color: isActive ? "var(--bg)" : "var(--text2)", display: "flex", alignItems: "center", gap: 5 }}>
                {o.id} · {o.name}
                {load > 0 && <span style={{ fontSize: 9, background: isActive ? "rgba(255,255,255,0.2)" : "var(--surface3)", borderRadius: 99, padding: "1px 5px", fontWeight: 700 }}>{load}</span>}
              </button>
            );
          })}
        </div>
        {op && <div style={{ marginTop: 10 }}><LoadBar opId={activeOp} parts={parts} /></div>}
      </div>

      {active.length > 0 && (
        <>
          <SectionLabel text={"In Progress · " + active.length} />
          {active.map(p => {
            const qcDone = qcRecords.some(q => q.partId === p.id);
            const qcOk   = canMarkDone(p.id, qcRecords);
            const tol    = tolerances.find(t => t.id === p.toleranceId);
            const m      = machines.find(m => m.id === p.machineId);
            return (
              <Card key={p.id} highlight>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                  <div style={{ flex: 1, minWidth: 0, paddingRight: 10 }}>
                    <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.id}</div>
                    <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text)", margin: "2px 0" }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: "var(--text3)" }}>Qty {p.qty} · {p.process} · {m && m.customer}</div>
                  </div>
                  <FlowStagePill flowStage={p.flowStage} />
                </div>
                <div style={{ marginBottom: 10 }}><FlowBar flowStage={p.flowStage} /></div>
                {tol && (
                  <div style={{ background: "var(--surface2)", borderRadius: "var(--radius-sm)", padding: "8px 11px", marginBottom: 10, fontSize: 12 }}>
                    <span style={{ color: "var(--text3)" }}>Tol: </span>
                    <span style={{ fontWeight: 700, fontFamily: "monospace" }}>{tol.standard}</span>
                    <span style={{ color: "var(--text3)" }}> · {tol.min}/+{tol.max} mm</span>
                  </div>
                )}
                {!qcDone && <LockBanner msg="QC inspection required" />}
                {qcDone && !qcOk && <LockBanner msg="QC failed — rework required" />}
                {qcDone && qcOk && (
                  <div style={{ background: "var(--green-bg)", borderRadius: "var(--radius-sm)", padding: "8px 12px", marginBottom: 10, fontSize: 12, color: "var(--green)", fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
                    <Icon name="ok" size={13} color="var(--green)" />Cleared for completion
                  </div>
                )}
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <Btn onClick={() => onOpenQC(p)} variant="violet" size="sm" iconLeft="check">QC Inspect</Btn>
                  <Btn onClick={() => mute(p.id, { status: "Done", flowStage: "Done" })} variant="success" size="sm" disabled={!qcOk} iconLeft="done_all">Done</Btn>
                  {onShowQR && <Btn onClick={() => onShowQR(p)} variant="secondary" size="sm" iconLeft="qr">QR</Btn>}
                </div>
                <TraceRow part={p} />
              </Card>
            );
          })}
        </>
      )}

      {pending.length > 0 && (
        <>
          <SectionLabel text={"Pending · " + pending.length} />
          {pending.map(p => {
            const m = machines.find(m => m.id === p.machineId);
            return (
              <Card key={p.id}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ flex: 1, minWidth: 0, paddingRight: 10 }}>
                    <div style={{ fontSize: 15, fontWeight: 500, color: "var(--text)" }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: "var(--text3)", margin: "2px 0" }}>Qty {p.qty} · {p.process} · {m && m.customer}</div>
                    <PriorityChip targetDate={m && m.targetDate} qcFailCount={0} />
                  </div>
                  <Btn onClick={() => mute(p.id, { status: "In Progress", flowStage: "Machining" })} variant="amber" size="sm" iconLeft="play">Start</Btn>
                </div>
              </Card>
            );
          })}
        </>
      )}

      {done.length > 0 && (
        <>
          <SectionLabel text={"Completed · " + done.length} />
          {done.map(p => (
            <Card key={p.id} faded flat>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: 14, color: "var(--text2)", display: "flex", alignItems: "center", gap: 7 }}>
                  <Icon name="ok" size={14} color="var(--green)" />{p.name}
                </div>
                <Chip label="Done" />
              </div>
              <TraceRow part={p} />
            </Card>
          ))}
        </>
      )}

      {myParts.length === 0 && (
        <div style={{ textAlign: "center", padding: "56px 0", color: "var(--text3)" }}>
          <Icon name="board" size={36} color="var(--surface3)" style={{ margin: "0 auto 12px" }} />
          <div style={{ fontSize: 15, fontWeight: 500 }}>No tasks for {op ? op.name : activeOp}</div>
        </div>
      )}
    </div>
  );
}

// ── MACHINES ──────────────────────────────────────────────────────────────────
function Machines({ machines, setMachines, parts, qcRecords, onSelectMachine, onShowQR, currentUser }) {
  const [filter,  setFilter]  = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ type: "", customer: "", startDate: new Date().toISOString().slice(0, 10), targetDate: "" });
  const f = v => setForm(p => ({ ...p, ...v }));
  const canCreate = can(currentUser, "create_machine");

  const add = () => {
    if (!form.type || !form.customer || !form.targetDate) return;
    const yr   = new Date().getFullYear();
    const nums = machines.filter(m => m.id.startsWith("RFM-" + yr)).map(m => parseInt(m.id.split("-")[2]) || 0);
    const newM = { ...form, id: "RFM-" + yr + "-" + (Math.max(0, ...nums) + 1).toString().padStart(3, "0"), status: "Design", createdAt: ts(), updatedAt: ts(), updatedBy: currentUser.id };
    const u = [newM, ...machines]; setMachines(u); DB.set("rff_machines", u);
    setShowAdd(false); setForm({ type: "", customer: "", startDate: new Date().toISOString().slice(0, 10), targetDate: "" });
  };

  const tryAdvance = m => {
    if (!canAdvanceMachine(m.id, parts, qcRecords, m.status)) return;
    const idx  = MACHINE_STAGES.indexOf(m.status);
    if (idx >= MACHINE_STAGES.length - 1) return;
    const next = MACHINE_STAGES[idx + 1];
    const u    = machines.map(x => x.id === m.id ? { ...x, status: next, updatedAt: ts(), updatedBy: currentUser.id } : x);
    setMachines(u); DB.set("rff_machines", u);
  };

  const filtered = filter === "All" ? machines : machines.filter(m => m.status === filter);

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 14, alignItems: "center" }}>
        <div style={{ flex: 1, overflowX: "auto", display: "flex", gap: 6, paddingBottom: 2 }}>
          {["All", ...MACHINE_STAGES].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              style={{ whiteSpace: "nowrap", padding: "6px 13px", borderRadius: 99, fontSize: 12, fontWeight: 500, border: "1px solid " + (filter === s ? "var(--accent)" : "var(--border)"), cursor: "pointer", fontFamily: "var(--font)", background: filter === s ? "var(--accent)" : "var(--surface2)", color: filter === s ? "var(--bg)" : "var(--text2)" }}>
              {s}
            </button>
          ))}
        </div>
        {canCreate && <Btn onClick={() => setShowAdd(true)} variant="primary" size="sm" iconLeft="plus">New</Btn>}
      </div>

      {filtered.map(m => {
        const pct     = getProgress(m.status);
        const ov      = isOverdue(m.targetDate) && m.status !== "Dispatch";
        const mp      = parts.filter(p => p.machineId === m.id);
        const dn      = mp.filter(p => p.status === "Done").length;
        const qcF     = mp.filter(p => p.qcStatus === "Failed").length;
        const canAdv  = canAdvanceMachine(m.id, parts, qcRecords, m.status) && m.status !== "Dispatch";
        const nextSt  = MACHINE_STAGES[MACHINE_STAGES.indexOf(m.status) + 1];
        return (
          <Card key={m.id} overdue={ov}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }} onClick={() => onSelectMachine(m.id)}>
              <div style={{ flex: 1, minWidth: 0, paddingRight: 8 }}>
                <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{m.customer}</div>
                <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "monospace", margin: "2px 0" }}>{m.id}</div>
                <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", marginTop: 4 }}>
                  <span style={{ fontSize: 12, color: "var(--text3)" }}>{m.type}</span>
                  <PriorityChip targetDate={m.targetDate} qcFailCount={qcF} />
                  {ov && <Chip label="Overdue" dot />}
                </div>
              </div>
              <Chip label={m.status} dot />
            </div>
            <ProgressBar pct={pct} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
              <span style={{ fontSize: 12, color: "var(--text3)" }}>{dn}/{mp.length} parts · Due {m.targetDate}</span>
              <div style={{ display: "flex", gap: 6 }}>
                {onShowQR && <Btn onClick={e => { e.stopPropagation(); onShowQR(m); }} variant="secondary" size="xs" iconLeft="qr">QR</Btn>}
                {canAdv && nextSt
                  ? <Btn onClick={() => tryAdvance(m)} variant="blue" size="xs" iconRight="arrow_r">{"→ " + nextSt}</Btn>
                  : <span style={{ fontSize: 12, color: "var(--text3)" }}>{pct}%</span>}
              </div>
            </div>
          </Card>
        );
      })}
      {filtered.length === 0 && <div style={{ textAlign: "center", color: "var(--text3)", padding: "40px 0", fontSize: 14 }}>No machines</div>}

      {showAdd && (
        <Modal title="New Machine" onClose={() => setShowAdd(false)}>
          <Field label="Machine Type"><Sel value={form.type} onChange={v => f({ type: v })} options={MACHINE_TYPES} placeholder="Select type" /></Field>
          <Field label="Customer Name"><Inp value={form.customer} onChange={v => f({ customer: v })} placeholder="Customer name" /></Field>
          <Field label="Start Date"><Inp type="date" value={form.startDate} onChange={v => f({ startDate: v })} /></Field>
          <Field label="Target Dispatch"><Inp type="date" value={form.targetDate} onChange={v => f({ targetDate: v })} /></Field>
          {form.targetDate && (
            <div style={{ marginBottom: 14 }}>
              <span style={{ fontSize: 12, color: "var(--text3)" }}>Auto priority: </span>
              <Chip label={smartPriority(form.targetDate)} />
            </div>
          )}
          <div style={{ display: "flex", gap: 8 }}>
            <Btn onClick={() => setShowAdd(false)} variant="secondary" full>Cancel</Btn>
            <Btn onClick={add} variant="primary" full disabled={!form.type || !form.customer || !form.targetDate}>Create</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── MACHINE DETAIL ────────────────────────────────────────────────────────────
function MachineDetail({ machineId, machines, parts, setParts, qcRecords, tolerances, onBack, onOpenQC, onShowQR, currentUser }) {
  const machine = machines.find(m => m.id === machineId);
  if (!machine) return null;
  const mp     = parts.filter(p => p.machineId === machineId);
  const dn     = mp.filter(p => p.status === "Done").length;
  const pct    = getProgress(machine.status);
  const curIdx = MACHINE_STAGES.indexOf(machine.status);
  const canEdit = can(currentUser, "edit");

  const mute = (id, fields, actor) => {
    const u = parts.map(p => p.id === id ? { ...p, ...fields, updatedBy: actor || currentUser.id, updatedAt: ts() } : p);
    setParts(u); DB.set("rff_parts", u);
  };

  return (
    <div>
      <button onClick={onBack} style={{ background: "none", border: "none", color: "var(--text3)", fontSize: 13, cursor: "pointer", marginBottom: 14, fontFamily: "var(--font)", display: "flex", alignItems: "center", gap: 5 }}>
        <Icon name="chevron_l" size={14} color="var(--text3)" />Machines
      </button>

      <Card flat>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
          <div>
            <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 22, color: "var(--text)" }}>{machine.customer}</div>
            <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "monospace", margin: "3px 0" }}>{machine.id}</div>
            <div style={{ fontSize: 12, color: "var(--text3)" }}>{machine.type}</div>
          </div>
          <Chip label={machine.status} dot />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4, overflowX: "auto", paddingBottom: 8, marginBottom: 12 }}>
          {MACHINE_STAGES.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 3 }}>
              <span style={{ padding: "4px 10px", borderRadius: 99, fontSize: 11, fontWeight: i === curIdx ? 700 : 500, whiteSpace: "nowrap", background: i === curIdx ? "var(--accent)" : i < curIdx ? "var(--green-bg)" : "var(--surface3)", color: i === curIdx ? "var(--bg)" : i < curIdx ? "var(--green)" : "var(--text3)" }}>
                {i < curIdx && "✓ "}{s}
              </span>
              {i < MACHINE_STAGES.length - 1 && <Icon name="chevron_r" size={12} color="var(--text3)" />}
            </div>
          ))}
        </div>
        <ProgressBar pct={pct} />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text3)", marginTop: 6 }}>
          <span>{dn}/{mp.length} parts</span>
          <span>Due {machine.targetDate} · {pct}%</span>
        </div>
      </Card>

      <SectionLabel text="Bill of Materials" />
      {mp.map(p => {
        const tol  = tolerances.find(t => t.id === p.toleranceId);
        const op_  = DEFAULT_OPERATORS.find(o => o.id === p.assignedTo);
        const qcs  = qcRecords.filter(q => q.partId === p.id);
        const qcOk = canMarkDone(p.id, qcRecords);
        return (
          <Card key={p.id} warn={p.qcStatus === "Failed"}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <div style={{ flex: 1, minWidth: 0, paddingRight: 8 }}>
                <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.id}</div>
                <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text)", margin: "2px 0" }}>{p.name}</div>
                <div style={{ fontSize: 12, color: "var(--text3)" }}>Qty {p.qty} · {op_ ? op_.name : p.assignedTo} · <Chip label={p.qcStatus} /></div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 3 }}>
                <Chip label={p.status} dot />
                <FlowStagePill flowStage={p.flowStage} />
              </div>
            </div>
            <div style={{ marginBottom: 8 }}><FlowBar flowStage={p.flowStage} /></div>
            {tol && (
              <div style={{ background: "var(--surface2)", borderRadius: "var(--radius-sm)", padding: "7px 11px", marginBottom: 8, fontSize: 12 }}>
                <span style={{ color: "var(--text3)" }}>Tol: </span>
                <span style={{ fontWeight: 700, fontFamily: "monospace" }}>{tol.standard}</span>
                <span style={{ color: "var(--text3)" }}> · {tol.toleranceClass} · {tol.min}/+{tol.max}mm</span>
              </div>
            )}
            {p.status === "In Progress" && !qcOk && <LockBanner msg="QC required before Done" />}
            <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
              {p.status === "Pending"     && canEdit && <Btn onClick={() => mute(p.id, { status: "In Progress", flowStage: "Machining" }, p.assignedTo)} variant="amber"   size="xs" iconLeft="play">Start</Btn>}
              {p.status === "In Progress" && <Btn onClick={() => onOpenQC(p)} variant="violet" size="xs" iconLeft="check">QC</Btn>}
              {p.status === "In Progress" && canEdit && <Btn onClick={() => mute(p.id, { status: "Done", flowStage: "Done" }, p.assignedTo)} variant="success" size="xs" disabled={!qcOk}>✓ Done</Btn>}
              {qcs.length > 0 && <span style={{ fontSize: 10, fontWeight: 800, color: qcOk ? "var(--green)" : "var(--red)", alignSelf: "center" }}>{qcOk ? "✓ QC OK" : "✗ FAIL"}</span>}
              {onShowQR && <Btn onClick={() => onShowQR(p)} variant="secondary" size="xs" iconLeft="qr">QR</Btn>}
            </div>
            <TraceRow part={p} />
          </Card>
        );
      })}
      {mp.length === 0 && <div style={{ textAlign: "center", color: "var(--text3)", padding: "32px 0" }}>No parts yet.</div>}
    </div>
  );
}

// ── BOM ───────────────────────────────────────────────────────────────────────
function BOM({ parts, setParts, machines, tolerances, qcRecords, onOpenQC, onShowQR, currentUser, operators }) {
  const [mFilter,  setMFilter]  = useState("All");
  const [sFilter,  setSFilter]  = useState("All");
  const [showAdd,  setShowAdd]  = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [form, setForm] = useState({ machineId: "", name: "", qty: "1", process: "", assignedTo: "", toleranceId: "" });
  const f         = v => setForm(p => ({ ...p, ...v }));
  const canCreate = can(currentUser, "create_part");
  const canEdit   = can(currentUser, "edit");
  const selTol    = tolerances.find(t => t.id === form.toleranceId);

  const onProcessChange = proc => {
    const sug = suggestOperator(proc, parts, operators);
    f({ process: proc, assignedTo: sug });
  };

  const add = () => {
    if (!form.machineId || !form.name || !form.process || !form.assignedTo || !form.toleranceId) return;
    const tol  = tolerances.find(t => t.id === form.toleranceId);
    const prio = smartPriority(machines.find(m => m.id === form.machineId) && machines.find(m => m.id === form.machineId).targetDate);
    const id   = genPartId(form.machineId, tol ? tol.partType : form.process, form.name);
    const part = { ...form, id, qty: parseInt(form.qty) || 1, status: "Pending", flowStage: "Machining", qcStatus: "Pending", machiningQcPassed: false, assemblyQcPassed: false, priority: prio, createdBy: currentUser.id, updatedBy: currentUser.id, createdAt: ts(), updatedAt: ts() };
    const u = [part, ...parts]; setParts(u); DB.set("rff_parts", u);
    setShowAdd(false); setForm({ machineId: "", name: "", qty: "1", process: "", assignedTo: "", toleranceId: "" });
  };

  const mute = (id, fields, actor) => {
    const u = parts.map(p => p.id === id ? { ...p, ...fields, updatedBy: actor || currentUser.id, updatedAt: ts() } : p);
    setParts(u); DB.set("rff_parts", u);
  };

  const filtered = parts.filter(p =>
    (mFilter === "All" || p.machineId === mFilter) &&
    (sFilter === "All" || p.status === sFilter)
  );

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
        <div style={{ flex: 1 }}>
          <Sel value={mFilter} onChange={setMFilter} options={[{ value: "All", label: "All Machines" }, ...machines.map(m => ({ value: m.id, label: m.id.split("-")[2] + " · " + m.customer }))]} />
        </div>
        {canCreate && <Btn onClick={() => setShowAdd(true)} variant="primary" size="sm" iconLeft="plus">Part</Btn>}
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: 14, overflowX: "auto", paddingBottom: 2 }}>
        {["All", ...PART_STATUSES].map(s => (
          <button key={s} onClick={() => setSFilter(s)}
            style={{ whiteSpace: "nowrap", padding: "6px 13px", borderRadius: 99, fontSize: 12, fontWeight: 500, border: "1px solid " + (sFilter === s ? "var(--accent)" : "var(--border)"), cursor: "pointer", fontFamily: "var(--font)", background: sFilter === s ? "var(--accent)" : "var(--surface2)", color: sFilter === s ? "var(--bg)" : "var(--text2)" }}>
            {s}
          </button>
        ))}
      </div>

      {filtered.map(p => {
        const tol  = tolerances.find(t => t.id === p.toleranceId);
        const op_  = operators.find(o => o.id === p.assignedTo);
        const qcs  = qcRecords.filter(q => q.partId === p.id);
        const qcOk = canMarkDone(p.id, qcRecords);
        const isEx = expanded === p.id;
        return (
          <Card key={p.id} warn={p.qcStatus === "Failed"}>
            <div onClick={() => setExpanded(isEx ? null : p.id)}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                <div style={{ flex: 1, minWidth: 0, paddingRight: 8 }}>
                  <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "monospace", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.id}</div>
                  <div style={{ fontSize: 15, fontWeight: 500, color: "var(--text)", margin: "2px 0" }}>{p.name}</div>
                  <div style={{ fontSize: 12, color: "var(--text3)" }}>{op_ ? op_.name : p.assignedTo} · {p.process} · Qty {p.qty}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 3, alignItems: "flex-end" }}>
                  <Chip label={p.status} dot />
                  <Chip label={p.qcStatus} dot />
                </div>
              </div>
              {tol && (
                <div style={{ fontSize: 11, display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
                  <span style={{ fontWeight: 700, fontFamily: "monospace" }}>{tol.standard}</span>
                  <span style={{ color: "var(--text3)" }}>({tol.toleranceClass})</span>
                  {qcs.length > 0 && <span style={{ color: qcOk ? "var(--green)" : "var(--red)", fontWeight: 600 }}>{qcOk ? "✓ QC OK" : "✗ FAIL"}</span>}
                </div>
              )}
            </div>
            {isEx && (
              <div style={{ borderTop: "1px solid var(--border)", marginTop: 10, paddingTop: 10 }}>
                <div style={{ marginBottom: 8 }}><FlowBar flowStage={p.flowStage} /></div>
                {p.status === "In Progress" && !qcOk && <LockBanner msg="QC required" />}
                <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
                  {p.status === "Pending"     && canEdit && <Btn onClick={() => mute(p.id, { status: "In Progress", flowStage: "Machining" }, p.assignedTo)} variant="amber"   size="sm" iconLeft="play">Start</Btn>}
                  {p.status === "In Progress" && <Btn onClick={() => onOpenQC(p)} variant="violet" size="sm" iconLeft="check">QC</Btn>}
                  {p.status === "In Progress" && canEdit && <Btn onClick={() => mute(p.id, { status: "Done", flowStage: "Done" }, p.assignedTo)} variant="success" size="sm" disabled={!qcOk}>✓ Done</Btn>}
                  {p.status === "Done"        && <span style={{ fontSize: 11, color: "var(--green)", fontWeight: 600, alignSelf: "center", display: "flex", alignItems: "center", gap: 4 }}><Icon name="ok" size={13} color="var(--green)" />Complete</span>}
                  {onShowQR && <Btn onClick={() => onShowQR(p)} variant="secondary" size="sm" iconLeft="qr">QR</Btn>}
                </div>
                <TraceRow part={p} />
              </div>
            )}
          </Card>
        );
      })}
      {filtered.length === 0 && <div style={{ textAlign: "center", color: "var(--text3)", padding: "40px 0" }}>No parts found</div>}

      {showAdd && (
        <Modal title="Add Part to BOM" onClose={() => setShowAdd(false)}>
          <Field label="Machine"><Sel value={form.machineId} onChange={v => f({ machineId: v })} options={machines.map(m => ({ value: m.id, label: m.id + " · " + m.customer }))} placeholder="Select machine" /></Field>
          <Field label="Part Name"><Inp value={form.name} onChange={v => f({ name: v })} placeholder="e.g. Main Drive Shaft" /></Field>
          <Field label="Quantity"><Inp type="number" value={form.qty} onChange={v => f({ qty: v })} /></Field>
          <Field label="Process"><Sel value={form.process} onChange={onProcessChange} options={PROCESSES} placeholder="Select process" /></Field>
          <Field label="Assign To">
            <Sel value={form.assignedTo} onChange={v => f({ assignedTo: v })} options={operators.map(o => ({ value: o.id, label: o.id + " · " + o.name + " (" + o.role + ") — load " + operatorLoad(o.id, parts) }))} placeholder="Select operator" />
          </Field>
          {form.assignedTo && <div style={{ marginBottom: 14 }}><LoadBar opId={form.assignedTo} parts={parts} /></div>}
          <Field label="Tolerance">
            <Sel value={form.toleranceId} onChange={v => f({ toleranceId: v })} options={tolerances.map(t => ({ value: t.id, label: t.id + " · " + t.partType + " " + t.feature + " [" + t.standard + "]" }))} placeholder="Select tolerance" />
          </Field>
          {selTol && (
            <div style={{ background: "var(--blue-bg)", borderRadius: "var(--radius-sm)", padding: "10px 12px", marginBottom: 14, fontSize: 12 }}>
              <div style={{ fontWeight: 600, color: "var(--blue)", marginBottom: 3 }}>{selTol.standard} · {selTol.toleranceClass}</div>
              <div style={{ color: "var(--text2)" }}>Base {selTol.baseSize}mm · {selTol.min}/+{selTol.max}mm</div>
            </div>
          )}
          <div style={{ display: "flex", gap: 8 }}>
            <Btn onClick={() => setShowAdd(false)} variant="secondary" full>Cancel</Btn>
            <Btn onClick={add} variant="primary" full disabled={!form.machineId || !form.name || !form.process || !form.assignedTo || !form.toleranceId}>Add Part</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── QC INSPECTION ─────────────────────────────────────────────────────────────
function QCInspection({ qcRecords, setQcRecords, parts, setParts, tolerances, machines, feedback, setFeedback, initialPart, onClose, onLogIssue, currentUser }) {
  const [partId,   setPartId]   = useState(initialPart ? initialPart.id : "");
  const [level,    setLevel]    = useState("Machining");
  const [inspector,setInspector]= useState("");
  const [autoLog,  setAutoLog]  = useState(true);
  const [checks,   setChecks]   = useState([{ param: "", target: "", actual: "", toleranceId: "", deviation: null, result: "", isProfile: false }]);
  const [saved,    setSaved]    = useState(false);
  const [lastRec,  setLastRec]  = useState(null);

  const part     = parts.find(p => p.id === partId);
  const partTol  = part ? tolerances.find(t => t.id === part.toleranceId) : null;
  const isProfile = level === "Profile";
  const canRunQC = can(currentUser, "run_qc");

  const updateCheck = (i, field, val) => {
    setChecks(c => {
      const u  = [...c];
      u[i]     = { ...u[i], [field]: val };
      const ch = u[i];
      if (["target", "actual", "toleranceId", "param"].includes(field)) {
        const tgt = field === "target"      ? val : ch.target;
        const act = field === "actual"      ? val : ch.actual;
        const tid = field === "toleranceId" ? val : ch.toleranceId;
        const prm = field === "param"       ? val : ch.param;
        if (ch.isProfile || isProfile) {
          const r = evalProfileCheck(prm, tgt, act);
          u[i].deviation = r.deviation; u[i].result = r.result; u[i].isProfile = true;
        } else {
          const r = evalQCCheck(tgt, act, tid, tolerances);
          u[i].deviation = r.deviation; u[i].result = r.result;
        }
      }
      return u;
    });
  };

  const submit = () => {
    if (!partId || !inspector || checks.some(c => !c.param || c.actual === "")) return;
    const passed = checks.every(c => c.result === "OK" || c.result === "");
    const rec    = { id: "QC-" + Date.now(), partId, level, inspector, date: new Date().toISOString().slice(0, 10), passed, checks };
    const uQC    = [rec, ...qcRecords]; setQcRecords(uQC); DB.set("rff_qcrecords", uQC);
    const qcU    = { qcStatus: passed ? "Passed" : "Failed", updatedBy: inspector, updatedAt: ts() };
    if (level === "Machining" && passed) { qcU.machiningQcPassed = true; qcU.flowStage = "Assembly"; }
    if (level === "Assembly"  && passed) { qcU.assemblyQcPassed  = true; qcU.flowStage = "Assembly QC"; }
    const uP = parts.map(p => p.id === partId ? { ...p, ...qcU } : p);
    setParts(uP); DB.set("rff_parts", uP);
    if (!passed && autoLog) {
      const ai  = buildAutoIssue(partId, rec, uP, machines);
      const uFB = [ai, ...(feedback || [])];
      setFeedback(uFB); DB.set("rff_feedback", uFB);
    }
    setLastRec(rec); setSaved(true);
  };

  if (saved && lastRec) return (
    <div style={{ textAlign: "center", padding: "28px 16px" }}>
      <div style={{ width: 64, height: 64, borderRadius: "50%", background: lastRec.passed ? "var(--green-bg)" : "var(--red-bg)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>
        <Icon name={lastRec.passed ? "ok" : "reject"} size={28} color={lastRec.passed ? "var(--green)" : "var(--red)"} />
      </div>
      <div style={{ fontFamily: "var(--font-serif)", fontSize: 24, fontStyle: "italic", color: lastRec.passed ? "var(--green)" : "var(--red)", marginBottom: 6 }}>QC {lastRec.passed ? "Passed" : "Failed"}</div>
      <div style={{ fontSize: 13, color: "var(--text3)", marginBottom: 20 }}>{lastRec.checks.length} checks · {lastRec.level} · {lastRec.date}</div>
      {!lastRec.passed && autoLog && (
        <div style={{ background: "var(--amber-bg)", borderRadius: "var(--radius-sm)", padding: "9px 12px", fontSize: 12, color: "var(--amber)", marginBottom: 14, display: "flex", alignItems: "center", gap: 6 }}>
          <Icon name="warn" size={13} color="var(--amber)" />Issue auto-logged
        </div>
      )}
      {!lastRec.passed && (
        <div style={{ marginBottom: 10 }}>
          <Btn onClick={() => { onLogIssue && onLogIssue(partId); onClose && onClose(); }} variant="danger" full iconLeft="alert">Add Root Cause</Btn>
        </div>
      )}
      <Btn onClick={() => { setSaved(false); setLastRec(null); onClose && onClose(); }} variant="secondary" full>Close</Btn>
    </div>
  );

  if (!canRunQC) return (
    <div><LockBanner msg="QC access requires user+ permission" /></div>
  );

  const pastQC = qcRecords.filter(q => q.partId === partId);

  return (
    <div>
      <Field label="Part">
        <Sel value={partId} onChange={setPartId} options={parts.map(p => ({ value: p.id, label: p.id + " · " + p.name }))} placeholder="Select part" />
      </Field>
      {part && <div style={{ marginBottom: 12 }}><FlowBar flowStage={part.flowStage || "Machining"} /></div>}
      {partTol && (
        <div style={{ background: "var(--blue-bg)", borderRadius: "var(--radius-sm)", padding: "9px 12px", marginBottom: 14, fontSize: 12 }}>
          <div style={{ fontWeight: 600, color: "var(--blue)", marginBottom: 2 }}>{partTol.standard} · {partTol.toleranceClass} · {partTol.process}</div>
          <div style={{ color: "var(--text2)" }}>{partTol.feature} · Base {partTol.baseSize}mm · {partTol.min}/+{partTol.max}mm</div>
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
        <Field label="QC Level"><Sel value={level} onChange={setLevel} options={Object.keys(QC_PARAMS).map(l => ({ value: l, label: l }))} /></Field>
        <Field label="Inspector"><Sel value={inspector} onChange={setInspector} options={[{ value: "", label: "Select" }, ...DEFAULT_OPERATORS.map(o => ({ value: o.id, label: o.id }))]} /></Field>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, padding: "10px 13px", background: "var(--surface2)", borderRadius: "var(--radius-sm)", border: "1px solid var(--border)" }}>
        <button onClick={() => setAutoLog(!autoLog)} style={{ width: 40, height: 22, borderRadius: 99, border: "none", cursor: "pointer", background: autoLog ? "var(--green)" : "var(--surface3)", position: "relative", flexShrink: 0, transition: "background 0.2s" }}>
          <div style={{ position: "absolute", top: 3, left: autoLog ? 20 : 3, width: 16, height: 16, borderRadius: "50%", background: "#fff", transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
        </button>
        <div>
          <div style={{ fontSize: 13, color: autoLog ? "var(--text)" : "var(--text3)", fontWeight: 500 }}>Auto-log issue on fail</div>
          <div style={{ fontSize: 11, color: "var(--text3)" }}>Creates issue with deviation details</div>
        </div>
      </div>

      <SectionLabel text="Checks" action={
        <Btn onClick={() => setChecks(c => [...c, { param: "", target: "", actual: "", toleranceId: part ? part.toleranceId : "", deviation: null, result: "", isProfile: isProfile }])} variant="secondary" size="xs" iconLeft="plus">Add</Btn>
      } />

      {checks.map((c, i) => (
        <div key={i} style={{ background: "var(--surface2)", borderRadius: "var(--radius-md)", padding: 14, marginBottom: 10, border: "1px solid var(--border)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}>
            <Field label="Parameter">
              <Sel value={c.param} onChange={v => updateCheck(i, "param", v)} options={(QC_PARAMS[level] || []).map(p => ({ value: p, label: p }))} placeholder="Select" />
            </Field>
            {c.isProfile || isProfile
              ? <Field label="Band"><div className="rff-input" style={{ background: "var(--blue-bg)", color: "var(--blue)", fontSize: 12, fontWeight: 600 }}>{c.param && PROFILE_BANDS[c.param] ? PROFILE_BANDS[c.param].min + "/" + PROFILE_BANDS[c.param].max + " " + PROFILE_BANDS[c.param].unit : "—"}</div></Field>
              : <Field label="Tol. Ref"><Sel value={c.toleranceId} onChange={v => updateCheck(i, "toleranceId", v)} options={[{ value: "", label: "None" }, ...tolerances.map(t => ({ value: t.id, label: t.id + " [" + t.standard + "]" }))]} /></Field>
            }
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <Field label="Target"><Inp type="number" value={c.target} onChange={v => updateCheck(i, "target", v)} placeholder="nominal" /></Field>
            <Field label="Actual"><Inp type="number" value={c.actual} onChange={v => updateCheck(i, "actual", v)} placeholder="measured" /></Field>
          </div>
          {c.deviation !== null && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 8 }}>
              {[["Target", c.target, "var(--text3)"], ["Actual", c.actual, "var(--text)"], ["Deviation", (c.deviation >= 0 ? "+" : "") + c.deviation, c.result === "OK" ? "var(--green)" : "var(--red)"]].map(([lbl, val, col]) => (
                <div key={lbl} style={{ background: "var(--surface)", borderRadius: "var(--radius-sm)", padding: "8px 10px", textAlign: "center", border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: 10, color: "var(--text3)", marginBottom: 3, fontWeight: 500 }}>{lbl.toUpperCase()}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: col, fontFamily: "monospace" }}>{val}</div>
                </div>
              ))}
            </div>
          )}
          {c.result && (
            <div style={{ textAlign: "center", padding: "9px", borderRadius: "var(--radius-sm)", marginTop: 10, fontWeight: 700, fontSize: 13, background: c.result === "OK" ? "var(--green-bg)" : "var(--red-bg)", color: c.result === "OK" ? "var(--green)" : "var(--red)", display: "flex", alignItems: "center", justifyContent: "center", gap: 7 }}>
              <Icon name={c.result === "OK" ? "ok" : "reject"} size={14} color="currentColor" />
              {c.result === "OK" ? "Within Tolerance" : "Out of Tolerance"}
            </div>
          )}
        </div>
      ))}
      <Btn onClick={submit} variant="primary" full disabled={!partId || !inspector || checks.some(c => !c.param || c.actual === "")}>Submit QC Record</Btn>

      {pastQC.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <SectionLabel text="Previous Records" />
          {pastQC.map(q => (
            <div key={q.id} style={{ border: "1px solid " + (q.passed ? "var(--green-bg)" : "var(--red-bg)"), borderRadius: "var(--radius-md)", padding: "12px 14px", marginBottom: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 12, color: "var(--text3)" }}>{q.date} · {q.level} · {q.inspector}</span>
                <Chip label={q.passed ? "Passed" : "Failed"} dot />
              </div>
              {q.checks.map((ch, idx) => (
                <div key={idx} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "3px 0", borderTop: idx > 0 ? "1px solid var(--border)" : "none" }}>
                  <span style={{ color: "var(--text2)" }}>{ch.param}</span>
                  <span style={{ fontFamily: "monospace", fontWeight: 600, color: ch.result === "OK" ? "var(--green)" : "var(--red)" }}>{ch.deviation != null ? (ch.deviation >= 0 ? "+" : "") + ch.deviation : ch.result}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── ROLL STATIONS ─────────────────────────────────────────────────────────────
function RollStations({ rollStations, setRollStations, machines, parts, feedback, setFeedback }) {
  const [mFilter, setMFilter] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ machineId: "", stationNo: "", rollerSet: "", shaftId: "", gapSetting: "", notes: "" });
  const f = v => setForm(p => ({ ...p, ...v }));

  const updateAlign = (id, status) => {
    const u = rollStations.map(r => r.id === id ? { ...r, alignmentStatus: status } : r);
    setRollStations(u); DB.set("rff_rollstations", u);
  };

  const add = () => {
    if (!form.machineId || !form.stationNo) return;
    const st = { ...form, id: "RS-" + form.machineId.split("-")[2] + "-" + String(form.stationNo).padStart(2, "0"), alignmentStatus: "Pending", gapSetting: parseFloat(form.gapSetting) || 0, profileQcPassed: false };
    const u  = [...rollStations, st]; setRollStations(u); DB.set("rff_rollstations", u);
    setShowAdd(false); setForm({ machineId: "", stationNo: "", rollerSet: "", shaftId: "", gapSetting: "", notes: "" });
  };

  const filtered   = mFilter ? rollStations.filter(r => r.machineId === mFilter) : rollStations;
  const shaftParts = parts.filter(p => p.name.toLowerCase().includes("shaft"));
  const ALIGN_COLOR = { OK: "var(--green)", Adjust: "var(--amber)", Pending: "var(--text3)" };
  const ALIGN_BG    = { OK: "var(--green-bg)", Adjust: "var(--amber-bg)", Pending: "var(--surface3)" };

  const ok  = filtered.filter(r => r.alignmentStatus === "OK").length;
  const adj = filtered.filter(r => r.alignmentStatus === "Adjust").length;
  const pnd = filtered.filter(r => r.alignmentStatus === "Pending").length;
  const qcP = filtered.filter(r => r.profileQcPassed).length;

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 14, alignItems: "center" }}>
        <div style={{ flex: 1 }}>
          <Sel value={mFilter} onChange={setMFilter} options={[{ value: "", label: "All Machines" }, ...machines.map(m => ({ value: m.id, label: m.id.split("-")[2] + " · " + m.customer }))]} />
        </div>
        <Btn onClick={() => setShowAdd(true)} variant="primary" size="sm" iconLeft="plus">Station</Btn>
      </div>

      {filtered.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
          {[["OK", ok, "var(--green)"], ["Adjust", adj, "var(--amber)"], ["Pending", pnd, "var(--text3)"], ["Profile", qcP, "var(--violet)"]].map(([lbl, val, col]) => (
            <div key={lbl} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: "12px 0", textAlign: "center", boxShadow: "var(--shadow-sm)" }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: col }}>{val}</div>
              <div style={{ fontSize: 9, color: "var(--text3)", fontWeight: 600, marginTop: 2 }}>{lbl}</div>
            </div>
          ))}
        </div>
      )}

      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", overflow: "hidden", boxShadow: "var(--shadow-sm)" }}>
        {filtered.length === 0 && <div style={{ textAlign: "center", color: "var(--text3)", padding: "32px 0" }}>No roll stations</div>}
        {filtered.sort((a, b) => a.stationNo - b.stationNo).map((r, i) => (
          <div key={r.id} style={{ padding: "14px 16px", borderTop: i > 0 ? "1px solid var(--border)" : "none" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ flex: 1, minWidth: 0, paddingRight: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3 }}>
                  <span style={{ fontSize: 15, fontWeight: 600, color: "var(--text)" }}>Station {r.stationNo}</span>
                  {r.profileQcPassed ? <Chip label="Profile OK" dot={false} /> : <span style={{ fontSize: 11, color: "var(--text3)" }}>Profile QC needed</span>}
                </div>
                <div style={{ fontSize: 12, color: "var(--text3)" }}>{r.rollerSet} · Gap: {r.gapSetting}mm</div>
                {r.shaftId && <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "monospace", marginTop: 2 }}>{r.shaftId}</div>}
                {r.notes   && <div style={{ fontSize: 12, color: "var(--amber)", marginTop: 3, display: "flex", alignItems: "center", gap: 5 }}><Icon name="warn" size={12} color="var(--amber)" />{r.notes}</div>}
              </div>
              <div style={{ display: "flex", gap: 4, flexWrap: "wrap", justifyContent: "flex-end" }}>
                {["OK", "Adjust", "Pending"].map(s => (
                  <button key={s} onClick={() => updateAlign(r.id, s)}
                    style={{ padding: "4px 9px", fontSize: 11, fontWeight: r.alignmentStatus === s ? 700 : 500, borderRadius: 7, border: "1px solid " + (r.alignmentStatus === s ? ALIGN_COLOR[s] : "var(--border)"), background: r.alignmentStatus === s ? ALIGN_BG[s] : "var(--surface2)", color: r.alignmentStatus === s ? ALIGN_COLOR[s] : "var(--text3)", cursor: "pointer", fontFamily: "var(--font)" }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {showAdd && (
        <Modal title="Add Station" onClose={() => setShowAdd(false)}>
          <Field label="Machine"><Sel value={form.machineId} onChange={v => f({ machineId: v })} options={machines.map(m => ({ value: m.id, label: m.id + " · " + m.customer }))} placeholder="Select" /></Field>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <Field label="Station No."><Inp type="number" value={form.stationNo} onChange={v => f({ stationNo: v })} placeholder="1" /></Field>
            <Field label="Gap (mm)"><Inp type="number" value={form.gapSetting} onChange={v => f({ gapSetting: v })} placeholder="1.5" /></Field>
          </div>
          <Field label="Roller Set"><Inp value={form.rollerSet} onChange={v => f({ rollerSet: v })} placeholder="RS-SET-A" /></Field>
          <Field label="Shaft"><Sel value={form.shaftId} onChange={v => f({ shaftId: v })} options={[{ value: "", label: "None" }, ...shaftParts.map(p => ({ value: p.id, label: p.id }))]} /></Field>
          <Field label="Notes"><Inp value={form.notes} onChange={v => f({ notes: v })} placeholder="Alignment notes..." /></Field>
          <div style={{ display: "flex", gap: 8 }}>
            <Btn onClick={() => setShowAdd(false)} variant="secondary" full>Cancel</Btn>
            <Btn onClick={add} variant="primary" full disabled={!form.machineId || !form.stationNo}>Add</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── TOLERANCE MASTER ──────────────────────────────────────────────────────────
function ToleranceMaster({ tolerances, setTolerances, currentUser }) {
  const [search,  setSearch]  = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [filter,  setFilter]  = useState("All");
  const [form, setForm] = useState({ partType: "", feature: "", standard: "", min: "", max: "", process: "", baseSize: "", toleranceClass: "" });
  const f          = v => setForm(p => ({ ...p, ...v }));
  const canManage  = can(currentUser, "manage_tolerances");
  const TOL_CLASSES = ["clearance", "transition", "interference", "symmetric", "general", "geometric", "surface", "form", "material", "profile"];

  const add = () => {
    if (!form.partType || !form.feature || !form.standard) return;
    const t = { ...form, id: "T" + String(tolerances.length + 1).padStart(3, "0"), min: parseFloat(form.min) || 0, max: parseFloat(form.max) || 0, baseSize: parseFloat(form.baseSize) || 0 };
    const u = [...tolerances, t]; setTolerances(u); DB.set("rff_tolerances", u);
    setShowAdd(false); setForm({ partType: "", feature: "", standard: "", min: "", max: "", process: "", baseSize: "", toleranceClass: "" });
  };

  const partTypes = [...new Set(tolerances.map(t => t.partType))];
  const filtered  = tolerances.filter(t =>
    (filter === "All" || t.partType === filter) &&
    (!search || [t.partType, t.feature, t.standard, t.process, t.toleranceClass || ""].join(" ").toLowerCase().includes(search.toLowerCase()))
  );
  const grouped = filtered.reduce((acc, t) => { (acc[t.partType] = acc[t.partType] || []).push(t); return acc; }, {});

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
        <div style={{ flex: 1 }}><Inp value={search} onChange={setSearch} placeholder="Search standards..." /></div>
        {canManage && <Btn onClick={() => setShowAdd(true)} variant="primary" size="sm" iconLeft="plus">Add</Btn>}
      </div>
      <div style={{ display: "flex", gap: 6, marginBottom: 14, overflowX: "auto", paddingBottom: 2 }}>
        {["All", ...partTypes].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            style={{ whiteSpace: "nowrap", padding: "5px 12px", borderRadius: 99, fontSize: 12, fontWeight: 500, border: "1px solid " + (filter === s ? "var(--accent)" : "var(--border)"), cursor: "pointer", fontFamily: "var(--font)", background: filter === s ? "var(--accent)" : "var(--surface2)", color: filter === s ? "var(--bg)" : "var(--text2)" }}>
            {s}
          </button>
        ))}
      </div>
      <div style={{ background: "var(--red-bg)", borderRadius: "var(--radius-sm)", padding: "9px 12px", marginBottom: 14, fontSize: 12, color: "var(--red)", display: "flex", alignItems: "center", gap: 6 }}>
        <Icon name="lock" size={13} color="var(--red)" />Manual tolerance entry disabled. Standards only from this master table.
      </div>
      {Object.entries(grouped).map(([type, tols]) => (
        <div key={type} style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: "var(--text3)", fontWeight: 600, letterSpacing: 0.8, textTransform: "uppercase", marginBottom: 8 }}>{type}</div>
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", overflow: "hidden", boxShadow: "var(--shadow-sm)" }}>
            {tols.map((t, i) => (
              <div key={t.id} style={{ display: "grid", gridTemplateColumns: "auto 1fr auto auto", gap: 12, padding: "11px 15px", borderTop: i > 0 ? "1px solid var(--border)" : "none", alignItems: "center" }}>
                <span style={{ fontSize: 10, color: "var(--text3)", fontFamily: "monospace" }}>{t.id}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>{t.feature}</div>
                  <div style={{ fontSize: 11, color: "var(--text3)" }}>{t.process}{t.baseSize ? " · Ø" + t.baseSize : ""}{t.toleranceClass ? " · " + t.toleranceClass : ""}</div>
                </div>
                <span style={{ fontSize: 13, fontFamily: "monospace", fontWeight: 700, color: "var(--text)" }}>{t.standard}</span>
                <span style={{ fontSize: 11, fontFamily: "monospace", color: "var(--text3)", whiteSpace: "nowrap" }}>{t.min}/+{t.max}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div style={{ textAlign: "center", fontSize: 12, color: "var(--text3)", marginTop: 4 }}>{filtered.length} standards · ISO 286</div>
      {showAdd && (
        <Modal title="Add Standard" onClose={() => setShowAdd(false)}>
          <Field label="Part Type"><Sel value={form.partType} onChange={v => f({ partType: v })} options={[...partTypes, "Other"].map(p => ({ value: p, label: p }))} placeholder="Select" /></Field>
          <Field label="Feature"><Inp value={form.feature} onChange={v => f({ feature: v })} placeholder="e.g. OD Ø50" /></Field>
          <Field label="Tolerance Class"><Sel value={form.toleranceClass} onChange={v => f({ toleranceClass: v })} options={TOL_CLASSES.map(c => ({ value: c, label: c }))} placeholder="Select class" /></Field>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <Field label="Standard"><Inp value={form.standard} onChange={v => f({ standard: v })} placeholder="g6 / H7 / ±0.02" /></Field>
            <Field label="Base Size"><Inp type="number" value={form.baseSize} onChange={v => f({ baseSize: v })} placeholder="50" /></Field>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <Field label="Min Dev"><Inp type="number" value={form.min} onChange={v => f({ min: v })} placeholder="-0.025" /></Field>
            <Field label="Max Dev"><Inp type="number" value={form.max} onChange={v => f({ max: v })} placeholder="+0.025" /></Field>
          </div>
          <Field label="Process"><Sel value={form.process} onChange={v => f({ process: v })} options={PROCESSES} placeholder="Select" /></Field>
          <div style={{ display: "flex", gap: 8 }}>
            <Btn onClick={() => setShowAdd(false)} variant="secondary" full>Cancel</Btn>
            <Btn onClick={add} variant="primary" full disabled={!form.partType || !form.feature || !form.standard}>Add Standard</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── ISSUES / FEEDBACK ─────────────────────────────────────────────────────────
function Feedback({ feedback, setFeedback, machines, parts, linkedPartId, setLinkedPartId }) {
  const linkedPart = linkedPartId ? parts.find(p => p.id === linkedPartId) : null;
  const [showAdd,  setShowAdd]  = useState(!!linkedPartId);
  const [viewMode, setViewMode] = useState("open");
  const [form, setForm] = useState({ machineId: linkedPart ? linkedPart.machineId : "", partId: linkedPartId || "", issue: "", rootCause: "", fix: "", severity: "High" });
  const f = v => setForm(p => ({ ...p, ...v }));

  const add = () => {
    if (!form.machineId || !form.issue) return;
    const u = [{ ...form, id: "FB-" + Date.now(), date: new Date().toISOString().slice(0, 10), status: "Open", source: "manual" }, ...feedback];
    setFeedback(u); DB.set("rff_feedback", u);
    setShowAdd(false); setLinkedPartId && setLinkedPartId(null);
    setForm({ machineId: "", partId: "", issue: "", rootCause: "", fix: "", severity: "High" });
  };

  const close = id => {
    const u = feedback.map(fb => fb.id === id ? { ...fb, status: "Closed" } : fb);
    setFeedback(u); DB.set("rff_feedback", u);
  };

  const addRC = (id, rc, fix) => {
    const u = feedback.map(fb => fb.id === id ? { ...fb, rootCause: rc, fix } : fb);
    setFeedback(u); DB.set("rff_feedback", u);
  };

  const open   = feedback.filter(fb => fb.status !== "Closed");
  const closed = feedback.filter(fb => fb.status === "Closed");
  const auto   = feedback.filter(fb => fb.source === "auto-qc");
  const display = viewMode === "open" ? open : viewMode === "closed" ? closed : auto;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div style={{ display: "flex", gap: 6 }}>
          {[["open", "Open (" + open.length + ")"], ["auto", "Auto (" + auto.length + ")"], ["closed", "Closed (" + closed.length + ")"]].map(([v, l]) => (
            <button key={v} onClick={() => setViewMode(v)}
              style={{ padding: "6px 12px", borderRadius: 99, fontSize: 12, fontWeight: 500, border: "1px solid " + (viewMode === v ? "var(--accent)" : "var(--border)"), cursor: "pointer", fontFamily: "var(--font)", background: viewMode === v ? "var(--accent)" : "var(--surface2)", color: viewMode === v ? "var(--bg)" : "var(--text2)" }}>
              {l}
            </button>
          ))}
        </div>
        <Btn onClick={() => setShowAdd(true)} variant="danger" size="sm" iconLeft="plus">Log</Btn>
      </div>

      {display.map(fb => {
        const m      = machines.find(m => m.id === fb.machineId);
        const lp     = fb.partId ? parts.find(p => p.id === fb.partId) : null;
        const isAuto = fb.source === "auto-qc";
        return (
          <Card key={fb.id} warn={isAuto && fb.status !== "Closed"}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
              <div>
                <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 3 }}>
                  {isAuto && <Chip label="Auto" dot={false} />}
                  <span style={{ fontSize: 12, color: "var(--text3)" }}>{fb.date}</span>
                  {m && <span style={{ fontSize: 12, color: "var(--text3)" }}>· {m.customer}</span>}
                </div>
                {lp && <div style={{ fontSize: 11, color: "var(--text3)", fontFamily: "monospace" }}>{lp.name}</div>}
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
                <Chip label={fb.severity} dot />
                <Chip label={fb.status}   dot />
              </div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text)", marginBottom: 6 }}>{fb.issue}</div>
            {isAuto && fb.status !== "Closed" && !fb.rootCause && <RootCauseInline issueId={fb.id} onSave={addRC} />}
            {fb.rootCause && <div style={{ fontSize: 12, color: "var(--text2)", marginBottom: 3 }}>Root cause: {fb.rootCause}</div>}
            {fb.fix       && <div style={{ fontSize: 12, color: "var(--green)", display: "flex", alignItems: "center", gap: 5 }}><Icon name="ok" size={12} color="var(--green)" />{fb.fix}</div>}
            {fb.status !== "Closed" && (
              <div style={{ marginTop: 10 }}><Btn onClick={() => close(fb.id)} variant="success" size="xs" iconLeft="ok">Close</Btn></div>
            )}
          </Card>
        );
      })}
      {display.length === 0 && !showAdd && <div style={{ textAlign: "center", color: "var(--text3)", padding: "40px 0" }}>No issues</div>}

      {showAdd && (
        <Modal title={linkedPartId ? "Log QC Failure" : "Log Issue"} onClose={() => { setShowAdd(false); setLinkedPartId && setLinkedPartId(null); }}>
          {linkedPart && <div style={{ background: "var(--red-bg)", borderRadius: "var(--radius-sm)", padding: "10px 12px", marginBottom: 14, fontSize: 12, color: "var(--red)" }}>Linked: {linkedPart.name}</div>}
          <Field label="Machine"><Sel value={form.machineId} onChange={v => f({ machineId: v })} options={machines.map(m => ({ value: m.id, label: m.id + " · " + m.customer }))} placeholder="Select" /></Field>
          <Field label="Linked Part"><Sel value={form.partId} onChange={v => f({ partId: v })} options={[{ value: "", label: "None" }, ...parts.filter(p => p.machineId === form.machineId || !form.machineId).map(p => ({ value: p.id, label: p.name }))]} /></Field>
          <Field label="Severity"><Sel value={form.severity} onChange={v => f({ severity: v })} options={["High", "Medium", "Low"]} /></Field>
          <Field label="Issue"><Inp value={form.issue} onChange={v => f({ issue: v })} placeholder="Describe the issue" /></Field>
          <Field label="Root Cause"><Inp value={form.rootCause} onChange={v => f({ rootCause: v })} placeholder="Why?" /></Field>
          <Field label="Fix"><Inp value={form.fix} onChange={v => f({ fix: v })} placeholder="Action taken" /></Field>
          <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
            <Btn onClick={() => { setShowAdd(false); setLinkedPartId && setLinkedPartId(null); }} variant="secondary" full>Cancel</Btn>
            <Btn onClick={add} variant="danger" full disabled={!form.machineId || !form.issue}>Log Issue</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

function RootCauseInline({ issueId, onSave }) {
  const [rc,   setRc]  = useState("");
  const [fix,  setFix] = useState("");
  const [open, setOpen]= useState(false);
  if (!open) return (
    <div style={{ marginBottom: 8 }}>
      <Btn onClick={() => setOpen(true)} variant="amber" size="xs" iconLeft="plus">Add Root Cause</Btn>
    </div>
  );
  return (
    <div style={{ background: "var(--surface2)", borderRadius: "var(--radius-sm)", padding: 12, marginBottom: 10, border: "1px solid var(--border)" }}>
      <Field label="Root Cause"><Inp value={rc}  onChange={setRc}  placeholder="Why?" /></Field>
      <Field label="Fix"><Inp value={fix} onChange={setFix} placeholder="Action..." /></Field>
      <Btn onClick={() => { onSave(issueId, rc, fix); setOpen(false); }} variant="success" size="xs" disabled={!rc} iconLeft="ok">Save</Btn>
    </div>
  );
}

// ── REPORTS ───────────────────────────────────────────────────────────────────
function Reports({ machines, parts, qcRecords, feedback, tolerances, rollStations }) {
  const total      = qcRecords.length;
  const qcPassed   = qcRecords.filter(q => q.passed).length;
  const qcFailed   = total - qcPassed;
  const passRate   = total ? Math.round(qcPassed / total * 100) : 0;
  const active     = machines.filter(m => m.status !== "Dispatch").length;
  const overdue    = machines.filter(m => m.status !== "Dispatch" && isOverdue(m.targetDate)).length;
  const openIss    = feedback.filter(f => f.status !== "Closed").length;
  const partsDone  = parts.filter(p => p.status === "Done").length;
  const dispatched = machines.filter(m => m.status === "Dispatch").length;
  const stOK       = rollStations.filter(r => r.alignmentStatus === "OK" && r.profileQcPassed).length;

  const kpis = [
    ["Pass Rate",  passRate + "%",            passRate > 80 ? "var(--green)" : "var(--amber)", "check"],
    ["QC Fail",    qcFailed,                  qcFailed > 0 ? "var(--red)"   : "var(--green)",  "reject"],
    ["Records",    total,                     "var(--text2)",                                  "list"],
    ["Active",     active,                    "var(--blue)",                                   "machine"],
    ["Overdue",    overdue,                   overdue > 0 ? "var(--red)"    : "var(--green)",  "alert"],
    ["Issues",     openIss,                   openIss > 0 ? "var(--amber)"  : "var(--green)",  "warn"],
    ["Parts Done", partsDone + "/" + parts.length, "var(--violet)",                            "flow"],
    ["Dispatched", dispatched,                "var(--green)",                                  "ok"],
    ["Stations",   stOK,                      "var(--green)",                                  "station"],
  ];

  return (
    <div>
      <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 22, color: "var(--text)", marginBottom: 4 }}>Production Report</div>
      <div style={{ fontSize: 12, color: "var(--text3)", marginBottom: 20 }}>{new Date().toLocaleDateString("en-IN", { weekday: "long", day: "2-digit", month: "long", year: "numeric" })}</div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 24 }}>
        {kpis.map(([l, v, c, ic]) => (
          <div key={l} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: "14px 10px", textAlign: "center", boxShadow: "var(--shadow-sm)" }}>
            <Icon name={ic} size={14} color="var(--text3)" style={{ margin: "0 auto 6px" }} />
            <div style={{ fontSize: 20, fontWeight: 700, color: c }}>{v}</div>
            <div style={{ fontSize: 9, color: "var(--text3)", fontWeight: 500, marginTop: 3, letterSpacing: 0.3 }}>{l.toUpperCase()}</div>
          </div>
        ))}
      </div>

      <SectionLabel text="Machine Summary" />
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", overflow: "hidden", boxShadow: "var(--shadow-sm)", marginBottom: 24 }}>
        {machines.map((m, i) => {
          const mp  = parts.filter(p => p.machineId === m.id);
          const dn  = mp.filter(p => p.status === "Done").length;
          const qcF = mp.filter(p => p.qcStatus === "Failed").length;
          const ov  = m.status !== "Dispatch" && isOverdue(m.targetDate);
          return (
            <div key={m.id} style={{ padding: "12px 16px", borderTop: i > 0 ? "1px solid var(--border)" : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text)" }}>{m.customer}</div>
                  <div style={{ fontSize: 11, color: "var(--text3)" }}>{dn}/{mp.length} parts{ov ? " · Overdue" : ""}</div>
                </div>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <Chip label={m.status} dot />
                  {qcF > 0 && <Chip label={qcF + " fail"} dot={false} />}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <SectionLabel text="Generate & Print" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {[
          ["QC Report",      total + " records",    () => printReport(buildQCReportHTML(machines, parts, qcRecords)),     "violet", "check"],
          ["Machine Report", machines.length + " machines", () => printReport(buildMachineReportHTML(machines, parts)), "blue",   "machine"],
        ].map(([t, sub, fn, col, ic]) => (
          <div key={t} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: 16, boxShadow: "var(--shadow-sm)" }}>
            <Icon name={ic} size={20} color="var(--text3)" style={{ marginBottom: 8 }} />
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 3 }}>{t}</div>
            <div style={{ fontSize: 12, color: "var(--text3)", marginBottom: 12 }}>{sub}</div>
            <Btn onClick={fn} variant={col} size="sm" full iconLeft="print">Print / PDF</Btn>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── SYNC PANEL ────────────────────────────────────────────────────────────────
function SyncPanel({ machines, parts, tolerances, qcRecords, feedback, rollStations, setMachines, setParts, setTolerances, setQcRecords, setFeedback, setRollStations, currentUser }) {
  const [importMsg, setImportMsg] = useState("");
  const [importOK,  setImportOK]  = useState(null);
  const fileRef    = useRef(null);
  const lastExport = DB.get("rff_last_export", null);
  const totalRecs  = machines.length + parts.length + qcRecords.length + feedback.length + rollStations.length;
  const canExport  = can(currentUser, "export");
  const canImport  = can(currentUser, "import");
  const canClear   = can(currentUser, "clear_data");

  const doExport = () => {
    exportAllData(machines, parts, tolerances, qcRecords, feedback, rollStations);
    DB.set("rff_last_export", ts());
  };

  const doImport = e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const r = new FileReader();
    r.onload = ev => {
      const d = importDataFromJSON(ev.target.result);
      if (!d) { setImportMsg("Invalid backup"); setImportOK(false); return; }
      if (d.machines)     { setMachines(d.machines);         DB.set("rff_machines",     d.machines); }
      if (d.parts)        { setParts(d.parts);               DB.set("rff_parts",        d.parts); }
      if (d.tolerances)   { setTolerances(d.tolerances);     DB.set("rff_tolerances",   d.tolerances); }
      if (d.qcRecords)    { setQcRecords(d.qcRecords);       DB.set("rff_qcrecords",    d.qcRecords); }
      if (d.feedback)     { setFeedback(d.feedback);         DB.set("rff_feedback",     d.feedback); }
      if (d.rollStations) { setRollStations(d.rollStations); DB.set("rff_rollstations", d.rollStations); }
      setImportMsg("Restored: " + (d.machines ? d.machines.length : 0) + " machines, " + (d.parts ? d.parts.length : 0) + " parts");
      setImportOK(true);
    };
    r.readAsText(file);
  };

  const clearAll = () => {
    if (!window.confirm("CLEAR ALL DATA?")) return;
    ["rff_machines","rff_parts","rff_tolerances","rff_qcrecords","rff_feedback","rff_rollstations","rff_last_export"].forEach(k => localStorage.removeItem(k));
    window.location.reload();
  };

  const storageSize = () => {
    try {
      let tot = 0;
      for (const k of Object.keys(localStorage)) { if (k.startsWith("rff_")) tot += (localStorage.getItem(k) || "").length; }
      return (tot / 1024).toFixed(1) + " KB";
    } catch { return "—"; }
  };

  return (
    <div>
      <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 22, color: "var(--text)", marginBottom: 4 }}>Data & Sync</div>
      <div style={{ fontSize: 12, color: "var(--text3)", marginBottom: 20 }}>Offline-first · All data local</div>

      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", padding: 16, marginBottom: 16, boxShadow: "var(--shadow-sm)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[["Storage", storageSize()], ["Records", totalRecs], ["Last Export", lastExport ? new Date(lastExport).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "Never"], ["Mode", "Offline"]].map(([l, v]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: "var(--text)" }}>{v}</div>
              <div style={{ fontSize: 11, color: "var(--text3)", fontWeight: 500, marginTop: 2 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <SectionLabel text="Export" />
      <Card>
        {canExport ? (
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500 }}>Export All Data</div>
              <div style={{ fontSize: 12, color: "var(--text3)" }}>{totalRecs} records · JSON</div>
            </div>
            <Btn onClick={doExport} variant="success" size="sm" iconLeft="download">Export</Btn>
          </div>
        ) : <LockBanner msg="Manager+ required to export" />}
      </Card>

      <SectionLabel text="Import" />
      <Card>
        {canImport ? (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>Import Backup</div>
                <div style={{ fontSize: 12, color: "var(--red)" }}>Overwrites data</div>
              </div>
              <Btn onClick={() => fileRef.current && fileRef.current.click()} variant="amber" size="sm" iconLeft="upload">Import</Btn>
            </div>
            <input ref={fileRef} type="file" accept=".json" onChange={doImport} style={{ display: "none" }} />
            {importMsg && (
              <div style={{ fontSize: 12, color: importOK ? "var(--green)" : "var(--red)", fontWeight: 500, marginTop: 10, padding: "8px 12px", background: importOK ? "var(--green-bg)" : "var(--red-bg)", borderRadius: "var(--radius-sm)" }}>
                {importOK ? "✓ " : "✗ "}{importMsg}
              </div>
            )}
          </div>
        ) : <LockBanner msg="Manager+ required to import" />}
      </Card>

      <SectionLabel text="Data Breakdown" />
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius-md)", overflow: "hidden", boxShadow: "var(--shadow-sm)", marginBottom: 16 }}>
        {[["Machines", machines.length, "machine"], ["Parts", parts.length, "list"], ["QC Records", qcRecords.length, "check"], ["Tolerances", tolerances.length, "ruler"], ["Roll Stations", rollStations.length, "station"], ["Issues", feedback.length, "alert"]].map(([l, v, ic], i) => (
          <div key={l} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderTop: i > 0 ? "1px solid var(--border)" : "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Icon name={ic} size={15} color="var(--text3)" />
              <span style={{ fontSize: 13, color: "var(--text2)" }}>{l}</span>
            </div>
            <span style={{ fontSize: 18, fontWeight: 700, color: "var(--text)" }}>{v}</span>
          </div>
        ))}
      </div>

      {canClear && (
        <>
          <SectionLabel text="Danger Zone" />
          <Card style={{ border: "1px solid var(--red-bg)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500, color: "var(--red)" }}>Clear All Data</div>
                <div style={{ fontSize: 12, color: "var(--text3)" }}>Admin only · Resets factory state</div>
              </div>
              <Btn onClick={clearAll} variant="danger" size="sm" iconLeft="trash">Clear</Btn>
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
export default function App() {
  useEffect(() => { injectStyles(); }, []);

  const [theme, setTheme] = useState(() => DB.get("rff_theme","dark"));
  useEffect(() => { document.documentElement.setAttribute("data-theme",theme); DB.set("rff_theme",theme); }, [theme]);

  // Auth
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = DB.get("rff_session",null);
    return saved ? SYSTEM_USERS.find(u=>u.id===saved) || null : null;
  });
  const handleLogin = (u) => { setCurrentUser(u); DB.set("rff_session",u.id); };
  const handleLogout = () => { setCurrentUser(null); DB.set("rff_session",null); };

  const seed = (key,data) => DB.get(key,null) || (() => { DB.set(key,data); return data; })();
  const [machines,    setMachines]    = useState(() => seed("rff_machines",    SEED_MACHINES));
  const [parts,       setParts]       = useState(() => seed("rff_parts",       SEED_PARTS));
  const [tolerances,  setTolerances]  = useState(() => seed("rff_tolerances",  SEED_TOLERANCES));
  const [qcRecords,   setQcRecords]   = useState(() => seed("rff_qcrecords",   SEED_QC));
  const [feedback,    setFeedback]    = useState(() => DB.get("rff_feedback",  []));
  const [rollStations,setRollStations]= useState(() => seed("rff_rollstations",SEED_ROLL_STATIONS));
  const [operators,   setOperators]   = useState(() => DB.get("rff_operators",null) || (() => { DB.set("rff_operators",DEFAULT_OPERATORS); return DEFAULT_OPERATORS; })());

  const [tab,          setTab]          = useState("dashboard");
  const [selMachineId, setSelMachineId] = useState(null);
  const [qcPartModal,  setQcPartModal]  = useState(null);
  const [activeOp,     setActiveOp]     = useState("M1");
  const [linkedPartId, setLinkedPartId] = useState(null);
  const [offline,      setOffline]      = useState(!navigator.onLine);
  const [qrModal,      setQrModal]      = useState(null);
  const [scanOpen,     setScanOpen]     = useState(false);
  const [drawerOpen,   setDrawerOpen]   = useState(false);
  const [aiEnabled,    setAiEnabled]    = useState(() => DB.get("rff_ai_enabled",false));
  const [aiOpen,       setAiOpen]       = useState(false);

  useEffect(() => { DB.set("rff_ai_enabled",aiEnabled); }, [aiEnabled]);
  useEffect(() => {
    window.addEventListener("online",  () => setOffline(false));
    window.addEventListener("offline", () => setOffline(true));
  }, []);

  const handleLogIssue = (partId) => { setLinkedPartId(partId); setQcPartModal(null); setTab("issues"); };
  const handleScan = (parsed, raw) => {
    setScanOpen(false);
    if (!parsed) return;
    if (parsed.nav==="part") { const part=parts.find(p=>p.id===parsed.id||p.id===raw); if(part) setQcPartModal(part); else alert("Part not found: "+(parsed.id||raw)); }
    else if (parsed.nav==="machine") { setSelMachineId(parsed.id); setTab("machines"); }
  };
  const navigateTo = (tabId, machineId = null) => { setTab(tabId); if(machineId) setSelMachineId(machineId); };

  const openIss = feedback.filter(f=>f.status!=="Closed").length;
  const qcFails = parts.filter(p=>p.qcStatus==="Failed").length;
  const autoIss = feedback.filter(f=>f.source==="auto-qc"&&f.status!=="Closed").length;

  const TITLES = { dashboard:"Overview", workboard:"My Work", machines:"Machines", bom:"Bill of Materials", qc:"QC Inspection", stations:"Roll Stations", tolerance:"Tolerance Master", issues:"Issues", reports:"Reports", sync:"Data & Sync", operators:"Operators", projects:"Projects" };

  if (!currentUser) return (
    <div data-theme={theme} className="rff-root">
      <LoginScreen onLogin={handleLogin} />
    </div>
  );

  const commonProps = { currentUser, operators };

  return (
    <div className="rff-root">
      {offline && <div style={{ background:"var(--amber-bg)", color:"var(--amber)", textAlign:"center", padding:"6px 0", fontSize:12, fontWeight:600, borderBottom:"1px solid var(--border)", letterSpacing:0.3 }}>Offline · Data saved locally</div>}

      {/* Header */}
      <div style={{ position:"sticky", top:offline?32:0, background:"var(--bg)", borderBottom:"1px solid var(--border)", padding:"0 16px", display:"flex", alignItems:"center", justifyContent:"space-between", zIndex:100, height:56 }}>
        {/* Hamburger */}
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={()=>setDrawerOpen(true)} style={{ width:34, height:34, borderRadius:10, background:"var(--surface2)", border:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <Icon name="menu" size={16} color="var(--text2)" />
          </button>
          <div style={{ display:"flex", alignItems:"baseline", gap:7 }}>
            <span style={{ fontFamily:"var(--font-serif)", fontStyle:"italic", fontSize:20, color:"var(--text)", fontWeight:400, letterSpacing:-0.5 }}>Forge</span>
            <span style={{ fontSize:11, color:"var(--text3)", fontWeight:500 }}>v7</span>
          </div>
        </div>

        <div style={{ display:"flex", alignItems:"center", gap:6 }}>
          {autoIss>0&&<Chip label={`${autoIss} auto`} dot />}
          {qcFails>0&&<Chip label={`${qcFails} QC`} dot />}

          {/* Scan */}
          <button onClick={()=>setScanOpen(true)} style={{ width:34, height:34, borderRadius:10, background:"var(--surface2)", border:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <Icon name="scan" size={15} color="var(--text2)" />
          </button>

          {/* AI Toggle ⚡ */}
          <button onClick={()=>{ if(!aiEnabled){setAiEnabled(true);setAiOpen(true);}else{setAiOpen(o=>!o);} }}
            style={{ width:34, height:34, borderRadius:10, background:aiEnabled?"var(--amber-bg)":"var(--surface2)", border:"1px solid "+String(aiEnabled?"var(--amber)":"var(--border)"), display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <Icon name="lightning" size={15} color={aiEnabled?"var(--amber)":"var(--text2)"} className={aiEnabled?"ai-pulse":""} />
          </button>

          {/* Theme */}
          <button onClick={()=>setTheme(t=>t==="dark"?"light":"dark")} style={{ width:34, height:34, borderRadius:10, background:"var(--surface2)", border:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <Icon name={theme==="dark"?"sun":"moon"} size={15} color="var(--text2)" />
          </button>

          {/* User avatar */}
          <div style={{ width:32, height:32, borderRadius:"50%", background:"var(--surface3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:"var(--text2)", cursor:"pointer" }} onClick={()=>setDrawerOpen(true)}>
            {currentUser.avatar}
          </div>
        </div>
      </div>

      {/* Page title */}
      <div style={{ padding:"16px 16px 0", borderBottom:"1px solid var(--border)", background:"var(--bg)" }}>
        <div style={{ fontSize:24, fontFamily:"var(--font-serif)", fontStyle:"italic", color:"var(--text)", fontWeight:400, paddingBottom:14, letterSpacing:-0.5 }}>{TITLES[tab]}</div>
      </div>

      {/* Content */}
      <div style={{ padding:"20px 16px 80px" }}>
        {tab==="dashboard"  && <Dashboard machines={machines} parts={parts} qcRecords={qcRecords} feedback={feedback} setTab={setTab} setActiveOp={setActiveOp} operators={operators} />}
        {tab==="workboard"  && <Workboard parts={parts} setParts={setParts} qcRecords={qcRecords} machines={machines} tolerances={tolerances} activeOp={activeOp} setActiveOp={setActiveOp} onOpenQC={p=>setQcPartModal(p)} onShowQR={p=>setQrModal({item:p,type:"part"})} operators={operators} />}
        {tab==="machines"&&!selMachineId && <Machines machines={machines} setMachines={setMachines} parts={parts} qcRecords={qcRecords} onSelectMachine={id=>setSelMachineId(id)} onShowQR={m=>setQrModal({item:m,type:"machine"})} currentUser={currentUser} />}
        {tab==="machines"&&selMachineId  && <MachineDetail machineId={selMachineId} machines={machines} parts={parts} setParts={setParts} qcRecords={qcRecords} tolerances={tolerances} onBack={()=>setSelMachineId(null)} onOpenQC={p=>setQcPartModal(p)} onShowQR={p=>setQrModal({item:p,type:"part"})} currentUser={currentUser} />}
        {tab==="bom"        && <BOM parts={parts} setParts={setParts} machines={machines} tolerances={tolerances} qcRecords={qcRecords} onOpenQC={p=>setQcPartModal(p)} onShowQR={p=>setQrModal({item:p,type:"part"})} currentUser={currentUser} operators={operators} />}
        {tab==="qc"         && <QCInspection qcRecords={qcRecords} setQcRecords={setQcRecords} parts={parts} setParts={setParts} tolerances={tolerances} machines={machines} feedback={feedback} setFeedback={setFeedback} initialPart={null} onLogIssue={handleLogIssue} currentUser={currentUser} />}
        {tab==="stations"   && <RollStations rollStations={rollStations} setRollStations={setRollStations} machines={machines} parts={parts} feedback={feedback} setFeedback={setFeedback} />}
        {tab==="tolerance"  && <ToleranceMaster tolerances={tolerances} setTolerances={setTolerances} currentUser={currentUser} />}
        {tab==="issues"     && <Feedback feedback={feedback} setFeedback={setFeedback} machines={machines} parts={parts} linkedPartId={linkedPartId} setLinkedPartId={setLinkedPartId} />}
        {tab==="reports"    && <Reports machines={machines} parts={parts} qcRecords={qcRecords} feedback={feedback} tolerances={tolerances} rollStations={rollStations} />}
        {tab==="sync"       && <SyncPanel machines={machines} parts={parts} tolerances={tolerances} qcRecords={qcRecords} feedback={feedback} rollStations={rollStations} setMachines={setMachines} setParts={setParts} setTolerances={setTolerances} setQcRecords={setQcRecords} setFeedback={setFeedback} setRollStations={setRollStations} currentUser={currentUser} />}
        {tab==="operators"  && <OperatorManager operators={operators} setOperators={setOperators} currentUser={currentUser} />}
        {tab==="projects"   && <ProjectPanel machines={machines} setMachines={setMachines} parts={parts} setParts={setParts} qcRecords={qcRecords} setQcRecords={setQcRecords} currentUser={currentUser} onNavigate={navigateTo} />}
      </div>

      {/* QC Modal */}
      {qcPartModal && (
        <Modal title={qcPartModal.name} onClose={()=>setQcPartModal(null)} wide>
          <QCInspection qcRecords={qcRecords} setQcRecords={setQcRecords} parts={parts} setParts={setParts} tolerances={tolerances} machines={machines} feedback={feedback} setFeedback={setFeedback} initialPart={qcPartModal} onClose={()=>setQcPartModal(null)} onLogIssue={handleLogIssue} currentUser={currentUser} />
        </Modal>
      )}

      {/* AI Panel Modal */}
      {aiOpen && (
        <Modal title="⚡ AI Assistant — Llama 3.3 70B" onClose={()=>setAiOpen(false)} wide>
          <AIPanel machines={machines} parts={parts} qcRecords={qcRecords} feedback={feedback} onClose={()=>setAiOpen(false)} />
        </Modal>
      )}

      {qrModal   && <QRCodeModal item={qrModal.item} type={qrModal.type} onClose={()=>setQrModal(null)} />}
      {scanOpen  && <QRScanner onScan={handleScan} onClose={()=>setScanOpen(false)} />}
      {drawerOpen && <SideDrawer tab={tab} setTab={(t)=>{setTab(t);setSelMachineId(null);}} onClose={()=>setDrawerOpen(false)} currentUser={currentUser} onLogout={handleLogout} openIss={openIss} qcFails={qcFails} theme={theme} setTheme={setTheme} aiEnabled={aiEnabled} setAiEnabled={setAiEnabled} offline={offline} />}
    </div>
  );
}
