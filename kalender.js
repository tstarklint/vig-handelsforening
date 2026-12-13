(()=>{
const dates=[],hall='Torvehallen',square='Markedspladsen',house='Vig Forsamlingshus'
function add(day,name,place,category,info,end=day){dates.push({day,name,place,category,info,end})}
for(const day of [404,411,418,425,502,509,515,523,530,606,613,620,627,701,704,708,711,712,715,719,722,726,729,801,805,808,815,822,829,905,912,919,926,1003,1010,1014,1017])add(day,'Tuske- og Kræmmermarked','Vig','1','Gå på jagt efter genbrug og loppefund blandt boderne på Vig Marked.')
for(const day of [513,617,819,916,1014])add(day,'Grill & Quiz',hall,'4','En aften i Torvehallen med grillmad og quiz i godt selskab.')
add(215,'Fastelavn',house,'3','Fastelavn med tøndeslagning for børn og familier.')
add(219,'Fællesspisning',house,'4','Mød andre fra byen over et måltid i forsamlingshuset.')
add(503,'Forårsklargøring',hall,'4','Fælles indsats for at gøre Torvehallen klar til sæsonen.')
add(606,'Countrykoncert med Øssur',hall,'2','Countrymusik i Torvehallen på en lørdag med marked i byen.')
add(623,'Sankt Hans',square,'34','Midsommeraften med båltale og fællessang på Markedspladsen.')
add(708,'Festival Warm Up','Torvehallen og Vig Hovedgade','24','Optakt til Vig Festival i bymidten.')
add(709,'Vig Festival','Vig','2','Tre dage med musik og fællesskab i Vig.',711)
add(723,'Gratis børnefilm','Vig Bio','3','En gratis tur i biografen for børn i sommerferien.')
add(731,'Vig Sommerfest',square,'34','To dage med sommerfest på Markedspladsen.',801)
add(808,'Open Air Movies',hall,'4','Film under åben himmel ved Torvehallen.')
add(1031,'Halloweenfest',hall,'34','Halloween i Torvehallen den sidste aften i oktober.')
add(1129,'Vig Julemarked',hall,'134','Julemarked i Torvehallen på den første søndag i advent.')
add(1231,'Nytårsløb',hall,'5','Slut året af med en løbetur i Vig. Mødestedet er Torvehallen.')
dates.sort((a,b)=>a.day-b.day)
const get=id=>document.getElementById(id),yr=get('yr'),kind=get('kind'),months=get('months'),rows=get('rows'),total=get('total')
const date=n=>new Date(2026,Math.floor(n/100)-1,n%100,12),fmt=n=>date(n).toLocaleDateString('da-DK',{day:'numeric',month:'short'}),today=Number(new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Copenhagen'}).format(new Date()).replaceAll('-',''))
let month=0
function download(a){
 function iso(n,plus=0){let t=date(n);t.setDate(t.getDate()+plus);return t.toISOString().slice(0,10).replaceAll('-','')}
 let data=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Vig Handelsforening//Vig//DA','BEGIN:VEVENT','UID:vig-'+a.day+'-'+dates.indexOf(a)+'-2026@vig-handelsforening','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART;VALUE=DATE:'+iso(a.day),'DTEND;VALUE=DATE:'+iso(a.end,1),'SUMMARY:'+a.name,'LOCATION:'+a.place,'END:VEVENT','END:VCALENDAR',''].join('\r\n')
 let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([data],{type:'text/calendar;charset=utf-8'}));link.download='Vig-'+iso(a.day)+'.ics';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
}
function render(){
 months.innerHTML='';rows.innerHTML='';rows.scrollTop=0
 if(yr.value==='2027'){total.textContent='Vi lægger arrangementer for 2027 ind, når datoerne er bekræftet.';return}
 ;['Hele året','Jan','Feb','Mar','Apr','Maj','Jun','Jul','Aug','Sep','Okt','Nov','Dec'].forEach((m,i)=>{let b=document.createElement('button');b.textContent=m;b.setAttribute('aria-pressed',month===i);b.onclick=()=>{month=i;render();months.children[i].focus({preventScroll:true})};months.append(b)})
 const shown=dates.filter(a=>(!month||Math.floor(a.day/100)<=month&&Math.floor(a.end/100)>=month)&&(!kind.selectedIndex||a.category.includes(kind.selectedIndex)))
 total.textContent=shown.length?shown.length+' '+(shown.length===1?'arrangement':'arrangementer')+' i 2026':'Ingen arrangementer med det valgte filter.'
 for(let a of shown){
 let old=today>20260000+a.end,el=document.createElement('details')
 el.innerHTML='<summary><time>'+fmt(a.day)+(a.day===a.end?'':' – '+fmt(a.end))+'</time><span>'+a.name+'</span><em>'+(old?'Arkiv':today<20260000+a.day?'Kommende':'I dag')+'</em></summary><p><strong>'+a.place+'</strong> · 2026</p><p>'+a.info+'</p><button class=pill>Føj til kalender ↓</button>'
 el.querySelector('button').onclick=()=>download(a);rows.append(el)
 }
 if(!month&&today>=20260101&&today<=20261231){let first=[...rows.children].find(r=>r.querySelector('em').textContent!=='Arkiv');if(first)rows.prepend(...[...rows.children].slice([...rows.children].indexOf(first)))}
}
kind.onchange=render;yr.onchange=()=>{month=0;kind.selectedIndex=0;kind.disabled=yr.value==='2027';render()}
get('july').onclick=()=>{yr.value='2026';kind.disabled=false;kind.selectedIndex=0;month=7;render();get('calendar').scrollIntoView()}
render()
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const ob=new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)return;ob.disconnect();for(let b of document.querySelectorAll('#numbers b')){let n=Number(b.textContent),start=performance.now();function frame(t){let p=Math.min(1,Math.max(0,(t-start)/950));b.textContent=Math.round(n*(1-(1-p)**3));if(p<1)requestAnimationFrame(frame)}requestAnimationFrame(frame)}});ob.observe(get('numbers'))
}
})()
