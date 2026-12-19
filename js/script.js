// ---- Sample bike data (edit as you like) ----
const BIKES=[
 {name:"Torque 70 City",type:"Commuter",cc:"70cc",price:165000,color:"#c0392b",mileage:"70 km/l",top:"85 km/h",desc:"Affordable and fuel-efficient for daily trips to work or college."},
 {name:"Torque 125 Rider",type:"Commuter",cc:"125cc",price:289000,color:"#2e6da4",mileage:"55 km/l",top:"105 km/h",desc:"Comfortable seat and quick pickup, ideal for city riding."},
 {name:"Torque 150 Street",type:"Sports",cc:"150cc",price:455000,color:"#1f1f1f",mileage:"42 km/l",top:"120 km/h",desc:"Sporty looks with disc brakes and a digital meter."},
 {name:"Torque 250 Sport",type:"Sports",cc:"250cc",price:890000,color:"#f2c230",mileage:"32 km/l",top:"150 km/h",desc:"Powerful engine and ABS, built for the highway."},
 {name:"Torque 400 Cruiser",type:"Cruiser",cc:"400cc",price:1350000,color:"#6b4c2a",mileage:"28 km/l",top:"140 km/h",desc:"Relaxed riding position for long journeys."},
 {name:"Torque EV Glide",type:"Electric",cc:"Electric",price:395000,color:"#2f7d4f",mileage:"90 km/charge",top:"70 km/h",desc:"No fuel costs and a quiet, smooth ride."}
];
BIKES.forEach(b=>b.base="images/"+b.name.toLowerCase().replace(/\s+/g,"-"));
// Photo dhoondo: jpg, jpeg, png, webp, phir drawing (svg)
const EXTS=["jpg","jpeg","png","webp","svg"];
function nextExt(img){const i=+img.dataset.i+1;if(i<EXTS.length){img.dataset.i=i;img.src=img.dataset.base+"."+EXTS[i]}else img.onerror=null}
const st=document.createElement("style");st.textContent=".card .art img{aspect-ratio:5/3;object-fit:cover;width:100%}";document.head.appendChild(st);
const fmt=n=>"Rs "+n.toLocaleString("en-PK");
function bikeSVG(c){return `<svg class="bike" viewBox="0 0 400 220" role="img" aria-label="Motorbike illustration" width="100%">
<g fill="none" stroke="#15171a" stroke-width="10"><circle cx="90" cy="150" r="42"/><circle cx="310" cy="150" r="42"/></g>
<g fill="#15171a"><circle cx="90" cy="150" r="8"/><circle cx="310" cy="150" r="8"/></g>
<g stroke="#15171a" stroke-width="8" stroke-linecap="round" fill="none"><path d="M310 150L275 72"/><path d="M262 60L294 68"/><path d="M90 150L170 136"/><path d="M165 158L105 168" stroke="#8a8f98"/></g>
<rect x="165" y="118" width="68" height="40" rx="8" fill="#3a3e45"/>
<path d="M118 106L200 84L252 90L272 112L232 126L150 130Z" fill="${c}" stroke="#15171a" stroke-width="3"/>
<path d="M84 100L150 98L166 109L90 115Z" fill="#15171a"/>
<circle cx="284" cy="80" r="9" fill="#f2c230" stroke="#15171a" stroke-width="3"/></svg>`}
document.querySelectorAll("[data-bike]").forEach(el=>el.innerHTML=bikeSVG(el.dataset.bike));
function cardHTML(b){return `<article class="card"><div class="art"><img src="${b.base}.jpg" data-base="${b.base}" data-i="0" onerror="nextExt(this)" alt="${b.name} motorcycle" width="400" height="240" loading="lazy"></div><div class="body"><span class="tag">${b.type}</span><h3>${b.name}</h3><div class="price">${fmt(b.price)}</div><ul><li>Engine: ${b.cc}</li><li>Mileage: ${b.mileage}</li><li>Top speed: ${b.top}</li></ul><p>${b.desc}</p><a class="btn dark" href="contact.html?bike=${encodeURIComponent(b.name)}">Book a test ride</a></div></article>`}
// featured (home) and full list (bikes page)
const feat=document.getElementById("featured");
if(feat)feat.innerHTML=BIKES.slice(0,3).map(cardHTML).join("");
const list=document.getElementById("bikeList");
if(list){
 const render=t=>list.innerHTML=BIKES.filter(b=>t==="All"||b.type===t).map(cardHTML).join("");
 const fb=document.getElementById("filters");
 ["All","Commuter","Sports","Cruiser","Electric"].forEach((t,i)=>{const x=document.createElement("button");x.textContent=t;x.type="button";if(!i)x.className="on";x.onclick=()=>{fb.querySelectorAll("button").forEach(y=>y.className="");x.className="on";render(t)};fb.appendChild(x)});
 render("All");
}
// mobile menu
const bg=document.querySelector(".burger"),mn=document.querySelector(".menu");
if(bg)bg.onclick=()=>{const o=mn.classList.toggle("open");bg.setAttribute("aria-expanded",o)};
// contact form + bike select
const sel=document.getElementById("bike");
if(sel){BIKES.forEach(b=>sel.add(new Option(b.name,b.name)));const q=new URLSearchParams(location.search).get("bike");if(q)sel.value=q}
const form=document.getElementById("contactForm");
if(form)form.addEventListener("submit",e=>{
 e.preventDefault();
 const n=form.name.value.trim(),p=form.phone.value.trim(),m=form.message.value.trim();
 const err=document.getElementById("err");
 if(n.length<3){err.textContent="Please enter a name with at least 3 characters.";return}
 if(!/^[0-9+\-\s]{10,15}$/.test(p)){err.textContent="Please enter a valid phone number (e.g. 0300 1234567).";return}
 if(m.length<5){err.textContent="Please write a short message.";return}
 err.textContent="";form.reset();document.getElementById("ok").classList.add("show");
});

// ===== Animations =====
(function(){
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 const hdr=document.querySelector("header");
 const bar=document.createElement("div");bar.id="progress";document.body.appendChild(bar);
 const hi=document.querySelector(".heroimg");
 function onScroll(){
  const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  bar.style.transform="scaleX("+(h>0?y/h:0)+")";
  hdr.classList.toggle("scrolled",y>10);
  if(hi&&!reduce&&y<700)hi.style.translate="0 "+(y*0.12)+"px";
 }
 addEventListener("scroll",onScroll,{passive:true});onScroll();
 // reveal on scroll
 const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);setTimeout(()=>e.target.classList.add("done"),1300)}
 }),{threshold:.15});
 function scan(){
  if(reduce)return;
  document.querySelectorAll("main h2, main .box, main .card, .facts .wrap>div, .split>*, main table, .page-title p").forEach(el=>{
   if(el.dataset.rv)return;el.dataset.rv=1;
   const i=[...el.parentElement.children].indexOf(el);
   el.style.setProperty("--d",Math.min(i,6)*0.09+"s");
   el.classList.add("rv");io.observe(el);
  });
 }
 new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});scan();
 // number counters
 if(!reduce)document.querySelectorAll(".facts b").forEach(b=>{
  const m=b.textContent.match(/^(\d+)(.*)$/);if(!m)return;
  const to=+m[1],suf=m[2];b.textContent="0"+suf;
  new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();const t0=performance.now();
   (function f(t){const p=Math.min((t-t0)/1200,1);b.textContent=Math.round(to*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(f)})(t0)}}).observe(b);
 });
 // card tilt on mouse move
 if(!reduce&&matchMedia("(hover:hover)").matches)document.addEventListener("pointermove",e=>{
  const c=e.target.closest&&e.target.closest(".card");
  document.querySelectorAll(".card.tilt").forEach(x=>{if(x!==c){x.style.transform="";x.classList.remove("tilt")}});
  if(!c||!c.classList.contains("done"))return;
  const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
  c.classList.add("tilt");
  c.style.transform="perspective(800px) rotateY("+(px*8)+"deg) rotateX("+(-py*8)+"deg) translateY(-6px)";
 });
})();
