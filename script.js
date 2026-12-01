(() => {
const EMAIL="hello@zendwella.com"; // Replace with your business email
const WHATSAPP=""; // Digits only with country code, e.g. 919876543210
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
addEventListener("load",()=>setTimeout(()=>$(".loader").classList.add("done"),500));
const header=$("header"), progress=$(".progress"), nav=$("nav");
addEventListener("scroll",()=>{header.classList.toggle("scrolled",scrollY>30);const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max?scrollY/max*100:0)+"%"},{passive:true});
$(".menu").addEventListener("click",()=>nav.classList.toggle("open"));
$$("nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
$$(".filters button").forEach(btn=>btn.addEventListener("click",()=>{$$(".filters button").forEach(b=>b.classList.toggle("active",b===btn));$$(".property-grid article").forEach(card=>card.classList.toggle("hidden",btn.dataset.filter!=="all"&&card.dataset.type!==btn.dataset.filter));}));
const wa=WHATSAPP?`https://wa.me/${WHATSAPP}`:"https://wa.me/?text="+encodeURIComponent("Hello Zendwella, I would like to know more about your properties.");
$("#whatsapp").href=wa;$("#footer-wa").href=wa;
$("#year").textContent=new Date().getFullYear();
$("#contact-form").addEventListener("submit",e=>{e.preventDefault();const f=e.currentTarget;if(!f.reportValidity())return;const d=new FormData(f);const body=encodeURIComponent(`Name: ${d.get("name")}\nEmail: ${d.get("email")}\nPhone: ${d.get("phone")}\nInterest: ${d.get("interest")}\n\n${d.get("message")}`);$("#status").textContent="Your email application will open with the enquiry ready to send.";location.href=`mailto:${EMAIL}?subject=${encodeURIComponent("Zendwella enquiry — "+d.get("name"))}&body=${body}`;f.reset();});
if(window.gsap&&window.ScrollTrigger&&!reduced){gsap.registerPlugin(ScrollTrigger);gsap.from(".hero-copy>*",{y:25,opacity:0,stagger:.12,duration:.8,delay:.2});gsap.to(".architecture>img",{yPercent:-8,ease:"none",scrollTrigger:{trigger:".architecture",start:"top bottom",end:"bottom top",scrub:true}});}
initBuilding();
function initBuilding(){
const canvas=$("#building");if(!window.THREE||!canvas)return;
const T=THREE;let renderer,scene,camera,parts=[],target=0,p=0,raf;
try{
renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"high-performance"});renderer.setPixelRatio(Math.min(devicePixelRatio||1,innerWidth<650?1.2:1.6));renderer.outputEncoding=T.sRGBEncoding;
scene=new T.Scene();scene.fog=new T.Fog(0x14231c,14,35);camera=new T.PerspectiveCamera(34,1,.1,100);camera.position.set(9,7,14);
scene.add(new T.HemisphereLight(0xe8e4d7,0x26382e,1.25));const sun=new T.DirectionalLight(0xffe5bd,2);sun.position.set(-7,12,8);sun.castShadow=true;scene.add(sun);const rim=new T.DirectionalLight(0x9bb5a7,1);rim.position.set(7,8,-8);scene.add(rim);
const ground=new T.Mesh(new T.PlaneGeometry(30,30),new T.MeshStandardMaterial({color:0x34483b,roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.14;ground.receiveShadow=true;scene.add(ground);
const plot=new T.Mesh(new T.BoxGeometry(10,.12,8),new T.MeshStandardMaterial({color:0x898b80,roughness:.9}));plot.position.y=-.04;scene.add(plot);
const concrete=new T.MeshStandardMaterial({color:0xc5c0b2,roughness:.85}),dark=new T.MeshStandardMaterial({color:0x283b34,roughness:.4}),glass=new T.MeshStandardMaterial({color:0x9bbab5,roughness:.15,metalness:.5,transparent:true,opacity:.7}),gold=new T.MeshStandardMaterial({color:0xc6a875,metalness:.6,roughness:.4}),green=new T.MeshStandardMaterial({color:0x526c50,roughness:1}),wood=new T.MeshStandardMaterial({color:0x8a7055});
function part(geo,mat,pos,start,end){const m=new T.Mesh(geo,mat);m.position.set(...pos);m.castShadow=true;m.receiveShadow=true;m.userData={final:m.position.clone(),start,end};m.visible=false;scene.add(m);parts.push(m);return m;}
function box(w,h,d,mat,pos,a,b){return part(new T.BoxGeometry(w,h,d),mat,pos,a,b);}
box(8.3,.28,6.2,concrete,[0,.18,0],.1,.27);box(7.9,.13,5.8,concrete,[0,.39,0],.18,.33);
[.65,2.25,3.85].forEach((y,i)=>{let a=.3+i*.1,b=.45+i*.1;box(7.8,.2,5.7,concrete,[0,y,0],a,b);[-3.55,-1.2,1.2,3.55].forEach(x=>[-2.55,2.55].forEach(z=>box(.18,1.55,.18,dark,[x,y+.86,z],a+.04,b+.12)));box(7.25,.16,.16,dark,[0,y+1.58,-2.55],a+.06,b+.15);box(.16,.16,5.1,dark,[-3.55,y+1.58,0],a+.06,b+.15);box(.16,.16,5.1,dark,[3.55,y+1.58,0],a+.06,b+.15);});
[.85,2.45,4.05].forEach((y,i)=>{[-2.35,0,2.35].forEach(x=>box(2.1,1.22,.09,glass,[x,y,-2.79],.57+i*.1,.76+i*.1));box(7.6,.1,.8,concrete,[0,y-.63,3.05],.63+i*.1,.82+i*.1);box(7.4,.055,.06,gold,[0,y-.28,3.43],.66+i*.1,.84+i*.1);});
box(8.5,.24,6.5,dark,[0,5.55,0],.76,.91);for(let i=0;i<9;i++)box(.08,1.2,.18,gold,[-3.7+i*.92,4.9,-2.95],.78,.93);
box(2.8,1.7,1.3,wood,[0,1.15,3.55],.68,.88);box(4.8,.08,1.6,new T.MeshStandardMaterial({color:0x557d80,metalness:.45,roughness:.2}),[0,.11,5.05],.78,.95);
for(let i=0;i<10;i++){let x=(i%5-2)*2.15,z=i<5?-4.1:4.5;part(new T.CylinderGeometry(.07,.11,.9,7),wood,[x,.45,z],.84,.98);part(new T.SphereGeometry(.55,9,7),green,[x,1.15,z],.85,1);}
for(let i=0;i<5;i++)part(new T.CylinderGeometry(.035,.045,.65,8),gold,[-3.6+i*1.8,.34,5.95],.9,1);
const grid=new T.GridHelper(30,30,0x53675a,0x34483b);grid.position.y=-.1;grid.material.transparent=true;grid.material.opacity=.2;scene.add(grid);
function resize(){const w=canvas.clientWidth||600,h=canvas.clientHeight||500;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}resize();addEventListener("resize",resize);
function setScroll(){const rect=$(".build").getBoundingClientRect(),total=$(".build").offsetHeight-innerHeight;target=Math.max(0,Math.min(1,-rect.top/Math.max(1,total)));}
addEventListener("scroll",setScroll,{passive:true});setScroll();
function frame(){raf=requestAnimationFrame(frame);p+=(target-p)*.09;parts.forEach(m=>{let t=Math.max(0,Math.min(1,(p-m.userData.start)/(m.userData.end-m.userData.start)));t=t*t*(3-2*t);m.visible=t>.004;const f=m.userData.final;m.position.set(f.x,-1.8+(f.y+1.8)*t,f.z);m.scale.setScalar(.01+.99*t);});
const stages=[["THE BEGINNING","Every great space starts with a place to imagine."],["THE FOUNDATION","A strong foundation gives every vision its form."],["THE STRUCTURE","Lines, levels and structure rise with intention."],["THE DETAILS","Material, light and proportion bring the design to life."],["THE LANDSCAPE","The architecture finds its place in the landscape."],["THE REVEAL","A complete vision. A place to call your own."]];
const idx=p<.2?0:p<.4?1:p<.61?2:p<.82?3:p<.96?4:5;$("#stage-no").textContent=String(idx+1).padStart(2,"0");$("#stage-name").textContent=stages[idx][0];$("#stage-caption").textContent=stages[idx][1];$("#stage-bar").style.width=(p*100)+"%";
const orbit=p*1.3;camera.position.set(Math.sin(orbit)*14+8*(1-p),7.5-p*1.4,Math.cos(orbit)*14);camera.lookAt(0,2.2,0);renderer.render(scene,camera);}
frame();canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();canvas.style.opacity=".25";});
}catch(err){console.warn("3D scene unavailable",err);canvas.style.display="none";}
}


// AOS (Animate On Scroll) — section and element entrance animations.
function initAOS(){
  if (!window.AOS) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  AOS.init({
    duration: 900,
    easing: "ease-out-cubic",
    once: true,
    offset: 90,
    delay: 0,
    disable: reduceMotion
  });
  window.addEventListener("load", () => AOS.refreshHard(), { once: true });
}
document.addEventListener("DOMContentLoaded", initAOS);

// Refined section transitions and cinematic hero media.
function initSectionReveals(){
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const groups = [
    [".about .two-col", ".about-photo"],
    [".build-copy", ".scene"],
    [".heading-row", ".filters", ".property-grid article", ".sample-note"],
    [".arch-copy"],
    [".service-list a"],
    [".values-photo", ".values-copy"],
    [".contact-grid > div", ".contact-grid form"]
  ];
  groups.forEach((selectors, groupIndex) => {
    selectors.forEach((selector, selectorIndex) => {
      document.querySelectorAll(selector).forEach((el, i) => {
        if (el.closest(".hero")) return;
        el.classList.add("reveal");
        if (selectorIndex % 2 === 0 && i % 2 === 1) el.classList.add("reveal-scale");
        if (selector === ".values-photo" || selector === ".contact-grid > div") el.classList.add("reveal-left");
        if (selector === ".values-copy" || selector === ".contact-grid form") el.classList.add("reveal-right");
        if (reduceMotion) { el.classList.add("revealed"); return; }
        revealObserver.observe(el);
      });
    });
  });
  if (reduceMotion) return;
  // Stagger the cards and service rows as they enter the viewport.
  document.querySelectorAll(".property-grid article,.service-list a").forEach((el,i)=>{
    el.style.transitionDelay = `${(i%4)*90}ms`;
  });
}
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("revealed");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12,rootMargin:"0px 0px -45px 0px"});
document.addEventListener("DOMContentLoaded", initSectionReveals);
const heroVideo = document.querySelector(".hero-video");
if(heroVideo){
  heroVideo.muted = true;
  const playVideo = () => heroVideo.play().catch(()=>{ /* poster image remains as fallback */ });
  document.addEventListener("visibilitychange",()=>{ if(document.hidden) heroVideo.pause(); else playVideo(); });
  playVideo();
}

})();