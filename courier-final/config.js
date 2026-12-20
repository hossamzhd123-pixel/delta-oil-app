// Deploy-time config. Values come from the Firebase console
// (project delta-oil-courier-login -> Project settings -> Your web app) and the
// courier Apps Script web app URL (PwaGateway: proxy + custom-token endpoint).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCouWcmmkMDiDnQyWKksj08m8DL4nl9BUE",
  authDomain: "delta-oil-courier-login.firebaseapp.com",
  projectId: "delta-oil-courier-login",
  appId: "1:751702780268:web:69390168f55dc00c5b2b49"
};
// FINAL courier Apps Script web app URL (PwaGateway: proxy + custom-token endpoint).
window.GAS_ENDPOINT = "https://script.google.com/macros/s/AKfycbz80WVxigH1vcxfd46QwsqrT12-DPo5LK6snPzSIH8iVHmnnKhybR3IBW16Db4tORne/exec";

// ---- notes152: the sales note for this client + the day's zone notes ----
// The server sends the note as field 24 of each visit (sheet column AF) and the
// zone notes of the zones this courier covers today as state.zoneNotes.
(function(){
  var tries=0;
  var t=setInterval(function(){
    tries++;
    var H=window.SHELL_HTML||'';
    if(!H){ if(tries>2400)clearInterval(t); return; }
    if(window.__notes152){clearInterval(t);return}
    try{
      var before=H;
      var helper='function __n152(p,v){var n=String((v&&(v[31]||v[24]))||"").trim();if(!n)return;'
        +'var d=document.createElement("div");d.className="note152";d.style.cssText="margin:8px 0;padding:8px 10px;border-right:4px solid #c47f00;background:#fff8e6;color:#5c3d00;font:15px Arial;border-radius:6px;line-height:1.6";'
        +'var b=document.createElement("b");b.textContent="ملاحظة: ";d.appendChild(b);var s=document.createElement("span");s.textContent=n;d.appendChild(s);if(p&&p.appendChild)p.appendChild(d);return d}';
      if(H.indexOf('__n152')<0) H=H.replace('function render(s){busy(false);', helper+'function render(s){busy(false);');
      H=H.replace('add(a,"p",v[5]);','add(a,"p",v[5]);__n152(a,v);');
      H=H.replace("add(b,'small',v[16]||v[6]);","add(b,'small',v[16]||v[6]);if(v[31]||v[24]){const _n=add(b,'small','ملاحظة: '+(v[31]||v[24]));_n.style.cssText='color:#8a4b00;font-weight:700';}");
      H=H.replace('box.append(nm);','box.append(nm);__n152(box,v);');
      H=H.replace("fld('ملاحظة التوزيع','DispatchNote','','area');","");
      var zones="if(s.dayZones&&s.dayZones.length)h('p','منطقتك النهارده: '+s.dayZones.join('، '),box);";
      var zoneBlock=zones+"if(s.zoneNotes&&s.zoneNotes.length){var zn=h('div',undefined,box,'card77');zn.style.cssText='border:1px solid #c47f00;background:#fff8e6;padding:10px 12px;border-radius:8px;margin:8px 0';var zb=document.createElement('b');zb.textContent='ملاحظات المناطق النهاردة';zn.appendChild(zb);s.zoneNotes.forEach(function(r){var zl=document.createElement('div');zl.style.cssText='margin-top:6px;color:#5c3d00';zl.textContent=r.zone+': '+r.note;zn.appendChild(zl)})}";
      if(H.indexOf('ملاحظات المناطق النهاردة')<0) H=H.replace(zones,zoneBlock);
      var zoneHome="if(s.zoneNotes&&s.zoneNotes.length){var zn=h('div',undefined,box);zn.style.cssText='border:1px solid #c47f00;background:#fff8e6;padding:10px 12px;border-radius:8px;margin:8px 0';var zb=document.createElement('b');zb.textContent='\u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0627\u0644\u0645\u0646\u0627\u0637\u0642 \u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0629';zn.appendChild(zb);s.zoneNotes.forEach(function(r){var zl=document.createElement('div');zl.style.cssText='margin-top:6px;color:#5c3d00';zl.textContent=r.zone+': '+r.note;zn.appendChild(zl)})}";
      if(H.indexOf('\u0645\u0644\u0627\u062d\u0638\u0627\u062a \u0627\u0644\u0645\u0646\u0627\u0637\u0642 \u0627\u0644\u0646\u0647\u0627\u0631\u062f\u0629')<0) H=H.replace("box.id='home77';","box.id='home77';"+zoneHome);
      if(H===before){window.__notes152=0;return}
      window.SHELL_HTML=H;window.__notes152=1;clearInterval(t);
    }catch(e){window.__notes152=0}
  },50);
})();

// ---- own153: the owner flag comes from the server payload (state.owner) ----
// The courier shell used to compare the signed-in email to a hardcoded address.
// Now the server decides (Settings OWNER_EMAILS) and sends owner in the state;
// the shell reads window.__own, which render() sets from that payload.
(function(){
  var tries=0;
  var t=setInterval(function(){
    tries++;
    var H=window.SHELL_HTML||'';
    if(!H){ if(tries>2400)clearInterval(t); return; }
    if(window.__own153){clearInterval(t);return}
    try{
      var before=H;
      H=H.replace("if(em!=='hossamzhd123@gmail.com')return;","if(!window.__own)return;");
      H=H.replace('function render(s){','function render(s){try{window.__own=!!(s&&s.owner);setTimeout(function(){try{if(window.__own&&typeof mount==="function")mount()}catch(e){}},0)}catch(e){}');
      if(H===before){window.__own153=0;return}
      window.SHELL_HTML=H;window.__own153=1;clearInterval(t);
    }catch(e){window.__own153=0}
  },50);
})();

// ---- inv154: «فواتيري النهاردة» inside courier-final, built from the courier's own session ----
// The app's state already holds only this courier's visits (Firestore listener keyed by his
// phone+code session), so the invoice is rendered from state.visits: no Google account, no
// request parameter, and nothing a courier can point at another courier.
(function () {
  function r1(n) { return Math.round(n * 10) / 10; }
  var LB = { Assigned: 'جار العمل', Completed: 'تم بنجاح', Postponed: 'مؤجل', Unreachable: 'تعذّر التواصل', Cancelled: 'ملغي' };
  window.__invFinal = function (s, day) {
    if (document.getElementById('invFinal')) return;
    var visits = (s && s.visits) || [];
    var t = day || (typeof cairoToday === 'function' ? cairoToday() : '');
    var rows = [], sumE = 0, sumA = 0;
    visits.forEach(function (v) {
      if (String(v[1] || '') !== String(t)) return;
      var e = Number(v[19]), a = Number(v[8]);
      var hasE = isFinite(e) && e > 0, hasA = isFinite(a) && a > 0;
      if (hasE) sumE += e;
      if (hasA) sumA += a;
      rows.push({ customer: String(v[4] || ''), zone: String(v[6] || ''), status: String(v[10] || ''), reason: String(v[11] || ''), receipt: String(v[12] || ''), expected: hasE ? e : null, actual: hasA ? a : null, diff: (hasE && hasA) ? r1(a - e) : null, stop: Number(v[18]) || 99 });
    });
    rows.sort(function (a, b) { return a.stop - b.stop; });
    var o = document.createElement('div');
    o.id = 'invFinal';
    o.style.cssText = 'position:fixed;inset:0;background:#fff;z-index:99999;overflow:auto;padding:14px;font:16px Arial;direction:rtl;color:#15304d';
    var top = document.createElement('div');
    top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:8px';
    o.appendChild(top);
    var tt = document.createElement('div'); top.appendChild(tt);
    var h1 = document.createElement('div'); h1.textContent = '🧾 فواتيري النهاردة'; h1.style.cssText = 'font-weight:700;font-size:19px'; tt.appendChild(h1);
    var sub = document.createElement('div'); sub.textContent = ((s && s.courier) ? s.courier : '') + ' · ' + t; sub.style.cssText = 'color:#6b7280;font-size:13px;margin-top:2px'; tt.appendChild(sub);
    var x = document.createElement('button'); x.type = 'button'; x.textContent = 'إغلاق';
    x.style.cssText = 'background:#eee;border:0;border-radius:8px;padding:10px 14px;font:15px Arial;width:auto;flex:0 0 auto';
    x.onclick = function () { o.remove(); }; top.appendChild(x);
    var pr = document.createElement('button'); pr.type = 'button'; pr.textContent = 'طباعة / PDF';
    pr.style.cssText = 'display:inline-block;width:auto;margin:10px 0;background:#1769aa;color:#fff;border:0;border-radius:8px;padding:9px 14px;font:14px Arial';
    pr.onclick = function () { window.print(); }; o.appendChild(pr);
    var sum = document.createElement('div');
    sum.style.cssText = 'background:#f4faf5;border:1px solid #cfe5d3;border-radius:10px;padding:10px 12px;margin:8px 0;font-size:15px';
    sum.textContent = 'زيارات: ' + rows.length + ' | متوقع: ' + r1(sumE) + ' كجم | مسجل: ' + r1(sumA) + ' كجم | الفرق: ' + r1(sumA - sumE);
    o.appendChild(sum);
    if (!rows.length) {
      var em = document.createElement('p'); em.textContent = 'مفيش زيارات في اليوم ده.'; em.style.cssText = 'color:#6b7280';
      o.appendChild(em); document.body.appendChild(o); return;
    }
    var tb = document.createElement('table'); tb.style.cssText = 'width:100%;min-width:560px;border-collapse:collapse;margin-top:8px';
    var hr = document.createElement('tr');
    ['#', 'العميل', 'الحي', 'الحالة', 'متوقع', 'مسجل', 'الفرق', 'السبب', 'الفاتورة'].forEach(function (txt) {
      var th = document.createElement('th'); th.textContent = txt;
      th.style.cssText = 'border:1px solid #cbd5e1;padding:6px;text-align:right;font-size:13px;background:#eef4fb';
      hr.appendChild(th);
    });
    tb.appendChild(hr);
    rows.forEach(function (r, i) {
      var tr = document.createElement('tr');
      [String(i + 1), r.customer, r.zone, LB[r.status] || r.status, r.expected == null ? '—' : r.expected, r.actual == null ? '—' : r.actual, r.diff == null ? '—' : r.diff, r.reason].forEach(function (cell) {
        var td = document.createElement('td'); td.textContent = cell == null ? '—' : String(cell);
        td.style.cssText = 'border:1px solid #cbd5e1;padding:6px;text-align:right;font-size:13px'; tr.appendChild(td);
      });
      var tdr = document.createElement('td'); tdr.style.cssText = 'border:1px solid #cbd5e1;padding:6px;text-align:right;font-size:13px';
      if (r.receipt) { var a2 = document.createElement('a'); a2.href = r.receipt; a2.target = '_blank'; a2.rel = 'noopener'; a2.textContent = 'فتح'; tdr.appendChild(a2); } else { tdr.textContent = '—'; }
      tr.appendChild(tdr); tb.appendChild(tr);
    });
    var wr=document.createElement('div');wr.style.cssText='overflow-x:auto;-webkit-overflow-scrolling:touch';wr.appendChild(tb);o.appendChild(wr);document.body.appendChild(o);
  };
  var ANCHOR = "if(nx)h('div','زيارات قادمة معلّقة: '+nx,pc);";
  var ADD = ANCHOR
    + "const ic=h('div',undefined,box,'card77');ic.style.cssText='margin-top:10px;display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid #cfe5d3;background:#f4faf5';"
    + "const icx=h('div',undefined,ic);h('b','🧾 فواتيري النهاردة',icx);h('div','المتوقع والمسجل وسبب كل عميل',icx).style.cssText='color:#6b7280;font-size:13px;margin-top:4px';"
    + "const icb=h('button','عرض',ic);icb.type='button';icb.style.cssText='background:#1f7a3a;color:#fff;border:0;border-radius:10px;padding:10px 18px;font:bold 15px Arial;white-space:nowrap';"
    + "icb.onclick=function(){try{window.__invFinal(s,t)}catch(e){alert('تعذر فتح الفواتير: '+(e&&e.message||e))}};";
  var tries = 0;
  var iv = setInterval(function () {
    tries++;
    var H = window.SHELL_HTML || '';
    if (!H) { if (tries > 2400) clearInterval(iv); return; }
    if (window.__inv154) { clearInterval(iv); return; }
    try {
      var before = H;
      if (H.indexOf('__inv154') < 0 && H.indexOf(ANCHOR) >= 0) { H = H.replace(ANCHOR, ADD + '/*__inv154*/'); }
      if (H === before) { window.__inv154 = 0; return; }
      window.SHELL_HTML = H; window.__inv154 = 1; clearInterval(iv);
    } catch (e) { window.__inv154 = 0; }
  }, 50);
})();
