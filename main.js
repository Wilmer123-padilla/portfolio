const $=(q,a=document)=>[...a.querySelectorAll(q)];
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;

// Theme
const tg=document.getElementById("tg");
const setTheme=t=>{document.documentElement.dataset.theme=t;tg.setAttribute("aria-label",t==="dark"?"Switch to light mode":"Switch to dark mode");tg.textContent=t==="dark"?"Light":"Dark"};
setTheme(document.documentElement.dataset.theme==="dark"?"dark":"light");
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

// Scroll progress
const pg=document.getElementById("pg");
const prog=()=>{const m=document.documentElement.scrollHeight-innerHeight;pg.style.transform="scaleX("+(m>0?scrollY/m:0)+")"};
addEventListener("scroll",prog,{passive:true});prog();

// Hero: rotating word and looping ticker
const rot=document.getElementById("rot");
if(rot&&!calm){
  const w=["IT Support","Networking","Web Development","Cybersecurity"];let k=0;
  setInterval(()=>{
    k=(k+1)%w.length;
    const a=rot.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(-40%)"}],{duration:280,fill:"forwards"});
    a.finished.then(()=>{rot.textContent=w[k];a.cancel();rot.animate([{opacity:0,transform:"translateY(40%)"},{opacity:1,transform:"none"}],{duration:320,easing:"ease-out"})});
  },2600);
}
$(".mq-t").forEach(t=>t.innerHTML+=t.innerHTML);

// Skills slideshow
const sh=document.getElementById("show");
if(sh){
  const trk=sh.querySelector(".trk"),sl=$(".slide",sh),dots=sh.querySelector(".dots"),bar=sh.querySelector(".bar i"),pp=document.getElementById("pp");
  let i=0,hover=false,manual=calm,x0=null;
  const sync=()=>sh.classList.toggle("paused",hover||manual);
  const run=()=>{bar.classList.remove("run");void bar.offsetWidth;if(!calm)bar.classList.add("run")};
  const go=k=>{
    i=(k+sl.length)%sl.length;
    trk.style.transform="translateX("+(-i*100)+"%)";
    sl.forEach((s,n)=>{s.classList.toggle("on",n===i);s.setAttribute("aria-hidden",n!==i)});
    $("button",dots).forEach((b,n)=>b.setAttribute("aria-current",n===i));
    run();
  };
  sl.forEach((s,n)=>{const b=document.createElement("button");b.type="button";b.setAttribute("aria-label","Go to slide "+(n+1));b.onclick=()=>go(n);dots.append(b)});
  bar.addEventListener("animationend",()=>go(i+1));
  document.getElementById("pv").onclick=()=>go(i-1);
  document.getElementById("nx").onclick=()=>go(i+1);
  const label=()=>{pp.textContent=manual?"Play":"Pause";pp.setAttribute("aria-label",manual?"Play slideshow":"Pause slideshow")};
  pp.onclick=()=>{manual=!manual;label();sync()};
  sh.addEventListener("pointerenter",()=>{hover=true;sync()});
  sh.addEventListener("pointerleave",()=>{hover=false;sync()});
  sh.addEventListener("focusin",()=>{hover=true;sync()});
  sh.addEventListener("focusout",()=>{hover=false;sync()});
  sh.addEventListener("pointerdown",e=>{x0=e.clientX});
  sh.addEventListener("pointerup",e=>{if(x0!==null&&Math.abs(e.clientX-x0)>45)go(i+(e.clientX<x0?1:-1));x0=null});
  label();sync();go(0);
}
