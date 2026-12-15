const $=(q,a=document)=>[...a.querySelectorAll(q)];
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;

// Theme
const tg=document.getElementById("tg");
const setTheme=t=>{document.documentElement.dataset.theme=t;tg.setAttribute("aria-label",t==="dark"?"Switch to light mode":"Switch to dark mode");tg.textContent=t==="dark"?"Light":"Dark"};
setTheme(document.documentElement.dataset.theme==="light"?"light":"dark");
tg.onclick=()=>{const t=document.documentElement.dataset.theme==="dark"?"light":"dark";setTheme(t);try{localStorage.setItem("theme",t)}catch(e){}};

// Reveal on scroll
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.1});
$(".r").forEach(el=>io.observe(el));

// Count-up numbers
const cu=new IntersectionObserver(e=>e.forEach(x=>{
  if(!x.isIntersecting)return;
  const el=x.target,end=+el.dataset.count,t0=performance.now();
  const tick=n=>{const t=Math.min((n-t0)/900,1);el.textContent=Math.round(end*(1-Math.pow(1-t,3)));if(t<1)requestAnimationFrame(tick)};
  if(!calm)requestAnimationFrame(tick);
  cu.unobserve(el);
}));
$("[data-count]").forEach(el=>cu.observe(el));

// Cursor spotlight on cards
$(".card").forEach(c=>c.addEventListener("pointermove",e=>{const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")}));

// Active dock link
const links=$(".dock a");
const nav=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+x.target.id))}),{rootMargin:"-40% 0px -50% 0px"});
$("main section[id]").forEach(s=>nav.observe(s));

// Optional images: hide the frame if a file is missing
$("img[data-optional]").forEach(img=>{
  const hide=()=>{(img.closest(".bd")||img).hidden=true};
  img.addEventListener("error",hide);
  if(img.complete&&img.naturalWidth===0)hide();
});

// Copy email
const cp=document.getElementById("cp"),st=document.getElementById("st");
cp.onclick=async()=>{try{await navigator.clipboard.writeText(cp.dataset.v);st.textContent="Email copied"}catch(e){st.textContent="Copy failed. My email is "+cp.dataset.v}};
