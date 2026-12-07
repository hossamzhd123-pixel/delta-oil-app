// Deploy-time config. Values come from the Firebase console
// (project delta-oil-courier-login -> Project settings -> Your web app) and the
// STAGING courier Apps Script web app URL (PwaGateway: proxy + custom-token endpoint).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCouWcmmkMDiDnQyWKksj08m8DL4nl9BUE",
  authDomain: "delta-oil-courier-login.firebaseapp.com",
  projectId: "delta-oil-courier-login",
  appId: "1:751702780268:web:69390168f55dc00c5b2b49"
};
// STAGING first; FINAL gets its own value only after staging tests pass.
window.GAS_ENDPOINT = "https://script.google.com/macros/s/AKfycbzZ4zvyf-3afWjtZSLZM-dGD42xaiEtyOhq1c3-oE4leBa7Oiz3-lFuZQEM6I1RIZ8/exec";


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
  var LURL='https://script.google.com/macros/s/AKfycbzhp-dhmL2w4KRMQxLdPk5d7glUlJ8ObEOYBUXx2nLNYEBJ-dbviw93h0xI3w3O5ih3/exec';
  var F='function lj77_(a,x,cb){var id="lj"+Math.random().toString(36).slice(2);window[id]=function(d){try{delete window[id]}catch(e){};cb(d)};var s=document.createElement("script");s.src=LURL+"?leadsApi=1&action="+a+x+"&callback="+id;s.onerror=function(){cb({ok:false,error:"net"})};document.body.appendChild(s)}'
  +'function leadsCard77_(box,L,cu,rl){var c=h("div",undefined,box);c.className="card77";h("h3",L.name,c);var m=h("p",L.category+" · "+(L.phoneKind==="mobile"?"موبايل":"أرضي"),c);m.style.color="#6b7280";var a=document.createElement("a");a.href="tel:"+L.phone;a.textContent="اتصل "+L.phone;a.style.cssText="display:block;font-weight:700;margin:6px 0";c.append(a);var q=h("p","محاولات: "+L.attempts+" · "+L.zone,c);q.style.color="#6b7280";var n=document.createElement("input");n.placeholder="ملاحظة";c.append(n);var o=[["no answer","لم يرد"],["wrong number","رقم غلط"],["interested","مهتم"],["not interested","غير مهتم"],["wants to start","عايز يبدأ"]];var r=h("div",undefined,c);r.className="grid77";o.forEach(function(t){var b=h("button",t[1],r);b.type="button";b.onclick=function(){b.disabled=true;lj77_("outcome","&courier="+encodeURIComponent(cu||"")+"&leadId="+encodeURIComponent(L.id)+"&outcome="+encodeURIComponent(t[0])+"&note="+encodeURIComponent(n.value||""),function(d){if(!d||d.ok===false){b.disabled=false;alert("خطأ: "+((d&&d.error)||""));return}rl()})}})}'
  +'function buildLeads77(s,main){if(main.querySelector("#leads77"))return;var sec=h("section",undefined,main);sec.id="leads77";var hd=h("div",undefined,sec);hd.className="card77";h("h2","ليدز النهاردة",hd);var st=h("p","جارٍ التحميل",hd);st.style.color="#6b7280";var bx=h("div",undefined,sec);var ld=function(){lj77_("today","&courier="+encodeURIComponent(s.courier||""),function(d){bx.textContent="";if(!d||d.ok===false){st.textContent="تعذر التحميل: "+((d&&d.error)||"خطأ");return}st.textContent="مسموح النهاردة "+d.perDay+" · اتسجل "+d.usedToday+" · فاضل "+d.slots;if(!d.leads||!d.leads.length){h("p","مفيش ليدز متبقية النهاردة.",bx);return}d.leads.forEach(function(L){leadsCard77_(bx,L,s.courier,ld)})})};ld()}';
  H=H.replace("const TABS=[['home','الرئيسية'],['route','خط السير'],['report','الكشف'],['menu','القائمة']];","const TABS=[['home','الرئيسية'],['route','خط السير'],['report','الكشف'],['leads','الليدز'],['menu','القائمة']];");
  H=H.replace("const IC={home:","const IC={leads:'M4 5h16v11H8l-4 4z',home:");
  H=H.replace("else if(n.id==='menu77')g='menu';","else if(n.id==='menu77')g='menu';else if(n.id==='leads77')g='leads';");
  H=H.replace("else if(g==='menu')show=tab77==='menu';","else if(g==='menu')show=tab77==='menu';else if(g==='leads')show=tab77==='leads';");
  H=H.replace("buildReport(s,main);buildMenu(s,main)","buildReport(s,main);buildMenu(s,main);buildLeads77(s,main)");
  H=H.replace("function buildHome(s,main)",F+";function buildHome(s,main)");
  window.SHELL_HTML=H;window.__leads128=1;clearInterval(t);
  }catch(e){window.__leads128=0}
},50);
})();
