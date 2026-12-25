/* Search the report: Hebrew or English questions, answered with passages from the report itself. No AI, no server. */
(() => {
  if (document.documentElement.classList.contains('embed-post')) return;
  /* Hebrew word -> English stems used in the report */
  const HE = {
    'משרה':['job','employment','role'],'משרות':['job','employment','role'],'תפקיד':['role','job','occupation'],'תפקידים':['role','job','occupation'],'עבודה':['work','job','employment'],'עובד':['worker','employee'],'עובדים':['worker','employee','workforce'],'מקצוע':['occupation','profession','role'],'מקצועות':['occupation','profession','role'],
    'נוצרות':['creat','grow','growth','new'],'נוצרים':['creat','grow','new'],'חדשות':['new','creat','emerg'],'חדשים':['new','creat','emerg'],'צומחות':['grow','growth'],'צומחים':['grow','growth'],'גדלות':['grow','growth','fastest-growing'],'גדלים':['grow','growth','fastest-growing'],'צמיחה':['growth','grow'],'גדילה':['growth','grow'],'עולות':['grow','increas','rise'],
    'נמחקות':['displac','declin','lost'],'נמחקים':['displac','declin'],'נעלמות':['displac','declin','disappear'],'נעלמים':['displac','declin'],'נעלם':['displac','declin'],'מתכווצות':['declin','shrink'],'מתכווצים':['declin','shrink'],'ירידה':['declin','decreas','fall'],'יורדות':['declin','decreas'],'אובדן':['displac','loss','lost'],'פיטורים':['layoff','reduc','downsiz','workforce reduction'],'מחיקה':['displac'],
    'מיומנות':['skill'],'מיומנויות':['skill'],'כישורים':['skill','competenc'],'יכולות':['capabilit','skill'],'אוריינות':['literacy'],'חשיבה':['thinking'],'אנליטית':['analytical'],'יצירתית':['creative'],'יצירתיות':['creative','creativity'],'גמישות':['flexibility','resilience','agility'],'חוסן':['resilience'],'מנהיגות':['leadership'],'סקרנות':['curiosity'],'אמפתיה':['empathy'],'תכנות':['programming','coding'],'סייבר':['cyber','security'],'נתונים':['data'],'אנליטיקה':['analytic','data'],
    'הכשרה':['training','reskill','upskill'],'הכשרות':['training','reskill','upskill'],'הסבה':['reskill','redeploy','transition'],'למידה':['learning','training'],'פיתוח':['development','developing'],'קורס':['course'],'קורסים':['course'],'הדרכה':['training'],'תעודות':['credential','certificat'],'תואר':['degree'],'תארים':['degree'],'אקדמי':['degree','universit','academic'],'חינוך':['education'],'השכלה':['education','degree'],
    'גיוס':['hiring','recruit','talent'],'לגייס':['hiring','recruit'],'מועמדים':['candidate','applicant','applica'],'כישרונות':['talent'],'שימור':['retention','retain'],'ניידות':['mobility'],'מעבר':['transition','pathway','move'],'מעברים':['transition','pathway'],'העברה':['redeploy','transition','move'],
    'מעסיקים':['employer'],'מעסיק':['employer'],'ארגונים':['organization','employer','compan'],'ארגון':['organization','compan'],'חברות':['compan','firm'],'מנהלים':['manager','leader','executive'],'מנהל':['manager'],'הנהלה':['leadership','executive','management'],
    'אסטרטגיה':['strateg'],'אסטרטגיות':['strateg'],'תוכניות':['plan'],'מתכננים':['plan','expect'],'צפי':['expect','forecast','outlook'],'תחזית':['forecast','projection','outlook'],'מגמה':['trend','macrotrend'],'מגמות':['trend','macrotrend'],'סיכון':['risk'],'סיכונים':['risk'],'חסמים':['barrier'],'חסם':['barrier'],'שחיקה':['burnout','erosion','deskill'],'רווחה':['wellbeing','well-being'],
    'בינה':['ai','artificial'],'מלאכותית':['ai','artificial'],'אוטומציה':['automation','automat'],'סוכנים':['agent','agentic'],'רובוטים':['robot'],'רובוטיקה':['robotic'],'טכנולוגיה':['technolog'],'טכנולוגיות':['technolog'],'דיגיטלי':['digital'],'גנרטיבית':['generative','genai'],
    'שכר':['wage','pay','salar','earning'],'משכורת':['wage','salar'],'אינפלציה':['inflation'],'ריבית':['interest rate','interest'],'כלכלה':['econom'],'מיתון':['slowdown','recession'],'גיאופוליטיקה':['geopolit','geoeconom'],'אקלים':['climate'],'אנרגיה':['energy'],'ירוקה':['green'],'דמוגרפיה':['demograph','ageing','aging'],'הזדקנות':['ageing','aging'],'צעירים':['young','youth','graduate'],'נשים':['women','gender'],'מגדר':['gender'],'גיוון':['diversity','inclusion'],
    'ישראל':['israel'],'ארה״ב':['united states'],'ארצות':['united states'],'הברית':['united states'],'הודו':['india'],'סין':['china'],'גרמניה':['germany'],'בריטניה':['united kingdom'],'יפן':['japan'],'אירופה':['europe'],'אפריקה':['africa'],'אסיה':['asia'],
    'בנקאות':['banking','financial services','capital markets'],'בנקים':['bank'],'בנק':['bank'],'פיננסים':['financial','finance'],'ביטוח':['insurance'],'בריאות':['health'],'רפואה':['health','medical'],'קמעונאות':['retail'],'ייצור':['manufactur','production'],'תעשייה':['industr','manufactur'],'חקלאות':['agricultur','farm'],'בנייה':['construction','building'],'תחבורה':['transport','mobility'],'לוגיסטיקה':['logistic','supply chain'],'ממשלה':['government','public sector','policy'],'מדיניות':['policy','policies'],
    'אחיות':['nurse'],'קופאים':['cashier'],'פקידים':['clerk','clerical'],'מתכנתים':['developer','programmer','software'],'מפתחים':['developer'],'נהגים':['driver'],'מורים':['teacher'],'רואי':['accountant'],'חשבון':['accountant','accounting'],'מהנדסים':['engineer'],'מומחי':['specialist'],'מומחים':['specialist'],'אנליסטים':['analyst']
  };
  const STOP_HE = new Set('דוגמאות דוגמה דוגמא דוגמאות מה איך למה יש של על את עם אילו איזה איזו אלו כמה הם הן זה זו תן תני לי בבקשה האם לפי הדוח דוח עד אני רוצה מי גם או אבל כל יותר הכי ביותר שיש ישנם ישנן'.split(' '));
  const STOP_EN = new Set('the a an of to in and or for on by with is are be as at from that this which what how why who do does many much most more will expect expected employers employer report'.split(' '));
  const PRE = /^(ו|ה|ב|ל|מ|ש|כ){1,2}/;
  const GEO = new Set(['ישראל','ארה״ב','ארצות','הברית','הודו','סין','גרמניה','בריטניה','יפן','אירופה','אפריקה','אסיה','בנקאות','בנקים','בנק','פיננסים','ביטוח','בריאות','רפואה','קמעונאות','ייצור','תעשייה','חקלאות','בנייה','תחבורה','לוגיסטיקה','ממשלה']);
  /* Hebrew roots that mean the same thing on the page */
  const ALT = { 'נוצר':['גדל','יגדל','שיגדל','יוסיפ','שיוסיפ','חדש','צמיח'], 'גדל':['נוצר','יוסיפ','שיוסיפ','צמיח'], 'נעלמ':['מתכווצ','יתכווצ','יאבד','שיאבד','נמחק'], 'נמחק':['נעלמ','מתכווצ','יאבד','שיאבד'], 'מתכווצ':['נעלמ','יאבד','שיאבד'], 'הסב':['הכשר','יעבר'], 'הכשר':['הסב','יוכשר'] };

  let DATA = null, DOCS = null, DF = null, AVG = 0, PAGE = null;

  const enTok = s => (s.toLowerCase().match(/[a-z0-9][a-z0-9-]*/g) || []);
  const heTok = s => (s.match(/[\u0590-\u05FF״"׳']+/g) || []).map(w => w.replace(/["׳']/g, m => m === '"' ? '״' : ''));

  function variants(w) {
    const out = new Set([w]); let x = w;
    for (let i = 0; i < 2; i++) { const y = x.replace(/^(ו|ה|ב|ל|מ|ש|כ)/, ''); if (y.length < 3 || y === x) break; out.add(y); x = y; }
    for (const v of [...out]) for (const suf of ['ות', 'ים', 'ה', 'ת']) if (v.endsWith(suf) && v.length - suf.length >= 3) out.add(v.slice(0, -suf.length));
    return [...out].filter(v => v.length >= 3);
  }
  function heLookup(w) {
    const cands = [w];
    let x = w; for (let i = 0; i < 2; i++) { const y = x.replace(/^(ו|ה|ב|ל|מ|ש|כ)/, ''); if (y.length >= 2 && y !== x) { cands.push(y); x = y; } }
    for (const c of [...cands]) for (const suf of ['ות', 'ים', 'ה', 'ת']) if (c.endsWith(suf) && c.length - suf.length >= 2) cands.push(c.slice(0, -suf.length));
    for (const c of cands) if (HE[c]) return { stems: HE[c], base: c };
    for (const c of cands) { const k = Object.keys(HE).find(k => k.startsWith(c) && c.length >= 3); if (k) return { stems: HE[k], base: k }; }
    return null;
  }

  /* intents: Hebrew patterns that point to the report's exact wording */
  const INTENTS = [
    [/(משר|תפקיד|מקצוע).*(נוצר|גדל|צומח|חדש)|(נוצר|גדל|צומח|חדש).*(משר|תפקיד|מקצוע)/, ['fastest-growing','largest growing','largest-growing','growing roles','growing jobs']],
    [/(משר|תפקיד|מקצוע).*(נעלמ|נמחק|מתכווצ|יורד|ירידה)|(נעלמ|נמחק|מתכווצ).*(משר|תפקיד|מקצוע)/, ['fastest-declining','largest declining','largest-declining','declining roles','declining jobs']],
    [/(מיומנו|כישור).*(קשה|גיוס|לגייס|פער|חסר)|(קשה|פער|חסר).*(מיומנו|כישור)/, ['hardest to','skill gaps','skills gaps','talent shortage','hard-to-fill']],
    [/שחיקת מיומנו|שחיקה.*מיומנו|ניוון/, ['skill erosion','erosion']],
    [/הסבה|הכשרה מחדש/, ['reskilling','redeploy']],
  ];
  function parseQuery(q) {
    const groups = [];
    for (const [re, ph] of INTENTS) if (re.test(q)) groups.push({ he: null, en: ph, w: 2.5 });
    for (const w of heTok(q)) {
      if (STOP_HE.has(w) || STOP_HE.has(w.replace(PRE, ''))) continue;
      const hit = heLookup(w);
      groups.push({ he: w, en: hit ? hit.stems : [], geo: !!(hit && GEO.has(hit.base)) });
    }
    for (const w of enTok(q)) if (!STOP_EN.has(w) && w.length > 1) groups.push({ he: null, en: [w.replace(/(ies|es|s|ing|ed)$/, '') || w] });
    if (/\bai\b|בינה מלאכותית/i.test(q) && !groups.some(g => g.en.includes('ai'))) groups.push({ he: null, en: ['ai'] });
    groups.geo = groups.some(g => g.geo) || /\b(israel|bank|banking|india|china|germany|united|japan|europe|africa|asia|insurance|health|retail|manufactur)/i.test(q);
    return groups;
  }

  function prepare() {
    DOCS = DATA.map(d => enTok(d.t));
    AVG = DOCS.reduce((a, d) => a + d.length, 0) / DOCS.length;
    DF = new Map();
  }
  function df(stem) {
    if (DF.has(stem)) return DF.get(stem);
    const multi = stem.includes(' ');
    let n = 0;
    DATA.forEach((d, i) => { if (multi ? d.t.toLowerCase().includes(stem) : DOCS[i].some(t => t.startsWith(stem))) n++; });
    DF.set(stem, n); return n;
  }
  function tf(i, stem) {
    if (stem.includes(' ')) return (DATA[i].t.toLowerCase().split(stem).length - 1);
    let n = 0; for (const t of DOCS[i]) if (t.startsWith(stem)) n++; return n;
  }
  function searchReport(groups) {
    const G = groups.filter(g => g.en.length);
    if (!G.length) return [];
    const N = DATA.length, k1 = 1.2, b = 0.75;
    const res = [];
    for (let i = 0; i < N; i++) {
      let score = 0, hit = 0;
      for (const g of G) {
        let best = 0;
        for (const s of g.en) {
          const f = tf(i, s); if (!f) continue;
          const idf = Math.log(1 + (N - df(s) + 0.5) / (df(s) + 0.5));
          best = Math.max(best, idf * f * (k1 + 1) / (f + k1 * (1 - b + b * DOCS[i].length / AVG)));
        }
        if (best) { score += best * (g.w || 1); hit++; }
      }
      if (!score) continue;
      let w = Math.pow(hit / G.length, 2);
      if (DATA[i].p >= 114 && !groups.geo) w *= 0.35;
      if (/https?:\/\/|\(\d{4}\)\./.test(DATA[i].t)) w *= 0.3;
      res.push({ i, score: score * w });
    }
    return res.sort((a, b) => b.score - a.score).slice(0, 6).map(r => ({ ...DATA[r.i], stems: G.flatMap(g => g.en) }));
  }

  function collectPage() {
    const els = [...document.querySelectorAll('main .ki, main .glass:not(.ki), main h2, main li, main tr')];
    document.querySelectorAll('main h3').forEach(h => { const b = h.parentElement; if (b && !els.includes(b)) els.push(b); });
    PAGE = els.filter(el => !el.closest('#qa') && el.innerText.trim().length > 12)
      .map(el => ({ el, t: el.innerText.replace(/\s+/g, ' ').trim() }));
  }
  function searchPage(groups) {
    const H = groups.filter(g => g.he && g.he.length >= 2).map(g => {
      const roots = new Set(variants(g.he));
      for (const r of [...roots]) for (const k in ALT) if (r.startsWith(k)) ALT[k].forEach(a => roots.add(a));
      return { ...g, roots: [...roots] };
    });
    if (!H.length) return [];
    return PAGE.map(p => {
      const words = heTok(p.t).flatMap(variants);
      const hit = H.filter(g => g.roots.some(r => words.some(w => w.startsWith(r)))).length;
      return { ...p, hit };
    }).filter(p => p.hit >= Math.max(1, Math.ceil(H.length * 0.6)))
      .sort((a, b) => b.hit - a.hit || a.t.length - b.t.length).slice(0, 3);
  }

  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function mark(text, stems) {
    let h = esc(text);
    const parts = [...new Set(stems)].filter(s => s.length > 1).sort((a, b) => b.length - a.length).map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    if (!parts.length) return h;
    return h.replace(new RegExp('\\b(' + parts.join('|') + ')[a-z-]*', 'gi'), '<mark>$&</mark>');
  }

  /* UI */
  const css = `
  #qa-btn{position:fixed;left:0;top:50%;z-index:60;display:flex;flex-direction:column;align-items:center;gap:12px;padding:14px 9px 16px 10px;border-radius:0 18px 18px 0;border:1px solid rgba(255,255,255,.14);border-left:0;background:linear-gradient(160deg,rgba(255,255,255,.12),rgba(255,255,255,.04));-webkit-backdrop-filter:blur(16px) saturate(140%);backdrop-filter:blur(16px) saturate(140%);color:#e8eef7;font:600 .86rem Heebo,sans-serif;letter-spacing:.02em;cursor:pointer;box-shadow:0 12px 34px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.12);transform:translate(-4px,-50%);transition:transform .28s cubic-bezier(.2,.8,.2,1),box-shadow .28s,background .28s,opacity .2s;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  #qa-btn .qi{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#4aa3ff,#2a74cc);color:#fff;box-shadow:0 0 0 4px rgba(51,140,237,.16),0 6px 16px rgba(42,116,204,.5)}
  #qa-btn .ql{writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap;line-height:1}
  #qa-btn kbd{font:600 .72rem ui-monospace,SFMono-Regular,Menlo,monospace;color:#aab6c8;border:1px solid rgba(255,255,255,.18);border-radius:6px;padding:1px 6px;background:rgba(255,255,255,.05)}
  #qa-btn:hover,#qa-btn:focus-visible{transform:translate(0,-50%);background:linear-gradient(160deg,rgba(255,255,255,.17),rgba(255,255,255,.06));box-shadow:0 16px 40px rgba(0,0,0,.45),0 0 0 1px rgba(74,163,255,.35),inset 0 1px 0 rgba(255,255,255,.16);outline:none}
  #qa-btn:active{transform:translate(0,-50%) scale(.96)}
  #qa-btn[aria-expanded="true"]{opacity:0;pointer-events:none;transform:translate(-100%,-50%)}
  #qa-backdrop{position:fixed;inset:0;z-index:60;background:rgba(4,8,16,.5);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);opacity:0;pointer-events:none;transition:opacity .25s}
  #qa-backdrop.open{opacity:1;pointer-events:auto}
  #qa{position:fixed;left:20px;bottom:20px;z-index:61;width:min(470px,calc(100vw - 40px));height:min(660px,calc(100dvh - 40px));display:flex;flex-direction:column;border-radius:22px;background:rgba(16,24,38,.92);backdrop-filter:blur(22px) saturate(140%);-webkit-backdrop-filter:blur(22px) saturate(140%);border:1px solid rgba(255,255,255,.12);box-shadow:0 30px 80px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.08);overflow:hidden;opacity:0;transform:translateY(16px) scale(.97);transform-origin:bottom left;pointer-events:none;visibility:hidden;transition:opacity .22s,transform .28s cubic-bezier(.2,.8,.2,1),visibility 0s .28s}
  #qa.open{opacity:1;transform:none;pointer-events:auto;visibility:visible;transition:opacity .22s,transform .28s cubic-bezier(.2,.8,.2,1)}
  #qa .grab{display:none}
  #qa .qa-head{position:relative;padding:18px 20px 14px;border-bottom:1px solid rgba(255,255,255,.07);background:linear-gradient(180deg,rgba(51,140,237,.12),transparent)}
  #qa .qa-head b{display:block;font-size:1.1rem;color:#eef2f8}
  #qa .qa-head span{font-size:.82rem;color:#9aa6b8}
  #qa .x{position:absolute;left:14px;top:14px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.07);color:#c9d2df;display:grid;place-items:center;cursor:pointer;transition:background .15s,transform .15s;-webkit-tap-highlight-color:transparent}
  #qa .x:hover{background:rgba(255,255,255,.14);color:#fff}
  #qa .x:active{transform:scale(.9)}
  #qa form{display:flex;gap:8px;margin-top:14px}
  #qa input{flex:1;min-width:0;padding:11px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:#eef2f8;font:16px Heebo,sans-serif;transition:border-color .15s,background .15s}
  #qa input::placeholder{color:#7d8aa0}
  #qa input:focus{outline:none;border-color:#338ced;background:rgba(51,140,237,.08);box-shadow:0 0 0 3px rgba(51,140,237,.22)}
  #qa form button{padding:11px 16px;border-radius:12px;border:0;background:#338ced;color:#fff;font:600 .95rem Heebo,sans-serif;cursor:pointer;transition:background .15s,transform .12s;-webkit-tap-highlight-color:transparent}
  #qa form button:hover{background:#2a7bd4}
  #qa form button:active{transform:scale(.95)}
  #qa .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
  #qa .chips button{padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.03);color:#c9d2df;font:.82rem Heebo,sans-serif;cursor:pointer;white-space:nowrap;transition:background .15s,border-color .15s,color .15s,transform .12s;-webkit-tap-highlight-color:transparent}
  #qa .chips button:hover{border-color:#338ced;color:#fff;background:rgba(51,140,237,.12)}
  #qa .chips button:active{transform:scale(.94)}
  #qa .chips button.on{background:#338ced;border-color:#338ced;color:#fff}
  #qa .out{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:6px 20px 20px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.22) transparent}
  #qa .out::-webkit-scrollbar{width:10px}
  #qa .out::-webkit-scrollbar-track{background:transparent;margin:8px 0}
  #qa .out::-webkit-scrollbar-thumb{background:rgba(255,255,255,.18);border-radius:10px;border:3px solid transparent;background-clip:padding-box}
  #qa .out::-webkit-scrollbar-thumb:hover{background:rgba(51,140,237,.7);background-clip:padding-box;border:3px solid transparent}
  #qa .grp{display:flex;align-items:center;gap:8px;font-size:.76rem;font-weight:600;letter-spacing:.02em;color:#8fa0b8;margin:16px 0 8px}
  #qa .grp::after{content:"";flex:1;height:1px;background:rgba(255,255,255,.08)}
  #qa .hit{position:relative;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.06);margin-bottom:8px;font-size:.9rem;line-height:1.6;color:#d6dde8;animation:qa-in .3s cubic-bezier(.2,.8,.2,1) both}
  #qa .hit:nth-child(3){animation-delay:.04s}#qa .hit:nth-child(4){animation-delay:.08s}#qa .hit:nth-child(5){animation-delay:.12s}#qa .hit:nth-child(6){animation-delay:.16s}
  @keyframes qa-in{from{opacity:0;transform:translateY(6px)}}
  #qa .hit.page{cursor:pointer;padding-left:34px;transition:background .15s,border-color .15s,transform .12s}
  #qa .hit.page::after{content:"←";position:absolute;left:14px;top:50%;transform:translateY(-50%);color:#6fb0f5;transition:transform .15s}
  #qa .hit.page:hover{background:rgba(51,140,237,.12);border-color:rgba(51,140,237,.35)}
  #qa .hit.page:hover::after{transform:translate(-3px,-50%)}
  #qa .hit.page:active{transform:scale(.985)}
  #qa .hit .en{direction:ltr;text-align:left;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden}
  #qa .hit.full .en{-webkit-line-clamp:unset}
  #qa .meta{display:flex;justify-content:space-between;align-items:center;margin-top:8px;font-size:.78rem;color:#8fa0b8}
  #qa .meta .pg{padding:2px 8px;border-radius:6px;background:rgba(255,255,255,.06)}
  #qa .meta button{background:none;border:0;color:#6fb0f5;font:600 .78rem Heebo,sans-serif;cursor:pointer;padding:4px 0}
  #qa .meta button:hover{color:#9ccaff}
  #qa mark{background:rgba(0,168,136,.3);color:#fff;border-radius:3px;padding:0 2px}
  #qa .empty{color:#9aa6b8;font-size:.9rem;padding:18px 0;text-align:center}
  #qa .spin{width:22px;height:22px;margin:24px auto 8px;border-radius:50%;border:2.5px solid rgba(255,255,255,.12);border-top-color:#338ced;animation:qa-spin .8s linear infinite}
  @keyframes qa-spin{to{transform:rotate(360deg)}}
  .qa-flash{outline:2px solid #00a888;outline-offset:4px;border-radius:14px;transition:outline-color 1.2s}
  @media (max-width:640px){
    #qa-btn{top:auto;left:14px;bottom:calc(16px + env(safe-area-inset-bottom));transform:none;padding:7px;border-radius:50%;border:1px solid rgba(255,255,255,.16)}
    #qa-btn .ql,#qa-btn kbd{display:none}
    #qa-btn .qi{width:42px;height:42px}
    #qa-btn:hover,#qa-btn:focus-visible{transform:none}
    #qa-btn:active{transform:scale(.94)}
    #qa-btn[aria-expanded="true"]{transform:scale(.8)}
    #qa{left:0;right:0;bottom:0;width:100%;height:86dvh;border-radius:22px 22px 0 0;border-bottom:0;transform:translateY(100%);transform-origin:bottom center;padding-bottom:env(safe-area-inset-bottom)}
    #qa.open{transform:none}
    #qa .grab{display:block;width:40px;height:5px;border-radius:3px;background:rgba(255,255,255,.25);margin:8px auto 0}
    #qa .qa-head{padding:10px 16px 12px}
    #qa .x{top:10px;left:10px}
    #qa .chips{flex-wrap:nowrap;overflow-x:auto;margin:12px -16px 0;padding:0 16px 2px;scrollbar-width:none}
    #qa .chips::-webkit-scrollbar{display:none}
    #qa .out{padding:4px 16px 20px}
    #qa .hit{font-size:.92rem}
  }
  @media (prefers-reduced-motion:reduce){#qa,#qa-btn,#qa .hit,#qa-backdrop{transition:none!important;animation:none!important}}`;
  document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
  document.body.insertAdjacentHTML('beforeend', `
  <button id="qa-btn" aria-expanded="false" aria-controls="qa" aria-label="חיפוש בדוח" title="חיפוש בדוח (/)"><span class="qi"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span><span class="ql">חיפוש בדוח</span><kbd>/</kbd></button>
  <div id="qa-backdrop"></div>
  <section id="qa" role="dialog" aria-label="חיפוש בדוח">
    <div class="grab"></div>
    <div class="qa-head">
      <button type="button" class="x" aria-label="סגירה"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <b>שאלו את הדוח</b>
      <span>התשובות הן קטעים מהדוח עצמו, באנגלית, עם מספר העמוד</span>
      <form><input type="search" placeholder="למשל, אילו משרות נוצרות?" aria-label="שאלה על הדוח"><button>חיפוש</button></form>
      <div class="chips">
        <button>אילו משרות נוצרות?</button><button>אילו משרות נעלמות?</button><button>מיומנויות שקשה לגייס</button><button>הכשרה והסבה</button><button>ישראל</button><button>בנקאות</button><button>שחיקת מיומנויות</button>
      </div>
    </div>
    <div class="out" aria-live="polite"></div>
  </section>`);

  const btn = document.getElementById('qa-btn'), box = document.getElementById('qa'), out = box.querySelector('.out'), input = box.querySelector('input');

  async function load() {
    if (DATA) return;
    out.innerHTML = '<div class="spin"></div><div class="empty" style="padding-top:0">טוען את הדוח…</div>';
    try {
      const r = await fetch('data/report-index.json');
      if (!r.ok) throw new Error(r.status);
      DATA = await r.json(); prepare(); collectPage();
      out.innerHTML = '';
    } catch (e) {
      out.innerHTML = '<div class="empty">לא הצלחתי לטעון את טקסט הדוח. נסו לרענן את העמוד.</div>';
      throw e;
    }
  }

  async function run(q) {
    q = q.trim(); if (!q) return;
    await load();
    const groups = parseQuery(q);
    const pg = searchPage(groups), rep = searchReport(groups);
    let h = '';
    if (pg.length) h += '<div class="grp">בעמוד הזה</div>' + pg.map((p, k) => `<div class="hit page" data-k="${k}">${esc(p.t.slice(0, 260))}${p.t.length > 260 ? '…' : ''}</div>`).join('');
    if (rep.length) h += '<div class="grp">מתוך הדוח</div>' + rep.map(r => `<div class="hit"><div class="en">${mark(r.t, r.stems)}</div><div class="meta"><span class="pg">עמ׳ ${r.p} בדוח</span><button type="button">הקטע המלא</button></div></div>`).join('');
    if (!h) h = '<div class="empty">לא מצאתי קטע מתאים. נסו מילה אחרת, או באנגלית (למשל nurses, reskilling).</div>';
    out.innerHTML = h; out.scrollTop = 0;
    out.querySelectorAll('.hit.page').forEach(el => el.addEventListener('click', () => {
      const t = pg[+el.dataset.k].el; t.scrollIntoView({ behavior: 'smooth', block: 'center' });
      t.classList.add('qa-flash'); setTimeout(() => t.classList.remove('qa-flash'), 1600);
      if (innerWidth < 640) toggle(false);
    }));
    out.querySelectorAll('.meta button').forEach(b => b.addEventListener('click', () => { const hit = b.closest('.hit'); hit.classList.toggle('full'); b.textContent = hit.classList.contains('full') ? 'פחות' : 'הקטע המלא'; }));
  }

  function toggle(open) {
    open = open ?? !box.classList.contains('open');
    box.classList.toggle('open', open); bd.classList.toggle('open', open && innerWidth < 640); btn.setAttribute('aria-expanded', open);
    if (open) { if (innerWidth >= 640) input.focus(); load().catch(() => {}); }
  }
  const bd = document.getElementById('qa-backdrop');
  btn.addEventListener('click', () => toggle());
  bd.addEventListener('click', () => toggle(false));
  box.querySelector('.x').addEventListener('click', () => { toggle(false); btn.focus(); });
  /* swipe down on the handle or header closes the sheet on mobile */
  let y0 = null;
  box.querySelector('.qa-head').addEventListener('touchstart', e => { if (!e.target.closest('input,button')) y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener('touchend', e => { if (y0 !== null && e.changedTouches[0].clientY - y0 > 70) toggle(false); y0 = null; }, { passive: true });
  box.querySelector('form').addEventListener('submit', e => { e.preventDefault(); box.querySelectorAll('.chips button').forEach(o => o.classList.toggle('on', o.textContent === input.value)); input.blur(); run(input.value); });
  box.querySelectorAll('.chips button').forEach(c => c.addEventListener('click', () => { box.querySelectorAll('.chips button').forEach(o => o.classList.toggle('on', o === c)); input.value = c.textContent; input.blur(); run(c.textContent); }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && box.classList.contains('open')) { toggle(false); btn.focus(); } });
  document.addEventListener('keydown', e => { if (e.key === '/' && !box.classList.contains('open') && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && !e.metaKey && !e.ctrlKey) { e.preventDefault(); toggle(true); } });
})();
