const glow=document.querySelector('.mouse-glow');
document.addEventListener('mousemove',e=>{if(glow){glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'}});

const heroArt=document.querySelector('.hero-art');
if(heroArt){
  heroArt.addEventListener('mousemove',e=>{
    const r=heroArt.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    heroArt.style.transform=`rotateX(${y*-3}deg) rotateY(${x*4}deg)`;
  });
  heroArt.addEventListener('mouseleave',()=>heroArt.style.transform='');
}

const menu=document.querySelector('.menu'),mobile=document.querySelector('.mobile-menu');
menu?.addEventListener('click',()=>mobile.classList.toggle('open'));
mobile?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>mobile.classList.remove('open')));

const canvas=document.getElementById('stars'),ctx=canvas.getContext('2d');let stars=[];
function resize(){canvas.width=innerWidth;canvas.height=innerHeight;stars=Array.from({length:120},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*1.2+.2,a:Math.random()*.6+.1,v:Math.random()*.35+.05}))}
function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);for(const s of stars){s.y+=s.v;if(s.y>canvas.height)s.y=0;ctx.fillStyle=`rgba(0,245,255,${s.a})`;ctx.fillRect(s.x,s.y,s.r,s.r)}requestAnimationFrame(draw)}
resize();addEventListener('resize',resize);draw();

const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');reveal.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.project,.feature-grid article,.skill,.terminal,.contact-list a').forEach((e,i)=>{e.classList.add('reveal');e.style.transitionDelay=(i%6)*70+'ms';reveal.observe(e)});

/* ===== CINEMATIC PAGE LOADER ===== */
document.body.classList.add('loading');
const loader=document.getElementById('loader'),percent=document.getElementById('loaderPercent'),bar=document.querySelector('.loader-line i'),loaderText=document.getElementById('loaderText');
const phases=['INITIALIZING','LOADING PROFILE','BUILDING INTERFACE','SECURING SYSTEM','WELCOME'];
let value=0, phase=0;
const timer=setInterval(()=>{
  value+=Math.floor(Math.random()*7)+2;
  if(value>100)value=100;
  percent.textContent=value;bar.style.width=value+'%';
  const next=Math.min(phases.length-1,Math.floor(value/25));
  if(next!==phase){phase=next;loaderText.textContent=phases[phase]}
  if(value>=100){
    clearInterval(timer);
    setTimeout(()=>{
      loader.classList.add('hide');
      document.body.classList.remove('loading');
      document.body.classList.add('loaded');
      setTimeout(()=>loader.remove(),1000);
    },420);
  }
},55);

function openEmail(event) {
    event.preventDefault();

    const email = "ra93381@gmail.com";
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;

    window.location.href = `mailto:${email}`;

    setTimeout(() => {
        window.open(gmail, "_blank");
    }, 1500);
}