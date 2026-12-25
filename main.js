// WhatsApp: Wellhub e link wa.me da TotalPass, 25/12/2026. Vazio, os botões abrem o Instagram.
const ZAP="5514991066812",IG="https://www.instagram.com/corpoeritmoacademia/";
// Horário do Google, 25/12/2026 (domingo = 0)
const H=[[8,12],[6,22],[6,22],[6,22],[6,22],[6,22],[8,13]];
const $=x=>document.querySelector(x),$$=(x,e=document)=>[...e.querySelectorAll(x)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const zap=(a,m)=>{a.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(m)}`:IG;a.target="_blank";a.rel="noopener"};
$$("[data-zap]").forEach(a=>zap(a,a.dataset.zap));if(!ZAP)$("#enviar").textContent="Chamar no Instagram";

// feriados nacionais e Sexta-feira Santa
const feriado=d=>{const a=d.getUTCFullYear(),k=d.toISOString().slice(5,10);if(["01-01","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-25"].includes(k))return true;
  const c=Math.floor(a/100),g=a%19,e=(c-Math.floor(c/4)-Math.floor((8*c+13)/25)+19*g+15)%30,i=e-Math.floor(e/28)*(1-Math.floor(29/(e+1))*Math.floor((21-g)/11)),j=(a+Math.floor(a/4)+i+2-c+Math.floor(c/4))%7,l=i-j,m=3+Math.floor((l+40)/44),pas=Date.UTC(a,m-1,l+28-31*Math.floor(m/4));
  return Date.UTC(a,d.getUTCMonth(),d.getUTCDate())==pas-2*864e5};
// aberta agora, no fuso de Jaú
const agora=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value])),d=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),h=+p.hour+p.minute/60,[a,f]=H[d];
$("#agora").textContent=h>=a&&h<f?"Aberta agora":"Fechada agora";$("#agora2").textContent=h<a?`Abre hoje às ${a}h`:h<f?`Hoje até as ${f}h`:`Abre amanhã às ${H[(d+1)%7][0]}h`;$$(".dias li").forEach(l=>l.classList.toggle("hoje",l.dataset.d==d));if(feriado(new Date(new Date().toLocaleDateString("en-CA",{timeZone:"America/Sao_Paulo"})+"T00:00Z"))){$("#agora").textContent="Hoje é feriado";$("#agora2").textContent="Confirme pelo WhatsApp"}};agora();setInterval(agora,30000);

// cada aula tem o seu jeito de mexer a letra e o tempo entre as batidas
const T=(...k)=>k.map(t=>({transform:t})),AULA={
"Fit dance":[330,480,(i)=>T("none",`translateY(-15px) rotate(${i%2?14:-14}deg)`,`rotate(${i%2?-7:7}deg)`,"none")],
"Ritbox":[270,300,()=>T("none","scale(.86,1.05)","scale(1.24,1.1)","none")],
"Spinning":[230,620,()=>T("translateY(0) rotate(0)","translateY(-9px) rotate(180deg)","translateY(0) rotate(360deg)")],
"Pilates":[620,1150,()=>T("none","scale(1.16,.84)","scale(.95,1.1)","none")],
"Alongamento":[680,1300,()=>T("none","scale(.92,1.24)","scale(.92,1.24)","none")],
"Musculação":[470,640,()=>T("none","scale(1.08,.84)","translateY(-19px)","translateY(-19px)","none")]};
const L=$$("#caixa .t"),liga=i=>L[i].getAttribute("aria-pressed")=="true",aula=()=>$("input[name=aula]:checked").value;
const mexe=i=>{if(calmo)return;const m=L[i].querySelector(".m"),[,d,k]=AULA[aula()];m.style.transformOrigin=aula()=="Spinning"?"50% 50%":"";m.getAnimations().forEach(a=>a instanceof CSSTransition||a.cancel());m.animate(k(i),{duration:d,easing:"ease-in-out"});
const p=m.querySelector(".p");p&&p.animate(T("none","scale(1.5)","none"),{duration:Math.min(d,500),easing:"ease-out"})};
const texto=()=>[..."corporitmo"].map((c,i)=>(i==5?" ":"")+(liga(i)?c.toUpperCase():c)).join("");
const escreve=()=>{const n=L.filter((_,i)=>liga(i)).length,t=texto();$("#escrito").textContent=n?t:"toque em uma letra";
zap($("#enviar"),`Olá! ${n?`Compus o meu ritmo no site da Corpo e Ritmo e ele ficou assim: ${t}. `:"Vi o site da Corpo e Ritmo. "}Quero ${aula()=="Musculação"?"treinar musculação":"fazer a aula de "+aula()}. Como faço para começar?`)};

// som feito na hora pelo navegador, só depois que a pessoa liga: O = bumbo, letras retas = prato, as demais = caixa
let ac,som=false;const bate=i=>{if(!som||!ac)return;const t=ac.currentTime,g=ac.createGain();g.connect(ac.destination);const c="CORPORITMO"[i];
if(c=="O"){const o=ac.createOscillator();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(48,t+.12);g.gain.setValueAtTime(.7,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g);o.start(t);o.stop(t+.31);return}
const n="ITM".includes(c)?.05:.14,b=ac.createBuffer(1,ac.sampleRate*n,ac.sampleRate),x=b.getChannelData(0);for(let j=0;j<x.length;j++)x[j]=Math.random()*2-1;const s=ac.createBufferSource(),f=ac.createBiquadFilter();s.buffer=b;f.type="highpass";f.frequency.value=n<.1?7000:1500;g.gain.setValueAtTime(n<.1?.22:.3,t);g.gain.exponentialRampToValueAtTime(.001,t+n);s.connect(f).connect(g);s.start(t)};

let passo=-1,toca=!calmo,visivel=false,tempo;
const roda=()=>{clearTimeout(tempo);tempo=0;L.forEach(l=>l.classList.remove("vez"));if(!toca||!visivel||document.hidden)return;passo=(passo+1)%10;L[passo].classList.add("vez");if(liga(passo)){mexe(passo);bate(passo)}tempo=setTimeout(roda,AULA[aula()][0])};
const botao=()=>{$("#play").textContent=toca?"Pausar":"Tocar";$("#play").setAttribute("aria-pressed",toca)};botao();
const troca=i=>{L[i].setAttribute("aria-pressed",!liga(i));if(liga(i)){mexe(i);bate(i)}escreve()};
L.forEach((l,i)=>{l.addEventListener("click",()=>troca(i));l.addEventListener("keydown",e=>{if(e.key==" "||e.key=="Enter"){e.preventDefault();troca(i)}})});
$("#play").onclick=()=>{toca=!toca;botao();roda()};
$("#som").onclick=()=>{som=!som;if(som){ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume()}$("#som").textContent=som?"Desligar o som":"Ligar o som";$("#som").setAttribute("aria-pressed",som);if(som&&!toca){toca=true;botao();roda()}};
$("#sorte").onclick=()=>{const a=texto();do L.forEach(l=>l.setAttribute("aria-pressed",Math.random()<.5));while(texto()==a||!L.some((_,i)=>liga(i)));escreve();passo=-1;roda()};
$$("input[name=aula]").forEach(r=>r.onchange=()=>{escreve();passo=-1;roda()});escreve();
new IntersectionObserver(e=>{visivel=e.at(-1).isIntersecting;roda()},{threshold:.25}).observe($("#caixa"));document.addEventListener("visibilitychange",roda);

// letras da logo pulam ao toque; a do fim pula em onda quando aparece
const pula=(g,o={})=>calmo||g.animate(T("none","scale(1.06,.9)","translateY(-14px) scale(.96,1.06)","none"),{duration:460,easing:"ease-out",...o});
$$("#logo .l").forEach(g=>{g.addEventListener("pointerenter",e=>e.pointerType=="mouse"&&pula(g));g.addEventListener("click",()=>pula(g))});
new IntersectionObserver((e,o)=>e.forEach(x=>{if(x.isIntersecting){$$("g",x.target).forEach((g,i)=>pula(g,{delay:200+i*90}));o.disconnect()}}),{threshold:.6}).observe($(".mini svg"));
const ob=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add("v");ob.unobserve(x.target)}}),{threshold:.15});$$(".sobe,figure,.dias").forEach(x=>ob.observe(x));
