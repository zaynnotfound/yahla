{
/* ================= helpers ================= */
const KEY="yahla3";
const $=id=>document.getElementById(id);
const T=window.YT;
let S={lang:"en",big:false,demo:true,simOff:false,data:null,demoData:null,chat:[],prefs:{pot:true,heat:true,rain:true,trial:true,week:true},done:{},tab:"pots",tourSeen:false};
try{const s=JSON.parse(localStorage.getItem(KEY)||"null");if(s)S={...S,...s,prefs:{...S.prefs,...(s.prefs||{})}}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast(t("err_store"))}};
const t=k=>{const v=T[S.lang][k];return v===undefined?T.en[k]:v};
const f=(s,o)=>String(s).replace(/\{(\w+)\}/g,(_,k)=>o[k]??"");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=(n,d=0)=>Number(n||0).toLocaleString(S.lang==="ar"?"ar-EG":"en-US",{maximumFractionDigits:d,minimumFractionDigits:0});
const L=n=>num(Math.round(n))+" "+t("u_l");
const isoD=d=>{const x=new Date(d);x.setMinutes(x.getMinutes()-x.getTimezoneOffset());return x.toISOString().slice(0,10)};
const TODAY=isoD(new Date());
const addDays=(iso,n)=>{const d=new Date(iso+"T12:00:00");d.setDate(d.getDate()+n);return isoD(d)};
const daysBetween=(a,b)=>Math.round((new Date(b+"T12:00:00")-new Date(a+"T12:00:00"))/864e5);
const fdate=(iso,o={day:"numeric",month:"short"})=>iso?new Date(iso+"T12:00:00").toLocaleDateString(S.lang==="ar"?"ar-AE":"en-GB",o):"–";
const wday=iso=>new Date(iso+"T12:00:00").toLocaleDateString(S.lang==="ar"?"ar-AE":"en-GB",{weekday:"short"});
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
let tt;function toast(m,act){const e=$("toast");e.innerHTML=esc(m)+(act?` <button data-act="${act}">${t("undo")}</button>`:"");e.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("on"),act?6000:2800)}
function modal(h){$("dlg").innerHTML=`<button class="x" data-act="close" aria-label="${t("close")}">×</button>`+h;$("layer").classList.add("on");setTimeout(()=>$("dlg").querySelector("input,select,button.btn")?.focus(),40)}
function closeModal(){$("layer").classList.remove("on")}
const online=()=>navigator.onLine&&!S.simOff;
const AI_URL=(typeof window.YAHLA_AI_URL==="string"?window.YAHLA_AI_URL:"").trim().replace(/\/+$/,"");

/* ================= icons ================= */
const I=(p,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ic={home:I('<path d="M3 11l9-7 9 7v9H3z"/><path d="M9 20v-6h6v6"/>'),pot:I('<path d="M8 4h8v3c3 1.5 5 4.5 5 8 0 4-4 6-9 6s-9-2-9-6c0-3.5 2-6.5 5-8z"/>'),tree:I('<path d="M12 22v-8"/><path d="M12 14c-4 0-7-3-7-6 3 0 5 1 7 3 2-2 4-3 7-3 0 3-3 6-7 6z"/>'),plan:I('<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>'),chart:I('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),flask:I('<path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/>'),hand:I('<path d="M7 11V6a2 2 0 0 1 4 0v5M11 10V4a2 2 0 0 1 4 0v6M15 10V6a2 2 0 0 1 4 0v8a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-2-4a2 2 0 0 1 3-2l1 1"/>'),leaf:I('<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19l7-7"/>'),badge:I('<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-3 5 3-1.5-8"/>'),flag:I('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),chat:I('<path d="M4 5h16v11H9l-5 4z"/>'),bell:I('<path d="M6 9a6 6 0 0 1 12 0c0 6 3 7 3 7H3s3-1 3-7"/><path d="M10 20a2 2 0 0 0 4 0"/>'),book:I('<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6v16"/>'),info:I('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>'),sun:I('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),drop:I('<path d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z"/>'),rain:I('<path d="M7 16a5 5 0 1 1 9-4 4 4 0 1 1 1 8H7a4 4 0 0 1 0-4"/><path d="M8 20l-1 2M12 20l-1 2M16 20l-1 2"/>'),wind:I('<path d="M3 8h12a3 3 0 1 0-3-3M3 12h17a3 3 0 1 1-3 3M3 16h8"/>'),hum:I('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9 14h6"/>'),plus:I('<path d="M12 5v14M5 12h14"/>',18),check:I('<path d="M5 12.5l4.5 4.5L19 7.5"/>',16),wa:I('<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z"/>'),print:I('<path d="M6 9V3h12v6M6 18H4v-7h16v7h-2M7 14h10v7H7z"/>'),send:I('<path d="M4 12l16-8-6 16-3-7z"/>'),play:I('<path d="M7 4l13 8-13 8z"/>',16),down:I('<path d="M12 4v12M6 11l6 6 6-6M5 20h14"/>'),edit:I('<path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/>',16),calc:I('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11v6M8 15h2M12 15h2"/>'),map:I('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',14),off:I('<path d="M2 2l20 20M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5-2.7M19 13a10 10 0 0 0-2.3-1.6M12 20h.01"/>',18)};

/* ================= demo data (clearly labelled, never mixed with real records) ================= */
function makeDemo(){
  const farms=[{id:"F1",name:{en:"Sample farm (simulated)",ar:"مزرعة نموذجية (محاكاة)"},loc:{en:"Liwa (example)",ar:"ليوا (مثال)"},joined:addDays(TODAY,-42),trad:20,mulchKg:180},
   {id:"F2",name:{en:"Sample family garden (simulated)",ar:"حديقة عائلية نموذجية (محاكاة)"},loc:{en:"Mezaira'a (example)",ar:"مزيرعة (مثال)"},joined:addDays(TODAY,-35),trad:14,mulchKg:90},
   {id:"F3",name:{en:"Sample school garden (simulated)",ar:"حديقة مدرسية نموذجية (محاكاة)"},loc:{en:"Ghayathi (example)",ar:"غياثي (مثال)"},joined:addDays(TODAY,-28),trad:8,mulchKg:30}];
  const trees=[["T-01","F1","palm",1],["T-02","F1","palm",2],["T-03","F1","palm",1],["T-04","F1","palm",3],["T-05","F1","ghaf",2],["T-06","F1","palm",1],
   ["T-07","F2","ghaf",1],["T-08","F2","sidr",2],["T-09","F2","sidr",1],["T-10","F2","palm",2],["T-11","F3","veg",0],["T-12","F3","ghaf",1]].map(([id,farm,type,age])=>({id,farm,type,age}));
  const caps={palm:12,ghaf:8,sidr:8,veg:8};
  const lastAgo=[6,2,5,1,3,7,4,1,6,3,4,2];
  const pots=trees.map((tr,i)=>({id:"YH-"+String(i+1).padStart(3,"0"),tree:tr.id,farm:tr.farm,cap:caps[tr.type],installed:addDays(TODAY,-(farms.find(x=>x.id===tr.farm).joined?daysBetween(farms.find(x=>x.id===tr.farm).joined,TODAY):30))}));
  const refills=[];
  pots.forEach((p,i)=>{const tr=trees[i];const per=useL(tr.type,tr.age,p.cap,1);const every=Math.max(2,Math.round(p.cap*0.85/per));let d=TODAY;d=addDays(d,-lastAgo[i]);
    while(daysBetween(p.installed,d)>=0){refills.push({id:"R"+p.id+d,pot:p.id,date:d,litres:Math.round(p.cap*0.85*10)/10,check:null});d=addDays(d,-every)}});
  const measures=[{id:"M1",farm:"F1",from:addDays(TODAY,-28),to:addDays(TODAY,-14),trees:6,trad:1680,yahla:620,how:{en:"Water meter on the farm tank, read daily",ar:"عدّاد ماء على خزان المزرعة، قراءة يومية"}},
   {id:"M2",farm:"F2",from:addDays(TODAY,-21),to:addDays(TODAY,-7),trees:4,trad:784,yahla:300,how:{en:"Measuring bucket for every refill",ar:"دلو قياس لكل تعبئة"}}];
  const trial=[];const base={A:[1.0,.05],B:[.42,.03],C:[.31,.02],D:[.45,.03]};
  for(let dd=8;dd>=0;dd--){const date=addDays(TODAY,-dd);for(const c of ["A","B","C","D"]){const [m,j]=base[c];const used=+(m+((dd*7+c.charCodeAt(0))%5-2)*j/2).toFixed(2);trial.push({id:"TR"+c+dd,date,cond:c,init:c==="A"?0:1.5,added:c==="A"?used:used,remain:c==="A"?0:+(1.5-used).toFixed(2),moist:null,temp:26+((dd*3)%5),plant:dd%4===0&&c==="A"?"fair":"good",notes:""})}}
  const artisans=[{id:"A1",name:{en:"Sample: Al Ain clay workshop",ar:"نموذج: ورشة فخار في العين"},loc:{en:"Al Ain",ar:"العين"},pots:8,farms:2,spec:{en:"Unglazed red clay, 8–12 L, fired at low temperature",ar:"فخار أحمر غير مزجج، ٨–١٢ لتر، يُحرق على حرارة منخفضة"},sample:true},
   {id:"A2",name:{en:"Sample: Heritage pottery class",ar:"نموذج: صف الفخار التراثي"},loc:{en:"Madinat Zayed",ar:"مدينة زايد"},pots:4,farms:1,spec:{en:"Hand-built pots, 5–8 L, for school gardens",ar:"جرار مصنوعة يدويًا، ٥–٨ لتر، لحدائق المدارس"},sample:true}];
  const learned=[{date:addDays(TODAY,-5),text:{en:"Simulated example: the salty-water pot (D) used a little more water; we will check the clay for white crust.",ar:"مثال محاكاة: استهلكت جرة الماء المالح (D) ماءً أكثر قليلًا، وسنفحص الفخار بحثًا عن قشرة بيضاء."}},{date:addDays(TODAY,-2),text:{en:"Simulated example: palm mulch kept the soil darker and cooler in the afternoon.",ar:"مثال محاكاة: أبقى غطاء السعف التربة أغمق وأبرد بعد الظهر."}}];
  return {farms,trees,pots,refills,measures,trial,artisans,learned};
}
const emptyData=()=>({farms:[],trees:[],pots:[],refills:[],measures:[],trial:[],artisans:[],learned:[],orders:[]});
const D=()=>S.demo?S.demoData:S.data;
const Lx=o=>o==null?"":typeof o==="string"?o:(o[S.lang]??o.en);

/* ================= water model (transparent) ================= */
/* Estimated litres a young plant draws from its pot each day at an evaporation of 5 mm/day. Starting assumptions, editable later as trial data comes in. */
const BASE_L={palm:1.6,ghaf:1.0,sidr:0.9,veg:2.2,other:1.2};
const ageF=a=>a<1?0.8:a<=3?1:1.3;
function useL(type,age,cap,wf){return (BASE_L[type]||1.2)*ageF(age||1)*(wf||1)}
if(!S.data)S.data=emptyData();
if(!S.demoData)S.demoData=makeDemo();
let WX=null,WXSTATE="idle";
const DEMO_WX=()=>{const days=[0,1,2,3,4].map(i=>({date:addDays(TODAY,i),tmax:[33,41,38,34,30][i],tmin:[21,25,24,22,20][i],rain:[0,0,0,1.2,0][i],pop:[0,5,10,45,10][i],wind:[16,22,18,14,12][i],et0:[4.6,6.4,5.8,4.9,4.1][i]}));return{live:false,cur:{temp:31,hum:38,wind:14,rain:0},days,pastRain:0}};
const W=()=>WX||DEMO_WX();
const wf=(d=0)=>{const w=W();const day=w.days[Math.min(d,w.days.length-1)];return Math.max(.4,(day.et0||5)/5)};
async function loadWx(force){if(WXSTATE==="loading")return;if(!online()){WXSTATE="offline";return}
  WXSTATE="loading";
  try{const u="https://api.open-meteo.com/v1/forecast?latitude=23.13&longitude=53.77&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,et0_fao_evapotranspiration&past_days=1&forecast_days=5&timezone=Asia%2FDubai";
    const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),8000);
    const r=await fetch(u,{signal:ctl.signal});clearTimeout(to);if(!r.ok)throw 0;const j=await r.json();const d=j.daily;
    const days=d.time.map((tm,i)=>({date:tm,tmax:Math.round(d.temperature_2m_max[i]),tmin:Math.round(d.temperature_2m_min[i]),rain:+(d.precipitation_sum[i]||0),pop:d.precipitation_probability_max?.[i]??0,wind:Math.round(d.wind_speed_10m_max[i]),et0:+(d.et0_fao_evapotranspiration[i]||4.5)}));
    const past=days.shift();
    WX={live:true,cur:{temp:Math.round(j.current.temperature_2m),hum:Math.round(j.current.relative_humidity_2m),wind:Math.round(j.current.wind_speed_10m),rain:j.current.precipitation||0},days,pastRain:past?past.rain:0,at:new Date()};
    WXSTATE="ok"}catch(e){WXSTATE="error"}
  if(["home","refill","alerts"].includes(cur()))route(true)}

/* pot state from records: measured check after last refill wins; otherwise an estimate */
function potState(p){
  const d=D(),tr=d.trees.find(x=>x.id===p.tree)||{type:"other",age:1};
  const rs=d.refills.filter(r=>r.pot===p.id).sort((a,b)=>a.date<b.date?-1:1);
  const last=rs[rs.length-1];
  const perDay=useL(tr.type,tr.age,p.cap,wf(0));
  if(!last)return{p,tr,last:null,perDay,remain:0,pct:0,days:0,status:"r",measured:false,since:null,why:"nolog"};
  const since=Math.max(0,daysBetween(last.date,TODAY));
  let remain,measured=false;
  const chk=last.check&&last.check.date>=last.date?last.check:null;
  if(chk){remain=p.cap*chk.pct/100;measured=true;const extra=Math.max(0,daysBetween(chk.date,TODAY));remain=Math.max(0,remain-extra*perDay)}
  else{const start=Math.min(p.cap,last.litres);remain=Math.max(0,start-since*perDay)}
  const pct=Math.round(remain/p.cap*100),days=remain/perDay;
  const status=pct<25||days<1?"r":pct<50||days<2.5?"a":"g";
  return{p,tr,last,perDay,remain,pct,days,status,measured,since,chk};
}
function allStates(){return D().pots.map(potState)}
/* priority adds weather and age context, each with a stated reason */
function priority(){
  const w=W(),tomorrow=w.days[1]||w.days[0],rainRecent=(w.pastRain||0)+(w.days[0]?.rain||0);
  return allStates().map(s=>{let score=s.status==="r"?100:s.status==="a"?60:10;const why=[];
    why.push(s.last?(s.measured?f(t(s.chk.src==="cap"?"why_cap":"why_meas"),{pct:num(s.pct),d:fdate(s.chk.date)}):f(t("why_est"),{d:num(s.since),pct:num(s.pct),l:num(s.perDay,1)})):t("why_nolog"));
    if(tomorrow&&tomorrow.tmax>=38){score+=12;why.push(f(t("why_heat"),{c:num(tomorrow.tmax)}))}
    if((s.tr.age||1)<1){score+=8;why.push(t("why_young"))}
    if(rainRecent>=3){score-=15;why.push(f(t("why_rain"),{mm:num(rainRecent,1)}))}
    const lvl=score>=90?"r":score>=50?"a":"g";
    return{...s,score,lvl,why}}).sort((a,b)=>b.score-a.score);
}
/* impact: measured (farmer records), calculated (from refill log vs stated usual watering), projected (calculated rate x 365) */
function impact(farmId,periodDays){
  const d=D(),farms=farmId?d.farms.filter(x=>x.id===farmId):d.farms;let trad=0,yah=0,trees=0,days=0,pots=0,mulch=0;
  for(const fm of farms){const fp=d.pots.filter(p=>p.farm===fm.id);const nTrees=d.trees.filter(x=>x.farm===fm.id&&fp.some(p=>p.tree===x.id)).length;
    const start=fp.length?fp.map(p=>p.installed).sort()[0]:TODAY;const span=Math.max(1,Math.min(periodDays||9999,daysBetween(start,TODAY)));const from=addDays(TODAY,-span);
    trad+=nTrees*(fm.trad||0)*span;yah+=d.refills.filter(r=>fp.some(p=>p.id===r.pot)&&r.date>from&&r.date<=TODAY).reduce((a,r)=>a+r.litres,0);trees+=nTrees;pots+=fp.length;days=Math.max(days,span);mulch+=fm.mulchKg||0}
  const ms=d.measures.filter(m=>!farmId||m.farm===farmId);
  const mT=ms.reduce((a,m)=>a+m.trad,0),mY=ms.reduce((a,m)=>a+m.yahla,0);
  const calcSaved=Math.max(0,trad-yah),perDay=days?calcSaved/days:0;
  return{trad,yah,calcSaved,calcPct:trad?Math.round(calcSaved/trad*100):0,trees,pots,days,mulch,measT:mT,measY:mY,measSaved:Math.max(0,mT-mY),measPct:mT?Math.round((mT-mY)/mT*100):0,measN:ms.length,measDays:ms.reduce((a,m)=>a+daysBetween(m.from,m.to),0),proj:perDay*365}
}

/* ================= illustrations ================= */
let PID=0;
function potSVG(pct,size=84,status){const id="pc"+(++PID),h=Math.max(0,Math.min(100,pct)),y=104-h*.74,col=status==="r"?"#C77C58":status==="a"?"#D0A65F":"#2D789B";
  return `<svg viewBox="0 0 100 112" width="${size}" height="${size*1.12}" role="img" aria-label="${num(Math.round(pct))}%"><defs><clipPath id="${id}"><path d="M30 22h40v6c14 6 22 18 22 34 0 26-20 40-42 40S8 88 8 62c0-16 8-28 22-34z"/></clipPath></defs>
  <path d="M30 22h40v6c14 6 22 18 22 34 0 26-20 40-42 40S8 88 8 62c0-16 8-28 22-34z" fill="#ECD2C6"/>
  <g clip-path="url(#${id})"><rect x="0" y="${y}" width="100" height="120" fill="${col}" opacity=".88"/><path d="M0 ${y} q12 -4 25 0 t25 0 t25 0 t25 0 v6 H0z" fill="#fff" opacity=".35"/></g>
  <path d="M30 22h40v6c14 6 22 18 22 34 0 26-20 40-42 40S8 88 8 62c0-16 8-28 22-34z" fill="none" stroke="#B3633C" stroke-width="4"/>
  <path d="M20 58c6 2 14 3 30 3s24-1 30-3" stroke="#B4633C" stroke-width="2" opacity=".45" fill="none"/><rect x="27" y="14" width="46" height="10" rx="5" fill="#B3633C"/></svg>`}
function sceneSVG(){return `<svg viewBox="0 0 520 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(t("scene_alt"))}">
 <rect width="520" height="170" fill="#F0E2CB"/><circle cx="440" cy="64" r="34" fill="#CDA157" opacity=".85"/>
 <path d="M0 164 Q130 148 260 162 T520 158 V360 H0z" fill="#D9B77E"/><path d="M0 206 Q150 196 270 208 T520 204 V360 H0z" fill="#CB8563"/><path d="M0 286 Q160 276 290 288 T520 282 V360 H0z" fill="#C16E46"/>
 <g stroke="#7B4429" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".8"><path d="M360 168 C360 210 344 236 326 270"/><path d="M362 176 C380 216 404 240 430 274"/><path d="M356 196 C334 212 306 220 280 222"/><path d="M366 204 C392 214 414 230 446 232"/></g>
 <g transform="translate(362 166)"><path d="M0 0 C-4 -34 -2 -70 4 -96" stroke="#81472B" stroke-width="9" fill="none" stroke-linecap="round"/><g fill="#256751"><path d="M4 -96 C-36 -114 -70 -96 -88 -70 C-52 -88 -26 -90 4 -90z"/><path d="M4 -96 C36 -118 74 -106 92 -76 C56 -90 30 -92 4 -90z"/><path d="M4 -98 C-8 -132 -36 -150 -62 -152 C-36 -132 -18 -116 0 -94z"/><path d="M4 -98 C22 -132 48 -146 72 -144 C46 -128 26 -114 8 -94z"/></g></g>
 <g transform="translate(120 150)"><path d="M58 22h64v10c26 10 40 32 40 62 0 50-38 76-82 76S-2 144 -2 94c0-30 14-52 40-62z" fill="#B4633C"/>
  <path d="M8 104c22 14 122 14 144 0-4 34-34 60-72 60S12 138 8 104z" fill="#2D789A" opacity=".9"/>
  <path d="M58 22h64v10c26 10 40 32 40 62 0 50-38 76-82 76S-2 144 -2 94c0-30 14-52 40-62z" fill="none" stroke="#874A2D" stroke-width="5"/>
  <rect x="52" y="10" width="76" height="16" rx="8" fill="#874A2D"/>
  <g fill="#2D789A">${[[168,112],[176,136],[170,88],[-10,112],[-16,138],[150,160]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${5-i%2}" opacity="${.9-i*.1}"/>`).join("")}</g></g>
 <g fill="#D5B072" opacity=".9"><path d="M60 168 l40 -10 l40 8 l30 -6 l40 10 z"/></g>
</svg>`}
function claySVG(){return `<svg viewBox="0 0 520 300" role="img" aria-label="${esc(t("learn_alt"))}"><rect width="520" height="300" rx="20" fill="#F0E2CB"/><rect y="90" width="520" height="210" fill="#D9B77E"/>
 <g transform="translate(180 60)"><path d="M40 18h80v10c30 12 46 36 46 70 0 56-44 86-86 86S-6 154-6 98c0-34 16-58 46-70z" fill="#B4633C"/><path d="M2 110c24 18 132 18 156 0-4 40-38 68-78 68S6 150 2 110z" fill="#2D789A"/><path d="M40 18h80v10c30 12 46 36 46 70 0 56-44 86-86 86S-6 154-6 98c0-34 16-58 46-70z" fill="none" stroke="#874A2D" stroke-width="5"/></g>
 <g stroke="#2D789A" stroke-width="4" fill="none" stroke-linecap="round" marker-end="url(#ar)"><path d="M352 170 h60"/><path d="M168 170 h-60"/><path d="M340 220 l46 26"/><path d="M180 220 l-46 26"/></g>
 <defs><marker id="ar" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2D789A"/></marker></defs>
 <g font-family="inherit" font-size="15" font-weight="700" fill="#381F13"><text x="418" y="166">${esc(t("lc_dry"))}</text><text x="10" y="166">${esc(t("lc_dry"))}</text><text x="214" y="44">${esc(t("lc_pot"))}</text></g></svg>`}

/* ================= routing ================= */
const ROUTES=[["home","n_home",ic.home,"main"],["story","n_story",I('<path d="M12 21V11"/><path d="M12 11C10 7 6 6 3 7c3 0 6 2 9 4z"/><path d="M12 11c2-4 6-5 9-4-3 0-6 2-9 4z"/><path d="M12 11c-1-4 0-7 2-8"/><path d="M8 21h8"/>'),"main"],["learn","n_learn",ic.book,"main"],["farm","n_farm",I('<path d="M3 21h18M5 21V10l7-5 7 5v11"/><path d="M9 21v-6h6v6"/>'),"main"],["impact","n_impact",ic.chart,"main"],["trial","n_trial",ic.flask,"main"],["claims","n_claims",I('<path d="M9 12l2 2 4-4"/><path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/>'),"main"],["community","n_comm",I('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>'),"x"],["ai","n_ai",ic.chat,"main"],
 ["refill","n_refill",ic.drop,"x"],["pots","n_pots",ic.pot,"x"],["plant","n_plant",I('<path d="M12 21c-4-3-7-6.5-7-11a7 7 0 0 1 14 0c0 4.5-3 8-7 11z"/><path d="M12 21V9"/><path d="M12 13l-3-3M12 11l3-3"/>'),"x"],["shop","n_shop",I('<path d="M4 7h16l-1.5 11a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2z"/><path d="M9 7a3 3 0 0 1 6 0"/>'),"x"],["orders","n_orders",I('<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7"/><path d="M12 11v10"/>'),"x"],["start","n_start",ic.calc,"x"],["report","rp_h",ic.down,"x"],["ready","n_ready",ic.badge,"x"],
 ["priority","n_priority",ic.tree,"x"],["passport","n_passport",ic.badge,"x"],["mulch","n_mulch",ic.leaf,"x"],["alerts","n_alerts",ic.bell,"x"],["potter","n_potter",ic.hand,"x"],["about","n_about",ic.info,"x"]];
const NAVMAIN=["home","story","learn","farm","impact","trial","claims"];
const MNAV=["home","farm","impact","trial"];
const cur=()=>{const h=(location.hash||"#home").slice(1).split("?")[0];return ROUTES.some(r=>r[0]===h)?h:"home"};
function shell(){const r=cur(),ar=S.lang==="ar";document.documentElement.lang=S.lang;document.documentElement.dir=ar?"rtl":"ltr";document.documentElement.classList.toggle("big",!!S.big);
  $("nav").innerHTML=ROUTES.filter(x=>NAVMAIN.includes(x[0])).map(([k,l])=>`<a href="#${k}" ${r===k?'aria-current="page"':""}>${t(l)}</a>`).join("");
  $("dnav").innerHTML=ROUTES.filter(x=>x[3]==="main"||["community","start","about"].includes(x[0])).map(([k,l,i])=>`<a href="#${k}" ${r===k||(k==="farm"&&FARM_TABS.includes(r))?'aria-current="page"':""}>${i}${t(l)}</a>`).join("");
  $("dset").innerHTML=`<small>${t("set_h")}</small><div class="seg roleseg2">${["farmer","potter"].map(k=>`<button data-role="${k}" aria-pressed="${S.role===k}">${k==="farmer"?ic.tree:ic.pot}<span>${t(k==="farmer"?"role_f":"role_p")}</span></button>`).join("")}</div><button class="dsw" data-act="demoToggle" aria-pressed="${!!S.demo}"><span class="sw" aria-hidden="true"><i></i></span>${t("demo_mode")}</button><button class="dsw" data-act="bigToggle" aria-pressed="${!!S.big}"><span class="sw" aria-hidden="true"><i></i></span>${t("big_on")}</button>`;
  $("snav").innerHTML=ROUTES.filter(x=>x[3]==="main").map(([k,l,i])=>`<a href="#${k}" ${r===k||(k==="farm"&&FARM_TABS.includes(r))?'aria-current="page"':""}>${i}<span>${t(l)}</span></a>`).join("");$("sfoot").innerHTML=`<button class="btn sm gold" data-act="tour">${ic.play} ${t("tour_b")}</button><a href="#community" class="sabout">${ic.hand} ${t("n_comm")}</a><a href="#start" class="sabout">${ic.calc} ${t("n_start")}</a><a href="#about" class="sabout">${ic.info} ${t("n_about")}</a><b>${t("side_k")}</b><span>${t("side_p")}</span>`;
  $("mnav").innerHTML=ROUTES.filter(x=>MNAV.includes(x[0])).map(([k,l,i])=>`<a href="#${k}" ${r===k?'aria-current="page"':""}>${i}<span>${t(l)}</span></a>`).join("")+`<button data-act="drawer">${I('<path d="M4 7h16M4 12h16M4 17h16"/>')}<span>${t("more")}</span></button>`;
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===S.lang));
  $("bigBtn").textContent=S.big?"A−":"A+";$("bigBtn").setAttribute("aria-pressed",!!S.big);$("bigBtn").setAttribute("aria-label",t(S.big?"big_off":"big_on"));$("bigBtn").title=t(S.big?"big_off":"big_on");
  $("demoBtn").setAttribute("aria-pressed",!!S.demo);$("demoL").textContent=t("demo_mode");$("demoBtn").title=t(S.demo?"demo_on_t":"demo_off_t");
  $("tourBtn").innerHTML=ic.play+" "+t("tour_b");$("menuBtn").setAttribute("aria-label",t("more"));$("drawerH").textContent=t("all_sections");
  $("skipL").textContent=t("skip");$("ptitle").innerHTML=`<b>${t(ROUTES.find(x=>x[0]===r)[1])}</b><span>${demoChip()}</span>`;$("askL").textContent=t("ask_b");$("chatH").textContent=t("ask_b");$("chatX").setAttribute("aria-label",t("chat_close"));
  $("roleSeg").innerHTML=`<button data-role="farmer" aria-pressed="${S.role==="farmer"}">${ic.tree}<span>${t("role_f")}</span></button><button data-role="potter" aria-pressed="${S.role==="potter"}">${ic.pot}<span>${t("role_p")}</span></button>`;$("roleSeg").setAttribute("aria-label",t("role_q"));const na=allAlerts().filter(a=>!S.done[a.k]).length;$("bellBtn").innerHTML=ic.bell+(na?`<span class="bdg">${num(na)}</span>`:"");$("bellBtn").setAttribute("aria-label",t("n_alerts"));$("demobar").hidden=true;$("demobar").innerHTML=`<div class="wrap">${ic.info}<span>${t("demo_bar")}</span><button data-act="demoOff">${t("demo_off_b")}</button><button data-act="demoReset">${t("demo_reset")}</button></div>`;
  netUI();
  $("foot").innerHTML=`<div><h4>Yahla · يحلة</h4><p>${t("foot_p")}</p></div>`+["main"].map(g=>`<div><h4>${t("g_"+g)}</h4>${ROUTES.filter(x=>x[3]===g).map(([k,l])=>`<a href="#${k}">${t(l)}</a>`).join("")}</div>`).join("");
  document.title=(ar?"يحلة · ":"Yahla · ")+t(ROUTES.find(x=>x[0]===r)[1]);
}
function netUI(){const b=$("netbar");if(!online()){b.hidden=false;b.className="netbar";b.innerHTML=`${t(S.simOff?"net_sim":"net_off")} ${S.simOff?`<button class="lnk" style="color:#fff" data-act="simOn">${t("net_back")}</button>`:""}`}else b.hidden=true}
let RENDERING=false;
let VT_LAST="";
function route(keep){if(cur()==="ai"&&location.hash.startsWith("#ai")){history.replaceState(null,"","#"+(LASTPAGE||"home"));openChat()}const y=scrollY;shell();PID=0;const v=({claims:vClaims,home:vLanding,farm:vHome,community:vCommunity,report:vReport,ready:vReady,pots:vPots,priority:vPriority,refill:vRefill,impact:vImpact,trial:vTrial,start:vStart,passport:vPassport,mulch:vMulch,alerts:vAlerts,ai:vAI,shop:vShop,orders:vOrders,potter:vPotter,plant:vPlant,network:vNetwork,y1000:vY1000,learn:vLearn,about:vAbout,story:vStory}[cur()]);
  try{$("view").innerHTML=v()}catch(e){console.error(e);$("view").innerHTML=`<div class="wrap ph"><div class="empty"><b>${t("err_view")}</b><button class="btn" data-act="reload">${t("retry")}</button></div></div>`}
   {const vw=$("view"),pg=cur();if(!keep&&pg!==VT_LAST){vw.classList.remove("vt");void vw.offsetWidth;vw.classList.add("vt")}VT_LAST=pg}
  if(FARM_TABS.includes(cur()))$("view").insertAdjacentHTML("afterbegin",farmTabs());
  const ph=$("view").querySelector(".ph");if(ph&&!["home","farm"].includes(cur()))ph.insertAdjacentHTML("beforeend",tipBox(cur()));
  renderChat();LASTPAGE=cur();if(keep)scrollTo(0,y)}
addEventListener("hashchange",()=>{if(location.hash.startsWith("#ai")){route();return}route();scrollTo(0,0);$("drawer").hidden=true;if(TOUR.on)tourSpot()});

/* ================= small components ================= */
const statusChip=s=>`<span class="chip ${s}"><span class="dot ${s}"></span>${t("st_"+s)}</span>`;
const kindChip=k=>`<span class="chip ${k}" title="${esc(t("k_"+k+"_t"))}">${t("k_"+k)}</span>`;
const demoChip=()=>S.demo?`<span class="chip d">${t("demo_data")}</span>`:"";
const farmName=id=>Lx((D().farms.find(x=>x.id===id)||{}).name)||"–";
const treeLabel=tr=>tr?`${tr.id} · ${t("ty_"+tr.type)}`:"–";
function emptyBox(msg,cta){return `<div class="empty">${ic.pot}<b>${msg}</b><p>${t("empty_p")}</p><div class="row" style="justify-content:center">${cta||""}<button class="btn ghost sm" data-act="demoOn">${t("demo_on_b")}</button></div></div>`}

/* ================= views ================= */
function vHome(){const d=D(),im=impact(null,30),st=allStates(),pr=priority();
 if(!d.pots.length&&!S.demo)return `<div class="wrap ph"><div class="dhd"><div><h1>${t("n_farm")}</h1><p>${t("db_sub")}</p></div></div><div style="margin-top:18px">${emptyBox(t("empty_home"),`<a class="btn" href="#start">${ic.calc} ${t("start_b")}</a><button class="btn ghost" data-act="addFarm">${ic.plus} ${t("add_farm")}</button>`)}</div><div class="introbar" style="margin-top:18px">${ic.info}<span>${t("db_intro")}</span><a class="lnk" href="#learn">${t("db_intro_l")}</a></div></div>`;
 const weeks=weekly(null),sv=weeks.map(w=>Math.max(0,w.t-w.y)),cnt={g:0,a:0,r:0};pr.forEach(x=>cnt[x.lvl]++);
 const saved=im.measN?im.measSaved:im.calcSaved,kind=im.measN?"m":"c";
 return `<div class="wrap dash">
 <div class="dhd"><div><h1>${t("n_farm")}</h1><p>${f(t("db_sub2"),{d:fdate(TODAY,{weekday:"long",day:"numeric",month:"long"}),f:num(d.farms.length)})} ${demoChip()}</p></div>
  <div class="row"><button class="btn ghost" data-act="tour">${ic.play} ${t("tour_b")}</button><button class="btn" data-act="addPot">${ic.plus} ${t("reg_pot")}</button><a class="btn ghost" href="#shop">${t("n_shop")}</a></div></div>${deliveredBanner()}
 <div class="introbar">${ic.info}<span>${t("db_intro")}</span><a class="lnk" href="#learn">${t("db_intro_l")}</a></div>
 <div class="kgrid">
  ${kpi(ic.drop,"aqua",L(im.calcSaved),t("kp_est"),kindChip("c"),spark(sv,"#296D8C"),f(t("db_pct"),{p:num(im.calcPct)})+(im.measN?" · "+f(t("db_meas2"),{s:L(im.measSaved)}):""))}
  ${(v=>kpi(ic.check,"leaf",num(v.saved),t("kp_visits"),kindChip("c"),"",f(t("db_visits"),{t:num(v.trad),y:num(v.yah),p:num(v.pct)})))(visits(null,30))}
  ${kpi(ic.tree,"clay",num(d.trees.length),t("kp_trees"),"","",f(t("db_pots"),{p:num(d.pots.length),f:num(d.farms.length)}))}
  ${kpi(ic.leaf,"gold",num(d.farms.reduce((a,x)=>a+(x.mulchKg||0),0))+" "+t("u_kg"),t("kp_mulch"),"","",t("db_mulch"))}
 </div>
 <div class="dgrid g21">${todayWidget(pr)}${wxWidget()}</div>
 <div class="dgrid g21">${usageWidget(weeks,im)}${statusWidget(cnt,pr.length)}</div>
 <div class="dgrid g22">${alertsWidget()}${ordersWidget()}</div>
 </div>`}
function deliveredBanner(){const o=D().orders.find(x=>x.status==="delivered");return o?`<div class="dban">${ic.pot}<span>${f(t("ban_del"),{n:num(oPots(o)),id:o.id})}</span><button class="btn sm fillb" data-oact="install" data-id="${o.id}">${f(t("or_install"),{n:num(oPots(o))})}</button></div>`:""}
function kpi(i,c,b,l,chip,sp,sub){return `<div class="kcard"><div class="kt"><span class="k2c ${c}">${i}</span>${chip}</div><b>${b}</b><span class="kl">${l}</span>${sp}<small>${sub}</small></div>`}
function spark(a,col){if(!a.length)return"";const mx=Math.max(...a,1),pts=a.map((v,i)=>`${(i/(a.length-1||1))*100},${30-v/mx*26}`).join(" ");return `<svg class="spk" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true"><polyline points="0,32 ${pts} 100,32" fill="${col}" opacity=".12"/><polyline points="${pts}" fill="none" stroke="${col}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`}
function wh(title,link,lt,extra){return `<div class="whd"><h2>${title}</h2><div class="row" style="gap:8px">${extra||""}${link?`<a class="lnk" href="${link}">${lt||t("see_all")}</a>`:""}</div></div>`}
function todayWidget(pr){const need=pr.filter(x=>x.lvl!=="g").slice(0,6),n=pr.filter(x=>x.lvl==="r").length;
 return `<section class="wcard" id="today">${wh(t("td_h"),"#refill",t("td_all"),`<span class="chip ${n?"r":"g"}">${n?f(t("td_n"),{n:num(n)}):t("rf_none")}</span>`)}
 ${need.length?`<div class="tbl2" role="table"><div class="tr th" role="row"><span>${t("h_tree")}</span><span>${t("h_pot")}</span><span>${t("db_level")}</span><span>${t("db_status")}</span><span></span></div>${need.map(x=>`<div class="tr" role="row"><span><b>${esc(x.tr.id)}</b> <small>${t("ty_"+x.tr.type)} · ${esc(farmName(x.p.farm))}</small></span><span>${esc(x.p.id)}</span><span><span class="lvl"><i style="width:${Math.max(3,x.pct)}%;background:${x.lvl==="r"?"var(--red)":"var(--gold)"}"></i></span> ${num(x.pct)}%</span><span>${statusChip(x.lvl)}</span><span class="ta"><button class="btn sm fillb" data-fill="${x.p.id}">${ic.check} ${t("fill_q")}</button><button class="lnk" data-profile="${x.p.id}">${t("profile")}</button></span></div>`).join("")}</div>`:`<p class="mut">${t("rf_none")}</p>`}
 <p class="note" style="margin-top:10px">${t("db_today_n")}</p></section>`}
function wxWidget(){const w=W(),tom=w.days[1];return `<section class="wcard wx2" id="wxw">${wh(t("wx_h"),"#refill",t("open_plan"),wxChip())}
 <div class="wxnow"><div><span class="wtemp">${num(w.cur.temp)}°</span><span class="note">${t("db_now")}</span></div><div class="wxg"><span>${ic.hum} ${num(w.cur.hum)}%</span><span>${ic.wind} ${num(w.cur.wind)} ${t("u_kmh")}</span><span>${ic.sun} ${num(w.days[0]?.et0||0,1)} ${t("u_mm")}</span><span>${ic.rain} ${num(w.days[0]?.pop||0)}%</span></div></div>
 <div class="wxd">${w.days.map((d,i)=>`<div class="${d.tmax>=38?"hot":""}"><small>${i===0?t("today"):wday(d.date)}</small><b>${num(d.tmax)}°</b><i style="height:${Math.min(100,d.et0/7*100)}%"></i><small>${num(d.et0,1)}</small></div>`).join("")}</div>
 <p class="note">${tom&&tom.tmax>=38?f(t("al_heat"),{c:num(tom.tmax)}):t("db_wx_n")}</p></section>`}
function usageWidget(weeks,im){const mx=Math.max(1,...weeks.map(w=>Math.max(w.t,w.y)));return `<section class="wcard" id="usage">${wh(t("db_usage"),"#impact",t("n_impact"),kindChip("c"))}
 <div class="chart"><div class="cbars">${weeks.map(w=>`<div class="cgrp" title="${w.label}: ${num(w.t)} / ${num(w.y)} L"><i style="height:${w.t/mx*100}%;background:var(--clay)"></i><i style="height:${w.y/mx*100}%;background:var(--aqua)"></i></div>`).join("")}</div><div class="cx">${weeks.map(w=>`<span>${w.label}</span>`).join("")}</div></div>
 <div class="row" style="justify-content:space-between;margin-top:10px"><div class="legend"><span><i class="dot" style="background:var(--clay)"></i>${t("cmp_trad")}</span><span><i class="dot" style="background:var(--aqua)"></i>${t("cmp_yahla")}</span></div><span class="note">${f(t("db_usage_n"),{s:L(im.calcSaved),p:num(im.calcPct)})}</span></div></section>`}
function statusWidget(c,n){const R=42,C=2*Math.PI*R;let off=0;const seg=[["g","#31886C"],["a","#D0A65F"],["r","#C77C58"]].map(([k,col])=>{const len=n?c[k]/n*C:0,s=`<circle r="${R}" cx="60" cy="60" fill="none" stroke="${col}" stroke-width="16" stroke-dasharray="${len} ${C-len}" stroke-dashoffset="${-off}" transform="rotate(-90 60 60)"/>`;off+=len;return s}).join("");
 return `<section class="wcard" id="status">${wh(t("db_status_h"),"#pots",t("n_pots"))}<div class="donut"><svg viewBox="0 0 120 120" role="img" aria-label="${t("db_status_h")}"><circle r="${R}" cx="60" cy="60" fill="none" stroke="#ECF1F4" stroke-width="16"/>${seg}<text x="60" y="58" text-anchor="middle" font-size="22" font-weight="800" fill="#0F2935">${num(n)}</text><text x="60" y="76" text-anchor="middle" font-size="11" fill="#2B7394">${t("tab_pots")}</text></svg>
 <ul>${["g","a","r"].map(k=>`<li><i class="dot ${k}"></i><span>${t("st_"+k)}</span><b>${num(c[k])}</b></li>`).join("")}</ul></div></section>`}
function alertsWidget(){const al=allAlerts().slice(0,4);return `<section class="wcard">${wh(t("n_alerts"),"#alerts")}${al.length?`<ul class="feed">${al.map(a=>`<li class="${S.done[a.k]?"done":""}"><span class="fi fi-${a.type}">${{heat:ic.sun,pot:ic.pot,trial:ic.flask,week:ic.badge,rain:ic.rain}[a.type]}</span><div><b>${esc(a.h)}</b><small>${esc(a.p||"")}</small></div></li>`).join("")}</ul>`:`<p class="mut">${t("al_none")}</p>`}</section>`}
function activityWidget(){const d=D(),ev=[];d.refills.forEach(r=>{ev.push({d:r.date,t:f(t("db_act_fill"),{p:r.pot,l:num(r.litres,1)}),i:ic.drop,c:"aqua"});if(r.check)ev.push({d:r.check.date,t:f(t("db_act_chk"),{p:r.pot,pct:num(r.check.pct)}),i:ic.check,c:"leaf"})});(d.orders||[]).forEach(o=>o.hist.forEach(h=>ev.push({d:h.d,t:f(t("db_act_ord"),{id:o.id,s:t("os_"+h.s)}),i:ic.pot,c:"gold"})));d.trial.forEach(x=>{if(x.cond==="A")ev.push({d:x.date,t:t("db_act_trial"),i:ic.flask,c:"gold"})});
 const list=ev.sort((a,b)=>a.d<b.d?1:-1).slice(0,6);return `<section class="wcard">${wh(t("db_activity"),"#pots",t("tab_hist"))}${list.length?`<ul class="feed">${list.map(e=>`<li><span class="fi fi-${e.c}">${e.i}</span><div><b>${esc(e.t)}</b><small>${fdate(e.d,{weekday:"short",day:"numeric",month:"short"})}</small></div></li>`).join("")}</ul>`:`<p class="mut">${t("empty_hist")}</p>`}</section>`}
function trialWidget(){const tr=D().trial,avg=CONDS.map(c=>{const r=tr.filter(x=>x.cond===c);return r.length?r.reduce((a,x)=>a+(+x.added||0),0)/r.length:0}),mx=Math.max(...avg,.01);
 return `<section class="wcard">${wh(t("tl_h"),"#trial",t("n_trial"))}${tr.length?`<div style="display:grid;gap:9px">${CONDS.map((c,i)=>`<div class="hbar sm"><span><span class="tagc" style="background:${CCOL[c]}">${c}</span>${t("c_"+c)}</span><div class="tr"><i style="width:${avg[i]/mx*100}%;background:${CCOL[c]}"></i></div><b>${num(avg[i],2)}</b></div>`).join("")}</div><p class="note" style="margin-top:8px">${t("db_trial_n")}</p>`:`<p class="mut">${t("tl_empty")}</p>`}</section>`}
function heroBlock(){return `<section class="hero4" id="hero"><div class="h4copy"><span class="h4k">${t("h_kick")}</span><h1>${t("h_h")}</h1><p>${t("h_p")}</p>
 <div class="row"><a class="btn gold big" href="#refill">${ic.drop} ${t("h_b1")}</a><button class="btn glass big" data-act="tour">${ic.play} ${t("tour_b")}</button></div></div><div class="h4art">${heroSVG()}</div></section>`}
function howBlock(){const st=[["hw1",stepArt(1),"clay"],["hw2",stepArt(2),"gold"],["hw3",stepArt(3),"aqua"]];
 return `<section class="sec" id="how"><div class="sh"><div><h2>${t("hw_h")}</h2><p>${t("hw_p")}</p></div></div><ol class="steps3">${st.map(([k,a,c],i)=>`<li class="st3 ${c}"><div class="st3a">${a}<span class="st3n">${num(i+1)}</span></div><h3>${t(k)}</h3><p>${t(k+"_p")}</p></li>`).join("")}</ol></section>`}
function heroSVG(){const lab=(x,y,txt,lx,ly)=>{const w=Math.max(90,txt.length*(S.lang==="ar"?7.2:7.6)+30);return `<line x1="${x+w/2}" y1="${y+15}" x2="${lx}" y2="${ly}" stroke="#fff" stroke-width="2" stroke-dasharray="3 4" opacity=".9"/><circle cx="${lx}" cy="${ly}" r="4.5" fill="#fff" stroke="#173F51" stroke-width="2"/><g><rect x="${x}" y="${y}" width="${w}" height="30" rx="15" fill="#fff" opacity=".96"/><text x="${x+w/2}" y="${y+20}" text-anchor="middle" font-size="14" font-weight="700" fill="#173F51" font-family="inherit">${esc(txt)}</text></g>`};
 return `<svg viewBox="0 0 600 440" role="img" aria-label="${esc(t("scene_alt"))}" preserveAspectRatio="xMidYMid meet"><defs>
 <linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EBD9BC"/><stop offset=".6" stop-color="#F7F0E4"/></linearGradient>
 <radialGradient id="hsun"><stop offset="0" stop-color="#E8D3B1"/><stop offset="1" stop-color="#CD8A6A"/></radialGradient>
 <linearGradient id="hd1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E3C99E"/><stop offset="1" stop-color="#D8B57B"/></linearGradient>
 <linearGradient id="hd2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D7B478"/><stop offset="1" stop-color="#CA8361"/></linearGradient>
 <linearGradient id="hsoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#AC5F39"/><stop offset="1" stop-color="#693A23"/></linearGradient>
 <linearGradient id="hpot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B4633C"/><stop offset=".45" stop-color="#D19375"/><stop offset="1" stop-color="#A05836"/></linearGradient>
 <linearGradient id="hwat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6AB3D4"/><stop offset="1" stop-color="#235F7A"/></linearGradient>
 <linearGradient id="hleaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4FBF9B"/><stop offset="1" stop-color="#24644F"/></linearGradient>
 <clipPath id="hpc"><path d="M168 252h64v6c40 12 62 44 62 84 0 52-40 78-94 78s-94-26-94-78c0-40 22-72 62-84z"/></clipPath></defs>
 <rect width="600" height="440" fill="url(#hs)"/>
 <circle cx="470" cy="92" r="76" fill="#E1C698" opacity=".28"/><circle cx="470" cy="92" r="46" fill="url(#hsun)"/>
 <path d="M0 200 Q120 168 250 188 T600 176 V260 H0z" fill="url(#hd1)" opacity=".8"/>
 <path d="M0 230 Q160 206 320 226 T600 218 V260 H0z" fill="url(#hd2)"/>
 <path d="M0 246 Q150 238 300 246 T600 242 V440 H0z" fill="url(#hsoil)"/>
 <g fill="#C87E5A" opacity=".35">${Array.from({length:40},(_,i)=>`<circle cx="${(i*67)%600}" cy="${270+((i*37)%160)}" r="${1.5+(i%3)}"/>`).join("")}</g>
 <g stroke="#EBD9BA" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".85"><path d="M420 248 C424 290 404 320 356 344 C330 356 312 352 300 360"/><path d="M424 252 C440 300 470 330 520 352"/><path d="M418 262 C400 300 380 312 340 312"/><path d="M426 270 C430 330 440 370 430 410"/><path d="M356 344 C350 370 330 384 312 392"/></g>
 <g transform="translate(422 248)"><path d="M0 0 C-6 -46 -4 -100 -14 -156" stroke="#7C452A" stroke-width="13" fill="none" stroke-linecap="round"/>
  <g stroke="#5E341F" stroke-width="2" opacity=".55">${[-20,-44,-68,-92,-116,-138].map((y,i)=>`<path d="M${-7-i*1.4} ${y} l12 -4"/>`).join("")}</g>
  <g transform="translate(-14 -156)" fill="url(#hleaf)"><path d="M0 0 C-50 -24 -96 -6 -124 34 C-80 6 -40 4 0 8z"/><path d="M0 0 C50 -28 104 -14 130 26 C84 2 42 2 0 8z"/><path d="M0 -2 C-18 -48 -60 -76 -100 -78 C-60 -52 -32 -30 -4 4z"/><path d="M0 -2 C22 -50 64 -72 104 -70 C64 -48 34 -28 4 4z"/><path d="M0 2 C-30 10 -62 40 -72 82 C-46 48 -24 30 2 10z" opacity=".9"/><path d="M0 2 C32 10 66 40 78 80 C50 48 26 30 -2 10z" opacity=".9"/><circle cx="-6" cy="14" r="6" fill="#A85D38"/><circle cx="6" cy="16" r="6" fill="#BA663E"/><circle cx="0" cy="22" r="6" fill="#915031"/></g></g>
 <g stroke-width="5" stroke-linecap="round">${Array.from({length:22},(_,i)=>{const x=84+i*10.5,y=240+(i%3)*3;return `<path d="M${x} ${y} l${12+(i%4)*2} ${-4+(i%5)}" stroke="${["#CB9D4F","#B38435","#D6B173"][i%3]}"/>`}).join("")}</g>
 <path d="M168 252h64v6c40 12 62 44 62 84 0 52-40 78-94 78s-94-26-94-78c0-40 22-72 62-84z" fill="url(#hpot)"/>
 <g clip-path="url(#hpc)"><rect x="100" y="318" width="200" height="110" fill="url(#hwat)"/><path d="M100 318 q20 -7 40 0 t40 0 t40 0 t40 0 t40 0 v8 H100z" fill="#fff" opacity=".35"/></g>
 <path d="M168 252h64v6c40 12 62 44 62 84 0 52-40 78-94 78s-94-26-94-78c0-40 22-72 62-84z" fill="none" stroke="#7F462B" stroke-width="4"/>
 <path d="M128 300 c18 8 126 8 144 0" stroke="#F2E1D9" stroke-width="3" opacity=".45" fill="none"/>
 <rect x="158" y="222" width="84" height="18" rx="9" fill="#7F462B"/><rect x="164" y="238" width="72" height="16" rx="4" fill="#A05836"/>
 <g fill="#6AB3D4">${[[306,330,5],[322,342,4],[338,352,3.5],[96,346,5],[80,360,4],[68,374,3],[300,380,4],[318,394,3]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
 ${lab(20,140,t("lab_mulch"),110,240)}${lab(14,296,t("lab_pot"),104,340)}${lab(340,398,t("lab_root"),330,352)}
 </svg>`}
function stepArt(n){const soil=`<path d="M0 62 Q50 56 100 62 T200 60 V130 H0z" fill="#AC5F39"/><path d="M0 62 Q50 56 100 62 T200 60" stroke="#7C452A" stroke-width="2" fill="none"/>`;
 const pot=`<path d="M86 50h28v5c16 5 26 18 26 34 0 22-17 32-40 32s-40-10-40-32c0-16 10-29 26-34z" fill="#C9805C" stroke="#7F462B" stroke-width="3"/><path d="M62 96c10 6 66 6 76 0-2 14-16 22-38 22s-36-8-38-22z" fill="#348BB3"/><rect x="82" y="44" width="36" height="9" rx="4.5" fill="#7F462B"/>`;
 if(n===1)return `<svg viewBox="0 0 200 130" aria-hidden="true"><rect width="200" height="62" fill="#F3E3DB"/>${soil}${pot}<path d="M150 14v28M140 32l10 12 10-12" stroke="#A05836" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 60c0-14 4-28 2-40M30 22c-8-6-18-4-22 2 8-2 14 0 22 4M30 22c8-8 18-8 24-2-8-2-16 0-24 4" stroke="#338B6E" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`;
 if(n===2)return `<svg viewBox="0 0 200 130" aria-hidden="true"><rect width="200" height="62" fill="#F3E9D8"/>${soil}${pot}<g stroke-width="5" stroke-linecap="round">${Array.from({length:14},(_,i)=>`<path d="M${22+i*12} ${56+(i%3)*2} l${12+(i%3)*3} ${-3+(i%4)}" stroke="${["#CB9D4F","#B38435","#D6B173"][i%3]}"/>`).join("")}</g><path d="M150 12 c-20 6 -34 18 -40 34 M150 12 c6 14 4 26 -6 36" stroke="#338B6E" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
 return `<svg viewBox="0 0 200 130" aria-hidden="true"><rect width="200" height="130" fill="#DDEDF4"/><rect x="66" y="10" width="68" height="112" rx="12" fill="#173F51"/><rect x="72" y="22" width="56" height="88" rx="6" fill="#fff"/><path d="M90 40h20v3c9 3 14 10 14 18 0 12-9 17-24 17s-24-5-24-17c0-8 5-15 14-18z" fill="#C9805C"/><path d="M78 62c6 4 38 4 44 0-1 9-10 14-22 14s-21-5-22-14z" fill="#348BB3"/><rect x="78" y="86" width="44" height="14" rx="7" fill="#31886C"/><path d="M92 93l5 4 8-8" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="160" cy="40" r="6" fill="#348BB3"/><circle cx="172" cy="58" r="4" fill="#348BB3"/><circle cx="38" cy="50" r="5" fill="#348BB3"/></svg>`}
function nextAction(x){return x.lvl==="r"?f(t("na_r"),{tr:x.tr.id,pot:x.p.id}):x.lvl==="a"?f(t("na_a"),{tr:x.tr.id}):t("na_g")}
function vsb(lab,v,mx,c){return `<div class="vsb"><div class="lab"><span>${lab}</span><span>${L(v)}</span></div><div class="tr"><i style="width:${mx?Math.max(2,v/mx*100):0}%;background:${c}"></i></div></div>`}
function upcoming(){const pots=allStates().map(s=>({...s}));const out=[];for(let i=0;i<3;i++){let n=0;for(const s of pots){const usedBy=s.remain-(i)*s.perDay*wf(i)/wf(0);if(usedBy/s.p.cap<.25)n++}out.push({label:i===0?t("today"):i===1?t("tomorrow"):wday(addDays(TODAY,i)),n})}return out}
function strip(){const d=D();return `<section class="sec" id="feas" style="padding-top:8px"><div class="sh"><h2>${t("fe_h")}</h2></div><div class="strip"><div><small>${t("fe_reach")}</small><b>${f(t("fe_reach_b"),{f:num(d.farms.length),t:num(d.trees.length),a:num(d.artisans.length)})}</b><p>${t("fe_reach_p")}</p></div><div><small>${t("fe_time")}</small><b>${t("fe_time_b")}</b><p>${t("fe_time_p")}</p></div><div><small>${t("fe_fit")}</small><b>${t("fe_fit_b")}</b><p>${t("fe_fit_p")}</p></div></div></section>`}
function pItem(x,i){return `<li class="pitem ${x.lvl}"><span class="pnum">${num(i+1)}</span><div><div class="row" style="gap:8px"><h3>${esc(x.tr.id)} · ${t("ty_"+x.tr.type)}</h3>${statusChip(x.lvl)}<span class="note">${esc(x.p.id)} · ${esc(farmName(x.p.farm))}</span></div><ul>${x.why.map(w=>`<li>${esc(w)}</li>`).join("")}</ul><p class="rec"><b>${t("wg_rec")}</b> ${t("wg_"+x.lvl)}</p></div><div class="row" style="gap:8px"><button class="btn ${x.lvl==="g"?"ghost":""}" data-fill="${x.p.id}">${ic.check} ${t("fill_q")}</button><button class="lnk" data-refill="${x.p.id}">${t("log_refill")}</button><button class="lnk" data-check="${x.p.id}">${t("log_check")}</button></div></li>`}

function vPriority(){const pr=priority();return `<div class="wrap ph"><h1>${t("pr_h")}</h1><p>${t("pr_long")}</p><div class="legend" style="margin-top:12px"><span><i class="dot r"></i>${t("pl_r")}</span><span><i class="dot a"></i>${t("pl_a")}</span><span><i class="dot g"></i>${t("pl_g")}</span></div></div>
  <div class="wrap" style="padding:16px 22px 20px">${pr.length?`<ol class="plist">${pr.map(pItem).join("")}</ol>`:emptyBox(t("empty_pots"),`<button class="btn" data-act="addPot">${ic.plus} ${t("reg_pot")}</button>`)}<p class="note" style="margin-top:14px">${t("pr_note")}</p></div>`}

function vPots(){const d=D(),st=allStates();const tab=S.tab||"pots";
  return `<div class="wrap ph"><div class="row" style="justify-content:space-between"><h1>${t("n_pots")}</h1>${demoChip()}</div><p>${t("pots_p")}</p>
  <div class="tabs" role="tablist">${[["pots","tab_pots"],["farms","tab_farms"],["history","tab_hist"]].map(([k,l])=>`<button role="tab" data-tab="${k}" aria-selected="${tab===k}">${t(l)}</button>`).join("")}</div></div>
  <div class="wrap" style="padding-bottom:30px">${tab==="pots"?potsTab(st):tab==="farms"?farmsTab():histTab()}</div>`}
function potsTab(st){return `<div class="row" style="justify-content:space-between;margin-bottom:14px"><div class="legend"><span><i class="dot g"></i>${t("lg_g")}</span><span><i class="dot a"></i>${t("lg_a")}</span><span><i class="dot r"></i>${t("lg_r")}</span></div><button class="btn" data-act="addPot" ${D().farms.length?"":"disabled"}>${ic.plus} ${t("reg_pot")}</button></div>
 ${!D().farms.length?emptyBox(t("empty_farm"),`<button class="btn" data-act="addFarm">${ic.plus} ${t("add_farm")}</button>`):st.length?`<div class="pots">${st.map(s=>`<article class="pot ${s.status}">${potSVG(s.pct,76,s.status)}<div><span class="id">${esc(s.p.id)}</span><h3>${esc(s.tr.id)} · ${t("ty_"+s.tr.type)}</h3><span class="note">${esc(farmName(s.p.farm))} · ${num(s.p.cap)} ${t("u_l")}</span>
  <div class="lv">${s.last?`≈ ${num(s.pct)}%`:"–"} ${statusChip(s.status)}</div><div class="why">${s.last?(s.measured?f(t(s.chk.src==="cap"?"pc_cap":"pc_meas"),{d:fdate(s.chk.date)}):f(t("pc_est"),{d:fdate(s.last.date),l:num(s.last.litres,1)})):t("why_nolog")}</div>
  <div class="acts"><button class="btn sm ${s.status==="g"?"ghost":""}" data-fill="${s.p.id}">${ic.check} ${t("fill_q")}</button><button class="lnk" data-refill="${s.p.id}">${t("log_refill")}</button><button class="lnk" data-check="${s.p.id}">${t("log_check")}</button><button class="lnk" data-profile="${s.p.id}">${t("profile")}</button></div></div></article>`).join("")}</div>`:emptyBox(t("empty_pots"),`<button class="btn" data-act="addPot">${ic.plus} ${t("reg_pot")}</button>`)}
 <p class="note" style="margin-top:14px">${t("pots_how")}</p>`}
function farmsTab(){const d=D();return `<div class="row" style="justify-content:flex-end;margin-bottom:14px"><button class="btn" data-act="addFarm">${ic.plus} ${t("add_farm")}</button></div>${d.farms.length?`<div class="grid g3">${d.farms.map(fm=>{const im=impact(fm.id,30);return `<div class="card pad" style="display:grid;gap:8px"><h3>${esc(Lx(fm.name))}</h3><span class="note">${ic.map} ${esc(Lx(fm.loc))} · ${f(t("since"),{d:fdate(fm.joined)})}</span><div class="row" style="gap:6px"><span class="chip w">${f(t("n_trees"),{n:num(im.trees)})}</span><span class="chip w">${f(t("n_pots_c"),{n:num(im.pots)})}</span></div><span class="note">${f(t("usual"),{l:num(fm.trad)})}</span><div class="row"><a class="btn sm ghost" href="#passport?${fm.id}">${ic.badge} ${t("n_passport")}</a><button class="lnk red" data-delfarm="${fm.id}">${t("remove")}</button></div></div>`}).join("")}</div>`:emptyBox(t("empty_farm"),`<button class="btn" data-act="addFarm">${ic.plus} ${t("add_farm")}</button>`)}`}
function histTab(){const d=D(),rs=d.refills.slice().sort((a,b)=>a.date<b.date?1:-1).slice(0,60);return rs.length?`<div class="card pad tblw"><table class="tbl"><thead><tr><th>${t("h_date")}</th><th>${t("h_pot")}</th><th>${t("h_tree")}</th><th>${t("h_added")}</th><th>${t("h_check")}</th></tr></thead><tbody>${rs.map(r=>{const p=d.pots.find(x=>x.id===r.pot)||{};return `<tr><td>${fdate(r.date)}</td><td><b>${esc(r.pot)}</b></td><td>${esc(p.tree||"–")}</td><td>${num(r.litres,1)} ${t("u_l")}</td><td>${r.check?`${num(r.check.pct)}% · ${fdate(r.check.date)}`:"–"}</td></tr>`}).join("")}</tbody></table></div>`:emptyBox(t("empty_hist"),"")}

function profileHTML(id){const d=D(),p=d.pots.find(x=>x.id===id);if(!p)return"";const s=potState(p),rs=d.refills.filter(r=>r.pot===id).sort((a,b)=>a.date<b.date?-1:1);
  const gaps=rs.slice(1).map((r,i)=>daysBetween(rs[i].date,r.date)),avgGap=gaps.length?gaps.reduce((a,b)=>a+b,0)/gaps.length:0,tot=rs.reduce((a,r)=>a+r.litres,0),span=rs.length?Math.max(1,daysBetween(rs[0].date,TODAY)):0;
  const nextChk=s.last?addDays(TODAY,Math.max(0,Math.floor(s.days-0.5))):TODAY,mx=Math.max(...rs.map(r=>r.litres),1);
  return `<div style="display:flex;gap:14px;align-items:center">${potSVG(s.pct,70,s.status)}<div><span class="eyebrow">${esc(p.id)}</span><h2 style="font-size:22px">${esc(s.tr.id)} · ${t("ty_"+s.tr.type)}</h2>${statusChip(s.status)}</div></div>
  <table class="tbl"><tbody>${[[t("pf_tree"),`${esc(s.tr.id)} (${t("ty_"+s.tr.type)}, ${f(t("age_y"),{n:num(s.tr.age)})})`],[t("pf_loc"),esc(farmName(p.farm))],[t("pf_cap"),num(p.cap)+" "+t("u_l")],[t("pf_inst"),fdate(p.installed,{day:"numeric",month:"short",year:"numeric"})],[t("pf_last"),s.last?fdate(s.last.date)+` (${num(s.last.litres,1)} ${t("u_l")})`:"–"],[t("pf_next"),fdate(nextChk)],[t("pf_rate"),`${num(s.perDay,1)} ${t("u_lday")} (${t("k_c")})`],[t("pf_avg"),avgGap?f(t("every_d"),{n:num(avgGap,1)}):"–"],[t("pf_tot"),`${num(tot,1)} ${t("u_l")} · ${f(t("in_d"),{n:num(span)})}`]].map(([a,b])=>`<tr><th style="width:44%">${a}</th><td>${b}</td></tr>`).join("")}</tbody></table>
  ${rs.length?`<div><b style="font-size:14px">${t("pf_hist")}</b><div class="spark" aria-hidden="true">${rs.slice(-20).map(r=>`<i style="height:${r.litres/mx*100}%" title="${fdate(r.date)}: ${num(r.litres,1)} L"></i>`).join("")}</div></div>`:""}
  <div class="row" style="justify-content:center"><button class="btn" data-refill="${p.id}">${ic.drop} ${t("log_refill")}</button><button class="btn ghost" data-check="${p.id}">${t("log_check")}</button><button class="lnk red" data-delpot="${p.id}">${t("remove")}</button></div>`}

function vRefill(){const w=W(),pr=priority(),today=pr.filter(x=>x.lvl!=="g"),tom=upcoming()[1];
  const alerts=wxAlerts();
  return `<div class="wrap ph"><h1>${t("n_refill")}</h1><p>${t("rf_p")}</p></div><div class="wrap" style="display:grid;gap:18px;padding-top:14px">
  <div class="card pad" id="wxcard"><div class="row" style="justify-content:space-between;margin-bottom:12px"><h2 class="ct" style="margin:0">${t("wx_h")}</h2>${wxChip()}</div>
   ${WXSTATE==="loading"&&!WX?`<div style="display:grid;gap:10px"><div class="sk" style="width:40%"></div><div class="sk"></div><div class="sk" style="width:70%"></div></div>`:`
   <div class="now"><div class="tmp">${num(w.cur.temp)}°</div><div class="wx"><div><span>${ic.hum} ${t("wx_hum")}</span><b>${num(w.cur.hum)}%</b></div><div><span>${ic.wind} ${t("wx_wind")}</span><b>${num(w.cur.wind)} ${t("u_kmh")}</b></div><div><span>${ic.rain} ${t("wx_rain")}</span><b>${num(w.days[0]?.pop||0)}%</b></div><div><span>${ic.sun} ${t("wx_et")}</span><b>${num(w.days[0]?.et0||0,1)} ${t("u_mm")}</b></div></div></div>
   <div class="fc" style="margin-top:14px">${w.days.map((d,i)=>`<div class="${d.tmax>=38?"hot":""}"><span class="d">${i===0?t("today"):i===1?t("tomorrow"):wday(d.date)}</span><b>${num(d.tmax)}°</b><span>${num(d.tmin)}° · ${ic.rain.replace('width="20" height="20"','width="12" height="12"')} ${num(d.pop)}%</span><span>${num(d.et0,1)} ${t("u_mm")} ${t("wx_et_s")}</span></div>`).join("")}</div>`}
   <p class="note" style="margin-top:10px">${t("wx_note")}</p></div>
  ${alerts.length?`<ul class="alertl">${alerts.map(a=>alItem(a)).join("")}</ul>`:""}
  <div class="grid g2" style="align-items:start"><div class="card pad"><h2 class="ct">${t("rf_today")}</h2>${today.length?`<ol class="plist">${today.map(pItem).join("")}</ol>`:`<p class="mut">${t("rf_none")}</p>`}</div>
   <div class="card pad"><h2 class="ct">${t("rf_sched")}</h2>${schedule()}<a class="btn wa sm" style="margin-top:14px" target="_blank" rel="noopener" href="${waList()}">${ic.wa} ${t("wa_share")}</a><p class="note" style="margin-top:8px">${t("wa_note")}</p></div></div></div>`}
function wxChip(){return WXSTATE==="loading"?`<span class="chip w"><span class="spin"></span> ${t("wx_loading")}</span>`:WX&&WX.live?`<span class="chip g">● ${t("wx_live")}</span>`:`<span class="chip a">${t(WXSTATE==="offline"?"wx_off":WXSTATE==="error"?"wx_err":"wx_demo")}</span> ${WXSTATE!=="loading"&&online()?`<button class="lnk" data-act="wxRetry">${t("retry")}</button>`:""}`}
function schedule(){const st=allStates().map(s=>({...s,r:s.remain}));const rows=[];
  for(let i=0;i<5;i++){const due=[];for(const s of st){if(i>0)s.r-=s.perDay*wf(i)/wf(0);if(s.r/s.p.cap<.25||!s.last){due.push(s);s.r=s.p.cap*.85}}rows.push({date:addDays(TODAY,i),due})}
  return `<table class="tbl"><tbody>${rows.map((r,i)=>`<tr><th style="width:30%">${i===0?t("today"):i===1?t("tomorrow"):wday(r.date)} <span class="note">${fdate(r.date)}</span></th><td>${r.due.length?r.due.map(s=>`<span class="chip a" style="margin:2px">${esc(s.tr.id)}</span>`).join(""):`<span class="chip g">${t("rf_free")}</span>`}</td></tr>`).join("")}</tbody></table><p class="note" style="margin-top:8px">${t("rf_sched_n")}</p>`}
function waList(){const pr=priority().filter(x=>x.lvl!=="g");const txt=t("wa_title")+"\n"+(pr.length?pr.map((x,i)=>`${i+1}. ${x.tr.id} (${x.p.id}) – ${t("st_"+x.lvl)}`).join("\n"):t("rf_none"))+"\n— Yahla";return "https://wa.me/?text="+encodeURIComponent(txt)}

/* alerts generated from records and forecast */
function wxAlerts(){const w=W(),out=[];const tom=w.days[1];if(tom&&tom.tmax>=38)out.push({k:"heat"+tom.date,type:"heat",h:f(t("al_heat"),{c:num(tom.tmax)}),p:t("al_heat_p")});
  const rain=w.days.slice(0,3).find(d=>d.pop>=40);if(rain)out.push({k:"rain"+rain.date,type:"rain",h:f(t("al_rain"),{d:wday(rain.date),p:num(rain.pop)}),p:t("al_rain_p")});return out}
function allAlerts(){const out=[];const pr=priority();(D().orders||[]).filter(o=>o.status==="delivered").forEach(o=>out.push({k:"ord"+o.id,type:"pot",h:f(t("ban_del"),{n:num(oPots(o)),id:o.id}),p:t("al_ord_p"),go:"#orders"}));
  if(S.prefs.pot)pr.filter(x=>x.lvl==="r").forEach(x=>out.push({k:"pot"+x.p.id+TODAY,type:"pot",h:f(t("al_pot"),{tr:x.tr.id,pot:x.p.id}),p:x.why[0],pot:x.p.id}));
  wxAlerts().forEach(a=>{if((a.type==="heat"&&S.prefs.heat)||(a.type==="rain"&&S.prefs.rain))out.push(a)});
  if(S.prefs.trial&&D().trial.length&&!D().trial.some(x=>x.date===TODAY))out.push({k:"trial"+TODAY,type:"trial",h:t("al_trial"),p:t("al_trial_p"),go:"#trial"});
  const wk=isoD(new Date(Date.now()-new Date().getDay()*864e5));if(S.prefs.week&&D().pots.length)out.push({k:"week"+wk,type:"week",h:t("al_week"),p:t("al_week_p"),go:"#passport"});
  return out}
function alItem(a){const done=S.done[a.k];return `<li class="al ${a.type} ${done?"done":""}"><span class="ic">${{heat:ic.sun,pot:ic.pot,trial:ic.flask,week:ic.badge,rain:ic.rain}[a.type]}</span><div><h3>${esc(a.h)}</h3><p>${esc(a.p||"")}</p></div><div class="row" style="gap:6px">${a.go?`<a class="lnk" href="${a.go}">${t("open")}</a>`:""}${a.pot&&!done?`<button class="btn sm" data-refill="${a.pot}">${t("log_refill")}</button>`:""}<a class="btn wa sm" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent("Yahla: "+a.h+(a.p?" – "+a.p:""))}" aria-label="${t("wa_share")}">${ic.wa}</a><button class="btn sm ${done?"":"ghost"}" data-done="${esc(a.k)}" aria-pressed="${!!done}">${done?ic.check+t("al_done"):t("al_mark")}</button></div></li>`}
function vAlerts(){const al=allAlerts();return `<div class="wrap ph"><h1>${t("n_alerts")}</h1><p>${t("al_p")}</p></div><div class="wrap grid" style="grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:18px;padding-top:14px;align-items:start">
 <div>${al.length?`<ul class="alertl">${al.map(alItem).join("")}</ul>`:`<div class="empty">${ic.bell}<b>${t("al_none")}</b></div>`}</div>
 <div class="card pad"><h2 class="ct">${t("al_prefs")}</h2>${["pot","heat","rain","trial","week"].map(k=>`<label class="tog">${t("pf_"+k)}<input type="checkbox" data-pref="${k}" ${S.prefs[k]?"checked":""}></label>`).join("")}<p class="note" style="margin-top:12px">${t("al_wa_note")}</p>
 <h2 class="ct" style="margin-top:18px">${t("net_h")}</h2><label class="tog">${t("net_sim_l")}<input type="checkbox" data-act="simToggle" ${S.simOff?"checked":""}></label><p class="note">${t("net_sim_p")}</p></div></div>`}

/* impact */
let IMP={p:30,farm:""};
function vImpact(){const d=D(),im=impact(IMP.farm||null,IMP.p),weeks=weekly(IMP.farm||null);
  const mx=Math.max(1,...weeks.map(w=>Math.max(w.t,w.y)));
  return `<div class="wrap ph"><div class="row" style="justify-content:space-between"><h1>${t("n_impact")}</h1>${demoChip()}</div><p>${t("im_p")}</p>
  <div class="legend" style="margin-top:10px">${["m","c","p"].map(k=>`<span>${kindChip(k)} ${t("k_"+k+"_t")}</span>`).join("")}<span><span class="chip d">${t("ev_demo")}</span> ${t("ev_demo_t")}</span></div></div>
  <div class="wrap" style="display:grid;gap:18px;padding-top:12px">${impactTop()}<h2 style="font-size:22px;margin-top:6px">${t("im_farm_h")}</h2>
  <div class="row"><div class="seg" role="group" style="background:#fff;border:1px solid var(--line)">${[[1,"pd_day"],[7,"pd_week"],[30,"pd_month"]].map(([p,l])=>`<button data-period="${p}" aria-pressed="${IMP.p===p}">${t(l)}</button>`).join("")}</div>
   <select class="inp" style="width:auto;min-width:220px" id="impFarm"><option value="">${t("all_farms")}</option>${d.farms.map(fm=>`<option value="${fm.id}" ${IMP.farm===fm.id?"selected":""}>${esc(Lx(fm.name))}</option>`).join("")}</select></div>
  <div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))">${[[L(im.trad),t("im_trad"),"c"],[L(im.yah),t("im_yah"),"c"],[L(im.calcSaved),f(t("im_saved"),{p:num(im.calcPct)}),"c"],[im.measN?L(im.measSaved):"–",im.measN?f(t("im_meas"),{p:num(im.measPct),d:num(im.measDays)}):t("im_meas_none"),"m"]].map(([b,s,k])=>`<div class="kpi"><b>${b}</b><span>${s}</span>${kindChip(k)}</div>`).join("")}</div>
  ${(v=>`<div class="card pad vis"><span class="k2c leaf">${ic.check}</span><div><b>${f(t("im_vis"),{s:num(v.saved),p:num(v.pct)})}</b><span class="note">${f(t("db_visits"),{t:num(v.trad),y:num(v.yah),p:num(v.pct)})}</span></div>${kindChip("c")}</div>`)(visits(IMP.farm||null,IMP.p))}<p class="note">${f(t("im_period"),{d:num(im.days),n:num(im.trees),p:num(im.pots)})}</p>
  <div class="grid g2" style="align-items:start"><div class="card pad"><h2 class="ct">${t("im_weekly")}</h2><div class="chart"><div class="cbars">${weeks.map(w=>`<div class="cgrp" title="${w.label}"><i style="height:${w.t/mx*100}%;background:var(--clay)"></i><i style="height:${w.y/mx*100}%;background:var(--aqua)"></i></div>`).join("")}</div><div class="cx">${weeks.map(w=>`<span>${w.label}</span>`).join("")}</div></div>
    <div class="legend" style="margin-top:8px"><span><i class="dot" style="background:var(--clay)"></i>${t("cmp_trad")}</span><span><i class="dot" style="background:var(--aqua)"></i>${t("cmp_yahla")}</span>${kindChip("c")}</div></div>
   <div class="card pad"><h2 class="ct">${t("im_farms")}</h2><div class="tblw"><table class="tbl"><thead><tr><th>${t("h_farm")}</th><th>${t("im_trees")}</th><th>${t("im_saved_s")}</th><th>${t("k_m")}</th></tr></thead><tbody>${d.farms.map(fm=>{const x=impact(fm.id,IMP.p);return `<tr><td><b>${esc(Lx(fm.name))}</b></td><td>${num(x.trees)}</td><td>${L(x.calcSaved)} <span class="note">(${num(x.calcPct)}%)</span></td><td>${x.measN?`${L(x.measSaved)} <span class="note">(${num(x.measPct)}%)</span>`:"–"}</td></tr>`}).join("")}<tr><td><b>${t("im_comm")}</b></td><td><b>${num(impact(null,IMP.p).trees)}</b></td><td><b>${L(impact(null,IMP.p).calcSaved)}</b></td><td><b>${impact(null,IMP.p).measN?L(impact(null,IMP.p).measSaved):"–"}</b></td></tr></tbody></table></div></div></div>
  <div class="card pad"><div class="row" style="justify-content:space-between"><h2 class="ct" style="margin:0">${t("im_meas_h")}</h2><button class="btn sm" data-act="addMeas" ${d.farms.length?"":"disabled"}>${ic.plus} ${t("im_add")}</button></div><p class="note" style="margin:6px 0 10px">${t("im_meas_p")}</p>
   ${d.measures.length?`<div class="tblw"><table class="tbl"><thead><tr><th>${t("h_farm")}</th><th>${t("h_period")}</th><th>${t("im_trees")}</th><th>${t("cmp_trad")}</th><th>${t("cmp_yahla")}</th><th>${t("im_saved_s")}</th><th>${t("h_how")}</th><th></th></tr></thead><tbody>${d.measures.map(m=>`<tr><td>${esc(farmName(m.farm))}</td><td>${fdate(m.from)} – ${fdate(m.to)}</td><td>${num(m.trees)}</td><td>${L(m.trad)}</td><td>${L(m.yahla)}</td><td><b>${L(m.trad-m.yahla)}</b> (${num(Math.round((m.trad-m.yahla)/m.trad*100))}%)</td><td class="note">${esc(Lx(m.how))}</td><td><button class="lnk red" data-delmeas="${m.id}">${t("remove")}</button></td></tr>`).join("")}</tbody></table></div>`:`<p class="mut">${t("im_meas_empty")}</p>`}</div>
  <div class="card pad" style="background:var(--amb2);border-color:#E7D2AF"><div class="row">${kindChip("p")}<b>${f(t("im_proj"),{l:L(im.proj)})}</b></div><p class="note" style="margin-top:6px">${t("im_proj_n")}</p></div></div>`}
function weekly(farmId){const d=D(),out=[];const farms=farmId?d.farms.filter(x=>x.id===farmId):d.farms;
  for(let k=5;k>=0;k--){const to=addDays(TODAY,-7*k),from=addDays(to,-7);let tv=0,yv=0;
    for(const fm of farms){const fp=d.pots.filter(p=>p.farm===fm.id&&p.installed<=to);const n=new Set(fp.map(p=>p.tree)).size;const act=fp.length?Math.min(7,Math.max(0,daysBetween(fp.map(p=>p.installed).sort()[0],to))):0;tv+=n*(fm.trad||0)*act;yv+=d.refills.filter(r=>fp.some(p=>p.id===r.pot)&&r.date>from&&r.date<=to).reduce((a,r)=>a+r.litres,0)}
    out.push({label:fdate(to),t:tv,y:yv})}return out}

/* trial lab */
const CONDS=["A","B","C","D"],CCOL={A:"#55625B",B:"#A2552F",C:"#173F32",D:"#2B7BA1"};
function vTrial(){const d=D(),tr=d.trial,by=c=>tr.filter(x=>x.cond===c),used=x=>+x.added||0,tot=CONDS.map(c=>by(c).reduce((a,x)=>a+used(x),0)),n=CONDS.map(c=>by(c).length),avg=CONDS.map((c,i)=>n[i]?tot[i]/n[i]:0),mx=Math.max(...avg,.01);
  const enough=n.every(x=>x>=3),best=enough?CONDS[avg.indexOf(Math.min(...avg.slice(1)))]:null,cut=enough&&avg[0]?Math.round((1-avg[2]/avg[0])*100):0;
  const dates=[...new Set(tr.map(x=>x.date))].sort();
  return `<div class="wrap ph"><div class="row" style="justify-content:space-between"><h1>${t("tl_h")}</h1>${demoChip()}</div><p>${t("tl_p")}</p></div>
  <div class="wrap" style="display:grid;gap:18px;padding-top:12px"><details class="meth card pad"><summary>${t("ex_h")}</summary><dl class="exd">${["ex_obj","ex_iv","ex_dv","ex_cv","ex_mm","ex_lim"].map(k=>`<dt>${t(k)}</dt><dd>${t(k+"_p")}</dd>`).join("")}</dl></details>
  <div class="grid g4">${CONDS.map((c,i)=>`<div class="card pad" style="padding:16px;border-top:4px solid ${CCOL[c]}"><span class="tagc" style="background:${CCOL[c]}">${c}</span><b>${t("c_"+c)}</b><p class="note" style="margin-top:4px">${t("c_"+c+"_p")}</p><p class="note" style="margin-top:6px"><b>${f(t("tl_obs"),{n:num(n[i])})}</b></p></div>`).join("")}</div>
  <div class="grid g2" style="align-items:start"><div class="card pad"><h2 class="ct">${t("tl_avg")}</h2>${tr.length?`<div style="display:grid;gap:10px">${CONDS.map((c,i)=>`<div class="hbar"><span><span class="tagc" style="background:${CCOL[c]}">${c}</span>${t("c_"+c)}</span><div class="tr"><i style="width:${avg[i]/mx*100}%;background:${CCOL[c]}"></i></div><b>${num(avg[i],2)} ${t("u_lday")}</b></div>`).join("")}</div>
    <div style="margin-top:14px;padding:14px;border-radius:14px;background:${enough?"var(--ok2)":"var(--amb2)"}"><b>${t("tl_find")}</b>${S.demo?`<p class="simban sm">${t("wp_sim")}</p>`:""}<p style="margin-top:4px">${enough?f(t("tl_find_ok"),{c:t("c_"+best),cut:num(cut),n:num(Math.min(...n))}):f(t("tl_find_wait"),{n:num(Math.min(...n))})}</p></div>`:`<p class="mut">${t("tl_empty")}</p>`}
    ${dates.length?`<h3 style="font-size:15px;margin-top:16px">${t("tl_daily")}</h3><div class="cbars" style="height:150px">${dates.slice(-10).map(dt=>`<div class="cgrp" title="${fdate(dt)}">${CONDS.map(c=>{const o=tr.find(x=>x.date===dt&&x.cond===c);return `<i style="height:${o?used(o)/Math.max(...tr.map(used),.01)*100:0}%;background:${CCOL[c]}"></i>`}).join("")}</div>`).join("")}</div><div class="cx">${dates.slice(-10).map(dt=>`<span>${fdate(dt,{day:"numeric"})}</span>`).join("")}</div>`:""}</div>
   <form class="card pad form" id="trialForm" novalidate><h2 class="ct" style="margin:0">${t("tl_add")}</h2>
    <div class="fr"><label class="f">${t("tl_date")}<input class="inp" type="date" name="date" value="${TODAY}" max="${TODAY}" required></label><label class="f">${t("tl_cond")}<select class="inp" name="cond">${CONDS.map(c=>`<option value="${c}">${c} · ${t("c_"+c)}</option>`).join("")}</select></label></div>
    <div class="fr"><label class="f">${t("tl_init")}<small>${t("u_l")}</small><input class="inp" type="number" step="0.01" min="0" name="init" inputmode="decimal"></label><label class="f">${t("tl_added")}<small>${t("tl_added_s")}</small><input class="inp" type="number" step="0.01" min="0" name="added" inputmode="decimal" required></label></div>
    <div class="fr"><label class="f">${t("tl_remain")}<small>${t("u_l")}</small><input class="inp" type="number" step="0.01" min="0" name="remain" inputmode="decimal"></label><label class="f">${t("tl_moist")}<small>${t("tl_moist_s")}</small><input class="inp" type="number" step="1" min="0" max="100" name="moist" inputmode="numeric"></label></div>
    <div class="fr"><label class="f">${t("tl_temp")}<small>°C</small><input class="inp" type="number" step="0.5" name="temp" inputmode="decimal"></label><label class="f">${t("tl_plant")}<select class="inp" name="plant">${["good","fair","poor"].map(k=>`<option value="${k}">${t("pl_"+k)}</option>`).join("")}</select></label></div>
    <label class="f">${t("tl_notes")}<textarea class="inp" name="notes" maxlength="300" dir="auto"></textarea></label><p class="err" id="trialErr" role="alert"></p><button class="btn">${ic.plus} ${t("tl_save")}</button></form></div>
  ${tr.length?`<div class="card pad"><div class="row" style="justify-content:space-between"><h2 class="ct" style="margin:0">${t("tl_records")}</h2><button class="btn ghost sm" data-act="trialCsv">${ic.down} ${t("tl_csv")}</button></div><div class="tblw" style="margin-top:10px"><table class="tbl"><thead><tr><th>${t("h_date")}</th><th>${t("tl_cond")}</th><th>${t("tl_init")}</th><th>${t("tl_added")}</th><th>${t("tl_remain")}</th><th>${t("tl_moist")}</th><th>${t("tl_temp")}</th><th>${t("tl_plant")}</th><th>${t("tl_notes")}</th><th></th></tr></thead><tbody>${tr.slice().sort((a,b)=>a.date<b.date?1:-1).slice(0,40).map(x=>`<tr><td>${fdate(x.date)}</td><td><span class="tagc" style="background:${CCOL[x.cond]}">${x.cond}</span></td><td>${x.init??"–"}</td><td><b>${x.added}</b></td><td>${x.remain??"–"}</td><td>${x.moist??"–"}</td><td>${x.temp??"–"}</td><td>${t("pl_"+x.plant)}</td><td class="note">${esc(x.notes||"")}</td><td><button class="lnk red" data-deltrial="${x.id}">${t("remove")}</button></td></tr>`).join("")}</tbody></table></div></div>`:""}
  <div class="card pad"><h2 class="ct">${t("tl_learned")}</h2>${d.learned.length?`<ul class="timeline">${d.learned.slice().reverse().map((l,i)=>`<li style="--c:${i%2?"var(--palm)":"var(--terra)"}"><b>${fdate(l.date)}</b><span>${esc(Lx(l.text))}</span></li>`).join("")}</ul>`:`<p class="mut">${t("tl_learned_e")}</p>`}
   <form class="row" id="learnForm" style="margin-top:12px;flex-wrap:nowrap"><input class="inp" name="text" maxlength="240" placeholder="${t("tl_learned_ph")}" dir="auto"><button class="btn sm">${t("add")}</button></form></div></div>`}

/* plan my farm: input -> processing -> shareable card */
let PLAN={step:1,name:"",loc:"Liwa",trees:20,type:"palm",age:1,trad:20,fronds:200,price:40,out:null};const POT_YEARS=3;
function vStart(){return `<div class="wrap ph"><h1>${t("st_h")}</h1><p>${t("st_p")}</p><div class="row" style="margin-top:12px;gap:6px">${[1,2,3].map(i=>`<span class="chip ${PLAN.step>=i?"g":"d"}">${num(i)} · ${t("st_s"+i)}</span>`).join("")}</div></div>
 <div class="wrap" style="padding-top:14px">${PLAN.step===1?startForm():PLAN.step===2?`<div class="card pad" style="display:grid;gap:12px;justify-items:center;text-align:center;padding:40px"><span class="spin" style="width:34px;height:34px;color:var(--palm)"></span><b>${t("st_proc")}</b><div style="display:grid;gap:6px;width:min(420px,100%)">${["st_p1","st_p2","st_p3"].map((k,i)=>`<span class="note" style="opacity:${PROC>=i?1:.35}">${PROC>i?ic.check:""} ${t(k)}</span>`).join("")}</div></div>`:planCard()}</div>`}
function startForm(){const P=PLAN;return `<form class="card pad form" id="startForm" novalidate style="max-width:760px">
 <div class="fr"><label class="f">${t("sf_name")}<input class="inp" name="name" value="${esc(P.name)}" placeholder="${t("sf_name_ph")}" required maxlength="40"></label><label class="f">${t("sf_loc")}<select class="inp" name="loc">${["Liwa","Mezaira'a","Madinat Zayed","Ghayathi","Ruwais","Sila"].map(x=>`<option ${P.loc===x?"selected":""}>${x}</option>`).join("")}</select></label></div>
 <div class="fr"><label class="f">${t("sf_trees")}<small>${t("sf_trees_s")}</small><input class="inp" type="number" name="trees" min="1" max="5000" value="${P.trees}" required inputmode="numeric"></label><label class="f">${t("sf_type")}<select class="inp" name="type">${["palm","ghaf","sidr","veg"].map(x=>`<option value="${x}" ${P.type===x?"selected":""}>${t("ty_"+x)}</option>`).join("")}</select></label></div>
 <div class="fr"><label class="f">${t("sf_age")}<small>${t("sf_age_s")}</small><input class="inp" type="number" name="age" min="0" max="20" step="1" value="${P.age}" inputmode="numeric"></label><label class="f">${t("sf_trad")}<small>${t("sf_trad_s")}</small><input class="inp" type="number" name="trad" min="1" max="200" value="${P.trad}" required inputmode="numeric"></label></div>
 <div class="fr"><label class="f">${t("sf_fronds")}<small>${t("sf_fronds_s")}</small><input class="inp" type="number" name="fronds" min="0" max="100000" value="${P.fronds}" inputmode="numeric"></label><label class="f">${t("sf_price")}<small>${t("sf_price_s")}</small><input class="inp" type="number" name="price" min="1" max="1000" value="${P.price}" inputmode="numeric"></label></div>
 <p class="err" id="startErr" role="alert"></p><button class="btn terra">${ic.calc} ${t("sf_go")}</button></form>`}
let PROC=0;
function computePlan(){const P=PLAN,cap=P.type==="palm"?12:8,per=useL(P.type,P.age,cap,wf(0)),every=Math.max(2,Math.floor(cap*.85/per)),yahDay=per*P.trees,tradDay=P.trad*P.trees,save=Math.max(0,tradDay-yahDay),pct=tradDay?Math.round(save/tradDay*100):0,mulchPer=MUL.per,canCover=Math.floor((P.fronds*MUL.yield)/mulchPer);
  P.out={cap,per,every,yahDay,tradDay,save,pct,pots:P.trees,mulchNeed:P.trees*mulchPer,canCover:Math.min(canCover,P.trees),refillsMonth:Math.ceil(30/every)*P.trees,date:TODAY,costAll:P.price*P.trees,perAED:save/P.trees*365*POT_YEARS/P.price}}
function planCard(){const P=PLAN,o=P.out;return `<div class="printarea"><article class="passport" id="planCard"><div class="pp-h"><div><small>${t("pc_k")}</small><h2>${esc(P.name)}</h2><small>${ic.map} ${esc(P.loc)}, ${t("al_dhafra")} · ${fdate(o.date,{day:"numeric",month:"long",year:"numeric"})}</small></div>${sealSVG()}</div>
 <div class="pp-b"><div class="pp-grid"><div><b>${num(o.pots)}</b><span>${f(t("pc_pots"),{c:num(o.cap)})}</span></div><div><b>${L(o.save)}</b><span>${t("pc_save_day")}</span>${kindChip("c")}</div><div><b>${num(o.pct)}%</b><span>${t("pc_less")}</span>${kindChip("c")}</div><div><b>${f(t("every_d"),{n:num(o.every)})}</b><span>${t("pc_every")}</span><small class="note">${f(t("pc_vis"),{y:num(Math.ceil(30/o.every)),t:num(30)})}</small></div><div><b>${num(o.mulchNeed)} ${t("u_kg")}</b><span>${f(t("pc_mulch"),{n:num(o.canCover)})}</span></div><div><b>${L(o.save*365)}</b><span>${t("pc_year")}</span>${kindChip("p")}</div><div style="background:var(--gold2)"><b>${f(t("pc_cost"),{t:num(o.costAll)})}</b><span>${f(t("pc_cost_s"),{p:num(P.price)})}</span></div><div style="background:var(--aqua2)"><b>${f(t("pc_perAED"),{l:num(o.perAED)})}</b><span>${f(t("pc_perAED_s"),{y:num(POT_YEARS)})}</span>${kindChip("p")}</div></div>
 <div><h3 style="font-size:17px;margin-bottom:8px">${t("pc_steps")}</h3><ol class="pp-steps">${[f(t("ns1"),{n:num(o.pots)}),t("ns2"),f(t("ns3"),{n:num(o.mulchNeed)}),f(t("ns4"),{d:num(o.every)}),t("ns5")].map(s=>`<li><span>${esc(s)}</span></li>`).join("")}</ol></div>
 <p class="note">${f(t("pc_note"),{l:num(o.per,1)})} ${f(t("pc_cost_note"),{y:num(POT_YEARS)})}</p></div></article>
 <div class="row noprint" style="justify-content:center;margin-top:16px"><button class="btn" data-act="planOrder">${t("pc_order")}</button><button class="btn ghost" data-act="planSave">${ic.plus} ${t("pc_add")}</button><button class="btn ghost" data-act="print">${ic.print} ${t("pc_print")}</button><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(f(t("pc_wa"),{n:P.name,p:o.pots,s:Math.round(o.save*365),pc:o.pct}))}">${ic.wa} ${t("wa_share")}</a><button class="lnk" data-act="planEdit">${t("pc_edit")}</button></div></div>`}
function sealSVG(){return `<svg class="seal" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#FDFCFA" stroke="#D9B67C" stroke-width="3"/><circle cx="50" cy="50" r="38" fill="none" stroke="#D9B67C" stroke-width="1.5" stroke-dasharray="3 4"/><path d="M40 28h20v5c8 3 12 10 12 18 0 10-9 17-22 17s-22-7-22-17c0-8 4-15 12-18z" fill="#B4633C"/><path d="M30 54c6 5 34 5 40 0-2 8-10 14-20 14s-18-6-20-14z" fill="#2D789A"/></svg>`}

/* passport */
function vPassport(){const d=D(),q=(location.hash.split("?")[1]||""),fm=d.farms.find(x=>x.id===q)||d.farms[0];
  if(!fm)return `<div class="wrap ph"><h1>${t("n_passport")}</h1><p>${t("pp_p")}</p><div style="margin-top:16px">${emptyBox(t("empty_farm"),`<a class="btn" href="#start">${t("start_b")}</a>`)}</div></div>`;
  const im=impact(fm.id,9999),since=daysBetween(fm.joined,TODAY),st=allStates().filter(s=>s.p.farm===fm.id);
  return `<div class="wrap ph noprint"><h1>${t("n_passport")}</h1><p>${t("pp_p")}</p><div class="row" style="margin-top:12px"><select class="inp" style="width:auto;min-width:240px" id="ppFarm">${d.farms.map(x=>`<option value="${x.id}" ${x.id===fm.id?"selected":""}>${esc(Lx(x.name))}</option>`).join("")}</select><button class="btn" data-act="print">${ic.print} ${t("pp_print")}</button><a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(f(t("pp_wa"),{n:Lx(fm.name),t:im.trees,c:Math.round(im.calcSaved),m:im.measN?Math.round(im.measSaved):0}))}">${ic.wa} ${t("wa_share")}</a></div></div>
  <div class="wrap printarea" style="padding-top:16px"><article class="passport" id="passport"><div class="pp-h"><div><small>${t("pp_k")}</small><h2>${esc(Lx(fm.name))}</h2><small>${ic.map} ${esc(Lx(fm.loc))}, ${t("al_dhafra")}</small></div>${sealSVG()}</div>
  <div class="pp-b">${S.demo?`<span class="chip d" style="justify-self:start">${t("demo_data")}</span>`:""}
   <div class="pp-grid"><div><b>${num(im.trees)}</b><span>${t("kp_trees")}</span></div><div><b>${num(im.pots)}</b><span>${t("kp_pots")}</span></div><div><b>${num(fm.mulchKg||0)} ${t("u_kg")}</b><span>${t("kp_mulch")}</span></div>
    <div style="background:var(--ok2)"><b>${im.measN?L(im.measSaved):"–"}</b><span>${im.measN?f(t("pp_meas"),{d:num(im.measDays)}):t("im_meas_none")}</span>${kindChip("m")}</div><div style="background:var(--blue2)"><b>${L(im.calcSaved)}</b><span>${f(t("pp_calc"),{d:num(im.days)})}</span>${kindChip("c")}</div><div style="background:var(--amb2)"><b>${L(im.proj)}</b><span>${t("pp_proj")}</span>${kindChip("p")}</div></div>
   <div class="row" style="justify-content:space-between"><span><b>${t("pp_period")}</b> ${fdate(fm.joined,{day:"numeric",month:"short",year:"numeric"})} – ${fdate(TODAY,{day:"numeric",month:"short",year:"numeric"})} (${f(t("in_d"),{n:num(since)})})</span><span class="legend">${["g","a","r"].map(k=>`<span><i class="dot ${k}"></i>${num(st.filter(s=>s.status===k).length)}</span>`).join("")}</span></div>
   <div><h3 style="font-size:17px;margin-bottom:6px">${t("pp_sum")}</h3><p>${f(t("pp_sum_p"),{n:Lx(fm.name),t:num(im.trees),c:L(im.calcSaved),pc:num(im.calcPct),m:num(fm.mulchKg||0)})}</p></div>
   <div><h3 style="font-size:17px;margin-bottom:8px">${t("pc_steps")}</h3><ol class="pp-steps">${[t("pp_n1"),t("pp_n2"),t("pp_n3")].map(s=>`<li><span>${s}</span></li>`).join("")}</ol></div>
   <p class="note">${t("pp_note")}</p></div></article></div>`}

/* palm waste */
let MUL={fronds:300,trees:20,per:8,yield:0.7};
function vMulch(){return `<div class="wrap ph"><h1>${t("n_mulch")}</h1><p>${t("mu_p")}</p></div><div class="wrap grid g2" style="padding-top:14px;align-items:start">
 <div class="card pad form">${[["fronds","mu_fronds","mu_fronds_s",0,100000,1],["trees","mu_trees","",1,5000,1],["per","mu_per","mu_per_s",1,50,0.5],["yield","mu_yield","mu_yield_s",0.3,1,0.05]].map(([k,l,s,mn,mx,st])=>`<label class="f">${t(l)}${s?`<small>${t(s)}</small>`:""}<input class="inp" type="number" data-mul="${k}" min="${mn}" max="${mx}" step="${st}" value="${MUL[k]}" inputmode="decimal"></label>`).join("")}</div>
 <div id="mulOut">${mulOut()}</div></div>
 <div class="wrap" style="padding-top:18px"><div class="card pad learn"><div><span class="eyebrow">${t("mu_why_k")}</span><h2 style="font-size:24px;margin:6px 0 10px">${t("mu_why_h")}</h2><p class="mut">${t("mu_why_p")}</p></div><div class="grid g2"><div class="q"><small>${t("mu_c1")}</small><span>${t("mu_c1_p")}</span></div><div class="q"><small>${t("mu_c2")}</small><span>${t("mu_c2_p")}</span></div></div></div></div>`}
function mulOut(){const m=MUL,mulch=m.fronds*m.yield,cover=Math.floor(mulch/m.per),pct=m.trees?Math.min(100,Math.round(cover/m.trees*100)):0,need=Math.max(0,m.trees*m.per-mulch);
 return `<div class="card pad" style="background:var(--palm);color:#fff;display:grid;gap:12px"><span style="color:#CFE3DC;font-weight:700">${t("mu_out")}</span><b style="font-size:44px;line-height:1">${num(mulch)} ${t("u_kg")}</b><span>${f(t("mu_cover"),{n:num(cover)})}</span>
  <div class="prog" style="background:rgba(255,255,255,.15)"><i style="width:${pct}%"></i><em>${f(t("mu_pct"),{p:num(pct),n:num(m.trees)})}</em></div>${need>0?`<span style="color:#E6C4B4">${f(t("mu_need"),{n:num(Math.ceil(need/m.yield))})}</span>`:`<span style="color:#BFE8DB">${t("mu_enough")}</span>`}
  <p style="font-size:13.5px;color:#CFE3DC">${f(t("mu_formula"),{a:num(m.fronds),y:num(m.yield,2),m:num(mulch),p:num(m.per,1),c:num(cover)})}</p></div>`}

/* network */
function vNetwork(){const d=D();return `<div class="wrap ph"><div class="row" style="justify-content:space-between"><h1>${t("n_network")}</h1>${demoChip()}</div><p>${t("nw_p")}</p></div>
 <div class="wrap" style="display:grid;gap:18px;padding-top:14px"><div class="card pad learn"><div>${claySVG()}</div><div><span class="eyebrow">${t("nw_how_k")}</span><h2 style="font-size:24px;margin:6px 0 10px">${t("nw_how_h")}</h2><p class="mut">${t("nw_how_p")}</p></div></div>
 <div class="row" style="justify-content:space-between"><h2 style="font-size:24px">${t("nw_art")}</h2><button class="btn" data-act="addArt">${ic.plus} ${t("nw_add")}</button></div>
 ${d.artisans.length?`<div class="grid g3">${d.artisans.map(a=>`<div class="card pad" style="display:grid;gap:8px">${a.sample?`<span class="chip d" style="justify-self:start">${t("nw_sample")}</span>`:""}<h3>${esc(Lx(a.name))}</h3><span class="note">${ic.map} ${esc(Lx(a.loc))}</span><div class="row" style="gap:6px"><span class="chip w">${f(t("nw_pots"),{n:num(a.pots)})}</span><span class="chip w">${f(t("nw_farms"),{n:num(a.farms)})}</span></div><p class="note">${esc(Lx(a.spec))}</p>${a.sample?"":`<button class="lnk red" data-delart="${a.id}" style="justify-self:start">${t("remove")}</button>`}</div>`).join("")}</div>`:`<div class="empty">${ic.hand}<b>${t("nw_empty")}</b></div>`}
 <div><h2 style="font-size:24px">${t("nw_real")}</h2><p class="mut" style="margin:4px 0 12px">${t("nw_real_p")}</p><div class="grid g2">${["nw_r1","nw_r2"].map(k=>`<div class="card pad" style="display:grid;gap:8px"><span class="chip a" style="justify-self:start">${t("nw_notyet")}</span><h3>${t(k)}</h3><span class="note">${ic.map} ${t(k+"_l")}</span><p class="mut" style="font-size:15.5px">${t(k+"_p")}</p></div>`).join("")}</div></div>
 <div class="strip"><div><small>${t("nw_b1")}</small><p>${t("nw_b1_p")}</p></div><div><small>${t("nw_b2")}</small><p>${t("nw_b2_p")}</p></div><div><small>${t("nw_b3")}</small><p>${t("nw_b3_p")}</p></div></div></div>`}

/* yahla 1000 */
function vY1000(){const d=D(),en=d.trees.length,eq=new Set(d.pots.map(p=>p.tree)).size,im=impact(null,9999),pct=Math.min(100,eq/10);
 return `<div class="wrap ph"><div class="row" style="justify-content:space-between"><h1>${t("n_y1000")}</h1>${demoChip()}</div><p>${t("y_p")}</p></div>
 <div class="wrap" style="display:grid;gap:18px;padding-top:14px"><div class="card pad" style="display:grid;gap:12px"><div class="row" style="justify-content:space-between"><b>${t("y_target")}: ${num(1000)} ${t("y_trees")}</b><span class="chip p">${t("y_target_t")}</span></div><div class="prog"><i style="width:${pct}%"></i><em>${f(t("y_prog"),{n:num(eq),p:num(pct,1)})}</em></div><p class="note">${t("y_prog_n")}</p></div>
 <div class="kpis">${[[num(en),t("y_enrolled")],[num(eq),t("y_equipped")],[num(d.farms.length),t("kp_farms")],[num(d.artisans.filter(a=>!a.sample).length),t("y_artisans")],[im.measN?L(im.measSaved):"–",t("y_verified")],[num(Math.max(0,1000-eq)),t("y_togo")]].map(([b,s])=>`<div class="kpi"><b>${b}</b><span>${s}</span></div>`).join("")}</div>
 <div><h2 style="font-size:24px;margin-bottom:12px">${t("y_join")}</h2><div class="grid g4">${[["farm","y_j1",ic.tree],["school","y_j2",ic.book],["art","y_j3",ic.hand],["comm","y_j4",ic.flag]].map(([k,l,i])=>`<div class="card pad" style="display:grid;gap:6px"><span class="chip w" style="justify-self:start">${i}</span><h3 style="font-size:17px">${t(l)}</h3><p class="note">${t(l+"_p")}</p></div>`).join("")}</div></div>
 <a class="btn terra" href="#start" style="justify-self:start">${ic.calc} ${t("start_b")}</a></div>`}

/* AI */
let BUSY=false;
function vAI(){const live=!!AI_URL&&online();return `<div class="wrap ph"><h1>${t("n_ai")}</h1><p>${t("ai_p")}</p><div class="row" style="margin-top:10px"><span class="chip ${live?"g":"a"}">${live?"● "+t("ai_live"):t("ai_rule")}</span><span class="note">${live?t("ai_live_n"):t("ai_rule_n")}</span></div></div>
 <div class="wrap" style="max-width:880px;padding-top:6px"><div class="sugs">${t("ai_sugs").map(s=>`<button data-sug="${esc(s)}">${esc(s)}</button>`).join("")}</div>
 <div class="chat"><div class="msgs" id="msgs"><div class="m">${t("ai_hi")}</div>${S.chat.map(m=>`<div class="m ${m.r==="u"?"me":m.r==="s"?"sys":""}">${esc(m.t)}${m.src?`<small>${esc(m.src)}</small>`:""}</div>`).join("")}${BUSY?`<div class="m"><span class="typing"><i></i><i></i><i></i></span></div>`:""}</div>
 <form class="cf" id="cform"><input class="inp" id="cin" placeholder="${t("ai_ph")}" autocomplete="off" dir="auto" maxlength="500"><button class="btn sm" aria-label="${t("send")}">${ic.send}</button></form></div>
 <div class="row" style="justify-content:space-between;margin-top:8px"><p class="note">${t("ai_note")}</p>${S.chat.length?`<button class="lnk" data-act="chatNew">${t("new_chat")}</button>`:""}</div></div>`}
const RULES=[[/salt|salin|ملح|مالح/i,"r_salt"],[/yellow|اصفر|صفر|تصفر/i,"r_yellow"],[/deep|depth|bury|عمق|ادفن|دفن/i,"r_bury"],[/mulch|frond|سعف|غطاء/i,"r_mulch"],[/hot|heat|summer|حر|صيف|حرارة/i,"r_heat"],[/rain|مطر/i,"r_rain"],[/palm|نخل|فسيل/i,"r_palm"],[/refill|how often|متى|تعبئ|كم مرة/i,"r_refill"],[/clay|pot|جرة|فخار|يحلة/i,"r_clay"]];
function ruleAnswer(q){for(const [re,k] of RULES)if(re.test(q))return t(k);return t("r_default")}
function farmContext(){const pr=priority().slice(0,5).map(x=>`${x.tr.id} (${x.tr.type}, age ${x.tr.age}) pot ${x.p.id}: ${x.lvl==="r"?"check today":x.lvl==="a"?"refill soon":"ok"}, water left in pot about ${x.pct}% of capacity (${x.measured?"measured":"estimated"}), last refill ${x.last?x.last.date:"none"}`).join("; ");const w=W();return `Farm records: ${D().farms.length} farms, ${D().pots.length} pots. Top priorities: ${pr||"none"}. Weather Liwa (${w.live?"live":"demo"}): today max ${w.days[0]?.tmax}C, tomorrow max ${w.days[1]?.tmax}C, evaporation ${w.days[0]?.et0} mm, rain chance ${w.days[0]?.pop}%.${S.demo?" These records are demo data.":""}`}
async function ask(q){q=(q||"").trim();if(!q||BUSY)return;S.chat.push({r:"u",t:q});BUSY=true;save();renderChat();let ans="",src="";
  if(AI_URL&&online()){try{const sys=`You are Yahla AI, a farm assistant for growers in Al Dhafra (Liwa, UAE): hot, dry, sandy, sometimes salty soil. Yahla is designed for young trees, new plantings, nurseries, school gardens and community gardens; it is NOT designed for mature date palms (recommend well-managed drip for those). Drip irrigation is a proven, efficient method; never call it inferior. Whether clay pots cope with salty water in Liwa is an untested hypothesis: never claim salt tolerance or clog resistance. Yahla has not been field-tested in Liwa and has no confirmed partners. Never invent results. Yahla is a buried unglazed clay pot (olla) beside a young tree, refilled by the farmer, with chopped palm-frond mulch. Key facts: bury the whole pot so only the neck sits just above the soil, 30-50 cm from the trunk; keep a lid on it; refill when it is about a quarter full; spread a 5-8 cm layer of chopped dry fronds around the pot but not touching the trunk; salty water can leave a white crust on the clay, so scrub it with fresh water every few weeks. Use simple words a grandparent would understand. Answer in ${S.lang==="ar"?"Arabic":"English"} in 2-5 short sentences: give a practical recommendation and briefly say why. Use the farm records below when relevant and say when something is an estimate. Never claim to have measured soil moisture or plant health. Do not invent statistics. For serious disease or tree loss, suggest a local agricultural expert. ${farmContext()}`;
    const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),20000);
    const r=await fetch(AI_URL+"/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:[{role:"system",content:sys},...S.chat.filter(m=>m.r!=="s").slice(-8).map(m=>({role:m.r==="u"?"user":"assistant",content:m.t}))],max_tokens:320,smart:S.lang==="ar"}),signal:ctl.signal});clearTimeout(to);
    const j=await r.json();ans=(j.text||"").trim();if(!ans)throw 0;src=t("src_ai")}catch(e){ans=ruleAnswer(q);src=t("src_rule_err")}}
  else{ans=ruleAnswer(q);src=online()?t("src_rule"):t("src_rule_off")}
  BUSY=false;S.chat.push({r:"a",t:ans,src});save();renderChat()}


function renderChat(){const b=$("chatBody");if(!b||$("chatp").hidden)return;const live=!!AI_URL&&online();
 b.innerHTML=`<div class="cmode"><span class="chip ${live?"g":"a"}">${live?"● "+t("ai_live"):t("ai_rule")}</span><span class="note">${live?t("ai_live_n"):t("ai_rule_n")}</span></div>
 <div class="msgs" id="msgs"><div class="m">${t("ai_hi")}</div>${S.chat.map(m=>`<div class="m ${m.r==="u"?"me":""}">${esc(m.t)}${m.src?`<small>${esc(m.src)}</small>`:""}</div>`).join("")}${BUSY?`<div class="m"><span class="typing"><i></i><i></i><i></i></span></div>`:""}</div>
 ${S.chat.length?"":`<div class="sugs">${t("ai_sugs").map(x=>`<button data-sug="${esc(x)}">${esc(x)}</button>`).join("")}</div>`}
 <form class="cf" id="cform"><input class="inp" id="cin" placeholder="${t("ai_ph")}" autocomplete="off" dir="auto" maxlength="500" aria-label="${t("ai_ph")}"><button class="btn" aria-label="${t("send")}">${ic.send}</button></form>
 <div class="row cfoot"><span class="note">${t("ai_note")}</span>${S.chat.length?`<button class="lnk" data-act="chatNew">${t("new_chat")}</button>`:""}</div>`;
 const m=$("msgs");m.scrollTop=m.scrollHeight}
function openChat(){$("chatp").hidden=false;$("askFab").setAttribute("aria-expanded","true");document.body.classList.add("chaton");renderChat();setTimeout(()=>$("cin")?.focus(),60)}
function closeChat(){$("chatp").hidden=true;$("askFab").setAttribute("aria-expanded","false");document.body.classList.remove("chaton");$("askFab").focus()}
const tipBox=k=>T.en["tip_"+k]?`<div class="tip">${I('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>')}<p><b>${t("tip")}</b> ${t("tip_"+k)}</p></div>`:"";
let LASTFILL=null,LASTPAGE="home";
/* learn */
function vLearn(){return `<div class="wrap ph"><h1>${t("n_learn")}</h1><p>${t("le_p")}</p></div><div class="wrap" style="display:grid;gap:22px;padding-top:14px">${heroBlock()}${howBlock()}<div class="row"><a class="btn ghost" href="#mulch">${ic.leaf} ${t("n_mulch")}</a><a class="btn ghost" href="#about">${ic.info} ${t("n_about")}</a></div><section class="jcost"><h2 style="font-size:24px">${t("jc_h")}</h2><div class="jcg">${[["jc1","gold"],["jc2","leaf"],["jc3","aqua"]].map(([k,c])=>`<div class="${c}"><b>${t(k)}</b><span>${t(k+"_p")}</span></div>`).join("")}</div></section>
 <div class="card pad learn"><div>${claySVG()}</div><div><span class="eyebrow">${t("le1_k")}</span><h2 style="font-size:24px;margin:6px 0 10px">${t("le1_h")}</h2><p class="mut">${t("le1_p")}</p></div></div>
 ${whoBlock()}${cmpTable()}
 <div class="grid g3">${[["le2","sun"],["le3","tree"],["le4","leaf"]].map(([k,i])=>`<div class="card pad" style="display:grid;gap:8px"><span class="chip w" style="justify-self:start">${ic[i]}</span><h3 style="font-size:18px">${t(k+"_h")}</h3><p class="mut" style="font-size:15px">${t(k+"_p")}</p></div>`).join("")}</div>
 <div class="card pad"><span class="eyebrow">${t("le5_k")}</span><h2 style="font-size:26px;margin:6px 0 14px">${t("le5_h")}</h2><ul class="timeline">${t("le5_t").map((x,i)=>`<li style="--c:${["var(--terra)","#D1A762","var(--aqua)","var(--palm)"][i%4]}"><b>${x[0]}</b><span>${x[1]}</span></li>`).join("")}</ul></div>
 <div class="card pad"><h2 class="ct">${t("src_h")}</h2><p class="note">${t("src_list")}</p></div></div>`}
function vAbout(){return `<div class="wrap ph"><h1>${t("n_about")}</h1><p>${t("ab_p")}</p></div><div class="wrap" style="display:grid;gap:18px;padding-top:14px">
 <div class="strip"><div><small>${t("ab_protect")}</small><b>${t("ab_protect_b")}</b><p>${t("ab_protect_p")}</p></div><div><small>${t("ab_threat")}</small><b>${t("ab_threat_b")}</b><p>${t("ab_threat_p")}</p></div><div><small>${t("ab_reduce")}</small><b>${t("ab_reduce_b")}</b><p>${t("ab_reduce_p")}</p></div></div>
 ${strip()}
 <div class="card pad"><h2 class="ct">${t("ab_data")}</h2><p class="mut">${t("ab_data_p")}</p><div class="row" style="margin-top:12px"><button class="btn ghost sm" data-act="exportAll">${ic.down} ${t("ab_export")}</button><button class="lnk red" data-act="wipe">${t("ab_wipe")}</button></div></div>
 <div class="grid g2">${[["Z","Zayn","ab_z","var(--palm)"],["A","Arush","ab_a","var(--terra)"]].map(([i,n,r,c])=>`<div class="card pad row"><span style="width:50px;height:50px;border-radius:50%;background:${c};color:#fff;display:grid;place-items:center;font-weight:800;font-size:20px">${i}</span><div><b>${n}</b><div class="mut">${t(r)}</div></div></div>`).join("")}</div></div>`}

/* ================= Heritage & Future: Yahla's story in Al Dhafra ================= */
const ST={
 eyebrow:{en:"Our story",ar:"قصتنا"},
 h:{en:"Rooted in Al Dhafra. Growing for its future.",ar:"جذورنا في الظفرة، ونموّنا لمستقبلها."},
 p:{en:"Yahla is named after the yahla, the light clay jar Emirati families once used to carry water. Our idea joins three things Al Dhafra has always valued: clay, the date palm and every drop of water, with a simple app for the young people who will look after its future.",ar:"سُمّيت يحلة باسم «اليحلة»، الجرّة الفخارية الخفيفة التي كانت الأسر الإماراتية تحمل بها الماء. تجمع فكرتنا ثلاثة أشياء قدّرتها الظفرة دائمًا: الفخار والنخلة وكل قطرة ماء، مع تطبيق بسيط للشباب الذين سيرعون مستقبلها."},
 past:{en:"The past: when every drop counted",ar:"الماضي: حين كانت كل قطرة مهمة"},
 present:{en:"Today: Al Dhafra's water",ar:"اليوم: مياه الظفرة"},
 how:{en:"How Yahla carries this forward",ar:"كيف تحمل يحلة هذا الإرث إلى الأمام"},
 future:{en:"The future we are building toward",ar:"المستقبل الذي نعمل من أجله"},
 vision_note:{en:"This is our vision. None of these places or groups are partners yet.",ar:"هذه رؤيتنا. لا أحد من هذه الأماكن أو الجهات شريك لنا بعد."},
 src:{en:"Sources",ar:"المصادر"},
 cta:{en:"See how Yahla works",ar:"تعرّف على طريقة عمل يحلة"},
 cta2:{en:"Plan a garden",ar:"خطّط لحديقة"},
 ai:{en:"AI-generated illustration",ar:"صورة مولّدة بالذكاء الاصطناعي"}
};
const STPAST=[
 {y:{en:"Clay",ar:"الفخار"},h:{en:"The yahla jar",ar:"جرّة اليحلة"},p:{en:"Potters of Julfar (today's Ras Al Khaimah) made orange-red clay vessels, including a light jar called al yahla for carrying water. Clay jars were hung in palm-frond arish homes, away from animals and insects.",ar:"صنع خزّافو جلفار (رأس الخيمة اليوم) أواني من الطين الأحمر البرتقالي، منها جرّة خفيفة تُسمّى «اليحلة» لحمل الماء. وكانت الجرار تُعلّق في بيوت العريش المصنوعة من سعف النخيل بعيدًا عن الحيوانات والحشرات."},img:"img/pot.jpg"},
 {y:{en:"Oasis",ar:"الواحة"},h:{en:"Liwa, home of the Bani Yas",ar:"ليوا، موطن بني ياس"},p:{en:"Liwa Oasis, on the edge of the Rub' al Khali, is the ancestral home of the Bani Yas. Its villages stretch in an arc of more than 100 km between some of the world's largest dunes. Families raised camels and farmed dates, fed by shallow groundwater.",ar:"واحة ليوا على حافة الربع الخالي هي الموطن الأصلي لقبيلة بني ياس. تمتد قراها في قوس يزيد على 100 كيلومتر بين بعض أكبر الكثبان الرملية في العالم. ربّت الأسر الإبل وزرعت النخيل معتمدة على المياه الجوفية القريبة من السطح."}},
 {y:{en:"Seasons",ar:"المواسم"},h:{en:"Sea in summer, palms at harvest",ar:"البحر في الصيف، والنخيل في موسم الحصاد"},p:{en:"Many men of Liwa dived for pearls on the coast in summer, while in the hottest months families gathered in the Liwa palm groves for the date harvest.",ar:"غاص كثير من رجال ليوا بحثًا عن اللؤلؤ على الساحل في الصيف، بينما اجتمعت الأسر في أشد الأشهر حرارةً في نخيل ليوا لموسم جني التمور."}},
 {y:{en:"1790s",ar:"تسعينيات القرن الثامن عشر"},h:{en:"From Liwa to Abu Dhabi",ar:"من ليوا إلى أبوظبي"},p:{en:"In the 1790s the leader of the Bani Yas moved his seat from Liwa to the island settlement of Abu Dhabi. Liwa remained the heart of the family's oasis life.",ar:"في تسعينيات القرن الثامن عشر نقل زعيم بني ياس مقرّه من ليوا إلى جزيرة أبوظبي. وبقيت ليوا قلب حياة الواحة."}},
 {y:{en:"Palm",ar:"النخلة"},h:{en:"Nothing from the palm was wasted",ar:"لا شيء من النخلة يُهدر"},p:{en:"Fronds, leaves and fibres became homes, mats, baskets and rope. In 2019 UNESCO inscribed the knowledge, skills and traditions of the date palm, in a joint file led by the UAE.",ar:"صار السعف والخوص والليف بيوتًا وحُصرًا وسلالًا وحبالًا. وفي عام 2019 أدرجت اليونسكو المعارف والمهارات والتقاليد المرتبطة بالنخلة، في ملف مشترك قادته دولة الإمارات."}}
];
const STNOW=[
 {b:"70%",l:{en:"of Abu Dhabi emirate's land is Al Dhafra",ar:"من مساحة إمارة أبوظبي هي منطقة الظفرة"}},
 {b:"20×",l:{en:"groundwater is pumped about 20 times faster than it refills",ar:"تُضخ المياه الجوفية أسرع بنحو 20 مرة من تجدّدها"}},
 {b:"91%",l:{en:"of water for farming and forestry comes from groundwater",ar:"من مياه الزراعة والغابات مصدرها المياه الجوفية"}}
];
const STHOW=[
 {k:"pot",h:{en:"A heritage object, used again",ar:"قطعة من التراث تعود للاستخدام"},p:{en:"The same idea as the yahla, a porous clay jar, now buried beside a young tree so water reaches the roots slowly.",ar:"الفكرة نفسها التي قامت عليها اليحلة، جرّة فخارية مسامية، تُدفن اليوم بجانب شجرة صغيرة ليصل الماء إلى الجذور ببطء."}},
 {k:"leaf",h:{en:"The palm, still giving",ar:"النخلة ما زالت تعطي"},p:{en:"Like the families of Liwa who used every part of the palm, Yahla turns dry fronds into free mulch that keeps the soil cool.",ar:"كما استخدمت أسر ليوا كل جزء من النخلة، تحوّل يحلة السعف الجاف إلى غطاء مجاني للتربة يحفظ برودتها."}},
 {k:"drop",h:{en:"Old wisdom, new evidence",ar:"حكمة قديمة وأدلة جديدة"},p:{en:"The app adds the Liwa weather forecast, refill records and honest labels, so every litre saved can be measured, not just claimed.",ar:"يضيف التطبيق توقعات طقس ليوا وسجلات التعبئة وتسميات صادقة، حتى يمكن قياس كل لتر يتم توفيره لا ادعاؤه فقط."}},
 {k:"hand",h:{en:"Arabic first, for everyone",ar:"العربية أولًا، وللجميع"},p:{en:"Every screen works in Arabic and English, so grandparents who remember the yahla and children who will use it can share it.",ar:"كل شاشة تعمل بالعربية والإنجليزية، ليتشاركها الأجداد الذين يتذكرون اليحلة والأطفال الذين سيستخدمونها."}}
];
const STFUT=[
 {y:{en:"Next",ar:"الخطوة التالية"},h:{en:"A school garden pilot in Al Dhafra",ar:"تجربة في حديقة مدرسية في الظفرة"},p:{en:"Young trees in a school or community garden, with students as refill guardians who record every litre.",ar:"أشجار صغيرة في حديقة مدرسية أو مجتمعية، والطلاب حرّاس للتعبئة يسجّلون كل لتر."}},
 {y:{en:"Then",ar:"ثم"},h:{en:"Local potters, local work",ar:"خزّافون محليون وعمل محلي"},p:{en:"Pots made by UAE potters, and paid work for young people making mulch and running refill rounds.",ar:"جرار يصنعها خزّافون في الإمارات، وعمل مدفوع للشباب في تحضير الغطاء العضوي وجولات التعبئة."}},
 {y:{en:"2036",ar:"2036"},h:{en:"Helping the UAE's water goals",ar:"المساهمة في أهداف الإمارات المائية"},p:{en:"The UAE Water Security Strategy 2036 aims to cut total water demand by 21%. Every young tree watered underground is a small step toward it.",ar:"تهدف استراتيجية الأمن المائي لدولة الإمارات 2036 إلى خفض إجمالي الطلب على المياه بنسبة 21%. وكل شجرة صغيرة تُسقى تحت الأرض خطوة صغيرة نحو ذلك."}},
 {y:{en:"Legacy",ar:"الإرث"},h:{en:"Following Sheikh Zayed's green path",ar:"على خطى الشيخ زايد الخضراء"},p:{en:"The Founding Father, Sheikh Zayed bin Sultan Al Nahyan, cared deeply for nature and founded Abu Dhabi's first nature reserve on Sir Bani Yas Island in 1971. Yahla hopes to help Al Dhafra stay green, one tree at a time.",ar:"اهتم المغفور له الشيخ زايد بن سلطان آل نهيان، الأب المؤسس، بالطبيعة اهتمامًا كبيرًا، وأسّس أول محمية طبيعية في أبوظبي في جزيرة صير بني ياس عام 1971. وتأمل يحلة أن تساعد الظفرة على البقاء خضراء، شجرة بعد شجرة."}}
];
const STSRC=[
 ["The National: Julfar pottery and al yahla","https://www.thenationalnews.com/uae/pieces-of-an-ancient-jigsaw-puzzle-1.407030"],
 ["The National: clay pots hung in arish homes","https://www.thenationalnews.com/arts/17-two-clay-pots-northern-emirates-date-unknown-1.380747"],
 ["Abu Dhabi Culture: Liwa Oasis","https://abudhabiculture.ae/en/cultural-heritage/tangible/cultural-landscapes-and-oases/liwa-oasis"],
 ["Emirates Natural History Group: The Liwa Oasis (1977, 1979)","https://enhg.org/bulletin/b08/08_02.htm"],
 ["UNESCO: Date palm, knowledge, skills, traditions and practices","https://ich.unesco.org/en/decisions/17.COM/7.B.33"],
 ["WAM: date palm file led by the UAE (2022)","https://www.wam.ae/en/article/hszrg1xu-talli-heda’a-and-date-palm-included-unesco’s"],
 ["Aletihad: Discover Al Dhafra (2025)","https://en.aletihad.ae/news/culture/4581306/javasxript:"],
 ["u.ae: UAE Water Security Strategy 2036","https://u.ae/en/about-the-uae/strategies-initiatives-and-awards/strategies-plans-and-visions/environment-and-energy/the-uae-water-security-strategy-2036"],
 ["Environment Agency – Abu Dhabi, groundwater (2021); Gulf News quoting EAD (2021)","#claims"]
];
function vStory(){const K={pot:ic.pot,leaf:ic.leaf,drop:ic.drop,hand:ic.hand};
 return `<div class="story">
 <section class="sthero"><div class="wrap sthero-in"><div class="stcopy"><span class="steb">${Lx(ST.eyebrow)}${S.lang==="ar"?"":" · قصتنا"}</span><h1>${Lx(ST.h)}</h1><p>${Lx(ST.p)}</p>
  <div class="row"><a class="btn" href="#learn">${Lx(ST.cta)}</a><a class="btn ghost light" href="#start">${Lx(ST.cta2)}</a></div></div>
  <figure class="stfig"><img src="img/hero.jpg" alt="" loading="lazy"><figcaption>${Lx(ST.ai)}</figcaption></figure></div><div class="sadu" aria-hidden="true"></div></section>
 <div class="wrap stbody">
 <section class="stsec"><h2><span class="stnum">1</span>${Lx(ST.past)}</h2><ol class="sttime">${STPAST.map(x=>`<li class="stev"><span class="stdot" aria-hidden="true"></span><div class="stcard ${x.img?"wimg":""}">${x.img?`<img src="${x.img}" alt="" loading="lazy">`:""}<div><span class="sty">${Lx(x.y)}</span><h3>${Lx(x.h)}</h3><p>${Lx(x.p)}</p></div></div></li>`).join("")}</ol></section>
 <section class="stsec"><h2><span class="stnum">2</span>${Lx(ST.present)}</h2><div class="ststats">${STNOW.map(x=>`<div class="ststat"><b>${x.b}</b><span>${Lx(x.l)}</span></div>`).join("")}</div></section>
 <section class="stsec"><h2><span class="stnum">3</span>${Lx(ST.how)}</h2><div class="sthow">${STHOW.map(x=>`<div class="sthc"><span class="sthi">${K[x.k]||ic.pot}</span><h3>${Lx(x.h)}</h3><p>${Lx(x.p)}</p></div>`).join("")}</div></section>
 <section class="stsec"><h2><span class="stnum">4</span>${Lx(ST.future)}</h2><div class="stfut">${STFUT.map(x=>`<div class="stfc"><span class="sty">${Lx(x.y)}</span><h3>${Lx(x.h)}</h3><p>${Lx(x.p)}</p></div>`).join("")}</div><p class="note stvis">${ic.info}<span>${Lx(ST.vision_note)}</span></p></section>
 <section class="stsec stsrc"><h2>${Lx(ST.src)}</h2><ul>${STSRC.map(([n,u])=>`<li><a href="${u}" ${u.startsWith("#")?"":'target="_blank" rel="noopener"'}>${esc(n)}</a></li>`).join("")}</ul></section>
 </div></div>`}

/* ================= forms in dialogs ================= */
function farmForm(){modal(`<h2 style="font-size:22px">${t("add_farm")}</h2><form class="form" id="farmForm" novalidate><label class="f">${t("sf_name")}<input class="inp" name="name" required maxlength="40" placeholder="${t("sf_name_ph")}"></label><label class="f">${t("sf_loc")}<input class="inp" name="loc" required maxlength="40" value="Liwa"></label><div class="fr"><label class="f">${t("sf_trad")}<small>${t("sf_trad_s")}</small><input class="inp" type="number" name="trad" min="1" max="200" value="20" required></label><label class="f">${t("kp_mulch")}<small>${t("u_kg")}</small><input class="inp" type="number" name="mulch" min="0" value="0"></label></div><p class="err" id="ffErr" role="alert"></p><button class="btn">${t("save")}</button></form>`)}
function potForm(){const d=D();modal(`<h2 style="font-size:22px">${t("reg_pot")}</h2><form class="form" id="potForm" novalidate>
 <div class="fr"><label class="f">${t("pf_id")}<input class="inp" name="id" required maxlength="12" value="YH-${String(d.pots.length+1).padStart(3,"0")}"></label><label class="f">${t("h_farm")}<select class="inp" name="farm">${d.farms.map(x=>`<option value="${x.id}">${esc(Lx(x.name))}</option>`).join("")}</select></label></div>
 <div class="fr"><label class="f">${t("pf_tree_id")}<input class="inp" name="tree" required maxlength="12" value="T-${String(d.trees.length+1).padStart(2,"0")}"></label><label class="f">${t("sf_type")}<select class="inp" name="type">${["palm","ghaf","sidr","veg","other"].map(x=>`<option value="${x}">${t("ty_"+x)}</option>`).join("")}</select></label></div>
 <div class="fr"><label class="f">${t("sf_age")}<input class="inp" type="number" name="age" min="0" max="30" value="1" required></label><label class="f">${t("pf_cap")}<small>${t("u_l")}</small><input class="inp" type="number" name="cap" min="2" max="40" value="10" required></label></div>
 <div class="fr"><label class="f">${t("pf_inst")}<input class="inp" type="date" name="inst" max="${TODAY}" value="${TODAY}" required></label><label class="f">${t("pf_last")}<input class="inp" type="date" name="last" max="${TODAY}" value="${TODAY}" required></label></div>
 <label class="f">${t("pf_last_l")}<small>${t("u_l")}</small><input class="inp" type="number" name="litres" min="0.1" step="0.1" value="8" required></label>
 <p class="err" id="pfErr" role="alert"></p><button class="btn">${t("save")}</button></form>`)}
function refillForm(id){const p=D().pots.find(x=>x.id===id);if(!p)return;modal(`<h2 style="font-size:22px">${t("log_refill")} · ${esc(id)}</h2><p class="mut">${t("rf_form_p")}</p><form class="form" id="refillForm" data-pot="${id}" novalidate>
 <div class="fr"><label class="f">${t("h_date")}<input class="inp" type="date" name="date" value="${TODAY}" max="${TODAY}" required></label><label class="f">${t("h_added")}<small>${f(t("rf_cap"),{c:num(p.cap)})}</small><input class="inp" type="number" name="litres" min="0.1" max="${p.cap}" step="0.1" value="${Math.round(p.cap*.85*10)/10}" required></label></div>
 <label class="f">${t("rf_before")}<small>${t("rf_before_s")}</small><input class="inp" type="number" name="before" min="0" max="100" step="1" placeholder="%"></label>
 <p class="err" id="rfErr" role="alert"></p><button class="btn">${ic.drop} ${t("save")}</button></form>`)}
function checkForm(id){modal(`<h2 style="font-size:22px">${t("log_check")} · ${esc(id)}</h2><p class="mut">${t("ck_p")}</p><form class="form" id="checkForm" data-pot="${id}" novalidate><div class="fr"><label class="f">${t("h_date")}<input class="inp" type="date" name="date" value="${TODAY}" max="${TODAY}" required></label><label class="f">${t("ck_pct")}<small>0–100%</small><input class="inp" type="number" name="pct" min="0" max="100" step="5" required></label></div><label class="f">${t("ck_src")}<select class="inp" name="src"><option value="hand">${t("ck_hand")}</option><option value="cap">${t("ck_cap")}</option></select></label><p class="err" id="ckErr" role="alert"></p><button class="btn">${t("save")}</button></form>`)}
function measForm(){const d=D();modal(`<h2 style="font-size:22px">${t("im_add")}</h2><p class="mut">${t("im_meas_p")}</p><form class="form" id="measForm" novalidate>
 <label class="f">${t("h_farm")}<select class="inp" name="farm">${d.farms.map(x=>`<option value="${x.id}">${esc(Lx(x.name))}</option>`).join("")}</select></label>
 <div class="fr"><label class="f">${t("ms_from")}<input class="inp" type="date" name="from" max="${TODAY}" required value="${addDays(TODAY,-14)}"></label><label class="f">${t("ms_to")}<input class="inp" type="date" name="to" max="${TODAY}" required value="${TODAY}"></label></div>
 <div class="fr"><label class="f">${t("ms_trad")}<small>${t("ms_trad_s")}</small><input class="inp" type="number" name="trad" min="1" required></label><label class="f">${t("ms_yah")}<small>${t("ms_yah_s")}</small><input class="inp" type="number" name="yahla" min="0" required></label></div>
 <div class="fr"><label class="f">${t("im_trees")}<input class="inp" type="number" name="trees" min="1" required value="1"></label><label class="f">${t("h_how")}<input class="inp" name="how" maxlength="80" placeholder="${t("ms_how_ph")}" required></label></div>
 <p class="err" id="msErr" role="alert"></p><button class="btn">${t("save")}</button></form>`)}
function artForm(){modal(`<h2 style="font-size:22px">${t("nw_add")}</h2><form class="form" id="artForm" novalidate><label class="f">${t("nw_name")}<input class="inp" name="name" required maxlength="50"></label><label class="f">${t("sf_loc")}<input class="inp" name="loc" required maxlength="40"></label><div class="fr"><label class="f">${t("nw_potsl")}<input class="inp" type="number" name="pots" min="0" value="0" required></label><label class="f">${t("nw_farmsl")}<input class="inp" type="number" name="farms" min="0" value="0" required></label></div><label class="f">${t("nw_spec")}<input class="inp" name="spec" maxlength="100" placeholder="${t("nw_spec_ph")}"></label><p class="err" id="arErr" role="alert"></p><button class="btn">${t("save")}</button></form>`)}
function confirmBox(msg,act,id){modal(`<h2 style="font-size:22px">${t("sure")}</h2><p class="mut">${msg}</p><div class="row" style="justify-content:center"><button class="btn red" data-act="${act}" data-id="${esc(id||"")}">${t("remove")}</button><button class="btn ghost" data-act="close">${t("cancel")}</button></div>`)}
const fail=(id,k)=>{const e=$(id);if(e)e.textContent=t(k);return false};
const numOk=(v,mn,mx)=>v!==""&&!isNaN(+v)&&+v>=mn&&(mx==null||+v<=mx);

/* ================= guided 60-second demo ================= */
const TOUR={on:false,i:0,timer:null,steps:[["home",".lhero","trA"],["home",".lsteps","trH"],["farm","#today","tr1"],["refill","#wxcard","tr3"],["impact",".wpgrid","tr4"],["trial",".grid.g4","tr5"],["community",".map","trC"]],DUR:8000};
function tourStart(){if(!S.demo){S.demo=true;save()}TOUR.on=true;TOUR.i=0;PLAN={...PLAN,name:PLAN.name||t("tour_farm"),step:3};computePlan();tourGo()}
function tourGo(){clearTimeout(TOUR.timer);const s=TOUR.steps[TOUR.i];if(location.hash==="#"+s[0])route();else location.hash="#"+s[0];tourCard();tourSpot();TOUR.timer=setTimeout(()=>{if(TOUR.i<TOUR.steps.length-1){TOUR.i++;tourGo()}else tourEnd(true)},TOUR.DUR)}
function tourSpot(){document.querySelectorAll(".spot").forEach(e=>e.classList.remove("spot"));setTimeout(()=>{const el=document.querySelector(TOUR.steps[TOUR.i][1]);if(el){el.classList.add("spot");el.scrollIntoView({behavior:"smooth",block:"center"})}},120)}
function tourCard(){const c=$("tourcard"),s=TOUR.steps[TOUR.i];c.hidden=false;c.innerHTML=`<span class="step">${f(t("tour_step"),{i:num(TOUR.i+1),n:num(TOUR.steps.length)})}</span><h3>${t(s[2]+"_h")}</h3><p>${t(s[2]+"_p")}</p><div class="tp"><i style="width:${(TOUR.i+1)/TOUR.steps.length*100}%"></i></div><div class="row" style="justify-content:space-between"><button class="btn ghost sm" data-act="tourEnd">${t("tour_exit")}</button><div class="row" style="gap:6px"><button class="btn ghost sm" data-act="tourPrev" ${TOUR.i?"":"disabled"}>${t("back")}</button><button class="btn aqua sm" data-act="tourNext">${TOUR.i<TOUR.steps.length-1?t("next"):t("finish")}</button></div></div>`}
function tourEnd(done){clearTimeout(TOUR.timer);TOUR.on=false;$("tourcard").hidden=true;document.querySelectorAll(".spot").forEach(e=>e.classList.remove("spot"));if(done)toast(t("tour_done"));S.tourSeen=true;save()}

/* ================= Yahla service: order clay pots, potter studio, roles ================= */
const FEE=0.05,DELIVERY=30,OSTEPS=["placed","accepted","made","delivered","installed"];
const SIZES={S:{cap:6},M:{cap:10},L:{cap:14}};
function makePotters(){return [
 {id:"P1",name:{en:"Sample: Al Ain clay workshop",ar:"نموذج: ورشة فخار العين"},loc:{en:"Al Ain",ar:"العين"},user:"alain.clay",days:7,products:{S:{price:25,stock:40},M:{price:40,stock:30},L:{price:60,stock:12}}},
 {id:"P2",name:{en:"Sample: Heritage pottery class",ar:"نموذج: صف الفخار التراثي"},loc:{en:"Madinat Zayed",ar:"مدينة زايد"},user:"heritage.pots",days:10,products:{S:{price:22,stock:15},M:{price:38,stock:8},L:{price:58,stock:0}}}]}
function demoOrders(){const o=(id,farm,potter,items,status,ago)=>{const created=addDays(TODAY,-ago);const hist=[];OSTEPS.slice(0,OSTEPS.indexOf(status)+1).forEach((s,i)=>hist.push({s,d:addDays(created,Math.min(ago,i*2))}));return{id,farm,potter,items,status,created,loc:"Liwa",hist,demo:true}};
 return [o("O-1001","F1","P1",[{size:"L",qty:6,price:60}],"installed",44),o("O-1002","F2","P2",[{size:"M",qty:4,price:38}],"made",3),o("O-1003","F3","P1",[{size:"S",qty:2,price:25},{size:"M",qty:1,price:40}],"placed",0)]}
if(!S.potters)S.potters=makePotters();
if(!S.data.orders)S.data.orders=[];
if(!S.demoData.orders)S.demoData.orders=demoOrders();
if(!S.role)S.role="farmer";
if(S.dv!==2){S.demoData=makeDemo();S.demoData.orders=demoOrders();S.potters=makePotters();S.dv=2;save()}
const potter=id=>S.potters.find(p=>p.id===id)||S.potters[0];
const oSub=o=>o.items.reduce((a,i)=>a+i.qty*i.price,0);
const oTotal=o=>oSub(o)+DELIVERY;
const oPots=o=>o.items.reduce((a,i)=>a+i.qty,0);
const sizeName=k=>f(t("sz_"+k),{c:num(SIZES[k].cap)});
const oFarm=o=>o.newFarm||farmName(o.farm);
function tracker(o){const i=OSTEPS.indexOf(o.status);if(o.status==="cancelled")return `<span class="chip r">${t("os_cancelled")}</span>`;
 return `<ol class="track">${OSTEPS.map((s,k)=>{const h=o.hist.find(x=>x.s===s);return `<li class="${k<i?"done":k===i?"cur":""}"><span class="tdot">${k<=i?ic.check:num(k+1)}</span><b>${t("os_"+s)}</b><small>${h?fdate(h.d):k===i+1&&s==="delivered"?f(t("os_eta"),{d:fdate(addDays(o.created,potter(o.potter).days))}):""}</small></li>`}).join("")}</ol>`}

/* role bar */
function roleBar(){return `<div class="wrap rb"><span>${t("role_q")}</span><div class="seg" role="group" aria-label="${t("role_q")}"><button data-role="farmer" aria-pressed="${S.role==="farmer"}">${ic.tree} ${t("role_f")}</button><button data-role="potter" aria-pressed="${S.role==="potter"}">${ic.pot} ${t("role_p")}</button></div><span class="note">${t(S.role==="potter"?"role_p_n":"role_f_n")}</span></div>`}

/* shop */
const REGIONS=[["Liwa","ليوا",1],["Mezaira'a","مزيرعة",1],["Madinat Zayed","مدينة زايد",1],["Ghayathi","غياثي",1],["Ruwais","الرويس",1],["Sila","السلع",1],["Abu Dhabi city","مدينة أبوظبي",0],["Al Ain","العين",0],["Dubai","دبي",0],["Sharjah","الشارقة",0],["Ajman","عجمان",0],["Umm Al Quwain","أم القيوين",0],["Ras Al Khaimah","رأس الخيمة",0],["Fujairah","الفجيرة",0]];
const regionName=v=>{const r=REGIONS.find(x=>x[0]===v);return r?Lx({en:r[0],ar:r[1]}):(v||"")};
let SHOP={farm:"",newName:"",loc:"",potter:"P1",qty:{S:0,M:0,L:0},note:""};
function shopRead(fm){const u=new FormData(fm);SHOP.farm=u.get("farm")||"";SHOP.newName=(u.get("newName")||"").trim();SHOP.loc=u.get("loc")||"";SHOP.note=(u.get("note")||"").trim();for(const k of ["S","M","L"])SHOP.qty[k]=Math.max(0,Math.floor(+u.get("q"+k)||0))}
function shopSum(){const p=potter(SHOP.potter);let sub=0,n=0;for(const k of ["S","M","L"]){const q=SHOP.qty[k]||0;sub+=q*p.products[k].price;n+=q}
 return `<div class="sumrow"><span>${f(t("sh_pots"),{n:num(n)})}</span><b>AED ${num(sub)}</b></div><div class="sumrow"><span>${t("sh_del")}</span><b>AED ${num(n?DELIVERY:0)}</b></div><div class="sumrow tot"><span>${t("sh_total")}</span><b>AED ${num(n?sub+DELIVERY:0)}</b></div>
 <p class="note">${f(t("sh_split"),{p:num(sub*(1-FEE),0),y:num(sub*FEE,0)})}</p><p class="note">${f(t("sh_eta"),{d:num(p.days)})}</p>`}
function vShop(){const d=D(),P=potter(SHOP.potter);if(!SHOP.farm&&d.farms[0])SHOP.farm=d.farms[0].id;
 return `<div class="wrap ph"><div class="row" style="justify-content:space-between"><h1>${t("n_shop")}</h1><div class="row">${demoChip()}<a class="btn ghost" href="#orders">${f(t("my_orders_n"),{n:num(D().orders.filter(o=>!["installed","cancelled"].includes(o.status)).length)})}</a></div></div><p class="simban">${ic.info}<span>${t("sh_p")}</span></p></div>
 <div class="wrap shopg" style="padding-top:14px;padding-bottom:30px"><form class="form" id="shopForm" novalidate>
  <div class="card pad form"><h2 class="ct" style="margin:0">${num(1)}. ${t("sh_s1")}</h2>
   <div class="fr"><label class="f">${t("h_farm")}<select class="inp" name="farm">${d.farms.map(x=>`<option value="${x.id}" ${SHOP.farm===x.id?"selected":""}>${esc(Lx(x.name))}</option>`).join("")}<option value="__new" ${SHOP.farm==="__new"||!d.farms.length?"selected":""}>${t("sh_newfarm")}</option></select></label>
   <label class="f">${t("sh_loc")}<select class="inp" name="loc" required><option value="" ${SHOP.loc?"":"selected"} disabled>${t("sh_loc_ph")}</option>${[1,0].map(g=>`<optgroup label="${t(g?"sh_loc_g1":"sh_loc_g2")}">${REGIONS.filter(r=>r[2]===g).map(r=>`<option value="${esc(r[0])}" ${SHOP.loc===r[0]?"selected":""}>${esc(Lx({en:r[0],ar:r[1]}))}</option>`).join("")}</optgroup>`).join("")}</select></label></div>
   ${SHOP.farm==="__new"||!d.farms.length?`<label class="f">${t("sf_name")}<input class="inp" name="newName" maxlength="40" value="${esc(SHOP.newName)}" placeholder="${t("sf_name_ph")}"></label>`:""}</div>
  <div class="card pad form"><h2 class="ct" style="margin:0">${num(2)}. ${t("sh_s2")}</h2><div class="potters">${S.potters.map(p=>`<label class="pcard ${SHOP.potter===p.id?"on":""}"><input type="radio" name="potter" value="${p.id}" ${SHOP.potter===p.id?"checked":""}><span class="pav">${ic.pot}</span><span><b>${esc(Lx(p.name))}</b><small>${ic.map} ${esc(Lx(p.loc))} · ${f(t("sh_days"),{d:num(p.days)})}</small></span></label>`).join("")}</div><p class="note">${t("sh_sample")}</p></div>
  <div class="card pad form"><h2 class="ct" style="margin:0">${num(3)}. ${t("sh_s3")}</h2>${SHOP.hint?`<p class="tip" style="margin:0">${ic.info.replace('width="20" height="20"','width="18" height="18"')} <span>${SHOP.hint}</span></p>`:""}
   <div class="prods">${["S","M","L"].map(k=>{const pr=P.products[k],out=pr.stock<=0;return `<div class="prod ${out?"out":""}">${potSVG(70,48,"g")}<div><b>${sizeName(k)}</b><small>AED ${num(pr.price)} · ${out?`<span class="chip r">${t("sold_out")}</span>`:pr.stock<10?`<span class="chip a">${f(t("left_n"),{n:num(pr.stock)})}</span>`:f(t("in_stock"),{n:num(pr.stock)})}</small><small class="note">${t("sz_"+k+"_for")}</small></div><input class="inp qty" type="number" name="q${k}" min="0" max="${pr.stock}" value="${Math.min(SHOP.qty[k]||0,pr.stock)}" ${out?"disabled":""} inputmode="numeric" aria-label="${sizeName(k)}"></div>`}).join("")}</div>
   <label class="f">${t("sh_note")}<input class="inp" name="note" maxlength="120" value="${esc(SHOP.note)}" placeholder="${t("sh_note_ph")}"></label></div>
 </form><aside class="card pad sumc"><h2 class="ct" style="margin:0">${t("sh_sum")}</h2><div id="shopSum">${shopSum()}</div><p class="err" id="shopErr" role="alert"></p><button class="btn big" data-oact="checkout" style="width:100%">${t("sh_go")}</button><p class="note">${t("sh_mulch")}</p></aside></div>`}
function shopCheck(){const d=D(),P=potter(SHOP.potter),n=["S","M","L"].reduce((a,k)=>a+(SHOP.qty[k]||0),0);
 if(SHOP.farm==="__new"||!d.farms.length){if(!SHOP.newName)return "sh_err_farm"}
 if(!SHOP.loc)return "sh_err_loc";
 if(!n)return "sh_err_qty";for(const k of ["S","M","L"])if((SHOP.qty[k]||0)>P.products[k].stock)return "sh_err_stock";return ""}
function checkout(){const fm=$("shopForm");if(fm)shopRead(fm);const e=shopCheck();if(e){$("shopErr").textContent=t(e);return}$("shopErr").textContent="";
 const P=potter(SHOP.potter);let sub=0;const items=[];for(const k of ["S","M","L"])if(SHOP.qty[k]){items.push({size:k,qty:SHOP.qty[k],price:P.products[k].price});sub+=SHOP.qty[k]*P.products[k].price}
 modal(`<h2 style="font-size:22px">${t("pay_h")}</h2><div class="paybox"><span class="cardart">${I('<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',28)}</span><div><b>AED ${num(sub+DELIVERY)}</b><small>${f(t("pay_to"),{p:Lx(P.name)})}</small><small>${f(t("pay_del"),{r:esc(regionName(SHOP.loc)),a:num(DELIVERY)})}</small></div></div>
 ${AI_URL&&online()?`<p class="mut">${t("pay_safe")}</p><p class="note paytest">${t("pay_test")}</p><div class="row" style="justify-content:center"><button class="btn big" data-oact="stripe">${ic.check} ${f(t("pay_stripe"),{a:num(sub+DELIVERY)})}</button><button class="btn ghost" data-act="close">${t("cancel")}</button></div><p style="text-align:center;margin-top:10px"><button class="lnk" data-oact="pay">${t("pay_demo_b")}</button></p>`:`<p class="mut">${t("pay_demo")}</p><div class="row" style="justify-content:center"><button class="btn big" data-oact="pay">${ic.check} ${f(t("pay_b"),{a:num(sub+DELIVERY)})}</button><button class="btn ghost" data-act="close">${t("cancel")}</button></div>`}`);CHK={items,sub}}
/* Stripe test-mode card payment (same Cloudflare worker as Liwa Box); the order is only placed after Stripe confirms payment */
function payStripe(b){if(!CHK||!AI_URL)return;const P=potter(SHOP.potter),lines=[];
 CHK.items.forEach(it=>{let q=it.qty;while(q>0){const n=Math.min(20,q);lines.push({name:"Yahla clay pot: "+f(T_EN("sz_"+it.size),{c:SIZES[it.size].cap})+" ("+(P.name.en||Lx(P.name))+")",aed:it.price,q:n});q-=n}});
 lines.push({name:"Delivery to "+(SHOP.loc||"Al Dhafra"),aed:DELIVERY,q:1});
 b.disabled=true;b.innerHTML=`<span class="spin"></span> ${t("pay_go")}`;
 S.payPending={shop:JSON.parse(JSON.stringify(SHOP)),chk:CHK,demo:!!S.demo,at:Date.now()};save();
 fetch(AI_URL+"/pay/session",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({lines,returnUrl:location.href.split("#")[0].split("?")[0],order:"YH-pending"})})
  .then(r=>r.json()).then(j=>{if(j&&j.url){location.href=j.url}else throw new Error(j&&j.error||"no_url")})
  .catch(()=>{S.payPending=null;save();b.disabled=false;b.innerHTML=`${ic.check} ${f(t("pay_stripe"),{a:num(CHK.sub+DELIVERY)})}`;toast(t("pay_fail"))})}
function T_EN(k){return (window.YT&&window.YT.en&&window.YT.en[k])||t(k)}
function payReturn(){const q=new URLSearchParams(location.search),sid=q.get("paid"),cancel=q.get("paycancel");if(!sid&&!cancel)return;
 const pp=S.payPending;history.replaceState(null,"",location.pathname+(cancel?"#shop":"#orders"));
 if(pp){S.demo=pp.demo;Object.assign(SHOP,pp.shop)}
 if(cancel||!sid){S.payPending=null;save();setTimeout(()=>toast(t("pay_cancel")),400);return}
 if(!pp||!AI_URL){return}
 fetch(AI_URL+"/pay/check",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:sid})}).then(r=>r.json()).then(j=>{
  if(!j||!j.paid){S.payPending=null;save();toast(t("pay_notpaid"));return}
  if(D().orders.some(o=>o.paid&&o.paid.ref===sid)){S.payPending=null;save();return}
  CHK=pp.chk;S.payPending=null;placeOrder();const o=D().orders[0];if(o){o.paid={via:"stripe",ref:sid,amount:j.amount};save();route(true)}
 }).catch(()=>toast(t("pay_checkfail")))}
let CHK=null;
function placeOrder(){const X=D(),P=potter(SHOP.potter);if(!CHK)return;let farm=SHOP.farm,newFarm="";
 if(farm==="__new"||!X.farms.length){const fid=uid("F");X.farms.push({id:fid,name:{en:SHOP.newName,ar:SHOP.newName},loc:{en:SHOP.loc,ar:SHOP.loc},joined:TODAY,trad:PLAN.out&&PLAN.name===SHOP.newName?PLAN.trad:20,mulchKg:0});farm=fid}
 for(const it of CHK.items)P.products[it.size].stock-=it.qty;
 const o={id:"O-"+(1001+X.orders.length+(S.demo?0:500)),farm,potter:P.id,items:CHK.items,status:"placed",created:TODAY,loc:SHOP.loc,note:SHOP.note,hist:[{s:"placed",d:TODAY}]};
 X.orders.unshift(o);SHOP.qty={S:0,M:0,L:0};SHOP.hint="";SHOP.farm=farm;CHK=null;save();closeModal();location.hash="#orders";toast(f(t("ord_placed"),{id:o.id}))}

/* farmer orders */
function vOrders(){const X=D(),os=X.orders;return `<div class="wrap ph"><div class="row" style="justify-content:space-between"><h1>${t("n_orders")}</h1><div class="row">${demoChip()}<a class="btn" href="#shop">${ic.plus} ${t("n_shop")}</a></div></div><p>${t("or_p")}</p></div>
 <div class="wrap olist" style="padding-top:14px;padding-bottom:30px;display:grid;gap:16px">${os.length?os.map(o=>{const P=potter(o.potter);return `<article class="card pad ocard"><div class="ohd"><div><span class="eyebrow">${esc(o.id)} · ${fdate(o.created,{day:"numeric",month:"short",year:"numeric"})}</span><h3>${o.items.map(i=>`${num(i.qty)} × ${sizeName(i.size)}`).join(" + ")}</h3><span class="note">${esc(oFarm(o))} · ${esc(Lx(P.name))}</span></div><div class="ott"><b>AED ${num(oTotal(o))}</b><small>${f(t("or_incl"),{d:num(DELIVERY)})}</small>${o.paid?`<span class="chip g">${t("pay_badge")}</span>`:""}</div></div>
  ${tracker(o)}
  <div class="row oact">${o.status==="delivered"?`<button class="btn big fillb" data-oact="install" data-id="${o.id}">${ic.check} ${f(t("or_install"),{n:num(oPots(o))})}</button>`:""}${o.status==="placed"?`<button class="btn ghost danger" data-oact="cancel" data-id="${o.id}">${t("or_cancel")}</button>`:""}${o.status==="installed"?`<a class="btn ghost" href="#pots">${t("or_view")}</a>`:""}
  ${["placed","accepted","made"].includes(o.status)?`<span class="note">${t("or_wait")}</span><button class="lnk" data-role="potter">${t("or_switch")}</button>`:""}
  <a class="btn wa sm" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(f(t("or_wa"),{id:o.id,f:oFarm(o)}))}">${ic.wa} ${t("or_msg")}</a></div></article>`}).join(""):emptyBox(t("or_empty"),`<a class="btn" href="#shop">${ic.plus} ${t("n_shop")}</a>`)}</div>`}
function installForm(id){const o=D().orders.find(x=>x.id===id);if(!o)return;modal(`<h2 style="font-size:22px">${f(t("or_install"),{n:num(oPots(o))})}</h2><p class="mut">${f(t("in_p"),{f:oFarm(o)})}</p><form class="form" id="installForm" data-id="${id}" novalidate>
 <div class="fr"><label class="f">${t("sf_type")}<select class="inp" name="type">${["palm","ghaf","sidr","veg","other"].map(x=>`<option value="${x}">${t("ty_"+x)}</option>`).join("")}</select></label><label class="f">${t("sf_age")}<input class="inp" type="number" name="age" min="0" max="30" value="1" required></label></div>
 <label class="tog">${t("in_fill")}<input type="checkbox" name="fill" checked></label><p class="err" id="inErr" role="alert"></p><button class="btn big">${ic.check} ${t("in_go")}</button></form>`)}
function doInstall(fm){const id=fm.dataset.id,X=D(),o=X.orders.find(x=>x.id===id),u=new FormData(fm);if(!numOk(u.get("age"),0,30)){fail("inErr","bad_num");return}
 let n=0;for(const it of o.items)for(let q=0;q<it.qty;q++){let ti=X.trees.length+1,tid;do{tid="T-"+String(ti++).padStart(2,"0")}while(X.trees.some(x=>x.id===tid));let pi=X.pots.length+1,pid;do{pid="YH-"+String(pi++).padStart(3,"0")}while(X.pots.some(x=>x.id===pid));
  X.trees.push({id:tid,farm:o.farm,type:u.get("type"),age:+u.get("age")});X.pots.push({id:pid,tree:tid,farm:o.farm,cap:SIZES[it.size].cap,installed:TODAY});if(u.get("fill"))X.refills.push({id:uid("R"),pot:pid,date:TODAY,litres:Math.round(SIZES[it.size].cap*.85*10)/10,check:null});n++}
 o.status="installed";o.hist.push({s:"installed",d:TODAY});save();closeModal();location.hash="#pots";toast(f(t("in_done"),{n:num(n)}))}

/* potter studio */
function vPotter(){if(!S.potterAuth)return `<div class="wrap ph"><h1>${t("n_potter")}</h1><p>${t("pt_p")}</p></div><div class="wrap" style="padding-top:14px;padding-bottom:30px"><form class="card pad form" id="potLogin" novalidate style="max-width:480px"><h2 class="ct" style="margin:0">${t("pt_login")}</h2>
 <label class="f">${t("pt_user")}<input class="inp" name="user" autocomplete="username" required></label><label class="f">${t("pt_pass")}<input class="inp" type="password" name="pass" autocomplete="current-password" required></label><p class="err" id="plErr" role="alert"></p><button class="btn big">${t("pt_in")}</button>
 <div class="tip" style="margin:0">${ic.info}<p>${t("pt_demo")}<br><b>alain.clay</b> / <b>clay</b> · <b>heritage.pots</b> / <b>clay</b></p></div></form></div>`;
 const P=potter(S.potterAuth),os=D().orders.filter(o=>o.potter===P.id&&o.status!=="cancelled"),done=os.filter(o=>["delivered","installed"].includes(o.status)),earn=done.reduce((a,o)=>a+oSub(o)*(1-FEE),0);
 const next={placed:["accepted","pt_accept"],accepted:["made","pt_made"],made:["delivered","pt_deliver"]};
 return `<div class="wrap ph"><div class="row" style="justify-content:space-between"><div><span class="eyebrow">${t("n_potter")}</span><h1>${esc(Lx(P.name))}</h1><p>${ic.map} ${esc(Lx(P.loc))} · ${f(t("sh_days"),{d:num(P.days)})}</p></div><div class="row">${demoChip()}<button class="btn ghost" data-pact="logout">${t("pt_out")}</button></div></div></div>
 <div class="wrap" style="display:grid;gap:18px;padding-top:14px;padding-bottom:30px">
 <div class="kgrid">${kpi(ic.bell,"clay",num(os.filter(o=>o.status==="placed").length),t("pt_new"),"","",t("pt_new_s"))}${kpi(ic.pot,"gold",num(os.filter(o=>["accepted","made"].includes(o.status)).length),t("pt_prog"),"","",t("pt_prog_s"))}${kpi(ic.check,"leaf",num(done.reduce((a,o)=>a+oPots(o),0)),t("pt_deliv"),"","",t("pt_deliv_s"))}${kpi(ic.badge,"aqua","AED "+num(earn),t("pt_earn"),"","",t("pt_earn_s"))}</div>
 <section class="wcard">${wh(t("pt_orders"))}${os.length?`<div class="tbl2 pt" role="table"><div class="tr th"><span>${t("pt_order")}</span><span>${t("h_farm")}</span><span>${t("pt_items")}</span><span>${t("pt_you")}</span><span>${t("db_status")}</span><span></span></div>${os.map(o=>`<div class="tr"><span><b>${esc(o.id)}</b><small>${fdate(o.created)}</small></span><span>${esc(oFarm(o))}<small>${esc(o.loc)}</small></span><span>${o.items.map(i=>`${num(i.qty)} × ${t("szs_"+i.size)}`).join(", ")}${o.note?`<small>“${esc(o.note)}”</small>`:""}</span><span>AED ${num(oSub(o)*(1-FEE))}</span><span><span class="chip ${o.status==="placed"?"r":o.status==="installed"||o.status==="delivered"?"g":"a"}">${t("os_"+o.status)}</span></span><span class="ta">${next[o.status]?`<button class="btn sm" data-pact="adv" data-id="${o.id}">${t(next[o.status][1])}</button>`:"–"}</span></div>`).join("")}</div>`:`<p class="mut">${t("pt_none")}</p>`}</section>
 <section class="wcard">${wh(t("pt_prods"))}<form id="prodForm" class="form" novalidate><div class="tbl2 pp" role="table"><div class="tr th"><span>${t("pt_size")}</span><span>${t("pt_price")}</span><span>${t("pt_stock")}</span><span>${t("pt_keep")}</span></div>${["S","M","L"].map(k=>`<div class="tr"><span><b>${sizeName(k)}</b></span><span><input class="inp" type="number" name="p${k}" min="1" max="1000" value="${P.products[k].price}" aria-label="${t("pt_price")}"></span><span><input class="inp" type="number" name="s${k}" min="0" max="9999" value="${P.products[k].stock}" aria-label="${t("pt_stock")}"></span><span>AED ${num(P.products[k].price*(1-FEE),2)}</span></div>`).join("")}</div><p class="err" id="ppErr" role="alert"></p><div class="row"><button class="btn">${t("save")}</button><span class="note">${t("pt_fee")}</span></div></form></section></div>`}

/* events for the service */
document.addEventListener("click",e=>{const el=e.target.closest("[data-oact],[data-pact],[data-role]");if(!el)return;const d=el.dataset,X=D();
 if(d.role){S.role=d.role;save();if(d.role==="potter")location.hash="#potter";else if(cur()==="potter")location.hash="#home";else route(true);return}
 if(d.oact==="checkout"){checkout();return}
 if(d.oact==="stripe"){payStripe(el);return}
 if(d.oact==="pay"){const b=el;b.disabled=true;b.innerHTML=`<span class="spin"></span> ${t("pay_wait")}`;setTimeout(placeOrder,900);return}
 if(d.oact==="cancel"){const o=X.orders.find(x=>x.id===d.id);if(o&&o.status==="placed"){o.status="cancelled";const P=potter(o.potter);o.items.forEach(i=>P.products[i.size].stock+=i.qty);save();route(true);toast(t("or_cancelled"))}return}
 if(d.oact==="install"){installForm(d.id);return}
 if(d.pact==="logout"){S.potterAuth=null;save();route(true);return}
 if(d.pact==="adv"){const o=X.orders.find(x=>x.id===d.id),nx={placed:"accepted",accepted:"made",made:"delivered"}[o?.status];if(nx){o.status=nx;o.hist.push({s:nx,d:TODAY});save();route(true);toast(f(t("pt_moved"),{id:o.id,s:t("os_"+nx)}))}return}
});
document.addEventListener("submit",e=>{const fm=e.target;if(!["shopForm","potLogin","prodForm","installForm"].includes(fm.id))return;e.preventDefault();const u=Object.fromEntries(new FormData(fm));
 if(fm.id==="shopForm"){checkout();return}
 if(fm.id==="installForm"){doInstall(fm);return}
 if(fm.id==="potLogin"){const P=S.potters.find(p=>p.user===u.user.trim().toLowerCase());if(!P||u.pass!=="clay"){fail("plErr","pt_bad");return}S.potterAuth=P.id;S.role="potter";save();route();toast(f(t("pt_hi"),{n:Lx(P.name)}));return}
 if(fm.id==="prodForm"){const P=potter(S.potterAuth);for(const k of ["S","M","L"])if(!numOk(u["p"+k],1,1000)||!numOk(u["s"+k],0,9999)){fail("ppErr","bad_num");return}for(const k of ["S","M","L"]){P.products[k].price=Math.round(+u["p"+k]);P.products[k].stock=Math.floor(+u["s"+k])}save();route(true);toast(t("saved"));return}
});
document.addEventListener("input",e=>{const fm=e.target.closest("#shopForm");if(!fm)return;shopRead(fm);const s=$("shopSum");if(s)s.innerHTML=shopSum()});
document.addEventListener("change",e=>{const fm=e.target.closest("#shopForm");if(!fm)return;shopRead(fm);if(e.target.name==="potter"){SHOP.potter=e.target.value;route(true)}else if(e.target.name==="farm"){route(true)}});
function ordersWidget(){const os=D().orders.filter(o=>o.status!=="cancelled").slice(0,4);return `<section class="wcard" id="ordw">${wh(t("n_orders"),"#orders",t("see_all"))}${os.length?`<ul class="feed">${os.map(o=>`<li><span class="fi fi-${o.status==="delivered"?"pot":o.status==="installed"?"leaf":"gold"}">${ic.pot}</span><div><b>${esc(o.id)} · ${num(oPots(o))} ${t("pots_w")} · ${esc(oFarm(o))}</b><small>${t("os_"+o.status)} · ${esc(Lx(potter(o.potter).name))}</small></div></li>`).join("")}</ul>`:`<p class="mut">${t("or_empty")}</p>`}<a class="btn sm" href="#shop" style="justify-self:start">${ic.plus} ${t("n_shop")}</a></section>`}

/* ================= Plant check (signs + records; the photo is kept, not analysed) ================= */
const SIGNS=["yellow","tips","crust","wilt","wet","spots"];
let PCK={tree:"",signs:[],note:"",photo:"",res:null,ai:"",busy:false};
function plantRules(signs,s){const out=[];const has=k=>signs.includes(k),low=s&&s.last&&s.pct<25,high=s&&s.last&&s.pct>70;
 if(has("tips")||has("crust"))out.push("salt");
 if(has("wilt")||low||(has("yellow")&&!has("wet")&&!high))out.push("thirst");
 if(has("wet")||(has("yellow")&&high))out.push("water");
 if(has("spots"))out.push("pest");
 if(!out.length)out.push("ok");return [...new Set(out)]}
function vPlant(){const d=D(),s=PCK.tree?allStates().find(x=>x.tr.id===PCK.tree):null,hist=(d.plantChecks||[]).slice(0,6);
 return `<div class="wrap ph"><h1>${t("n_plant")}</h1><p>${t("pk_p")}</p></div>
 <div class="wrap shopg" style="padding-top:14px;padding-bottom:30px"><form class="card pad form" id="plantForm" novalidate>
  <div class="fr"><label class="f">${t("h_tree")}<select class="inp" name="tree"><option value="">${t("pk_any")}</option>${d.trees.map(x=>`<option value="${x.id}" ${PCK.tree===x.id?"selected":""}>${esc(x.id)} · ${t("ty_"+x.type)} · ${esc(farmName(x.farm))}</option>`).join("")}</select></label>
  <label class="f">${t("pk_photo")}<small>${t("pk_photo_s")}</small><input class="inp" type="file" name="photo" accept="image/*" capture="environment"></label></div>
  ${PCK.photo?`<img class="pkimg" src="${PCK.photo}" alt="${t("pk_photo")}">`:""}
  <fieldset class="signs"><legend>${t("pk_signs")}</legend>${SIGNS.map(k=>`<label class="sg"><input type="checkbox" name="sign" value="${k}" ${PCK.signs.includes(k)?"checked":""}><span>${t("sg_"+k)}</span></label>`).join("")}</fieldset>
  <label class="f">${t("pk_note")}<input class="inp" name="note" maxlength="200" dir="auto" value="${esc(PCK.note)}" placeholder="${t("pk_note_ph")}"></label>
  <p class="err" id="pkErr" role="alert"></p><button class="btn big">${ic.leaf} ${t("pk_go")}</button>
  <p class="note">${t("pk_honest")}</p></form>
 <aside class="card pad sumc" id="pkRes">${PCK.res?pkResult(s):`<h2 class="ct" style="margin:0">${t("pk_res")}</h2><p class="mut">${t("pk_res_e")}</p>`}</aside></div>
 ${hist.length?`<div class="wrap" style="padding-bottom:30px"><section class="wcard">${wh(t("pk_hist"))}<div class="pkh">${hist.map(h=>`<div class="pkhi">${h.photo?`<img src="${h.photo}" alt="">`:`<span class="k2c leaf">${ic.leaf}</span>`}<div><b>${esc(h.tree||t("pk_any"))} · ${t("pr_"+h.res[0])}</b><small>${fdate(h.date)}</small></div></div>`).join("")}</div></section></div>`:""}`}
function pkResult(s){const r=PCK.res;return `<h2 class="ct" style="margin:0">${t("pk_res")}</h2>${r.map((k,i)=>`<div class="pkr ${k}"><b>${t("pr_"+k)}</b><p>${t("pr_"+k+"_p")}</p></div>`).join("")}
 ${s?`<p class="note">${s.last?f(t("pk_pot"),{p:s.p.id,pct:num(s.pct),m:s.measured?t("k_m"):t("pk_est")}):t("why_nolog")}</p>`:""}
 <div class="pkai">${PCK.busy?`<span class="typing"><i></i><i></i><i></i></span>`:PCK.ai?`<b>${t("pk_ai")}</b><p>${esc(PCK.ai)}</p>`:""}</div>
 ${r.includes("pest")||r.includes("salt")?`<p class="note">${t("pk_expert")}</p>`:""}`}
function shrink(file){return new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const W=320,sc=Math.min(1,W/im.width),c=document.createElement("canvas");c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);c.getContext("2d").drawImage(im,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",.7))};im.onerror=rej;im.src=fr.result};fr.onerror=rej;fr.readAsDataURL(file)})}
async function runPlant(fm){const u=new FormData(fm);PCK.tree=u.get("tree")||"";PCK.signs=u.getAll("sign");PCK.note=(u.get("note")||"").trim();
 if(!PCK.signs.length&&!PCK.note){fail("pkErr","pk_err");return}
 const s=PCK.tree?allStates().find(x=>x.tr.id===PCK.tree):null;PCK.res=plantRules(PCK.signs,s);PCK.ai="";
 const X=D();if(!X.plantChecks)X.plantChecks=[];X.plantChecks.unshift({id:uid("PC"),date:TODAY,tree:PCK.tree,photo:PCK.photo,signs:PCK.signs,res:PCK.res});X.plantChecks=X.plantChecks.slice(0,10);save();
 if(AI_URL&&online()){PCK.busy=true;route(true);try{const desc=`Tree: ${s?s.tr.type+", age "+s.tr.age+", pot about "+s.pct+"% full ("+(s.measured?"checked":"estimate")+")":"not given"}. Signs ticked: ${PCK.signs.join(", ")||"none"}. Farmer note: ${PCK.note||"none"}. Rule check result: ${PCK.res.join(", ")}.`;
  const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),20000);
  const r=await fetch(AI_URL+"/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({messages:[{role:"system",content:`You are Yahla's plant check for young trees watered by buried clay pots in Liwa, UAE (hot, sandy, sometimes salty soil). Reply in ${S.lang==="ar"?"Arabic":"English"} with ONE short practical tip (2-3 simple sentences) for the farmer, based only on the signs below. You cannot see any photo. Do not diagnose diseases; suggest an expert if pests or spots are reported.`},{role:"user",content:desc}],max_tokens:180,smart:S.lang==="ar"}),signal:ctl.signal});clearTimeout(to);const j=await r.json();PCK.ai=(j.text||"").trim()}catch(e){PCK.ai=""}PCK.busy=false}
 route(true)}
document.addEventListener("submit",e=>{if(e.target.id!=="plantForm")return;e.preventDefault();runPlant(e.target)});
document.addEventListener("change",async e=>{if(e.target.name==="photo"&&e.target.closest("#plantForm")){const fm=e.target.closest("#plantForm"),u=new FormData(fm);PCK.tree=u.get("tree")||"";PCK.signs=u.getAll("sign");PCK.note=(u.get("note")||"").trim();const fl=e.target.files[0];if(!fl)return;try{PCK.photo=await shrink(fl);route(true)}catch(x){toast(t("pk_photo_err"))}}});
/* refill visits: daily watering vs logged refills */
function visits(farmId,days){const d=D(),farms=farmId?d.farms.filter(x=>x.id===farmId):d.farms;let trad=0,yah=0;
 for(const fm of farms){const fp=d.pots.filter(p=>p.farm===fm.id);if(!fp.length)continue;const span=Math.max(1,Math.min(days,daysBetween(fp.map(p=>p.installed).sort()[0],TODAY)));const from=addDays(TODAY,-span);
  trad+=new Set(fp.map(p=>p.tree)).size*span;yah+=d.refills.filter(r=>fp.some(p=>p.id===r.pot)&&r.date>from&&r.date<=TODAY).length}
 return{trad,yah,saved:Math.max(0,trad-yah),pct:trad?Math.round((trad-yah)/trad*100):0}}

/* ================= Master upgrade: landing, evidence, community, readiness ================= */
const FARM_TABS=["farm","refill","pots","plant","shop","orders"];
const evChip=()=>S.demo?`<span class="chip d">${t("ev_demo")}</span>`:`<span class="chip m">${t("k_m")}</span>`;
function farmTabs(){const r=cur();return `<nav class="ftabs wrap" aria-label="${t("n_farm")}">${[["farm","ft_over"],["refill","n_refill"],["pots","n_pots"],["plant","n_plant"],["shop","ft_orders"]].map(([k,l])=>`<a href="#${k}" ${r===k||(k==="shop"&&r==="orders")?'aria-current="page"':""}>${t(l)}</a>`).join("")}</nav>`}
/* trial comparison: only when each condition has 3+ observations over the same dates */
function condCompare(){const tr=D().trial,res={};for(const c of CONDS){const r=tr.filter(x=>x.cond===c);res[c]={n:r.length,avg:r.length?r.reduce((a,x)=>a+(+x.added||0),0)/r.length:0,tot:r.reduce((a,x)=>a+(+x.added||0),0),rem:r.filter(x=>x.remain!=null).length?r.filter(x=>x.remain!=null).reduce((a,x)=>a+x.remain,0)/r.filter(x=>x.remain!=null).length:null,from:r.map(x=>x.date).sort()[0],to:r.map(x=>x.date).sort().pop()}}
 const dates=c=>new Set(tr.filter(x=>x.cond===c).map(x=>x.date));const common=[...dates("A")].filter(d=>dates("B").has(d)&&dates("C").has(d));
 const ok=common.length>=3&&res.A.avg>0;return{res,ok,days:common.length,pct:c=>ok?Math.round((1-res[c].avg/res.A.avg)*100):null}}
function vLanding(){const d=D(),cc=condCompare(),meas=d.measures.length+d.trial.length;
 return `<div class="wrap land">
 <section class="lhero"><div class="lcopy"><span class="lbrand">YAHLA <span>|</span> يحلة</span><h1>${t("h_h")}</h1><p>${t("ln_intro")}</p>
  <div class="lbtns"><button class="btn demo60" data-act="tour"><span class="pl">${ic.play}</span><span><b>${t("tour_b")}</b><small>${t("ln_tour_s")}</small></span></button><div class="row"><a class="btn gold big" href="#learn">${t("ln_b1")}</a><a class="btn glass big" href="#impact">${t("ln_b2")}</a></div></div></div><div class="h4art lphoto">${aiImg("hero.jpg",t("scene_alt"))}</div></section>
 <section class="lsteps"><ol class="steps3">${[["ls1",stepArt(1),"clay"],["ls2",stepArt(2),"gold"],["ls3",stepArt(3),"aqua"]].map(([k,a,c],i)=>`<li class="st3 ${c}"><div class="st3a">${a}<span class="st3n">${num(i+1)}</span></div><h3>${t(k)}</h3><p>${t(k+"_p")}</p></li>`).join("")}</ol></section>
 ${whoBlock()}
 <section class="lprev"><div class="whd"><h2>${t("ln_prev")}</h2>${evChip()}</div>
  <div class="lgrid">${[[ic.drop,"aqua",num(meas),t("ln_p1")],[ic.tree,"leaf",num(d.pots.length),t("ln_p2")],[ic.flask,"gold",cc.ok?f(t("ln_p3v"),{p:num(cc.pct("C"))})+(S.demo?" "+t("sim_tag"):""):f(t("ln_p3d"),{n:num(cc.days)}),t("ln_p3")],[ic.leaf,"clay",num(d.farms.reduce((a,x)=>a+(x.mulchKg||0),0))+" "+t("u_kg"),t("ln_p4")]].map(([i,c,b,l])=>`<div class="lp"><span class="k2c ${c}">${i}</span><b>${b}</b><span>${l}</span></div>`).join("")}</div>
  ${S.demo?`<p class="simban">${ic.info}<span>${t("ln_demo")}</span></p>`:""}<div class="row" style="justify-content:space-between"><span class="note">${S.demo?"":t("ln_real")}</span><a class="btn" href="#farm">${t("ln_b3")}</a></div></section>
 <a class="stlink" href="#story"><span class="stlink-eb">${Lx(ST.eyebrow)}${S.lang==="ar"?"":" · قصتنا"}</span><b>${Lx(ST.h)}</b><span class="stlink-go">${t("n_story")} →</span><span class="sadu" aria-hidden="true"></span></a></div>`}
function impactTop(){const cc=condCompare(),r=cc.res,mx=Math.max(...CONDS.map(c=>r[c].avg),.01);
 return `<section class="wcard"><div class="whd"><h2>${t("wp_h")}</h2>${evChip()}</div><p class="note">${t("wp_p")}</p>${S.demo?`<p class="simban">${ic.info}<span>${t("wp_sim")}</span></p>`:""}
 <div class="wpgrid">${["A","B","C"].map(c=>`<div class="wpc" style="--c:${CCOL[c]}"><span class="tagc" style="background:${CCOL[c]}">${c}</span><b>${t("c_"+c)}</b><div class="wpb"><i style="height:${r[c].avg/mx*100}%"></i></div><strong>${num(r[c].avg,2)} ${t("u_lday")}</strong><small>${f(t("wp_n"),{n:num(r[c].n),t:num(r[c].tot,1)})}</small>${r[c].rem!=null&&c!=="A"?`<small>${f(t("wp_rem"),{l:num(r[c].rem,2)})}</small>`:""}${c!=="A"?`<em>${cc.ok?f(t("wp_less"),{p:num(cc.pct(c))})+(S.demo?" "+t("sim_tag"):""):t("wp_wait")}</em>`:`<em>${t("wp_base")}</em>`}</div>`).join("")}</div>
 <p class="note">${cc.ok?f(t("wp_period"),{d:num(cc.days),a:fdate(r.A.from),b:fdate(r.A.to)}):f(t("wp_need"),{d:num(cc.days)})} ${t("wp_salt")}</p>
 <details class="meth"><summary>${t("mt_h")}</summary><ul>${["mt1","mt2","mt3","mt4","mt5"].map(k=>`<li>${t(k)}</li>`).join("")}</ul></details>
 <div class="row"><a class="btn" href="#report">${ic.down} ${t("rp_b")}</a><span class="note">${t("rp_n")}</span></div></section>`}
function vReport(){const d=D(),cc=condCompare(),im=impact(null,9999),v=visits(null,9999),r=cc.res;
 return `<div class="wrap ph noprint"><div class="row" style="justify-content:space-between"><h1>${t("rp_h")}</h1><div class="row"><button class="btn" data-act="print">${ic.print} ${t("rp_print")}</button><a class="btn ghost" href="#impact">${t("back")}</a></div></div><p>${t("rp_p")}</p></div>
 <div class="wrap printarea"><article class="report"><header><span class="lbrand dark">YAHLA <span>|</span> يحلة</span><h2>${t("rp_title")}</h2><p>${fdate(TODAY,{day:"numeric",month:"long",year:"numeric"})} · Al Dhafra</p>${S.demo?`<p class="simban">${t("rp_sim")}</p>`:""}</header>
 <h3>1. ${t("rp_s1")}</h3><table class="tbl"><thead><tr><th>${t("tl_cond")}</th><th>${t("rp_obs")}</th><th>${t("rp_tot")}</th><th>${t("rp_avg")}</th><th>${t("rp_vs")}</th></tr></thead><tbody>${CONDS.map(c=>`<tr><td>${c} · ${t("c_"+c)}</td><td>${num(r[c].n)}</td><td>${num(r[c].tot,1)} L</td><td>${num(r[c].avg,2)} L</td><td>${c==="A"?"–":c==="D"?t("rp_sep"):cc.ok?num(cc.pct(c))+"%":t("rp_insuf")}</td></tr>`).join("")}</tbody></table>
 <p>${cc.ok?f(t("wp_period"),{d:num(cc.days),a:fdate(r.A.from),b:fdate(r.A.to)}):f(t("wp_need"),{d:num(cc.days)})}</p>
 <h3>2. ${t("rp_s2")}</h3><table class="tbl"><tbody><tr><th>${t("kp_trees")}</th><td>${num(im.trees)}</td></tr><tr><th>${t("kp_pots")}</th><td>${num(im.pots)}</td></tr><tr><th>${t("kp_est")}</th><td>${L(im.calcSaved)} (${num(im.calcPct)}%) · ${t("k_c")}</td></tr><tr><th>${t("kp_ver")}</th><td>${im.measN?L(im.measSaved)+" ("+num(im.measPct)+"%) · "+t("k_m"):t("im_meas_none")}</td></tr><tr><th>${t("kp_visits")}</th><td>${num(v.saved)} (${num(v.pct)}%) · ${t("k_c")}</td></tr><tr><th>${t("k_p")}</th><td>${L(im.proj)} / ${t("rp_year")}</td></tr></tbody></table>
 <h3>3. ${t("mt_h")}</h3><ul>${["mt1","mt2","mt3","mt4","mt5"].map(k=>`<li>${t(k)}</li>`).join("")}</ul>
 <h3>4. ${t("rp_lim")}</h3><ul>${["lm1","lm2","lm3","lm4"].map(k=>`<li>${t(k)}</li>`).join("")}</ul>
 <h3>5. ${t("rp_rec")}</h3><ul>${["rc1","rc2","rc3"].map(k=>`<li>${t(k)}</li>`).join("")}</ul>
 <p class="note">${t("src_list")}</p></article></div>`}
/* community map: places are plotted by area; demo places are labelled */
const PLACES={"Liwa":[52,78],"Liwa Oasis":[52,78],"Mezaira'a":[57,74],"Madinat Zayed":[62,48],"Ghayathi":[30,40],"Ruwais":[24,22],"Sila":[8,30],"Al Ain":[96,40]};
function vCommunity(){const d=D(),pts=[];d.farms.forEach(fm=>{const p=PLACES[Lx(fm.loc).split(",")[0].trim()]||PLACES[(fm.loc.en||"").split(",").pop().trim()]||PLACES.Liwa;const school=/school|مدرسة/i.test(Lx(fm.name));pts.push({x:p[0],y:p[1],type:school?"school":"farm",name:Lx(fm.name),info:impact(fm.id,9999)})});
 S.potters.forEach(p=>{const q=PLACES[p.loc.en]||PLACES["Madinat Zayed"];pts.push({x:q[0],y:q[1],type:"potter",name:Lx(p.name)})});
 const tr=new Set(d.trial.map(x=>x.cond)).size?[{x:44,y:60,type:"trial",name:t("cm_trial")}]:[];
 const all=[...pts,...tr],col={farm:"#31886C",school:"#2F7EA2",potter:"#C9805C",trial:"#936C2B"};
 const reg=d.trees.length,inst=new Set(d.pots.map(p=>p.tree)).size,mon=new Set(d.refills.filter(r=>daysBetween(r.date,TODAY)<=14).map(r=>d.pots.find(p=>p.id===r.pot)?.tree)).size,ver=new Set(d.measures.map(m=>m.farm)).size;
 return `<div class="wrap ph"><div class="row" style="justify-content:space-between"><h1>${t("n_comm")}</h1>${evChip()}</div><p>${t("cm_p")}</p><p class="simban">${ic.info}<span>${t("cm_disc")}</span></p></div>
 <div class="wrap" style="display:grid;gap:18px;padding-top:14px;padding-bottom:30px">
 <div class="dgrid g21"><section class="wcard"><div class="whd"><h2>${t("cm_map")}</h2><div class="legend">${Object.keys(col).map(k=>`<span><i class="dot" style="background:${col[k]}"></i>${t("cm_"+k)}</span>`).join("")}</div></div>
  <div class="map"><svg viewBox="0 0 100 90" role="img" aria-label="${t("cm_map")}"><defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDE2EB"/><stop offset="1" stop-color="#E7F0F4"/></linearGradient><linearGradient id="land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0E2CA"/><stop offset="1" stop-color="#E3CAA0"/></linearGradient></defs>
  <rect width="100" height="90" fill="url(#sea)"/><path d="M0 26 Q10 20 22 18 Q34 15 46 14 Q60 12 72 8 L100 4 V90 H0z" fill="url(#land)"/><path d="M0 64 Q30 70 50 86 L48 90 H0z" fill="#DDBE8B" opacity=".6"/>
  <path d="M86 4 V90" stroke="#D1A762" stroke-dasharray="1.5 1.5" stroke-width=".4"/><text x="85" y="10" font-size="2.6" fill="#976F2D" text-anchor="end">${t("cm_ad")}</text><text x="4" y="86" font-size="3" fill="#976F2D">${t("cm_ksa")}</text><text x="40" y="9" font-size="3.4" fill="#286B8A" font-style="italic">${t("cm_gulf")}</text>
  <text x="34" y="34" font-size="4" font-weight="700" fill="#9C732E" opacity=".7">${t("cm_dhafra")}</text>
  ${Object.entries({Liwa:[52,78],Ruwais:[24,22],"Madinat Zayed":[62,48],Ghayathi:[30,40],Sila:[8,30]}).map(([n,[x,y]])=>`<circle cx="${x}" cy="${y}" r=".9" fill="#836127"/><text x="${x+1.5}" y="${y-1.5}" font-size="2.6" fill="#5E451C">${n}</text>`).join("")}
  ${all.map((p,i)=>`<g><circle cx="${p.x+((i%3)-1)*2.4}" cy="${p.y+(Math.floor(i/3)%2)*2.4}" r="2.2" fill="${col[p.type]}" stroke="#fff" stroke-width=".7"><title>${esc(p.name)}</title></circle></g>`).join("")}</svg></div>
  <p class="note">${t("cm_note")}</p></section>
  <section class="wcard"><div class="whd"><h2>${t("cm_list")}</h2></div><ul class="feed">${all.map(p=>`<li><span class="fi" style="background:${col[p.type]}22;color:${col[p.type]}">${p.type==="potter"?ic.pot:p.type==="trial"?ic.flask:p.type==="school"?ic.book:ic.tree}</span><div><b>${esc(p.name)}</b><small>${t("cm_"+p.type)}${p.info?` · ${f(t("cm_info"),{t:num(p.info.trees),p:num(p.info.pots)})}`:""}</small></div></li>`).join("")}</ul></section></div>
 <section class="wcard" id="y1k"><div class="whd"><h2>${t("y_h")}</h2><span class="chip p">${t("y_target_t")}</span></div><p class="note">${t("y_p2")}</p>
  <div class="y1k">${[["y_reg",reg],["y_inst",inst],["y_mon",mon]].map(([k,n])=>`<div><div class="row" style="justify-content:space-between"><b>${t(k)}</b><span>${num(n)} / ${num(1000)}</span></div><div class="prog sm"><i style="width:${Math.min(100,n/10)}%"></i></div></div>`).join("")}</div>
  <div class="kgrid">${[[num(ver),t("y_ver")],[num(d.farms.length),t("kp_farms")],[num(S.potters.length),t("y_art")],[num(d.orders.filter(o=>o.status==="installed").length),t("y_ord")]].map(([b,l])=>`<div class="kcard"><b>${b}</b><span class="kl">${l}</span></div>`).join("")}</div></section>
 <section class="wcard"><div class="whd"><h2>${t("y_join")}</h2></div><div class="jgrid">${["y_j1","y_j2","y_j3","y_j4"].map((k,i)=>`<div class="jc"><span class="k2c ${["leaf","aqua","clay","gold"][i]}">${[ic.tree,ic.book,ic.pot,ic.hand][i]}</span><h3>${t(k)}</h3><p>${t(k+"_p")}</p></div>`).join("")}</div><div class="row"><a class="btn" href="#shop">${t("n_shop")}</a><button class="btn ghost" data-role="potter">${t("cm_join")}</button></div></section></div>`}
/* readiness: only real records; nothing completes itself */
const YAH_TESTS=[{role:{en:"Tester 1 · local home gardener (recorded on video)",ar:"المختبر ١ · بستاني منزلي محلي (مسجّل بالفيديو)"},features:{en:"Ask Yahla AI chatbot, My Farm",ar:"مساعد يحلة الذكي، مزرعتي"},worked:{en:"My Farm",ar:"مزرعتي"},confusing:"",improved:{en:"Strengthened the AI chatbot and accessibility",ar:"عزّزنا المساعد الذكي وسهولة الاستخدام"}},{role:{en:"Tester 2 · community gardener (recorded on video)",ar:"المختبر ٢ · بستاني في حديقة مجتمعية (مسجّل بالفيديو)"},features:{en:"Water status and refill plan",ar:"حالة الماء وخطة التعبئة"},worked:{en:"Clear idea of what needs attention",ar:"فكرة واضحة عمّا يحتاج إلى عناية"},confusing:"",improved:{en:"Strengthened the AI chatbot and accessibility",ar:"عزّزنا المساعد الذكي وسهولة الاستخدام"}}],
YAH_EVID=[{title:"Tester 1 video: local home gardener",type:"video",url:"https://drive.google.com/file/d/1R30j7Wlu2UsJRC2VlZYTziOekDlbl0Zx/view?usp=drive_link"},{title:"Tester 2 video: community gardener",type:"video",url:"https://drive.google.com/file/d/1JylHXeXn-xL5eOPYs-14w--pe9DnZLPj/view?usp=sharing"}];
function R(){if(!S.ready)S.ready={tests:[],evidence:[],marks:{}};const r=S.ready;if(!r.seed1){r.seed1=1;r.tests.unshift(...YAH_TESTS.map(x=>({...x})));r.evidence.unshift(...YAH_EVID.map(x=>({...x})))}return r}
function vReady(){const r=R(),real=S.data,tri=CONDS.filter(c=>real.trial.filter(x=>x.cond===c).length>=3).length,imp=r.tests.filter(x=>x.improved).length;
 const ms=[["rd1","done"],["rd2",r.marks.tested?"done":"prog"],["rd3",r.tests.length>=2?"done":r.tests.length?"prog":"wait"],["rd4",r.tests.some(x=>x.worked||x.confusing)?"done":"wait"],["rd5",imp?"done":"wait"],["rd6",tri>=4?"done":tri?"prog":"wait"],["rd7",r.evidence.length>=3?"done":r.evidence.length?"prog":"wait"],["rd8",r.marks.pres?"done":"prog"]];
 return `<div class="wrap ph"><h1>${t("n_ready")}</h1><p>${t("rd_p")}</p></div><div class="wrap" style="display:grid;gap:18px;padding-top:14px;padding-bottom:30px">
 <section class="wcard"><div class="whd"><h2>${t("rd_ms")}</h2><span class="note">${f(t("rd_count"),{n:num(ms.filter(m=>m[1]==="done").length),t:num(ms.length)})}</span></div><ul class="msl">${ms.map(([k,s])=>`<li class="ms-${s}"><span class="msd">${s==="done"?ic.check:""}</span><b>${t(k)}</b><span class="chip ${s==="done"?"g":s==="prog"?"a":"w"}">${t("rs_"+s)}</span>${k==="rd2"||k==="rd8"?`<button class="lnk" data-rd="${k==="rd2"?"tested":"pres"}">${r.marks[k==="rd2"?"tested":"pres"]?t("rd_undo"):t("rd_mark")}</button>`:""}</li>`).join("")}</ul><p class="note">${t("rd_rule")}</p></section>
 <div class="dgrid g22"><section class="wcard"><div class="whd"><h2>${t("rd_tests")}</h2></div>${r.tests.length?`<ul class="feed">${r.tests.map((x,i)=>`<li><span class="fi fi-leaf">${ic.check}</span><div><b>${esc(Lx(x.role))}${x.date?" · "+fdate(x.date):""}</b><small>${esc(Lx(x.features))}</small>${x.worked?`<small>👍 ${esc(Lx(x.worked))}</small>`:""}${x.confusing?`<small>❓ ${esc(Lx(x.confusing))}</small>`:""}${x.improved?`<small>✔ ${esc(Lx(x.improved))}</small>`:""}</div><button class="lnk red" data-rdel="t${i}">${t("remove")}</button></li>`).join("")}</ul>`:`<p class="mut">${t("rd_tests_e")}</p>`}
  <form class="form" id="testForm" novalidate><div class="fr"><label class="f">${t("rd_role")}<input class="inp" name="role" maxlength="60" required placeholder="${t("rd_role_ph")}"></label><label class="f">${t("h_date")}<input class="inp" type="date" name="date" value="${TODAY}" max="${TODAY}"></label></div>
  <label class="f">${t("rd_feat")}<input class="inp" name="features" maxlength="120"></label><div class="fr"><label class="f">${t("rd_worked")}<input class="inp" name="worked" maxlength="160"></label><label class="f">${t("rd_conf")}<input class="inp" name="confusing" maxlength="160"></label></div><label class="f">${t("rd_imp")}<input class="inp" name="improved" maxlength="160"></label><p class="err" id="tfErr" role="alert"></p><button class="btn">${ic.plus} ${t("rd_add")}</button></form></section>
 <section class="wcard"><div class="whd"><h2>${t("rd_ev")}</h2></div>${r.evidence.length?`<ul class="feed">${r.evidence.map((x,i)=>`<li><span class="fi fi-gold">${ic.badge}</span><div><b>${x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title)}</a>`:esc(x.title)}</b><small>${t("et_"+x.type)}</small></div><button class="lnk red" data-rdel="e${i}">${t("remove")}</button></li>`).join("")}</ul>`:`<p class="mut">${t("rd_ev_e")}</p>`}
  <form class="form" id="evForm" novalidate><label class="f">${t("rd_title")}<input class="inp" name="title" maxlength="80" required></label><div class="fr"><label class="f">${t("rd_type")}<select class="inp" name="type">${["photo","video","feedback","water","screen","report"].map(k=>`<option value="${k}">${t("et_"+k)}</option>`).join("")}</select></label><label class="f">${t("rd_link")}<input class="inp" type="url" name="url" placeholder="https://"></label></div><p class="err" id="efErr" role="alert"></p><button class="btn">${ic.plus} ${t("rd_add")}</button></form></section></div></div>`}
document.addEventListener("submit",e=>{const fm=e.target;if(fm.id!=="testForm"&&fm.id!=="evForm")return;e.preventDefault();const u=Object.fromEntries(new FormData(fm)),r=R();
 if(fm.id==="testForm"){if(!u.role.trim()){fail("tfErr","req");return}r.tests.push({role:u.role.trim(),date:u.date||TODAY,features:u.features.trim(),worked:u.worked.trim(),confusing:u.confusing.trim(),improved:u.improved.trim()})}
 else{if(!u.title.trim()){fail("efErr","req");return}if(u.url&&!/^https?:\/\//.test(u.url)){fail("efErr","rd_badurl");return}r.evidence.push({title:u.title.trim(),type:u.type,url:u.url.trim()})}
 save();route(true);toast(t("saved"))});
document.addEventListener("click",e=>{const el=e.target.closest("[data-rd],[data-rdel]");if(!el)return;const r=R();if(el.dataset.rd){r.marks[el.dataset.rd]=!r.marks[el.dataset.rd]}else{const k=el.dataset.rdel;(k[0]==="t"?r.tests:r.evidence).splice(+k.slice(1),1)}save();route(true)});

/* ================= Scientific credibility: claims, scope, fair comparison ================= */
const SRC={
 az:{t:"Irrigating with Ollas (AZ1911)",p:"University of Arizona Cooperative Extension",d:"2021",g:"Arizona, USA",u:"https://extension.arizona.edu/sites/extension.arizona.edu/files/pubs/az1911-2021.pdf",r:"rl_arid"},
 va:{t:"Buried clay pot irrigation using saline water, J. Scientific & Industrial Research 70: 653–655",p:"Vasudevan et al.",d:"Aug 2011",g:"India",u:"https://nopr.niscpr.res.in/bitstream/123456789/12495/1/JSIR%2070%288%29%20653-655.pdf",r:"rl_india"},
 wo:{t:"Clay Pot Pitcher Irrigation … in Ethiopia (A Partial Review), citing Bainbridge (1986)",p:"Z. Woldu",d:"2015",g:"Ethiopia / global drylands",u:"https://soilhealth.ucdavis.edu/download_file/view/245/235",r:"rl_review"},
 gn:{t:"Abu Dhabi building two massive new pipelines to enable use of treated wastewater in 4,100 farms (quoting Environment Agency – Abu Dhabi)",p:"Gulf News",d:"2021",g:"Abu Dhabi emirate",u:"https://gulfnews.com/uae/environment/abu-dhabi-building-two-massive-new-pipelines-to-enable-use-of-treated-wastewater-in-4100-farms-1.79569243",r:"rl_ad"},
 un:{t:"Environmental Hotspots: Liwa",p:"UNEP / GRID-Geneva",d:"n.d.",g:"Liwa, Abu Dhabi",u:"https://hotspots.unepgrid.ch/site/liwa",r:"rl_liwa"},
 is:{t:"Acta Horticulturae 1178 (article 1178_12), date palm water use",p:"Al Muaini et al., ISHS",d:"2017",g:"UAE",u:"https://ishs.org/ishs-article/1178_12/",r:"rl_uae"},
 ic:{t:"Land Reclamation project brief",p:"ICBA (International Center for Biosaline Agriculture)",d:"n.d.",g:"Abu Dhabi emirate",u:"https://iiqp.biosaline.org/sites/default/files/Projectbrieffiles/Land_Reclamation-Project_Brief-Final-2.pdf",r:"rl_ad"},
 ead:{t:"Groundwater feature (Environment Agency – Abu Dhabi statement)",p:"Environment Agency – Abu Dhabi",d:"Feb 2021",g:"Abu Dhabi emirate",u:"https://www.ead.gov.ae/en/Media-Centre/News/022021-Groundwater-Feature",r:"rl_ad"},
 so:{t:"Soils of Abu Dhabi Emirate (soil survey summary; secondary copy)",p:"Environment Agency – Abu Dhabi",d:"n.d.",g:"Abu Dhabi emirate",u:"https://www.scribd.com/document/614610547/Soils-of-Abu-Dhabi",r:"rl_ad"}};
const CLAIMS1=[["cl1","az"],["cl2","az"],["cl3","az"],["cl4","az"],["cl5","va"],["cl6","wo"]],CLAIMS2=[["cl7","ead"],["cl8","gn"],["cl9","un"],["cl10","is"],["cl11","ic"],["cl12","so"]];
function claimRow([k,s]){const x=SRC[s];return `<li class="clm"><p>${t(k)}</p><dl><div><dt>${t("ce_src")}</dt><dd><a href="${x.u}" target="_blank" rel="noopener">${esc(x.p)}: ${esc(x.t)}</a></dd></div><div><dt>${t("ce_date")}</dt><dd>${esc(x.d)}</dd></div><div><dt>${t("ce_geo")}</dt><dd>${esc(x.g)}</dd></div><div><dt>${t("ce_rel")}</dt><dd>${t(x.r)}</dd></div></dl></li>`}
function realFindings(){const tr=S.data.trial,dates=c=>new Set(tr.filter(x=>x.cond===c).map(x=>x.date)),common=[...dates("A")].filter(d=>dates("B").has(d)&&dates("C").has(d));
 if(common.length<3)return null;const avg=c=>{const r=tr.filter(x=>x.cond===c&&common.includes(x.date));return r.reduce((a,x)=>a+(+x.added||0),0)/r.length};const A=avg("A");if(!A)return null;return{d:common.length,b:Math.round((1-avg("B")/A)*100),c:Math.round((1-avg("C")/A)*100)}}
function vClaims(){const rf=realFindings();return `<div class="wrap ph"><h1>${t("n_claims")}</h1><p>${t("ce_p")}</p></div><div class="wrap claims" style="padding-top:14px;padding-bottom:36px">
 <section class="cs"><h2><span class="csn g">1</span>${t("ce_s1")}</h2><ul>${CLAIMS1.map(claimRow).join("")}</ul></section>
 <section class="cs"><h2><span class="csn a">2</span>${t("ce_s2")}</h2><ul>${CLAIMS2.map(claimRow).join("")}</ul></section>
 <section class="cs"><h2><span class="csn b">3</span>${t("ce_s3")}</h2><div class="cbox ${rf?"ok":""}">${rf?f(t("ce_found"),{d:num(rf.d),b:num(rf.b),c:num(rf.c)}):t("ce_none")}</div></section>
 <section class="cs"><h2><span class="csn p">4</span>${t("ce_s4")}</h2><ol class="hyp">${["hy1","hy2","hy3","hy4","hy5"].map((k,i)=>`<li><b>H${i+1}</b> ${t(k)}</li>`).join("")}</ol></section>
 <section class="cs"><h2><span class="csn r">5</span>${t("ce_s5")}</h2><ul class="lim">${["li1","li2","li3","li4","li5","li6","li7"].map(k=>`<li>${t(k)}</li>`).join("")}</ul></section></div>`}
const aiImg=(src,alt,cls)=>`<figure class="aimg ${cls||""}"><img src="img/${src}" alt="${esc(alt)}" loading="lazy" decoding="async"><figcaption>${t("img_ai")}</figcaption></figure>`;
function whoBlock(){return `<section class="who"><div class="who-t"><h2>${t("who_h")}</h2><p class="mut">${t("who_p")}</p><ul class="wlist">${["who1","who2","who3","who4","who5"].map(k=>`<li>${ic.check}${t(k)}</li>`).join("")}</ul><p class="notfor">${ic.info}<span>${t("not_for")}</span></p></div>
 <div class="who-i">${aiImg("nursery.jpg",t("who3"))}${aiImg("school.jpg",t("who4"))}</div></section>`}
function cmpTable(){const rows=["deliv","inst","maint","suit","eff","salt"];return `<section class="cmp2"><div class="whd"><div><h2>${t("cmp2_h")}</h2><p class="mut">${t("cmp2_p")}</p></div></div>
 <div class="cmp2i">${aiImg("drip.jpg",t("cm_drip"))}${aiImg("pot.jpg",t("cm_clay"))}</div>
 <div class="tblw"><table class="tbl cmpt"><thead><tr><th></th><th>${t("cm_hand")}</th><th>${t("cm_drip")}</th><th class="hl">${t("cm_clay")}</th></tr></thead><tbody>${rows.map(r=>`<tr><th>${t("cr_"+r)}</th><td>${t("h_"+r)}</td><td>${t("d_"+r)}</td><td class="hl">${t("c_"+r)}</td></tr>`).join("")}</tbody></table></div>
 <p class="note">${t("cmp2_src")} <a href="#claims">${t("n_claims")}</a></p></section>`}

/* ================= events ================= */
document.addEventListener("click",e=>{
  const el=e.target.closest("#askFab,[data-fill],[data-lang],[data-act],[data-refill],[data-check],[data-profile],[data-tab],[data-period],[data-done],[data-sug],[data-delpot],[data-delfarm],[data-delmeas],[data-deltrial],[data-delart],#bigBtn,#demoBtn,#tourBtn,#menuBtn,#skipL");if(!el)return;const d=el.dataset;
  if(el.id==="askFab"){$("chatp").hidden?openChat():closeChat();return}
  if(d.fill){const X=D(),p=X.pots.find(x=>x.id===d.fill);if(!p)return;const l=Math.round(p.cap*.85*10)/10,r={id:uid("R"),pot:p.id,date:TODAY,litres:l,check:null};X.refills.push(r);LASTFILL=r.id;save();route(true);toast(f(t("filled_q"),{p:p.id,l:num(l,1)}),"undoFill");return}
  if(el.id==="skipL"){e.preventDefault();$("view").focus();return}
  if(el.id==="bigBtn"){S.big=!S.big;save();shell();return}
  if(el.id==="demoBtn"){S.demo=!S.demo;save();route(true);toast(t(S.demo?"demo_on_t":"demo_off_t"));return}
  if(el.id==="tourBtn"){tourStart();return}
  if(el.id==="menuBtn"){$("drawer").hidden=false;$("menuBtn").setAttribute("aria-expanded","true");$("dnav").querySelector("a")?.focus();return}
  if(d.lang){S.lang=d.lang;save();route(true);if(TOUR.on)tourCard();return}
  if(d.tab){S.tab=d.tab;save();route(true);return}
  if(d.period){IMP.p=+d.period;route(true);return}
  if(d.refill){closeModal();refillForm(d.refill);return}
  if(d.check){closeModal();checkForm(d.check);return}
  if(d.profile){modal(profileHTML(d.profile));return}
  if(d.done){S.done[d.done]=!S.done[d.done];save();route(true);return}
  if(d.sug){ask(d.sug);return}
  if(d.delpot){confirmBox(t("del_pot"),"delPotGo",d.delpot);return}
  if(d.delfarm){confirmBox(t("del_farm"),"delFarmGo",d.delfarm);return}
  if(d.delmeas){confirmBox(t("del_meas"),"delMeasGo",d.delmeas);return}
  if(d.deltrial){const x=D();x.trial=x.trial.filter(r=>r.id!==d.deltrial);save();route(true);toast(t("removed"));return}
  if(d.delart){const x=D();x.artisans=x.artisans.filter(r=>r.id!==d.delart);save();route(true);toast(t("removed"));return}
  const a=d.act;if(!a)return;const X=D();
  ({close:closeModal,drawer:()=>{const d=$("drawer"),o=d.hidden;d.hidden=!o;$("menuBtn").setAttribute("aria-expanded",String(o));if(o)setTimeout(()=>$("dset").querySelector("button")?.focus(),30)},
   demoToggle:()=>{S.demo=!S.demo;save();route(true);toast(t(S.demo?"demo_on_t":"demo_off_t"))},bigToggle:()=>{S.big=!S.big;save();shell()},demoOn:()=>{S.demo=true;save();route(true);toast(t("demo_on_t"))},demoOff:()=>{S.demo=false;save();route(true);toast(t("demo_off_t"))},
   demoReset:()=>{S.demoData=makeDemo();S.demoData.orders=demoOrders();S.potters=makePotters();save();route(true);toast(t("demo_reset_t"))},
   tour:tourStart,tourEnd:()=>tourEnd(false),tourNext:()=>{if(TOUR.i<TOUR.steps.length-1){TOUR.i++;tourGo()}else tourEnd(true)},tourPrev:()=>{if(TOUR.i){TOUR.i--;tourGo()}},
   addFarm:farmForm,addPot:()=>X.farms.length?potForm():farmForm(),addMeas:measForm,addArt:artForm,
   delPotGo:()=>{X.pots=X.pots.filter(p=>p.id!==d.id);X.refills=X.refills.filter(r=>r.pot!==d.id);save();closeModal();route(true);toast(t("removed"))},
   delFarmGo:()=>{const ps=X.pots.filter(p=>p.farm===d.id).map(p=>p.id);X.farms=X.farms.filter(x=>x.id!==d.id);X.trees=X.trees.filter(x=>x.farm!==d.id);X.pots=X.pots.filter(p=>p.farm!==d.id);X.refills=X.refills.filter(r=>!ps.includes(r.pot));X.measures=X.measures.filter(m=>m.farm!==d.id);save();closeModal();route(true);toast(t("removed"))},
   delMeasGo:()=>{X.measures=X.measures.filter(m=>m.id!==d.id);save();closeModal();route(true);toast(t("removed"))},
   wxRetry:()=>{WXSTATE="idle";loadWx(true);route(true)},simOn:()=>{S.simOff=false;save();netUI();loadWx(true);route(true)},
   simToggle:()=>{S.simOff=!S.simOff;save();netUI();if(!S.simOff)loadWx(true);route(true)},
   print:()=>window.print(),planEdit:()=>{PLAN.step=1;route(true)},
   planOrder:()=>{const P=PLAN,o=P.out,X=D();let fm=X.farms.find(x=>Lx(x.name)===P.name);SHOP.farm=fm?fm.id:"__new";SHOP.newName=P.name;SHOP.loc=P.loc;const k=o.cap>=12?"L":"M";SHOP.qty={S:0,M:0,L:0};SHOP.qty[k]=P.trees;SHOP.hint=f(t("sh_hint"),{n:num(P.trees),s:sizeName(k)});location.hash="#shop"},
   planSave:()=>{const P=PLAN,o=P.out,X=S.data;S.demo=false;const fid=uid("F");X.farms.push({id:fid,name:{en:P.name,ar:P.name},loc:{en:P.loc,ar:P.loc},joined:TODAY,trad:P.trad,mulchKg:Math.min(P.fronds*MUL.yield,o.mulchNeed)});
     const n=Math.min(P.trees,200);for(let i=0;i<n;i++){const tid=`T-${String(X.trees.length+1).padStart(2,"0")}`;X.trees.push({id:tid,farm:fid,type:P.type,age:P.age});const pid=`YH-${String(X.pots.length+1).padStart(3,"0")}`;X.pots.push({id:pid,tree:tid,farm:fid,cap:o.cap,installed:TODAY});X.refills.push({id:uid("R"),pot:pid,date:TODAY,litres:o.cap*.85,check:null})}
     save();toast(f(t("plan_saved"),{n:num(n)}));location.hash="#passport?"+fid},
   chatNew:()=>{S.chat=[];save();renderChat()},chatOpen:openChat,chatClose:closeChat,
   undoFill:()=>{const X=D();X.refills=X.refills.filter(r=>r.id!==LASTFILL);save();route(true);toast(t("undone"))},
   toJudge:()=>document.getElementById("judges")?.scrollIntoView({behavior:"smooth"}),reload:()=>location.reload(),
   trialCsv:()=>{const rows=X.trial.slice().sort((a,b)=>a.date<b.date?-1:1);const csv="date,condition,initial_L,added_L,remaining_L,soil_moisture_pct,temperature_C,plant_condition,notes\n"+rows.map(r=>[r.date,r.cond,r.init??"",r.added,r.remain??"",r.moist??"",r.temp??"",r.plant,`"${String(r.notes||"").replace(/"/g,'""')}"`].join(",")).join("\n");dl("Yahla-trial-lab.csv",csv,"text/csv")},
   exportAll:()=>dl("Yahla-records.json",JSON.stringify(S.data,null,2),"application/json"),
   wipe:()=>confirmBox(t("ab_wipe_p"),"wipeGo"),wipeGo:()=>{S.data=emptyData();save();closeModal();route(true);toast(t("removed"))}
  }[a]||(()=>{}))();
});
function dl(name,txt,type){try{const u=URL.createObjectURL(new Blob([txt],{type}));const l=document.createElement("a");l.href=u;l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);toast(t("downloaded"))}catch(e){toast(t("err_dl"))}}
document.addEventListener("submit",e=>{const fm=e.target,id=fm.id;if(!["farmForm","potForm","refillForm","checkForm","measForm","artForm","trialForm","learnForm","startForm","cform"].includes(id))return;e.preventDefault();const u=Object.fromEntries(new FormData(fm)),X=D();
  if(id==="cform"){const v=$("cin").value;$("cin").value="";ask(v);return}
  if(id==="farmForm"){if(!u.name.trim()||!u.loc.trim())return fail("ffErr","req");if(!numOk(u.trad,1,200))return fail("ffErr","bad_num");X.farms.push({id:uid("F"),name:{en:u.name.trim(),ar:u.name.trim()},loc:{en:u.loc.trim(),ar:u.loc.trim()},joined:TODAY,trad:+u.trad,mulchKg:+u.mulch||0});save();closeModal();route(true);toast(t("saved"));return}
  if(id==="potForm"){const pid=u.id.trim().toUpperCase(),tid=u.tree.trim().toUpperCase();if(!pid||!tid)return fail("pfErr","req");if(X.pots.some(p=>p.id===pid))return fail("pfErr","dup_pot");if(!numOk(u.cap,2,40)||!numOk(u.age,0,30)||!numOk(u.litres,.1,+u.cap))return fail("pfErr","bad_num");if(u.last<u.inst)return fail("pfErr","bad_date");
    if(!X.trees.some(x=>x.id===tid))X.trees.push({id:tid,farm:u.farm,type:u.type,age:+u.age});X.pots.push({id:pid,tree:tid,farm:u.farm,cap:+u.cap,installed:u.inst});X.refills.push({id:uid("R"),pot:pid,date:u.last,litres:+u.litres,check:null});save();closeModal();route(true);toast(t("saved"));return}
  if(id==="refillForm"){const pid=fm.dataset.pot,p=X.pots.find(x=>x.id===pid);if(!numOk(u.litres,.1,p.cap))return fail("rfErr","bad_num");if(u.before!==""&&!numOk(u.before,0,100))return fail("rfErr","bad_num");
    const prev=X.refills.filter(r=>r.pot===pid).sort((a,b)=>a.date<b.date?1:-1)[0];if(u.before!==""&&prev)prev.check={date:u.date,pct:+u.before};
    X.refills.push({id:uid("R"),pot:pid,date:u.date,litres:+u.litres,check:null});save();closeModal();route(true);toast(f(t("refilled"),{p:pid}));return}
  if(id==="checkForm"){const pid=fm.dataset.pot;if(!numOk(u.pct,0,100))return fail("ckErr","bad_num");const last=X.refills.filter(r=>r.pot===pid&&r.date<=u.date).sort((a,b)=>a.date<b.date?1:-1)[0];if(!last)return fail("ckErr","ck_nolog");last.check={date:u.date,pct:+u.pct,src:u.src||"hand"};save();closeModal();route(true);toast(t("saved"));return}
  if(id==="measForm"){if(!numOk(u.trad,1)||!numOk(u.yahla,0)||!numOk(u.trees,1))return fail("msErr","bad_num");if(u.to<u.from)return fail("msErr","bad_date");if(!u.how.trim())return fail("msErr","req");X.measures.push({id:uid("M"),farm:u.farm,from:u.from,to:u.to,trees:+u.trees,trad:+u.trad,yahla:+u.yahla,how:{en:u.how.trim(),ar:u.how.trim()}});save();closeModal();route(true);toast(t("saved"));return}
  if(id==="artForm"){if(!u.name.trim()||!u.loc.trim())return fail("arErr","req");if(!numOk(u.pots,0)||!numOk(u.farms,0))return fail("arErr","bad_num");X.artisans.push({id:uid("A"),name:{en:u.name.trim(),ar:u.name.trim()},loc:{en:u.loc.trim(),ar:u.loc.trim()},pots:+u.pots,farms:+u.farms,spec:{en:u.spec.trim(),ar:u.spec.trim()},sample:false});save();closeModal();route(true);toast(t("saved"));return}
  if(id==="trialForm"){if(!numOk(u.added,0,100))return fail("trialErr","tl_req");for(const k of ["init","remain","moist","temp"])if(u[k]!==""&&isNaN(+u[k]))return fail("trialErr","bad_num");if(u.moist!==""&&!numOk(u.moist,0,100))return fail("trialErr","bad_num");if(!u.date||u.date>TODAY)return fail("trialErr","bad_date");
    X.trial.push({id:uid("TR"),date:u.date,cond:u.cond,init:u.init===""?null:+u.init,added:+u.added,remain:u.remain===""?null:+u.remain,moist:u.moist===""?null:+u.moist,temp:u.temp===""?null:+u.temp,plant:u.plant,notes:u.notes.trim()});save();route(true);toast(t("saved"));return}
  if(id==="learnForm"){if(!u.text.trim())return;X.learned.push({date:TODAY,text:{en:u.text.trim(),ar:u.text.trim()}});save();route(true);toast(t("saved"));return}
  if(id==="startForm"){if(!u.name.trim())return fail("startErr","req");if(!numOk(u.trees,1,5000)||!numOk(u.trad,1,200)||!numOk(u.age||0,0,20)||!numOk(u.fronds||0,0,100000))return fail("startErr","bad_num");
    if(!numOk(u.price,1,1000))return fail("startErr","bad_num");Object.assign(PLAN,{name:u.name.trim(),loc:u.loc,trees:+u.trees,type:u.type,age:+u.age||0,trad:+u.trad,fronds:+u.fronds||0,price:+u.price,step:2});PROC=0;route();
    const tick=()=>{PROC++;if(PROC<3){route(true);setTimeout(tick,450)}else{computePlan();PLAN.step=3;route(true)}};setTimeout(tick,450);return}
});
document.addEventListener("input",e=>{const el=e.target;if(el.dataset.mul){const v=parseFloat(el.value);if(!isNaN(v)&&v>=+el.min){MUL[el.dataset.mul]=v;$("mulOut").innerHTML=mulOut()}return}});
document.addEventListener("change",e=>{const el=e.target;
  if(el.dataset.pref){S.prefs[el.dataset.pref]=el.checked;save();route(true);return}
  if(el.dataset.act==="simToggle")return;
  if(el.id==="impFarm"){IMP.farm=el.value;route(true);return}
  if(el.id==="ppFarm"){location.hash="#passport?"+el.value;return}});
$("layer").addEventListener("click",e=>{if(e.target.id==="layer")closeModal()});
$("drawer").addEventListener("click",e=>{if(e.target.id==="drawer"){$("drawer").hidden=true}});
addEventListener("keydown",e=>{if(e.key==="Escape"){if(!$("chatp").hidden)closeChat();closeModal();$("drawer").hidden=true;if(TOUR.on)tourEnd(false)}});
addEventListener("online",()=>{netUI();loadWx(true);route(true);toast(t("net_on"))});
addEventListener("offline",()=>{netUI();route(true)});
addEventListener("storage",()=>{});

payReturn();route();loadWx();
}
