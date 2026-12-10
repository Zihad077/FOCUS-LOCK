(function(){var d=document,g=function(i){return d.getElementById(i)},P=[],q="",cat="All",n=6,base=d.currentScript.dataset.base||"",
L=g("list"),F=g("cats"),S=g("q"),M=g("more"),N=g("count"),
card=function(p){return'<a class="card post" href="'+base+p.url+'"><img loading="lazy" decoding="async" width="540" height="150" src="'+base+p.image+'" alt=""><div><small>'+p.category+" · "+p.date+"</small><h3>"+p.title+"</h3><p>"+p.description+"</p></div></a>"};
fetch(base+"data/posts.json").then(function(r){return r.json()}).then(function(data){P=data.sort(function(a,b){return b.date>a.date?1:-1});
var h=g("latest");if(h)h.innerHTML=P.slice(0,3).map(card).join("");
var rel=g("related");if(rel){var s=location.pathname.split("/").pop();rel.innerHTML=P.filter(function(p){return p.slug+".html"!==s}).slice(0,2).map(card).join("")}
if(!F||!L)return;
var cats=["All"].concat(P.map(function(p){return p.category}).filter(function(c,i,a){return a.indexOf(c)===i})),u=new URLSearchParams(location.search);
if(cats.indexOf(u.get("cat"))>-1)cat=u.get("cat");q=(u.get("q")||"").trim().toLowerCase();S.value=u.get("q")||"";
F.innerHTML=cats.map(function(c){return'<button type="button" aria-pressed="false">'+c+"</button>"}).join("");
F.onclick=function(e){if(e.target.tagName!=="BUTTON")return;cat=e.target.textContent;n=6;draw()};
S.oninput=function(){q=S.value.trim().toLowerCase();n=6;draw()};
M.onclick=function(){n+=6;draw()};
L.onclick=function(e){if(e.target.id==="rst"){cat="All";q="";S.value="";n=6;draw()}};
draw()}).catch(function(){});
function draw(){var r=P.filter(function(p){return(cat==="All"||p.category===cat)&&(p.title+" "+p.description+" "+p.category).toLowerCase().indexOf(q)>-1});
[].forEach.call(F.children,function(b){var on=b.textContent===cat;b.className=on?"on":"";b.setAttribute("aria-pressed",on)});
L.innerHTML=r.slice(0,n).map(card).join("")||'<p>No articles match your search. <button type="button" class="btn g sm" id="rst">Clear filters</button></p>';
M.hidden=r.length<=n;N.textContent=r.length+(r.length===1?" article":" articles");
var u=new URLSearchParams();if(q)u.set("q",S.value.trim());if(cat!=="All")u.set("cat",cat);history.replaceState(null,"",location.pathname+(u.toString()?"?"+u:""))}})();
