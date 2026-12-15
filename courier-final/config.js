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
// The server sends the note as field 21 of each visit (sheet column AF) and the
// zone notes of the zones this courier covers today as state.zoneNotes.
(function(){
  var tries=0;
  var t=setInterval(function(){
    tries++;
    var H=window.SHELL_HTML||'';
    if(!H){ if(tries>2400)clearInterval(t); return; }
    if(window.__notes152){clearInterval(t);return}
    try{
      var helper='function __n152(p,v){var n=String((v&&v[21])||"").trim();if(!n)return;'
        +'var d=document.createElement("div");d.style.cssText="margin:8px 0;padding:8px 10px;border-right:4px solid #c47f00;background:#fff8e6;color:#5c3d00;font:15px Arial;border-radius:6px;line-height:1.6";'
        +'var b=document.createElement("b");b.textContent="ملاحظة: ";d.appendChild(b);var s=document.createElement("span");s.textContent=n;d.appendChild(s);if(p&&p.appendChild)p.appendChild(d);return d}'
        +'function __z152(st){var z=(st&&st.zoneNotes)||[];if(!z.length)return;var m=document.getElementById("main");if(!m)return;'
        +'var box=document.createElement("div");box.style.cssText="margin:10px 0;padding:10px 12px;border:1px solid #c47f00;background:#fff8e6;border-radius:8px";'
        +'var h=document.createElement("b");h.textContent="ملاحظات المناطق النهاردة";box.appendChild(h);'
        +'z.forEach(function(r){var p=document.createElement("div");p.style.cssText="margin-top:6px;color:#5c3d00";p.textContent=r.zone+": "+r.note;box.appendChild(p)});'
        +'m.insertBefore(box,m.firstChild)}';
      var before=H;
      H=H.replace('function render(s){busy(false);', helper+'function render(s){window.__z152done=0;busy(false);');
      H=H.replace('add(a,"p",v[5]);','if(!window.__z152done){window.__z152done=1;__z152(s)}add(a,"p",v[5]);__n152(a,v);');
      H=H.replace("add(b,'small',v[16]||v[6]);","add(b,'small',v[16]||v[6]);if(v[21]){const _n=add(b,'small','ملاحظة: '+v[21]);_n.style.cssText='color:#8a4b00;font-weight:700';}");
      H=H.replace('box.append(nm);','box.append(nm);__n152(box,v);');
      H=H.replace("fld('ملاحظة التوزيع','DispatchNote','','area');","");
      if(H===before){window.__notes152=0;return}
      window.SHELL_HTML=H;window.__notes152=1;clearInterval(t);
    }catch(e){window.__notes152=0}
  },50);
})();
