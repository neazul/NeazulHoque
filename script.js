var $=function(s,e){return(e||document).querySelector(s)},$$=function(s,e){return[].slice.call((e||document).querySelectorAll(s))};
var G=["g0","g1","g2","g3"];
var PJ=[["Xenro Apparels","Clothing brand e-commerce — fashion landing page, product presentation and shopping interface with a premium visual identity.","Live","https://neazul.github.io/Xenro-appearels/",0],["Petivo","Pet products e-commerce concept — dog and cat categories, product listings and a pet-focused brand.","Live","https://neazul.github.io/Petvo/",1],["Nexcent","Business landing page with a modern layout, content sections and responsive front-end.","Live","https://neazul.github.io/Nexcent/",2],["The Italia","Luxury Italian restaurant — Home, About, Menu, Gallery, Reservation and Contact.","Concept","https://neazul.github.io/newupadtedtheitalia/",0],["EcoBazar","E-commerce interface with product cards and shopping sections in HTML &amp; CSS.","Practice","https://neazul.github.io/Ecobazar-full/#",1],["Rahim Enterprize","Mobile phone shop concept — product presentation and ordering section.","Concept","https://neazul.github.io/E-Shop-Upadate/",2],["Super Shop","Multi-page supermarket concepts exploring several visual directions.","Concept","",3],["HypeLoop","Faceless YouTube Shorts channel concept — short-form content, branding and social strategy.","Personal","https://www.youtube.com/@HypeLoop-p4t",2]];
var SS=[["Web Development","Front-end and back-end, end to end.","Responsive, interactive websites built with HTML, CSS and JavaScript, backed by PHP, Laravel and MySQL.","HTML · CSS · JS","Front-end",["Responsive website development","PHP &amp; Laravel back-end logic","MySQL database management"],0,"images/neazul-thoughtful.jpg"],["Web &amp; UI Design","Clean layouts people enjoy using.","Modern website layouts and typography, from landing pages to full multi-page experiences.","UI / UX","Design",["Landing page design","Website layout &amp; typography","Animation-based interfaces"],1,"images/neazul-side.jpg"],["E-commerce","Stores that make buying easy.","Product pages, categories and shopping interfaces with a clear visual identity.","Shop UI","E-commerce",["Product listings &amp; cards","Shopping &amp; ordering sections","Brand-led e-commerce UI"],2,"images/neazul-arms-crossed.jpg"]];
var PR=[["Now","Learning &amp; building","Studying at Chattogram Govt. City College, working as a Junior Web Developer, improving PHP &amp; Laravel and building real projects.","Current"],["Next","Professional Full Stack Developer","Confident front-end and back-end, real-world applications, international freelance clients and a first 1 lakh earned online.","Short-term"],["Then","Entrepreneur","Grow SkillBridge into a professional digital agency with a team of developers and creatives.","Mid-term"],["Later","Cybersecurity Expert","Deep information-security knowledge, working toward global technology companies.","Long-term"]];
var RO=[["Full Stack Web Developer","Building frontend and backend web applications"],["Junior Web Developer","Professional experience at Innovative IT Solution"],["Frontend Developer","Responsive, interactive interfaces"],["Backend Developer","Learning and developing with PHP and Laravel"],["Web Designer","Modern website layouts and user experiences"],["UI/UX Enthusiast","User-friendly, visually appealing interfaces"],["Freelancer","Growing an independent client-service career"],["Agency Founder","Building my own digital agency, SkillBridge"]];
var TL=["HTML5","CSS3","JavaScript","PHP","Laravel","MySQL","Responsive Design","CSS Animations","UI Design","E-commerce"];
function R(id,a,f){$(id).innerHTML=a.map(f).join("")}
R("#mq",TL.concat(TL),function(t){return t+"<span>•</span>"});
R("#hWk",PJ.slice(0,3),function(w){return '<a class="wc rv" href="'+w[3]+'" target="_blank" rel="noopener"><div class="bg '+G[w[4]]+'"></div><small>— Live project</small><h3>'+w[0]+'</h3></a>'});
R("#trk",PR,function(p,i){return '<div class="pc"><span class="n">0'+(i+1)+'</span><span class="i">▸</span><h3>'+p[1]+'</h3><p>'+p[2]+'</p><b>'+p[3]+'</b></div>'});
R("#roles",RO,function(r,i){return '<div class="ro"><small>Role 0'+(i+1)+'</small><b>'+r[0]+'</b><span>'+r[1]+'</span><span></span></div>'});
R("#sSv",SS,function(s,i){return '<div class="ds"><div class="ar rv"><div class="bg '+G[s[6]]+'" data-p="-.04"></div>'+(s[7]?'<img class="ph" src="'+s[7]+'" alt="Neazul Hoque" loading="lazy">':'')+'<div class="fl"><b>'+s[3]+'</b><small>'+s[4]+'</small></div></div><div><small class="mt rv">0'+(i+1)+' · Service</small><h2 data-s>'+s[0]+'</h2><p class="rv"><em>'+s[1]+'</em><br><br>'+s[2]+'</p><ul class="rv">'+s[5].map(function(l){return"<li>"+l+"</li>"}).join("")+'</ul></div></div>'});
R("#rows",PJ,function(w,i){var a=w[3]?'<a class="rw" href="'+w[3]+'" target="_blank" rel="noopener"':'<div class="rw"';return a+' data-i="'+i+'" data-c="'+w[2]+'" data-g="'+G[w[4]]+'"><small style="color:var(--or)">'+(i+1<10?"0":"")+(i+1)+'</small><small style="color:var(--pe);letter-spacing:.12em;text-transform:uppercase">'+w[2]+'</small><h3>'+w[0]+'</h3><small>'+w[1]+'</small><span>'+(w[3]?"↗":"·")+'</span>'+(w[3]?'</a>':'</div>')});
function chips(id,list,fn){$(id).innerHTML=list.map(function(c,i){return'<button class="'+(i?"":"on")+'">'+c+'</button>'}).join("");$$("button",$(id)).forEach(function(b){b.onclick=function(){$$("button",$(id)).forEach(function(x){x.classList.remove("on")});b.classList.add("on");fn(b.textContent)}})}
chips("#pch",["All","Live","Concept","Practice","Personal"],function(c){$$("#rows .rw").forEach(function(r){r.style.display=(c=="All"||r.dataset.c==c)?"":"none"})});
// split headings into masked words
$$("[data-s]").forEach(function(el){var o=[],n=0;[].slice.call(el.childNodes).forEach(function(c){var em=c.nodeName=="EM";c.textContent.split(/(\s+)/).forEach(function(w){if(!w.trim()){o.push(w);return}o.push('<span class="w2"><span style="--d:'+(n++)+'">'+(em?"<em>"+w+"</em>":w)+"</span></span>")})});el.innerHTML=o.join("")});
// split footer wordmark into animated letters
$$(".big").forEach(function(el){var t=el.textContent;el.setAttribute("aria-label",t);el.innerHTML=t.split("").map(function(c,i){return'<span class="lt" aria-hidden="true" style="--i:'+i+'">'+c+'</span>'}).join("")});
// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);if(e.target.classList.contains("big"))setTimeout(function(){e.target.classList.add("done")},2200);$$("[data-c]",e.target).concat(e.target.dataset.c&&e.target.tagName=="B"?[e.target]:[]).forEach(cnt)}})},{threshold:.15});
function cnt(el){if(!el.dataset.x&&el.tagName!="B")return;var t=parseFloat(el.dataset.c),x=el.dataset.x||"",d=t%1?1:0,s=performance.now();(function f(n){var p=Math.min((n-s)/1400,1),v=t*(1-Math.pow(1-p,3));el.textContent=v.toFixed(d)+(p==1?x:"");if(p<1)requestAnimationFrame(f)})(s)}
// router
var P=["home","about","skills","projects","services","journey","contact"],cur="";
function show(){var h=(location.hash||"#home").slice(1);if(P.indexOf(h)<0)h="home";cur=h;$$("footer .big").forEach(function(b){b.classList.remove("done")});$$(".pg").forEach(function(p){p.classList.toggle("on",p.id==h)});$$("#pl a").forEach(function(a){a.classList.toggle("on",a.getAttribute("href")=="#"+h)});$("#mn").classList.remove("on");window.scrollTo(0,0);fit();sc();
$$(".rv,[data-s]",$("#"+h)).concat($$("footer .rv,footer [data-s],footer .big")).forEach(function(e){e.classList.remove("in");io.observe(e)});document.title="Neazul Hoque — "+h[0].toUpperCase()+h.slice(1)}
window.addEventListener("hashchange",function(){var w=$("#wp");w.classList.remove("out");w.classList.add("on");setTimeout(function(){show();w.classList.add("out");setTimeout(function(){w.style.transition="none";w.classList.remove("on","out");void w.offsetHeight;w.style.transition=""},460)},470)});
$("#mbt").onclick=function(){$("#mn").classList.toggle("on")};$$("#mn a").forEach(function(a){a.onclick=function(){$("#mn").classList.remove("on")}});
// loader
var lc=$("#lc"),n=0,ti=setInterval(function(){n+=Math.ceil(Math.random()*9);if(n>=100){n=100;clearInterval(ti);setTimeout(function(){$("#ld").classList.add("x");show()},350)}lc.textContent=String(n).padStart(3,"0")},45);
// scroll fx
var hs=$("#hs"),trk=$("#trk"),pbi=$("#pbi");
function trvl(){return Math.max(0,trk.scrollWidth-innerWidth+innerWidth*.06)}
function fit(){wfit();hs.style.height=(innerHeight+Math.max(trvl()*1.1,innerHeight*.6))+"px"}
addEventListener("resize",function(){fit();sc()});
function sc(){var y=scrollY;$$(".pg.on [data-p]").forEach(function(e){var r=e.parentElement.getBoundingClientRect();e.style.transform="translateY("+(r.top+r.height/2-innerHeight/2)*-parseFloat(e.dataset.p)+"px)"});
if(cur=="home"){var r=hs.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/(hs.offsetHeight-innerHeight)));trk.style.transform="translateX("+(-p*trvl())+"px)";pbi.style.width=p*100+"%"}}
addEventListener("scroll",sc,{passive:true});
// cursor, magnetic, preview
var mx=0,my=0,rx=0,ry=0,cd=$("#cd"),cr=$("#cr"),pv=$("#pv"),px=0,py=0;
// project hover preview media
// Add your own image or video per project, e.g. MEDIA["Nexcent"]="media/nexcent.mp4" (.mp4/.webm) or "media/nexcent.jpg".
// Without an entry, live projects show their real website; others keep the gradient.
var MEDIA={"Xenro Apparels":"","Petivo":"","Nexcent":"","The Italia":"","EcoBazar":"","Rahim Enterprize":"","Super Shop":"","HypeLoop":""};
// pages that cannot be framed directly (e.g. YouTube) use an embed URL for the hover preview
var EMB={"HypeLoop":"https://www.youtube.com/embed/videoseries?list=UUvHZ8KXVhMKh_thvV8LDhMg&autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&playsinline=1"};
var pvi=-1;
// live website previews on the home project cards
// Uses your own image/video from MEDIA if set, otherwise shows the live site scaled to fill the card.
$$("#hWk .wc").forEach(function(a,i){var w=PJ[i],s=MEDIA[w[0]],box=document.createElement("div"),el;box.className="ph pw";
if(s){if(/\.(mp4|webm)$/i.test(s)){el=document.createElement("video");el.src=s;el.muted=true;el.loop=true;el.autoplay=true;el.playsInline=true}else{el=document.createElement("img");el.src=s;el.alt=w[0]+" website preview"}el.className="pm"}
else{el=document.createElement("iframe");el.src=w[3];el.className="pf";el.loading="lazy";el.tabIndex=-1;el.setAttribute("scrolling","no");el.setAttribute("aria-hidden","true");el.title=w[0]+" preview"}
box.appendChild(el);a.insertBefore(box,a.querySelector("small"));
var g=document.createElement("span");g.className="go";g.textContent="Visit site ↗";a.appendChild(g)});
function wfit(){$$("#hWk .pf").forEach(function(f){var c=f.parentElement,k=c.clientWidth/1280;if(!k)return;f.style.transform="scale("+k+")";f.style.height=(c.clientHeight/k)+"px"})}
function pvm(i){var w=PJ[i];if(w.pe)return w.pe;var s=MEDIA[w[0]],el;
if(s){if(/\.(mp4|webm)$/i.test(s)){el=document.createElement("video");el.src=s;el.muted=true;el.loop=true;el.playsInline=true;el.preload="auto"}else{el=document.createElement("img");el.src=s;el.alt=""}}
else if(w[3]){el=document.createElement("iframe");el.src=EMB[w[0]]||w[3];if(EMB[w[0]]){el.className="pfy";el.dataset.src=el.src;el.allow="autoplay; encrypted-media; picture-in-picture"}el.tabIndex=-1;el.setAttribute("scrolling","no");el.setAttribute("aria-hidden","true");el.title=w[0]+" preview"}
else return null;
var d=document.createElement("div");d.className="pvm";d.appendChild(el);pv.appendChild(d);w.pe=d;return d}
function pvShow(i){if(i===pvi)return;pvi=i;$$(".pvm.on",pv).forEach(function(m){m.classList.remove("on");var v=$("video",m);if(v)v.pause();var y=$("iframe.pfy",m);if(y)y.src="about:blank"});
if(i<0)return;var m=pvm(i);if(m){m.classList.add("on");var y=$("iframe.pfy",m);if(y&&y.getAttribute("src")!==y.dataset.src)y.src=y.dataset.src;var v=$("video",m);if(v){v.currentTime=0;v.play()}}}

addEventListener("mousemove",function(e){document.body.classList.add("mv");mx=e.clientX;my=e.clientY;cd.style.transform="translate("+mx+"px,"+my+"px)"});
(function l(){rx+=(mx-rx)*.15;ry+=(my-ry)*.15;cr.style.transform="translate("+rx+"px,"+ry+"px)";px+=(mx-px)*.12;py+=(my-py)*.12;pv.style.transform=(pv.classList.contains("on")?"scale(1)":"scale(.7)")+" translate("+(px+24)+"px,"+(py-190)+"px)";requestAnimationFrame(l)})();
document.addEventListener("mouseover",function(e){cr.classList.toggle("h",!!e.target.closest("a,button,.sv,.wc,.rw,.ro,.fq,.ja,.pc,.tc"));var r=e.target.closest(".rw");if(r){pv.className="on "+r.dataset.g;pvShow(+r.dataset.i)}else{pv.classList.remove("on");pvShow(-1)}});
$$(".btn").forEach(function(b){b.addEventListener("mousemove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+(e.clientX-r.left-r.width/2)*.25+"px,"+(e.clientY-r.top-r.height/2)*.35+"px)"});b.addEventListener("mouseleave",function(){b.style.transform=""})});
// clock
function t(){var d=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Dhaka"})),p=function(n){return String(n).padStart(2,"0")};$("#clk").innerHTML=p(d.getHours())+":"+p(d.getMinutes())+":<s>"+p(d.getSeconds())+"</s>"}t();setInterval(t,1000);
