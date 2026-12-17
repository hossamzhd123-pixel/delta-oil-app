// leads128: adds the leads tab to the courier shell (staging trial)
(function(){
var tries=0;
var t=setInterval(function(){
  tries++;
  if(window.__leads128||tries>1200){clearInterval(t);return}
  var H=window.SHELL_HTML||'';
  if(!H||H.indexOf("const TABS=")<0)return;
  if(H.indexOf('الليدز')>=0){window.__leads128=1;clearInterval(t);return}
  try{
  var F=''
  +'var LURL128="https://script.google.com/macros/s/AKfycby0-wmAdoVRZQc5GspRSde_BUNTMDI2WPjLvrRJqx1dNABb7o44-hDmE-oDpMRaRgEdCQ/exec";'
  +'function l128cred(){try{return JSON.parse(sessionStorage.getItem("l128cred")||"null")}catch(e){return null}}'
  +'function l128set(p,c){try{sessionStorage.setItem("l128cred",JSON.stringify({phone:p,code:c}))}catch(e){}}'
  +'function l128clear(){try{sessionStorage.removeItem("l128cred")}catch(e){}}'
  +'function lj77_(a,x,cb){var cr=l128cred()||{phone:"",code:""};var id="lj"+Math.random().toString(36).slice(2);window[id]=function(d){try{delete window[id]}catch(e){};cb(d)};var s=document.createElement("script");s.src=LURL128+"?leadsApi=1&action="+a+x+"&phone="+encodeURIComponent(cr.phone)+"&code="+encodeURIComponent(cr.code)+"&callback="+id;s.onerror=function(){cb({ok:false,error:"net"})};document.body.appendChild(s)}'
  +'function l128login_(sec,rl){var old=document.getElementById("l128in");if(old)old.remove();var box=h("div",undefined,sec);box.id="l128in";box.className="card77";h("h3","دخول الليدز",box);var m=h("p","اكتب رقمك والكود اللي وصلك",box);m.style.color="#6b7280";var ph=document.createElement("input");ph.placeholder="رقم الموبايل";ph.type="tel";ph.style.cssText="display:block;width:100%;box-sizing:border-box;margin:6px 0;padding:10px;font:16px Arial";box.append(ph);var cd=document.createElement("input");cd.placeholder="الكود (٦ أرقام)";cd.inputMode="numeric";cd.maxLength=6;cd.style.cssText=ph.style.cssText;box.append(cd);var b=h("button","دخول",box);b.type="button";b.onclick=function(){var p=ph.value.trim(),c=cd.value.trim();if(!p||!c){m.textContent="لازم الرقم والكود";return}b.disabled=true;m.textContent="جارٍ التحقق";l128set(p,c);var dn=false;var tm=setTimeout(function(){if(dn)return;dn=true;b.disabled=false;l128clear();m.textContent="تعذر التحقق. جرّب تاني."},12000);lj77_("today","",function(d){if(dn)return;dn=true;clearTimeout(tm);if(d&&d.ok===true){l128set(p,c);box.remove();rl()}else{b.disabled=false;l128clear();m.textContent=(d&&d.error==="locked")?"تم القفل بعد محاولات خطأ. جرّب بعد ١٥ دقيقة.":"الرقم أو الكود غلط."}})};}'
  +'function leadsCard77_(box,L,cu,rl){var c=h("div",undefined,box);c.className="card77";h("h3",L.name,c);var m=h("p",L.category+" · "+(L.phoneKind==="mobile"?"موبايل":"أرضي"),c);m.style.color="#6b7280";var a=document.createElement("a");a.href="tel:"+L.phone;a.textContent="اتصل "+L.phone;a.style.cssText="display:block;font-weight:700;margin:6px 0";c.append(a);if(window.L128WA_&&L.wa){var wv=document.createElement("a");wv.href="https://wa.me/"+L.wa+"?text="+encodeURIComponent("السلام عليكم، أنا من دلتا أويل.");wv.target="_blank";wv.rel="noopener";wv.textContent="واتساب "+L.name;wv.style.cssText="display:block;font-weight:700;margin:6px 0;color:#1f7a3f";c.append(wv)}var q=h("p","محاولات: "+L.attempts+" · "+L.zone,c);q.style.color="#6b7280";var n=document.createElement("input");n.placeholder="ملاحظة";c.append(n);var o=[["no answer","لم يرد"],["wrong number","رقم غلط"],["interested","مهتم"],["not interested","غير مهتم"],["wants to start","عايز يبدأ"]];var r=h("div",undefined,c);r.className="grid77";o.forEach(function(t){var b=h("button",t[1],r);b.type="button";b.onclick=function(){b.disabled=true;lj77_("outcome","&leadId="+encodeURIComponent(L.id)+"&outcome="+encodeURIComponent(t[0])+"&note="+encodeURIComponent(n.value||""),function(d){if(!d||d.ok===false){b.disabled=false;if(d&&(d.error==="bad_credentials"||d.error==="locked"||d.error==="credentials required")){l128clear();rl()}else alert("خطأ: "+((d&&d.error)||""));return}rl()})}})}'
  +'function buildLeads77(s,main){if(main.querySelector("#leads77"))return;var sec=h("section",undefined,main);sec.id="leads77";var hd=h("div",undefined,sec);hd.className="card77";h("h2","ليدز النهاردة",hd);var st=h("p","جارٍ التحميل",hd);st.style.color="#6b7280";var bx=h("div",undefined,sec);var ld=function(){st.textContent="جارٍ التحميل";if(!l128cred()){st.textContent="";l128login_(sec,ld);return}lj77_("today","",function(d){bx.textContent="";if(!d||d.ok===false){if(d&&(d.error==="bad_credentials"||d.error==="locked"||d.error==="credentials required")){st.textContent="";l128clear();l128login_(sec,ld);return}st.textContent="تعذر التحميل: "+((d&&d.error)||"خطأ");return}st.textContent="مسموح النهاردة "+d.perDay+" · اتسجل "+d.usedToday+" · فاضل "+d.slots;window.L128WA_=d.wa||"";if(d.wa){var wl=document.createElement("a");wl.href="https://wa.me/"+d.wa;wl.target="_blank";wl.rel="noopener";wl.textContent="واتساب دلتا: "+d.wa;wl.style.cssText="display:inline-block;margin-top:4px;font-weight:700;color:#1f7a3f";hd.append(wl)}if(!d.leads||!d.leads.length){h("p","مفيش ليدز متبقية النهاردة.",bx);return}d.leads.forEach(function(L){leadsCard77_(bx,L,d.courier,ld)})})};ld()}';
  H=H.replace("const TABS=[['home','الرئيسية'],['route','خط السير'],['report','الكشف'],['menu','القائمة']];","const TABS=[['home','الرئيسية'],['route','خط السير'],['report','الكشف'],['leads','الليدز'],['menu','القائمة']];");
  H=H.replace("const IC={home:","const IC={leads:'M4 5h16v11H8l-4 4z',home:");
  H=H.replace("else if(n.id==='menu77')g='menu';","else if(n.id==='menu77')g='menu';else if(n.id==='leads77')g='leads';");
  H=H.replace("else if(g==='menu')show=tab77==='menu';","else if(g==='menu')show=tab77==='menu';else if(g==='leads')show=tab77==='leads';");
  H=H.replace("buildReport(s,main);buildMenu(s,main)","buildReport(s,main);buildMenu(s,main);buildLeads77(s,main)");
  H=H.replace("function buildHome(s,root)",F+";function buildHome(s,root)");
  window.SHELL_HTML=H;window.__leads128=1;clearInterval(t);
  }catch(e){window.__leads128=0}
},50);
})();

// courier-v2 adapter — replaces the Apps Script fetch transport in g.html.
// The UI (index.html gate + generated shell.js) is byte-identical to the staging
// courier app; only this layer changes:
//   identity : GIS credential -> Firebase Auth (session100). The {s,e} return
//              contract and the gate's localStorage keys ('gs','em','ent') are kept.
//   reads    : myVisits()/state come from Firestore change-listeners, so the UI's
//              30-second refresh costs Firestore reads only when data actually
//              changed (free-tier-safe for 80 couriers).
//   writes   : every mutation (result, noresult69, cash77, pkg79, pin76,
//              setCustomerType65, tripAction, altreq70, feedback68, closeDay86,
//              praiseOnce86, route preview/commit, entry85) is proxied through the
//              courier Apps Script endpoint (window.GAS_ENDPOINT -> PwaGateway.gs),
//              which verifies the Firebase ID token and forwards to the existing
//              receiver over the existing HMAC link. All validation, tier checks,
//              photo storage and sheet writes keep running in the proven code path,
//              and each write returns the receiver's own state object for render().
//   offline  : reads are served from the Firestore persistent cache; writes need
//              network, exactly like the old app (which had no offline writes).
(function () {
  "use strict";

  // ---- photo helper used by the shell's inline code: pic92(file) -> {type, data}.
  // Images compressed to <=1280px JPEG q0.7; PDF passed through with the same 3MB
  // guard and Arabic message as the current app. ----
  window.pic92 = function (file) {
    return new Promise(function (resolve, reject) {
      if (file.type === "application/pdf") {
        if (file.size > 3145728) { reject(new Error("ملف الـ PDF أكبر من 3MB. اضغط صورة أو ارفع PDF حتى 3MB.")); return; }
        const r = new FileReader();
        r.onload = function () { resolve({ type: "application/pdf", data: String(r.result).split(",")[1] }); };
        r.onerror = reject;
        r.readAsDataURL(file);
        return;
      }
      const img = new Image();
      img.onload = function () {
        const scale = Math.min(1, 1280 / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(img.src);
        resolve({ type: "image/jpeg", data: c.toDataURL("image/jpeg", 0.7).split(",")[1] });
      };
      img.onerror = reject;
      img.src = URL.createObjectURL(file);
    });
  };

  const ready = (async function () {
    const [{ initializeApp }, authMod, fsMod] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js"),
      import("https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js")
    ]);
    const app = initializeApp(window.FIREBASE_CONFIG);
    const auth = authMod.getAuth(app);
    const db = fsMod.initializeFirestore(app, {
      localCache: fsMod.persistentLocalCache({ tabManager: fsMod.persistentMultipleTabManager() })
    });

    let me = null;             // { email, doc } courier record
    let stateCache = null;     // latest pushed state object for this courier
    let listenersStarted = false;
    let resolveFirst = null;   // resolves on the first visits snapshot
    let closedDay = "", closedUntil = 0; // 60s local filter after closeDay86 (mirrors old server behavior)

    async function loginEmail() {
      await auth.authStateReady();
      const u = auth.currentUser;
      if (!u) throw new Error("token");
      let email = (u.email || "").toLowerCase();
      if (!email) { // phone+code (custom token) path: email rides in the token claims
        const tok = await u.getIdTokenResult();
        email = String(tok.claims.email || "").toLowerCase();
      }
      if (!email) throw new Error("token");
      return email;
    }

    async function courierDoc() {
      const email = await loginEmail();
      if (me && me.email === email) return me;
      const snap = await fsMod.getDoc(fsMod.doc(db, "couriers", email));
      if (!snap.exists() || snap.data().active === false) throw new Error("This Google account is not an authorized courier.");
      me = { email: email, doc: snap.data() };
      return me;
    }

    // entry85: the gateway refuses every write until a recent "entry" exists for
    // this courier (property ent85:<email>, set only by the entry85 action). The
    // PWA never performed that step, so every save/trip was rejected with
    // "Entry required" (shown as the access-denied message). Do it once per
    // session, from the courier's own record, before the first write.
    let entryDone = false;
    async function ensureEntry() {
      if (entryDone) return false;
      entryDone = true;
      try { localStorage.setItem("ent85dbg", "started"); } catch (e9) {}
      try {
        const m = await courierDoc();
        try { localStorage.setItem("ent85dbg", "doc:" + String(m && m.email) + ":" + Object.keys((m && m.doc) || {}).join(",")); } catch (e10) {}
        const d = (m && m.doc) || {};
        const name = String(d.name || "");
        let phone = String(d.phone || d.courierPhone || "");
        if (!phone) { try { phone = String(localStorage.getItem("cphone:" + String(m.email || "").toLowerCase()) || ""); } catch (e5) {} }
        if (!name || !phone) { try { localStorage.setItem("ent85dbg", "missing:" + name + ":" + phone); } catch (e11) {} return false; }
        const j = await proxyOnce("entry85", [name, phone], null);
        try { localStorage.setItem("ent85dbg", JSON.stringify({name: name, phone: phone, j: j})); } catch (e7) {}
        return !!(j && j.ok === true);
      } catch (e) { try { localStorage.setItem("ent85dbg", "ERR:" + String((e && e.message) || e)); } catch (e8) {} return false; }
    }

    function startListeners(email) {
      if (listenersStarted) return;
      listenersStarted = true;
      // One doc per courier holds the EXACT state object the old receiver/list
      // pipeline produced (pushed by FirestorePush.gs), so the shell renders
      // byte-identical data: visits rows, trips, pkgTypes, pkg/cash/settle maps.
      fsMod.onSnapshot(fsMod.doc(db, "states", email), function (d) {
        if (d.exists() && d.data().json) {
          try { stateCache = JSON.parse(d.data().json); } catch (e) {}
        }
        if (resolveFirst) { resolveFirst(); resolveFirst = null; }
      }, function () { if (resolveFirst) { resolveFirst(); resolveFirst = null; } });
    }

    // 60-70s local filter after closeDay86, mirroring the old server-side
    // closeFilter86_ (clears the day's visits and trips until the next list).
    function state() {
      const s = stateCache || { visits: [], trips: [] };
      if (closedDay && Date.now() < closedUntil) {
        const out = Object.assign({}, s);
        out.visits = (s.visits || []).filter(function (v) { return String(v[1]).slice(0, 10) !== closedDay; });
        out.trips = (s.trips || []).filter(function (t) { return !t || String(t.date || "").slice(0, 10) !== closedDay; });
        out.email = me.email;
        if (!out.courier && me && me.doc && me.doc.name) out.courier = me.doc.name;
        return out;
      }
      const out2 = Object.assign({ email: me.email }, s);
      if (!out2.courier && me && me.doc && me.doc.name) out2.courier = me.doc.name;
      return out2;
    }

    // ---- write path: verified proxy through the Apps Script gateway ----
    // Write fns get a per-action request id (rid). The gateway dedupes by rid,
    // so retrying the SAME rid after a network/BUSY failure can never re-run
    // the write. While retrying, a small "قيد الإرسال…" banner shows.
    const RID_FNS = { result: 1, noresult69: 1, feedback68: 1, cash77: 1, pkg79: 1, setCustomerType65: 1, altreq70: 1, tripAction: 1, pin76: 1, c140: 1 };

    function newRid() {
      const c = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
      const a = new Uint8Array(24);
      if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(a);
      else for (let i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256);
      let s = "";
      for (let i = 0; i < a.length; i++) s += c[a[i] & 63];
      return s;
    }

    let sendBanner = null;
    function showSending(on) {
      if (on) {
        if (!sendBanner) {
          sendBanner = document.createElement("div");
          sendBanner.style.cssText = "position:fixed;bottom:12px;left:50%;transform:translateX(-50%);background:#333;color:#fff;padding:6px 14px;border-radius:16px;font-size:13px;z-index:9999;";
          sendBanner.textContent = "قيد الإرسال…";
          document.body.appendChild(sendBanner);
        }
        sendBanner.style.display = "block";
      } else if (sendBanner) sendBanner.style.display = "none";
    }

    function arOr(m) {
      m = String(m || "");
      if (/[\u0600-\u06FF]/.test(m)) return m;
      try { if (typeof window.arErr86 === "function") return window.arErr86({ message: m }); } catch (e) {}
      if (!m || m === "E") return "تعذر الاتصال بالسيرفر. جرّب تاني.";
      return m;
    }

    async function proxyOnce(fn, args, rid) {
      const u = auth.currentUser;
      if (!u) throw new Error("token");
      const idToken = await u.getIdToken();
      const body = { action: "proxy", idToken: idToken, fn: fn, args: args || [] };
      if (rid) body.rid = rid;
      const res = await fetch(window.GAS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" }, // simple request: no CORS preflight
        body: JSON.stringify(body)
      });
      let j = null;
      try { j = await res.json(); } catch (e) {}
      return j;
    }

    async function proxyCore(fn, args) {
      if (!RID_FNS[fn]) { // exact old behavior for reads and non-rid calls
        const j = await proxyOnce(fn, args, null);
        if (!j || j.ok !== true) throw new Error(arOr((j && j.error) || "E"));
        return j.r;
      }
      const rid = newRid();
      const deadline = Date.now() + 5 * 60 * 1000;
      for (;;) {
        let j = null, transient = false;
        try { j = await proxyOnce(fn, args, rid); }
        catch (e) { if (e && e.message === "token") throw e; transient = true; }
        if (!transient && !j) transient = true; // non-JSON / truncated response
        if (!transient && j && j.ok !== true && j.error === "BUSY") transient = true;
        if (transient) {
          if (Date.now() > deadline) { showSending(false); throw new Error("E"); }
          showSending(true);
          await new Promise(function (r) { setTimeout(r, 6000 + Math.floor(Math.random() * 9000)); });
          continue;
        }
        showSending(false);
        if (j.ok === true) {
          if (j.dup === true && (j.r === null || j.r === undefined)) return state(); // already applied: show current list
          return j.r;
        }
        if (j.error === "UNSURE") throw new Error("قد يكون الطلب وصل. راجع القائمة قبل إعادة الإرسال.");
        throw new Error(arOr((j && j.error) || "E"));
      }
    }

    async function proxy(fn, args) {
      try { return await proxyCore(fn, args); }
      catch (e) {
        const m = String((e && e.message) || "");
        if (!/Entry required/.test(m) && m.indexOf("\u0627\u0644\u062d\u0633\u0627\u0628 \u0645\u0634 \u0645\u0633\u0645\u0648\u062d") < 0) throw e;
        const ok = await ensureEntry();
        if (!ok) throw e;
        return await proxyCore(fn, args);
      }
    }

    const api = {
      // ---- gate surface (index.html) ----
      async session100(credential) {
        if (!credential) throw new Error("token");
        const cred = authMod.GoogleAuthProvider.credential(credential);
        const r = await authMod.signInWithCredential(auth, cred);
        await courierDoc(); // throws "not an authorized courier" before any UI opens
        ensureEntry(); // entry85: needed before any write
        return { s: await r.user.getIdToken(), e: r.user.email || "" };
      },
      // iOS standalone fallback: phone + code (code set by Hossam) -> custom token.
      async sessionCode(phone, code) {
        const res = await fetch(window.GAS_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ action: "customToken", phone: String(phone || ""), code: String(code || "") })
        });
        let j = null;
        try { j = await res.json(); } catch (e) {}
        if (!j || !j.ok) throw new Error(j && j.error === "locked" ? "locked" : "bad_credentials");
        const r = await authMod.signInWithCustomToken(auth, j.token);
        try { localStorage.setItem("cphone:" + String((r.user && r.user.email) || "").toLowerCase(), String(phone || "")); } catch (e6) {}
        const meD = await courierDoc();
        ensureEntry(); // entry85: needed before any write
        return { s: await r.user.getIdToken(), e: (r.user.email || (await loginEmail())), n: (meD && meD.doc && meD.doc.name) || '' };
      },
      async appHtml85() {
        await courierDoc(); // gate: same denied behavior as the Apps Script gate
        ensureEntry(); // entry85: needed before any write
        return window.SHELL_HTML;
      },
      async entry85(name, phone) {
        try { return await proxy("entry85", [name, phone]); }
        catch (e) { return { ok: false }; }
      },

      // ---- shell data surface ----
      async myVisits() {
        const m = await courierDoc();
        ensureEntry(); // entry85: needed before any write
        startListeners(m.email);
        if (stateCache === null) {
          // first snapshot, or nothing cached and no network: do not hang the UI
          await new Promise(function (res) {
            resolveFirst = res;
            setTimeout(function () { try { res(); } catch (e) {} }, 4000);
          });
        }
        if (stateCache === null) {
          // live snapshot did not arrive (listener blocked or signed-out token):
          // fall back to the gateway so the courier still sees the real day.
          try {
            var fb = await proxy("c140info", []);
            if (fb && fb.ok) {
              stateCache = {
                email: m.email, courier: fb.courier, courierId: fb.courierId,
                dayClosed: !!fb.dayClosed, visits: fb.visits || [], trips: [],
                pkgTypes: fb.pkgTypes, pkg: fb.pkg, cash: fb.cash, settle: fb.settle,
                hub: fb.hub, routeDefaults: fb.routeDefaults, feedback: fb.feedback,
                altRequests: fb.altRequests
              };
            }
          } catch (e) {}
        }
        const st = state();
        if (stateCache === null) st.noCache = true;   // shell shows a connection message, not "no visits"
        return st;
      },

      // writes: all proxied; the receiver's own response (state or result object)
      // is handed to the shell's success handler unchanged.
      async result(x) { return proxy("result", [x]); },
      async noresult69(x) { return proxy("noresult69", [x]); },
      async feedback68(x) { return proxy("feedback68", [x]); },
      async pin76(x) { return proxy("pin76", [x]); },
      async cash77(x) { return proxy("cash77", [x]); },
      async pkg79(x) { return proxy("pkg79", [x]); },
      async setCustomerType65(x) { return proxy("setCustomerType65", [x]); },
      async altreq70(x) { return proxy("altreq70", [x]); },
      async tripAction(x) { return proxy("tripAction", [x]); },
      async c140info() { return proxy("c140info", []); },
      async c140(x) { return proxy("c140", [x]); },
      async myRoutePreview24(x) { return proxy("myRoutePreview24", [x]); },
      async myRouteCommit24(x) { return proxy("myRouteCommit24", [x]); },

      async closeDay86(day) {
        try {
          const r = await proxy("closeDay86", [day]);
          if (r && r.ok) { closedDay = day; closedUntil = Date.now() + 70000; } // screen clears after a minute, as before
          return r;
        } catch (e) {
          return { ok: false, error: String((e && e.message) || e) };
        }
      },
      async praiseOnce86(day) {
        try { return (await proxy("praiseOnce86", [day])) === true; }
        catch (e) { return false; }
      }
    };

    return async function (fn, args) {
      if (typeof window.SHELL_HTML !== "string") await new Promise(function (res) {
        const t = setInterval(function () { if (typeof window.SHELL_HTML === "string") { clearInterval(t); res(); } }, 30);
      });
      if (!api[fn]) throw new Error(arOr("E"));
      return api[fn].apply(null, args || []);
    };
  })();

  window.__rpc = function (fn, args) {
    return ready.then(function (call) { return call(fn, args); });
  };
})();

