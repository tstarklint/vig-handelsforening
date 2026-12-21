(()=>{
const data=`Alex Slamsuger|1|Slamsugning og kloakservice|stoppet afløb kloak septiktank|alexslamsugning.dk|59315500
Auto-El Teknik|3|Autoelektrik og fejlfinding på biler|mekaniker bilelektronik strøm batteri
Awaze|9|Udlejning af ferieboliger og sommerhuse|novasol sommerhus ferie
C. E. Larsen Byg|1|Tømrer- og snedkerarbejde, fra nye tage til renovering|ce larsen byg utæt tag tømrer tagarbejde vinduer døre terrasse tilbygning nybyg træ|celarsenbyg.dk|21684458|20
Røde Kors Trundholm|5|Genbrug og frivilligt socialt arbejde|dansk røde kors genbrugstøj butik
Faldine Shoppen|5|Foder og rideudstyr|hest kæledyr dyr
FK Odsherred / Vig Motion|7|Idræt og motion i lokalt fællesskab|sport løb træning
Holm & Svendsen|1|Tømrer- og snedkerarbejde|tømrer træ byggeri
Hønsinge Maskinstation|1|Maskinarbejde i lokalområdet|landbrug maskiner
KAFFE & KO|4|KAFFE & KO serverer baristakaffe fra mobile kaffevogne til private fester, virksomheder, byfester, markeder og festivaler på hele Sjælland og til større arrangementer på Fyn. Du kan også møde os på vores faste pladser på Vig Tuskermarked, Rørvig Havn og i Sommerland Sjælland|kaffe og ko kaffebar café Martin Kusk|kaffeogko.dk|23247006
Kaj Larsen VVS|1|VVS-arbejde i Nykøbing Sjælland|vand varme rør blikkenslager||||Nykøbing Sjælland
Kelstrupgaard VVS & Ingeniør|1|VVS og teknisk rådgivning|vand varme rør blikkenslager
Kulturhus Vig Bio|7|Film og kulturoplevelser i biografen|biograf børnefilm open air|vigbio.dk|59315246
Ll. Egebjerg Tømrerservice|1|Tømreropgaver og træarbejde|tømrer lille egebjerg
Murermester Kenneth Storm|1|Murerarbejde og byggeri|mursten murer|kenneth-storm.dk
Nordvest IT / Wallin Gruppen|8|IT og teknisk service|computer support
René Rasmussen Transport|3|Transport og kørsel|fragt vognmand||||Nørre Asmindrup
Rørvig Hestehave VVS|1|Lokalt VVS-arbejde i Rørvig|vand varme rør blikkenslager||||Rørvig
Shell i Vig|3|Tankstation og butik på Holbækvej|benzin diesel brændstof tank shell service
Sidinge Gårdbutik|4|Lokale fødevarer og specialiteter fra gårdbutikken|æbler most frugt grønt marmelade gårdbutik|sidinge.dk|59328206|10
Sjællandske Medier|8|Lokaljournalistik, aviser og annoncering|nyheder avis annoncer medier|sn.dk|||Ringsted
Slagterens Grill & Wok|4|Grillmad og wok på Vig Stationsvej|takeaway take away spisested
Toprens|8|Renseri og tekstilpleje|rens tøj renseri|toprens.nu|59363280
Trundholm Tryk|8|Trykkeri og grafisk produktion|tryk print tryksager
Vig Autocenter|3|Autoværksted med reparation, airconditionservice og dækhotel|mekaniker bil biler værksted hjul dæk glasskader forsikring|vigautocenter.dk|59315373|29
Vig Dyreklinik|6|Dyrlæge og behandling af kæledyr|kat hund dyr dyrlæge|vigdyreklinik.dk|59318100
Vig Erhvervspark|2|Lokaler til erhverv i Vig|erhvervslokaler udlejning|vep.dk
Vig Festival|7|Livemusik og festival i Odsherred|musik koncerter sommer|vigfestival.dk||8
Vig Lyngs VVS|1|VVS-arbejde i Vig og omegn|vand varme rør blikkenslager
Vig Tuske- & Kræmmermarked|7|Marked med genbrug, blomster og loppefund|vig marked loppemarked boder|vigmarked.dk||27
Vig Tømrer- og Snedkerservice|1|Tømrer- og snedkeropgaver|tømrer træ
Vig Vinduer|2|Tømrerarbejde og vinduer til boligen|tømrer vindue vinduer hus|vigvinduer.dk|59315417
Café Pauzen|4|Kaffe, surdejsbrød og lokale råvarer på Vig Hovedgade|kaffe café spisested BB Gruppen En Naturlig behandling|||14
HF Forsikring|8|Rådgivning om forsikringer|forsikring forsikringsselskab|hf-forsikring.com|59432694
Jubilee Inc.|6|Frisørsalon på Vig Hovedgade|klip frisør hår hårklip|www.jubileeinc.dk|60880307
Kræmmer Shoppen|5|Kræmmervarer på Hovedgaden|kræmmershop butik
Nybolig Vig og Nybolig Trekanten|2|Ejendomsmægler og bolighandel|hus sommerhus køb salg bolig ejendomsmægler|nybolig.dk|59318980
Restaurant Aladdin|4|Restaurant på Vig Hovedgade|mad restaurant spisested
Salin Thai Massage|6|Thaimassage og velvære|massage
SuperBrugsen Vig|5|Dagligvarer og indkøb på Hovedgaden|supermarked fødevarer mad dagligvarer||59315010|21
Vig Familieby|7|Lokale aktiviteter og fællesskab for familier|børn familie aktiviteter
Vig Møbelhus|2|Møbler og indretning til hjemmet|sofa møbler bolig indretning|mobler.dk/vig/om-os|59315454
Ørskov Begravelsesforretning|8|Hjælp til begravelse og bisættelse|bedemand begravelse|orskovbegravelse.dk|59317595`,el=id=>document.getElementById(id),grid=el('list'),profile=el('profile'),q=el('q'),geo=el('geo'),order=el('order'),chips=el('chips')
const labels=['Alle','Håndværk & byggeri','Bolig & have','Bil & transport','Mad & drikke','Shopping & detail','Sundhed & velvære','Oplevelser & kultur','Rådgivning & service','Overnatning']
const photos={8:['festival.jpg','sommer-under-traeerne.webp'],10:[1179,1180,1178],14:[1135,1137,1140,1139],20:Array(3).fill('medlemmer/ce.jpg'),21:[836],27:[176,180,177],29:[252]}
const norm=s=>s.toLowerCase().replaceAll('æ','ae').replaceAll('ø','oe').replaceAll('å','aa').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
const firms=data.split('\n').map((line,i)=>{
 const [name,c,desc,terms,url,phone,pg,city]=line.split('|'),place=city||'Vig',slug=norm(name).replaceAll(' ','-')
 return {i,name,c,desc,url,phone,pg,place,slug,images:slug==='kaffe-ko'?['medlemmer/kaffe-ko.svg']:photos[pg]||[],search:norm([name,place,labels[c],desc,terms].join(' ')),loc:encodeURIComponent(name+', '+place+', Danmark')}
})
for(let i=firms.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[firms[i],firms[j]]=[firms[j],firms[i]]}
let cat=0,alpha=false,map=false
function thumbnail(f,full=false){
 const logo=window.vigLogos?.[f.slug]
 if(!logo)return tile({...f,images:[]})
 const [size, dark, icon, wide]=logo
 const src=full && typeof wide==='string' ? wide : icon
 return '<span class="cover member-logo'+(dark?' dark':'')+'" style="--size:'+size+'%"><img alt="" src="'+src+'"></span>'
}
const tile=(f,n=0)=>{
 let pic=f.images[n],a=f.name.split(/[ /-]+/).filter(w=>w!=='&').slice(0,3),initials=a.length===1?a[0].slice(0,2):a.map(w=>w[0]).join('')
 return '<span class="cover" style="--tile:'+(f.i%2?'var(--ink)':'var(--spring)')+';--type:'+(f.i%2?'var(--paper)':'var(--ink)')+'">'+(pic?'<img loading="eager" alt="" class="'+(f.slug==='kaffe-ko'?'ko-logo':f.pg==20?'ce ce'+n:'')+'" src="'+(typeof pic==='number'?'medlemmer/'+pic+'.jpg':pic)+'">':'<b aria-hidden="true">'+initials.toUpperCase()+'</b>')+'</span>'
}
function show(f){
 if(!f)return
 const logo=window.vigLogos?.[f.slug] && f.slug!=='kaffe-ko'
 const banner=logo && !f.images.length ? thumbnail(f,true) : tile(f)
 const badge=logo && f.images.length ? thumbnail(f,true) : ''
 el('inside').innerHTML=banner+'<div class="info"><div id="photos"></div><div class="profile-meta '+(logo && window.vigLogos[f.slug][3]?'wide-logo':'')+'">'+badge+'<small>'+labels[f.c]+' · '+f.place+'</small></div><h3 id="firmName">'+f.name+'</h3><p>'+f.desc+'.</p><div class="actions">'+(f.url?'<a target="_blank" rel="noopener" href="https://'+f.url+'">Hjemmeside ↗</a>':'')+(f.phone?'<a href="tel:+45'+f.phone+'">Ring '+f.phone.match(/../g).join(' ')+'</a>':'')+'<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+f.loc+'">Find på kort ↗</a>'+(f.pg?'<button id="inGuide">Turistguiden 2026 · s. '+f.pg+' ↗</button>':'')+'<button id="shareFirm">Kopiér profillink</button></div></div>'
 if(f.images.length>1)f.images.forEach((v,n)=>{let b=document.createElement('button');b.textContent='Foto '+(n+1);b.onclick=()=>profile.querySelector('#inside > .cover').outerHTML=tile(f,n);el('photos').append(b)})
 if(f.pg)el('inGuide').onclick=()=>{profile.close();readBook(2026);turn(Number(f.pg)-1)}
 el('shareFirm').onclick=async e=>{try{await navigator.clipboard.writeText(location.href);e.target.textContent='Link kopieret'}catch{e.target.textContent='Kopiér adressen i browseren'}}
 if(!profile.open)profile.showModal();profile.scrollTop=0
}
function openFirm(f){history.pushState(null,'','#medlem-'+f.slug);show(f)}
function sync(){let f=firms.find(x=>'#medlem-'+x.slug===location.hash);if(f)show(f);else if(profile.open)profile.close()}
profile.querySelector('.shut').onclick=()=>profile.close()
profile.onclose=()=>{if(location.hash.startsWith('#medlem-'))history.replaceState(null,'','#folk')}
addEventListener('hashchange',sync)
labels.forEach((label,i)=>{let b=document.createElement('button');b.textContent=label;b.onclick=()=>{cat=i;render()};chips.append(b)})
const pager=el('pager'),industry=el('industry')
labels.forEach((v,i)=>industry.add(new Option(i?v:'Alle brancher',i)))
industry.onchange=()=>{cat=industry.selectedIndex;render()}
let offset=0
function advance(step){
 render(offset+step)
 if(grid.getBoundingClientRect().top<0)grid.scrollIntoView({block:'start'})
}
pager.firstChild.onclick=()=>advance(-6)
pager.lastChild.onclick=()=>advance(6)
function render(start=0){
 offset=typeof start==='number'?start:0
 industry.selectedIndex=cat
 let found=firms.filter(f=>(!cat||cat==f.c)&&norm(q.value).split(' ').every(k=>f.search.includes(k)))
 if(alpha)found.sort((a,b)=>a.name.localeCompare(b.name,'da'))
 ;[...chips.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===cat))
 order.setAttribute('aria-pressed',alpha);geo.setAttribute('aria-pressed',map);geo.textContent=map?'Vis profiler':'Kortvisning'
 pager.hidden=map||found.length<=6
 pager.firstChild.disabled=offset===0
 pager.lastChild.disabled=offset+6>=found.length
 pager.querySelector('span').textContent='Side '+(offset/6+1)+' af '+Math.ceil(found.length/6)
 el('hits').textContent=(!map&&found.length>6?(offset+1)+'–'+Math.min(offset+6,found.length)+' af ':'')+found.length+(found.length===1?' medlem':' medlemmer')
 grid.hidden=map&&!!found.length;el('mapview').hidden=!grid.hidden
 grid.replaceChildren();el('pins').replaceChildren();el('mapframe').replaceChildren()
 if(!found.length){grid.textContent='Ingen match. Prøv et andet ord eller nulstil filtrene.';return}
 for(let f of (map?found:found.slice(offset,offset+6))){
 let b=document.createElement('button')
 if(map){b.textContent=f.name;b.onclick=()=>{for(let item of el('pins').children)item.setAttribute('aria-pressed',item===b)
 el('mapframe').innerHTML='<iframe title="Kort over '+f.name+'" src="https://maps.google.com/maps?q='+f.loc+'&output=embed"></iframe><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+f.loc+'">Åbn i Google Maps ↗</a> <button class="pill">Se profil ↗</button>';el('mapframe').querySelector('button').onclick=()=>openFirm(f)}
 el('pins').append(b);continue}
 b.className='company';b.innerHTML=thumbnail(f)+'<span class="identity"><strong>'+f.name+'</strong><small>'+labels[f.c]+' · '+f.place+'</small></span><span aria-hidden="true">›</span>';b.onclick=()=>openFirm(f);grid.append(b)
 }
 if(map)el('pins').firstChild.click()
}
geo.onclick=()=>{map=!map;render()};order.onclick=()=>{alpha=!alpha;render()};q.oninput=render;el('clearAll').onclick=()=>{alpha=false;cat=0;q.value='';render()}
render();sync()

// Keep visual examples separate from the input and its accessible label.
function animateSearchHint(field) {
 const examples = ['mekaniker', 'kaffe', 'utæt tag', 'tømrer']
 const reduced = matchMedia('(prefers-reduced-motion: reduce)')
 const box = document.createElement('span')
 box.className = 'queryBox'
 const hint = document.createElement('span')
 hint.id = 'searchHint'
 hint.setAttribute('aria-hidden','true')
 const word = document.createElement('b')
 hint.append('Prøv fx ', word)
 field.before(box)
 box.append(field, hint)
 field.placeholder = ' '
 let visible = false, timer, index = 0
 function refresh() {
  clearTimeout(timer)
  if (field === document.activeElement || field.value || document.hidden) return
  if (reduced.matches || !visible) {
   hint.textContent = 'Prøv fx mekaniker eller kaffe'
   return
  }
  hint.replaceChildren('Prøv fx ', word)
  let length = 0, deleting = false
  function tick() {
   const example = examples[index]
   length += deleting ? -1 : 1
   word.textContent = example.slice(0, length)
   let delay = deleting ? 65 : 115
   if (length === example.length) {
    deleting = true
    delay = 1200
   } else if (!length) {
    deleting = false
    index = (index + 1) % examples.length
    delay = 230
   }
   timer = setTimeout(tick, delay)
  }
  tick()
 }
 for (const event of ['focus','blur','input']) field.addEventListener(event, refresh)
 document.addEventListener('visibilitychange', refresh)
 reduced.addEventListener('change', refresh)
 el('clearAll').addEventListener('click', refresh)
 new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting
  refresh()
 }).observe(field)
}
animateSearchHint(q)
})()
