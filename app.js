// Page behaviour. Uses NOTE, LANES, ITEMS, LINES, ICONS and PAGE from data.js.
{
const $=id=>document.getElementById(id);
const el=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;

// Lagos is UTC+1 all year. A date with no time runs to the end of that day.
const at=s=>s?new Date((s.includes("T")?s+":00":s+"T23:59:59")+"+01:00").getTime():Infinity;
const next=g=>g.first&&at(g.first)>=Date.now()?g.first:g.end; // the step coming up next
const live=()=>ITEMS.filter(g=>at(g.end)>=Date.now()).sort((a,b)=>{const x=at(next(a)),y=at(next(b));return x===y?0:x-y});
const LDATE={timeZone:"Africa/Lagos",day:"numeric",month:"short"};
const when=s=>new Date(at(s)).toLocaleDateString("en-GB",{...LDATE,...(s>"2027-12"||s<"2027"?{year:"numeric"}:{})})+(s.includes("T")?", "+new Date(at(s)).toLocaleTimeString("en-GB",{timeZone:"Africa/Lagos",hour:"2-digit",minute:"2-digit"}):"");

function item(g,i=0){
 const d=el("article","","item");d.style.animationDelay=Math.min(i,8)*45+"ms";
 const s=next(g);
 if(s){const soon=at(s)-Date.now()<7*864e5;d.append(el("span",(s===g.first?g.firstL+" due ":"closes ")+when(s),"tag due"+(soon?" soon":"")))}
 if(s===g.first&&s)d.append(el("span","online form closes "+when(g.end),"tag due"));
 d.append(el("span",g.kind,"tag"),el("span",g.scope==="national"?"Nigeria":"International","tag"));
 if(!g.ok)d.append(el("span","not checked","tag unc"));
 const a=el("a","Open ↗");a.href=g.u;a.target="_blank";a.rel="noopener";a.setAttribute("aria-label","Open "+g.t);
 d.append(el("b",g.t),el("p",g.d),el("p",g.w,"who"),a);return d}

NOTE.forEach(t=>$("msg").append(el("p",t)));

// Faint falling icons: about 20 on phones, a few more on wide screens
{const n=innerWidth<700?20:30,r=(a,b)=>a+Math.random()*(b-a);
 for(let i=0;i<n;i++){const f=el("i",ICONS[i%ICONS.length]),d=r(14,30);
  for(const[k,v]of Object.entries({x:((i+Math.random())/n*96).toFixed(1)+"%",y:r(2,94).toFixed(1)+"%",s:r(18,34).toFixed(0)+"px",o:r(.15,.3).toFixed(2),d:d.toFixed(1)+"s",w:(-Math.random()*d).toFixed(1)+"s"}))f.style.setProperty("--"+k,v);
  $("fall").append(f)}}

function burst(n){if(calm())return;for(let i=0;i<n;i++){const f=el("span",ICONS[i%ICONS.length],"flake");f.style.left=Math.random()*92+"vw";f.style.animationDuration=3+Math.random()*4+"s";f.style.animationDelay=Math.random()+"s";document.body.append(f);setTimeout(()=>f.remove(),9000)}}

// Tap wiggle for buttons and headings (hover does it on desktop)
document.addEventListener("pointerdown",e=>{const t=e.target.closest("button,h1,h2");if(!t||calm())return;t.classList.remove("tap");void t.offsetWidth;t.classList.add("tap")});
document.addEventListener("animationend",e=>{if(e.animationName==="wig")e.target.classList.remove("tap")});

$("open").onclick=()=>{$("intro").hidden=true;$("card").hidden=false;scrollTo(0,0)};
let n=0;const leds=document.querySelectorAll(".led"),col=["#ff5a5f","#4da3ff","#ffb400","#ff7bd5","#ffe600"];
$("solder").onclick=()=>{if(n>=5)return;leds[n].style.fill=col[n];leds[n].classList.add("on");n++;
 if(n<5){$("solder").textContent=`Solder part ${n+1} of 5`}else{$("solder").textContent="Circuit complete! ⚡";burst(40);setTimeout(()=>{$("gifts").hidden=false;$("gifts").scrollIntoView({behavior:calm()?"auto":"smooth"})},700)}};

let last=null;
$("crack").onclick=()=>{const L=live();let g;do{g=L[Math.random()*L.length|0]}while(g===last&&L.length>1);last=g;
 $("fortune").replaceChildren(el("p",LINES[Math.random()*LINES.length|0],"hand"),item(g));$("crack").textContent="Another one";burst(8)};

const VIEWS={
 All:()=>true,
 National:g=>g.type==="opportunity"&&g.scope==="national",
 International:g=>g.type==="opportunity"&&g.scope==="international",
 Courses:g=>g.type==="course"};
let view="All",lane="",shown=PAGE;
const inLane=g=>!lane||g.lane===lane;
for(const v in VIEWS){const b=el("button",v);b.dataset.v=v;b.append(el("b"));b.onclick=()=>{view=v;shown=PAGE;draw()};$("browse").append(b)}
for(const l of ["",...LANES]){const b=el("button",l||"Every lane");b.dataset.l=l;b.onclick=()=>{lane=l;shown=PAGE;draw()};$("lanes").append(b)}
function draw(from=0){
 const L=live().filter(inLane),hits=L.filter(VIEWS[view]);
 for(const b of $("browse").children){b.setAttribute("aria-pressed",b.dataset.v===view);const c=L.filter(VIEWS[b.dataset.v]).length;b.lastChild.textContent=c+(c===1?" item":" items")}
 for(const b of $("lanes").children)b.setAttribute("aria-pressed",b.dataset.l===lane);
 const cards=hits.slice(from,shown).map(item);
 if(from)$("kit").append(...cards);else $("kit").replaceChildren(...cards);
 const s=Math.min(shown,hits.length);
 $("status").textContent=hits.length?`Showing ${s} of ${hits.length}, closing soonest first`:"Nothing here in this lane yet. Try another button.";
 $("more").hidden=s>=hits.length;
}
// Love message: Web3Forms forwards it to the inbox linked to LOVE_KEY
$("love").onsubmit=async e=>{e.preventDefault();
 const message=$("loveMsg").value.trim(),say=t=>{$("loveStatus").textContent=t},b=$("loveSend");
 if(!message)return say("Write a little something first 😊");
 if(!LOVE_KEY)return say("The message box isn't switched on yet, so this was not sent.");
 b.disabled=true;say("Sending…");
 try{
  const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},
   body:JSON.stringify({access_key:LOVE_KEY,subject:"A love message from your Christmas gift box",name:$("loveName").value.trim()||"Someone who loved it",message,botcheck:$("loveTrap").checked})});
  if(!r.ok||!(await r.json()).success)throw 0;
  $("love").reset();$("love").hidden=true;say("Sent! Thank you, I love you too 💛");burst(20)
 }catch{say("That didn't send. Your message is still here, so please try again.")}
 b.disabled=false};
$("more").onclick=()=>{const f=shown;shown+=PAGE;draw(f)};
draw();
}
