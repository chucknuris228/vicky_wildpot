var C=window.CFG||{};
var L=(function(){try{var s=localStorage.getItem("lang");if(s)return s}catch(e){}var ls=(navigator.languages||[navigator.language||""]).map(function(x){return(x||"").toLowerCase()});return ls.some(function(x){return x.indexOf("kk")==0||x.indexOf("kz")==0})?"kz":"ru"})();
function $(i){return document.getElementById(i)}
var I18N=[];
function toast(t){var e=$("toast");if(!e)return;e.textContent=t;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove("on")},3600)}
function contact(text){
  if(C.wa){window.open("https://wa.me/"+C.wa+"?text="+encodeURIComponent(text),"_blank");return}
  var go=function(){window.open("https://ig.me/m/"+C.ig,"_blank")};
  try{navigator.clipboard.writeText(text).then(function(){toast(L=="kz"?"Хабарлама көшірілді — Direct-ке қойыңыз":"Сообщение скопировано — вставьте его в Direct");setTimeout(go,900)},go)}catch(e){go()}
}
function fitAll(){document.querySelectorAll(".fit").forEach(function(el){var box=el.parentNode;el.style.fontSize="100px";var w=el.getBoundingClientRect().width;if(w)el.style.fontSize=(100*box.clientWidth/w*.995)+"px"})}
function setLang(l){L=l;try{localStorage.setItem("lang",l)}catch(e){}
 document.documentElement.lang=l=="kz"?"kk":"ru";
 I18N.forEach(function(e){e.innerHTML=l=="kz"?e.dataset.kz:(e.dataset.ruHtml||e.dataset.ru)});
 document.querySelectorAll("[data-ph-ru]").forEach(function(e){if(!e.dataset.phKz)e.dataset.phKz=e.placeholder;e.placeholder=l=="kz"?e.dataset.phKz:e.dataset.phRu});
 document.querySelectorAll(".lang button").forEach(function(b){b.classList.toggle("on",b.dataset.l==l)});
 var m=document.querySelector(".marq div");if(m&&C.marq){var s=C.marq[l].map(function(x){return"<span>"+x+"</span><i>✦</i>"}).join("");m.innerHTML=s+s}
 fitAll();document.dispatchEvent(new CustomEvent("lang"))}
document.addEventListener("DOMContentLoaded",function(){
 I18N=[].slice.call(document.querySelectorAll("[data-ru],[data-ru-html]"));I18N.forEach(function(e){e.dataset.kz=e.innerHTML});
 document.querySelectorAll(".lang button").forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});
 var nav=document.querySelector(".nav");function sc(){nav.classList.toggle("solid",scrollY>30)}addEventListener("scroll",sc,{passive:true});sc();
 var bg=document.querySelector(".burger");if(bg)bg.onclick=function(){document.body.classList.toggle("menu-open")};
 document.querySelectorAll(".mnav a").forEach(function(a){a.addEventListener("click",function(){document.body.classList.remove("menu-open")})});
 document.querySelectorAll("[data-msg]").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();contact(a.dataset.msg)})});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.08});
 document.querySelectorAll(".rv").forEach(function(e){io.observe(e)});
 setLang(L);if(document.fonts)document.fonts.ready.then(fitAll);
 var rt;addEventListener("resize",function(){clearTimeout(rt);rt=setTimeout(fitAll,80)});
});
