(function(){var C=window.FOCUSLOCK,d=document,$=function(s){return[].slice.call(d.querySelectorAll(s))};
d.documentElement.className+=" js";
/* mobile menu: toggle, close on link, outside click and Escape */
var mb=d.getElementById("mb"),ul=d.getElementById("menu");
function shut(){ul.classList.remove("open");mb.setAttribute("aria-expanded","false");mb.textContent="☰"}
if(mb&&ul){mb.addEventListener("click",function(){var o=ul.classList.toggle("open");mb.setAttribute("aria-expanded",o);mb.textContent=o?"✕":"☰"});
ul.addEventListener("click",function(e){if(e.target.tagName==="A")shut()});
d.addEventListener("keydown",function(e){if(e.key==="Escape"&&ul.classList.contains("open")){shut();mb.focus()}});
d.addEventListener("click",function(e){if(ul.classList.contains("open")&&!ul.contains(e.target)&&e.target!==mb)shut()})}
/* header shadow on scroll */
var hd=d.querySelector("body>header");function sc(){hd&&hd.classList.toggle("sc",window.scrollY>8)}sc();addEventListener("scroll",sc,{passive:true});
/* screenshot slider arrows */
$(".rail").forEach(function(r){var w=d.createElement("div");w.className="railw";r.parentNode.insertBefore(w,r);w.appendChild(r);
["‹","›"].forEach(function(s,i){var b=d.createElement("button");b.type="button";b.className="rb "+(i?"nx":"pv");b.textContent=s;b.setAttribute("aria-label",i?"Next screenshots":"Previous screenshots");b.onclick=function(){r.scrollBy({left:(i?1:-1)*r.clientWidth*.8,behavior:"smooth"})};w.appendChild(b)})});
/* gentle reveal, skipped for reduced motion */
if("IntersectionObserver"in window&&!matchMedia("(prefers-reduced-motion:reduce)").matches){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});
$(".card,.stats,.cta,details,.privacy-band").forEach(function(el){el.classList.add("rv");io.observe(el)})}
if(!C)return;
var v={version:"v"+C.version,build:C.build,sha:C.sha256||"",size:(C.apkSizeBytes/1048576).toFixed(1)+" MB",date:new Date(C.releaseDate).toLocaleDateString("en",{year:"numeric",month:"long",day:"numeric"}),android:C.minAndroid,year:new Date().getFullYear(),email:C.contactEmail||"[CONFIG NEEDED: contact email in js/config.js]",dev:C.developer};
$("[data-cfg]").forEach(function(e){e.textContent=v[e.dataset.cfg]});
$("[data-copy]").forEach(function(b){b.addEventListener("click",function(){var t=d.querySelector(b.dataset.copy).textContent,o=b.textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent="Copied"},function(){b.textContent="Select and copy manually"});setTimeout(function(){b.textContent=o},1800)})});
$("[data-apk]").forEach(function(a){a.href=C.apkUrl;a.rel="noopener"});
$("[data-gh]").forEach(function(a){a.href=C.github;a.target="_blank";a.rel="noopener"});
$("[data-dev]").forEach(function(a){a.href=C.developerSite;a.target="_blank";a.rel="noopener"});
$("[data-mail]").forEach(function(a){if(C.contactEmail){a.href="mailto:"+C.contactEmail;a.textContent=C.contactEmail}});
$("[data-plans]").forEach(function(h){h.innerHTML=C.premium.plans.map(function(p){return'<div class="card plan'+(p.best?" best":"")+'"><div>'+p.icon+'</div><h3>'+p.name+'</h3><p>'+p.days+' days</p><div class="pr">'+p.price+'</div>'+(p.best?"<small>Most popular</small>":"")+"</div>"}).join("")});
})();
