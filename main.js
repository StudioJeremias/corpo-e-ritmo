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

const T=(...a)=>a.map(transform=>({transform}));
// letras da logo pulam ao toque; a do fim pula em onda quando aparece
const pula=(g,o={})=>calmo||g.animate(T("none","scale(1.06,.9)","translateY(-14px) scale(.96,1.06)","none"),{duration:460,easing:"ease-out",...o});
$$("#logo .l").forEach(g=>{g.addEventListener("pointerenter",e=>e.pointerType=="mouse"&&pula(g));g.addEventListener("click",()=>pula(g))});
new IntersectionObserver((e,o)=>e.forEach(x=>{if(x.isIntersecting){$$("g",x.target).forEach((g,i)=>pula(g,{delay:200+i*90}));o.disconnect()}}),{threshold:.6}).observe($(".mini svg"));
const ob=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add("v");ob.unobserve(x.target)}}),{threshold:.15});$$(".sobe,figure,.dias").forEach(x=>ob.observe(x));
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
