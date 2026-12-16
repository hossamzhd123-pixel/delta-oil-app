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
