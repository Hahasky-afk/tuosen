const tagsByCode={"TS-001":["milk","plain"],"TS-002":["plain"],"TS-003":["sorona"],"TS-004":["plain"],"TS-005":["fleece","zip"],"TS-006":[],"TS-007":[],"TS-008":[],"TS-009":[],"TS-010":[],"TS-011":[],"TS-012":[],"TS-013":["milk"],"TS-014":["specTS-83"],"TS-015":[],"TS-016":[],"TS-017":[],"TS-018":[],"TS-019":[],"TS-020":[],"TS-021":[],"TS-022":[],"TS-023":[],"TS-024":["heavy"],"TS-025":["washed","heavy"],"TS-026":[],"TS-027":[],"TS-028":["zip"],"TS-029":["plain"],"TS-030":[],"TS-031":[],"TS-032":[],"TS-033":["pique","plain"],"TS-034":[],"TS-035":[],"TS-036":[],"TS-037":["plain"],"TS-038":[],"TS-039":[],"TS-040":[],"TS-041":["heavy"],"TS-042":[],"TS-043":["zip"],"TS-044":[],"TS-045":["zip"],"TS-046":["plain"],"TS-047":[],"TS-048":[],"TS-049":["washed","cord"],"TS-050":["plain"],"TS-051":[],"TS-052":["zip"],"TS-053":[],"TS-054":[],"TS-055":[],"TS-056":[],"TS-057":["knit","wide"],"TS-058":[],"TS-059":[],"TS-060":[],"TS-061":[],"TS-062":[],"TS-063":[],"TS-064":[],"TS-065":[],"TS-066":[],"TS-067":[],"TS-068":["specTS-87"],"TS-069":[],"TS-070":["specTS-90"],"TS-071":[],"TS-072":[],"TS-073":[],"TS-074":[],"TS-075":["knit","barrel","cargo"],"TS-076":[],"TS-077":[],"TS-078":[]};
const variantParents={"TS-001":"TS-001","TS-002":"TS-002","TS-003":"TS-003","TS-004":"TS-004","TS-005":"TS-005","TS-006":"TS-006","TS-007":"TS-007","TS-008":"TS-008","TS-009":"TS-009","TS-010":"TS-010","TS-011":"TS-011","TS-012":"TS-012","TS-013":"TS-013","TS-014":"TS-014","TS-015":"TS-015","TS-016":"TS-016","TS-017":"TS-017","TS-018":"TS-018","TS-019":"TS-019","TS-020":"TS-020","TS-021":"TS-021","TS-022":"TS-022","TS-023":"TS-023","TS-024":"TS-024","TS-025":"TS-025","TS-026":"TS-026","TS-027":"TS-027","TS-028":"TS-028","TS-029":"TS-029","TS-030":"TS-030","TS-031":"TS-031","TS-032":"TS-032","TS-033":"TS-033","TS-034":"TS-034","TS-035":"TS-035","TS-036":"TS-036","TS-037":"TS-037","TS-038":"TS-038","TS-039":"TS-039","TS-040":"TS-040","TS-041":"TS-041","TS-042":"TS-042","TS-043":"TS-043","TS-044":"TS-044","TS-045":"TS-045","TS-046":"TS-046","TS-047":"TS-047","TS-048":"TS-048","TS-049":"TS-049","TS-050":"TS-050","TS-051":"TS-051","TS-052":"TS-052","TS-053":"TS-053","TS-054":"TS-054","TS-055":"TS-055","TS-056":"TS-056","TS-057":"TS-057","TS-058":"TS-058","TS-059":"TS-059","TS-060":"TS-060","TS-061":"TS-061","TS-062":"TS-062","TS-063":"TS-063","TS-064":"TS-064","TS-065":"TS-065","TS-066":"TS-066","TS-067":"TS-067","TS-068":"TS-068","TS-069":"TS-069","TS-070":"TS-070","TS-071":"TS-071","TS-072":"TS-072","TS-073":"TS-073","TS-074":"TS-074","TS-075":"TS-075","TS-076":"TS-076","TS-077":"TS-077","TS-078":"TS-078"};
let previews={};
const previewsReady=(()=>{
 const tpl=document.getElementById('product-previews');
 if(tpl){try{previews=JSON.parse(tpl.content.textContent);return Promise.resolve()}catch{}}
 return Promise.resolve(); return fetch('/product-previews.json?v='+(document.documentElement.dataset.pv||'')).then(r=>r.ok?r.json():{}).then(d=>{if(d&&typeof d==='object')previews=d}).catch(()=>{});
})();
function conceptPhoto(code,label){
 const src='/'+'studio/'+code+'-01.webp?v=261222p';
 return '<picture><source srcset="'+src+'" type="image/webp"><img class="concept" data-full="'+src+'" src="'+src+'" alt="'+label+'" width="600" height="800" loading="lazy" decoding="async"></picture>';
}
function track(event,params){
 try{
  if(typeof window.gtag==='function')window.gtag('event',event,params||{});
  else if(Array.isArray(window.dataLayer))window.dataLayer.push({event,...(params||{})});
 }catch{}
}
(function(){
const T=window.T||{};
const picked = new Set();
const initial = new URL(location.href);
const fromHash = initial.hash.match(/^#quote=([A-Za-z0-9_-]+)$/);
const rawCode=fromHash?.[1]||initial.searchParams.get('style');
const oldTone=window.tsAliases[rawCode];
const inquiryCode=oldTone?.[0]||rawCode;
const validCodes = Array.isArray(T.allCodes) ? T.allCodes : T.featured;
if(Array.isArray(validCodes) && validCodes.includes(inquiryCode)){
  const shade=oldTone?.[1]||initial.searchParams.get('shade');
  if(shade)window.setInquiryTone?.(inquiryCode,shade);
  picked.add(window.tsKey(inquiryCode));initial.searchParams.delete('shade');initial.searchParams.delete('style');
  if(fromHash){
    initial.hash='contact';
    requestAnimationFrame(()=>document.getElementById('contact')?.scrollIntoView({behavior:'instant'}));
  }
  history.replaceState(null,'',initial.href);
}
const C=T.cats||{},TG=T.tags||{},TSN=T.ts||{};
const grid=document.getElementById('grid'),moreBtn=document.getElementById('more'),cnt=document.getElementById('cnt'),srch=document.getElementById('srch');
let P=[],cat='all',q='',shown=0;const STEP=10;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function hasCode(key){const code=key.split("~")[0];return P.some(row=>row[0]===code||(Array.isArray(row[6])&&row[6].some(s=>s[1]===code)))}
function card([code,img,k,t,z,b,sw]){
 const name=TSN[code]||C[k[0]]||code;
 const tags=t.map(x=>TG[x]).filter(Boolean).slice(0,2);
 const photo=conceptPhoto(code,esc(name));
 const href=(T.up||'')+'styles/'+code.toLowerCase()+'/';
 const image=T.featured.includes(code)?'<a class="ph" href="'+href+'" aria-label="'+esc(T.details+' '+code)+'">'+photo+'<span><svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24" style="vertical-align:-.125em;display:inline-block" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M5 5h14v14"/></svg></span></a>':'<div class="ph">'+photo+'</div>';
 const dots=Array.isArray(sw)&&sw.length>1?'<div class="swatches" role="group" aria-label="'+({es:'Colores',fr:'Coloris',pt:'Cores',ar:'الألوان','zh-Hans':'颜色','zh-Hant':'顏色'}[document.documentElement.lang]||'Colors')+'">'+sw.map(([hex,vc],i)=>'<button type="button" class="sw" data-code="'+esc(vc)+'" style="background:'+esc(hex)+'" aria-pressed="'+(i===0)+'" aria-label="'+esc(TSN[vc]||vc)+'" title="'+esc(TSN[vc]||vc)+'"></button>').join('')+'</div>':'';
 return '<article class="item">'+image+dots+'<div class="tx"><div class="row"><bdi>'+esc(code)+'</bdi><bdi>'+esc(z||'')+'</bdi></div><h3>'+esc(name)+'</h3>'+(tags.length?'<p>'+tags.map(esc).join(' · ')+'</p>':'')+'<button type="button" class="add" data-code="'+esc(code)+'" aria-pressed="'+picked.has(window.tsKey(code))+'">'+esc(picked.has(window.tsKey(code))?T.added:T.add)+'</button></div></article>';
}
const setsStart='TS-077';
function queryCode(){
 const match=q.trim().toUpperCase().match(/^(?:TS[\s-]*)?(\d{1,3})$/);
 return match?'TS-'+match[1].padStart(2,'0'):'';
}
function list(){
 const raw=queryCode(),alias=window.tsAliases[raw],c=alias?.[0]||raw;
 if(alias&&alias[1])window.setInquiryTone(c,alias[1]);
 const term=q.trim().toLowerCase();
 return P.filter(([code,img,cats,tags,z,b,sw])=>{
   const codes=sw?sw.map(x=>x[1]):[code];
   if(!c&&cat!=='all'&&!cats.includes(cat))return false;
   if(c)return codes.includes(c);
   return !term||[...codes.flatMap(x=>[x,TSN[x],...window.tsColors(x)]),...cats.map(i=>C[i]),...tags.map(i=>TG[i])].join(' ').toLowerCase().includes(term)
 });
}
function draw(reset){const L=list();if(reset){shown=0;grid.innerHTML=''}
 const next=L.slice(shown,shown+(cat==='all'||T.full?L.length:cat==='tees'?12:STEP));
 grid.insertAdjacentHTML('beforeend',next.map(o=>{
   const str=card(o);return cat==='all'&&!q&&o[0]===setsStart?str.replace('class="item"','class="item" style="grid-column-start:1"'):str;
 }).join(''));shown+=next.length;
 const lookup=window.tsAliases[queryCode()]?.[0]||queryCode();
 if(lookup){const hit=grid.querySelector('.sw[data-code="'+lookup+'"]');if(hit)hit.click()}
 cnt.textContent=!L.length?T.empty:(T.count||'{n}').replace('{n}',L.length);if(moreBtn)moreBtn.parentElement.hidden=shown>=L.length}
function setCat(c){cat=c;document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.c===c));if(P.length&&full)draw(true)}
// The English home page shows a few picked styles only. The search box marks a page with the full catalog.
const full=!!srch;
moreBtn?.addEventListener('click',()=>draw(false));
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>setCat(b.dataset.c)));
document.querySelectorAll('a[data-c]').forEach(a=>a.addEventListener('click',()=>setCat(a.dataset.c)));
const filterFromUrl = new URL(location.href).searchParams.get('collection');
if (filterFromUrl && !full && T.catalog) location.replace(T.catalog+'?collection='+encodeURIComponent(filterFromUrl));
if (filterFromUrl && [...document.querySelectorAll('.filters button')].some(el=>el.dataset.c===filterFromUrl)) setCat(filterFromUrl);
let st;srch?.addEventListener('input',()=>{clearTimeout(st);st=setTimeout(()=>{q=srch.value;if(queryCode()&&cat!=="all")setCat("all");else draw(true)},150)});
// The embedded catalogue is versioned with the translated product names.
async function catalogue(){
 try{
   const rows=JSON.parse(document.getElementById('catalog-backup').content.textContent);
   if(Array.isArray(rows)&&rows.length)return rows;
 }catch{}
 const abort=new AbortController(), deadline=setTimeout(()=>abort.abort(),5000);
 try{
   const response=await fetch('/products.json?v='+(document.documentElement.dataset.pv||''),{signal:abort.signal});
   if(!response.ok)throw Error('Catalogue unavailable');
   return await response.json();
 }finally{clearTimeout(deadline)}
}
(function load(n){
 Promise.all([catalogue(),previewsReady]).then(([d])=>{if(!Array.isArray(d))throw new Error('Invalid catalogue');P=d.filter(p=>Array.isArray(p)&&typeof p[0]==='string'&&typeof p[1]==='string'&&/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(p[1])&&Array.isArray(p[2])&&Array.isArray(p[3]));picked.forEach(code=>{if(!hasCode(code))picked.delete(code)});if(full){if(cat==='all'&&!q&&grid.querySelectorAll('.item').length===P.length)shown=P.length;else draw(true)}drawPicked()}).catch(()=>{if(n<3)setTimeout(()=>load(n+1),800*(n+1));else if(cnt)cnt.textContent=''})})(0);
const box=document.getElementById('picked'),cta=document.getElementById('top-cta'),ctaTxt=cta.firstChild.textContent.trim();
document.addEventListener('shadechange',drawPicked);
// One selected style: photo, name and the chosen options as short tags.
function pickedRow(key){
 const [code,tone]=key.split('~'),name=TSN[code]||code,n=+tone||0;
 const [first,...rest]=window.styleWithTone(key).split(' · ');
 const shade=first.match(/\((.*)\)$/)?.[1],order=['XS','S','M','L','XL','2XL','3XL','4XL','5XL'];
 const tags=rest.map(t=>{
  if(/^Target /.test(t))return t.slice(7).replace(' GSM',' g/m²');
  if(/^F\d+ /.test(t))return t.replace(/^F\d+ /,'');
  if(/^Sizes /.test(t)){const a=t.slice(6).split('/'),i=a.map(x=>order.indexOf(x));return a.length>2&&i.every((x,k)=>x>=0&&(!k||x===i[k-1]+1))?a[0]+' – '+a.at(-1):a.join(', ')}
  return t;
 });
 if(shade)tags.unshift(shade);
 const src='/'+'studio/'+code+(n?'-c'+n:'')+'-01.webp?v=261222p',remove=document.getElementById('attachments').dataset.remove||'Remove';
 return `<div class="pk"><a href="${T.up||""}styles/${esc(code.toLowerCase())}/" tabindex="-1" aria-hidden="true"><img src="${esc(src)}" alt="" width="60" height="80" decoding="async"></a><div><small>${esc(code)}</small><b>${esc(name)}</b>${tags.length?'<p>'+tags.map(t=>'<i>'+esc(t)+'</i>').join('')+'</p>':''}</div><button type="button" data-code="${esc(key)}" aria-label="${esc(remove+' '+code)}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>`;
}
function drawPicked(){
  const quantity=document.getElementById('f-qty');
  if(quantity?.dataset.imported && (picked.size!==1||!window.styleWithTone([...picked][0]).includes(quantity.dataset.imported+' pcs'))){
    if(quantity.value===quantity.dataset.imported)quantity.value='';
    delete quantity.dataset.imported;
  }
  try { sessionStorage.setItem('tuosen-styles',JSON.stringify([...picked])); } catch {}
  const locale = document.documentElement.lang.toLowerCase().split('-')[0];
  const greetings = {
    en:'Hello Yang, please provide a wholesale quote and estimated production lead time.',
    es:'Hola Yang, ¿podrías enviarme una cotización y confirmar el plazo de producción?',
    pt:'Olá Yang, pode informar o preço e o prazo de produção?',
    fr:'Bonjour Yang, pouvez-vous nous transmettre un devis et un délai de production ?',
    zh:document.documentElement.lang==='zh-Hant'?'Yang 您好，請提供以下款式的批量報價及預計交期。':'Yang 您好，请提供以下款式的批量报价和预计交期。',
    ar:'مرحبًا يانغ، هل يمكنك تقديم عرض سعر وتحديد مدة الإنتاج؟'
  };
  const message = [greetings[locale] || greetings.en, [...picked].map(window.styleWithTone).join(', ')].filter(Boolean).join('\n');
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a => {
    const link = new URL(a.href);
    link.searchParams.set('text', message);
    a.href = link.toString();
  });

  if(box)box.innerHTML=picked.size?'<span class="pk-h">'+esc(T.picked)+' <i>'+picked.size+'</i></span>'+[...picked].map(pickedRow).join(''):'';
  cta.firstChild.textContent=picked.size?`${ctaTxt} (${picked.size})`:ctaTxt;
  document.querySelectorAll('.add').forEach(b=>{const on=picked.has(window.tsKey(b.dataset.code));b.setAttribute('aria-pressed',on);b.textContent=on?T.added:T.add});
}
grid.addEventListener('click',e=>{
 const sw=e.target.closest('.sw');
 if(sw){
  const item=sw.closest('.item'),vc=sw.dataset.code;
  const img=item.querySelector('img.concept');
  const picSrc=item.querySelector('picture source');
  const title=TSN[vc]||vc;
  const tags=(tagsByCode[vc]||[]).map(x=>TG[x]||TG[x.replace(/^specDV-.*$/,'spec'+vc)]).filter(Boolean).slice(0,2);
  let note=item.querySelector('.tx p');
  if(tags.length){if(!note){note=document.createElement('p');item.querySelector('h3').after(note)}note.textContent=tags.join(' · ')}else note?.remove();
  if(picSrc){picSrc.srcset='/'+'selection/webp/'+vc+'.webp'}
  if(img){img.src=previews[vc+'.jpg']||'/'+'selection/'+vc+'.jpg';img.dataset.full='/'+'selection/'+vc+'.jpg';img.alt=title}
  const bdi=item.querySelector('.row bdi:first-child');if(bdi)bdi.textContent=vc;
  const h3=item.querySelector('h3');if(h3)h3.textContent=title;
  const link=item.querySelector('a.ph');
  if(link){
    const dest=variantParents[vc]||vc;
    link.href=(T.up||'')+'styles/'+dest.toLowerCase()+'/'+(dest===vc?'':'#variant='+vc);
    link.setAttribute('aria-label',T.details+' '+vc);
  }
  const add=item.querySelector('.add');
  if(add){add.dataset.code=vc;const on=picked.has(window.tsKey(vc));add.setAttribute('aria-pressed',on);add.textContent=on?T.added:T.add}
  sw.parentElement.querySelectorAll('.sw').forEach(x=>x.setAttribute('aria-pressed',x===sw));
  return;
 }
 const b=e.target.closest('.add');if(!b)return;const c=window.tsKey(b.dataset.code);if(picked.has(c)){picked.delete(c);window.clearSpec?.(c)}else picked.add(c);if(picked.has(c))track('style_select',{style_code:c});drawPicked();
});
box?.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;picked.delete(b.dataset.code);window.clearSpec?.(b.dataset.code);drawPicked()});
let remembered=[];
try { remembered=JSON.parse(sessionStorage.getItem('tuosen-styles') || '[]'); } catch {}
if(Array.isArray(remembered)) remembered.map(window.tsRestore).filter(Boolean).forEach(c=>picked.add(c));
drawPicked();
addEventListener('pageshow', event => {
  if(!event.persisted)return;
  try{
    const old=JSON.parse(sessionStorage.getItem('tuosen-styles')||'[]');
    picked.clear();
    old.map(window.tsRestore).filter(c=>c&&hasCode(c)).forEach(c=>picked.add(c));
    drawPicked();
  }catch{}
});
const form=document.getElementById('q'),sent=document.getElementById('sent');
// The catalog page has no form: the picked styles wait in this tab until the home page opens.
if(!form)return;
const countInput=document.getElementById('f-qty');
if(countInput&&picked.size===1&&!countInput.value){
 const count=window.styleWithTone([...picked][0]).match(/(?:^| · )(\d+) pcs(?:$| · )/);
 if(count){countInput.value=count[1];countInput.dataset.imported=count[1]}
}
const statusNode=(id,role)=>{let n=document.getElementById(id);if(!n){n=document.createElement('p');n.id=id;n.setAttribute('role',role);n.hidden=true;form.appendChild(n)}return n};
const formError=statusNode('form-error','alert'),fallback=statusNode('form-fallback','status');
const M=T.formMessages||{};
let sending=false;
const contactBox=document.getElementById('f-wa');
function clearError(){formError.hidden=true;contactBox.removeAttribute('aria-invalid')}
function showError(key,contact=false){
  // A contact problem is shown right under that field, anything else above the button.
  const own=key==='needContact'||key==='badWa';
  if(own){contactBox.closest('label').after(formError);contactBox.setAttribute('aria-invalid','true')}
  else form.querySelector('button[type=submit]').before(formError);
  formError.textContent=M[key]||M.failed||'Unable to submit. Please try again.';formError.classList.toggle('soft',key==='failed');
  formError.hidden=false;fallback.hidden=!contact;
}
['f-wa','f-mail'].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener('input',()=>{sent.hidden=true;if(!formError.hidden&&fallback.hidden)clearError()})});
form.addEventListener('submit',async e=>{
  e.preventDefault();if(sending)return;
  sent.hidden=true;clearError();fallback.hidden=true;
  const f=e.target;
  const v=id=>{const el=document.getElementById(id);return el?el.value.trim():''};
  const wa=v('f-wa'),mail=v('f-mail')||(wa.includes('@')?wa:'');
  if(!wa&&!mail){showError('needContact');const el=document.getElementById('f-wa');if(el)el.focus();return}
  if((wa.includes('@')&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(wa))||(!wa.includes('@')&&wa.length<3)){showError('badWa');const el=document.getElementById('f-wa');if(el)el.focus();return}
  if(!f.checkValidity()){f.reportValidity();return}
  const fl=[...document.getElementById('f-files').files];
  if(fl.length>5){showError('tooMany');return}
  if(fl.reduce((a,x)=>a+x.size,0)>10e6){showError('tooLarge');return}
  if(fl.some(x=>!/\.(jpe?g|png|pdf)$/i.test(x.name))){showError('badType');return}
  if(v('f-hp')){showError('failed',true);return}
  const submittedCodes=[...picked];
  const subj=('Inquiry from '+(v('f-co')||v('f-name')||wa)+(v('f-country')?' ('+v('f-country')+')':'')+(wa?' ['+wa+']':'')).replace(/[\r\n]/g,' ').slice(0,250);
  const tsInput=f.querySelector('input[name="cf-turnstile-response"]');
  const data={_subject:subj,_template:'box',name:v('f-name'),whatsapp:wa,country:v('f-country'),company:v('f-co'),product:v('f-prod'),quantity:v('f-qty'),styles:submittedCodes.map(k=>{let txt=window.styleWithTone(k);return submittedCodes.length===1&&countInput?.dataset.imported&&/^\d+$/.test(v('f-qty'))?txt.replace(/\d+ pcs(?= · |$)/,v('f-qty')+' pcs'):txt}).join(', ')||'-',language:document.documentElement.lang,message:v('f-msg'),_honey:v('f-hp')};
  if(tsInput&&tsInput.value)data['cf-turnstile-response']=tsInput.value;
  if(mail){data._replyto=mail;data.email=mail}
  const buildReq=()=>{
    if(fl.length){const fd=new FormData();Object.entries(data).forEach(([k,x])=>fd.append(k,x));fl.forEach((x,i)=>fd.append('attachment'+(i?i+1:''),x));return {method:'POST',headers:{Accept:'application/json'},body:fd}}
    return {method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)};
  };
  const controller=new AbortController();
  sending=true;const controls=[...f.elements].filter(x=>!x.disabled);controls.forEach(x=>x.disabled=true);
  f.setAttribute('aria-busy','true');const timeout=setTimeout(()=>controller.abort(),fl.length?42000:19000);
  const targetEmail=T.email||'yang@tuosenapparel.com';
  async function postTo(url,ms){
    const req=buildReq(),own=new AbortController(),stop=()=>own.abort(),cut=setTimeout(stop,ms);
    controller.signal.addEventListener('abort',stop);req.signal=own.signal;
    try{return await read(await fetch(url,req))}finally{clearTimeout(cut)}
  }
  async function read(r){
    if(!r.ok)throw new Error('HTTP '+r.status);
    const d=await r.json();
    if(d.success!==true&&String(d.success)!=='true')throw new Error('Rejected');
    return d;
  }
  try{
    try{await postTo('/api/inquiry',fl.length?20000:10000)}
    catch(apiErr){await postTo('https://formsubmit.co/ajax/'+encodeURIComponent(targetEmail),fl.length?20000:8000)}
    track('inquiry_submit',{styles_count:submittedCodes.length,language:document.documentElement.lang});
    f.reset();submittedCodes.forEach(code=>{picked.delete(code);window.clearSpec?.(code)});drawPicked();sent.hidden=false;sent.scrollIntoView({block:'nearest'});
  }catch(err){
    // Nothing the buyer typed gets lost: both links carry the whole inquiry.
    const text=[data.message,data.styles!=='-'&&data.styles,data.quantity&&'Quantity: '+data.quantity,data.country&&'Ship to: '+data.country,'Contact: '+wa].filter(Boolean).join('\n').slice(0,1500);
    fallback.querySelectorAll('a').forEach(a=>{
      if(a.href.includes('wa.me'))a.href='https://wa.me/8615549315379?text='+encodeURIComponent(text);
      if(a.href.startsWith('mailto:'))a.href='mailto:'+targetEmail+'?subject='+encodeURIComponent(subj)+'&body='+encodeURIComponent(text);
    });
    showError('failed',true)}
  finally{clearTimeout(timeout);sending=false;controls.forEach(x=>x.disabled=false);f.removeAttribute('aria-busy')}
});
const fv=document.getElementById('filmv'),fb=document.getElementById('filmbox');
const hero=document.querySelector('.hero video'),pause=document.querySelector('.hero-toggle');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const mediaBase='/'.slice(0,-1);
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-track]');
 if(el)track(el.dataset.track+'_click',{page_type:'home',styles_count:picked.size,language:document.documentElement.lang});
});
const net=navigator.connection;
const limited=net?.saveData || ['slow-2g','2g','3g'].includes(net?.effectiveType);
const updatePause=()=>{
  pause.setAttribute('aria-pressed',String(hero.paused));
};
hero.muted=true;
hero.onplay=hero.onpause=updatePause;updatePause();
// Progressive local fallback without blocked third-party mirrors: try HD first, then step down cleanly on slow networks.
function playback(el, sources, timeouts, failed){
  let attempt=0, timer, wanted=false;
  const clear=()=>clearTimeout(timer);
  function advance(){
    if(!wanted)return;
    clear();
    if(attempt+1>=sources.length){wanted=false;el.pause();el.removeAttribute('src');el.load();attempt=0;failed();return}
    attempt++;start();
  }
  function start(){
    wanted=true;
    const src=sources[attempt];
    if(el.getAttribute('src')!==src)el.src=src;
    clear();
    if(!el.currentTime){
      const ms=timeouts[attempt]||18000;
      timer=setTimeout(()=>advance(),ms);
    }
    el.play().catch(e=>{
      if(el.getAttribute('src')!==src||e.name==='AbortError'||!wanted)return;
      if(e.name==='NotAllowedError'){clear();wanted=false;failed()}
      else if(!el.error)advance();
    });
  }
  el.addEventListener('playing',clear);
  el.addEventListener('error',()=>{if(el.error)advance()});
  return {start,stop(){wanted=false;clear();el.pause()}};
}
const regular=mediaBase+'/video/hero.mp4';
const heroMid=mediaBase+'/video/hero-900.mp4';
const lite=mediaBase+'/video/loop-lite.mp4?v=30';
const filmMain=mediaBase+'/film.mp4?v=8';
const tourLite=mediaBase+'/video/tour-lite.mp4?v=32';
const loop=playback(
  hero,
  matchMedia('(max-width:768px)').matches?[heroMid,lite]:[regular,heroMid,lite],
  matchMedia('(max-width:768px)').matches?[15000,18000]:[12000,12000,18000],
  updatePause
);
const tour=playback(
  fv,
  limited?[tourLite]:[filmMain,tourLite],
  limited?[25000]:[5500,25000],
  ()=>{fb.classList.remove('on');fv.controls=false}
);
// Save-data, slow networks and reduced motion keep the poster. Phones start the video only after the page has loaded.
if(limited)pause.hidden=true;
else if(!reduced.matches){
  if(!matchMedia('(max-width:768px)').matches||document.readyState==='complete')loop.start();
  else addEventListener('load',()=>setTimeout(()=>{if(scrollY<innerHeight&&fv.paused)loop.start()},400),{once:true});
}
let resumeLoop=false;
function syncBackground(){
  const visible=!document.hidden && hero.getBoundingClientRect().bottom>0;
  if(!visible&&!hero.paused){resumeLoop=true;loop.stop()}
  else if(visible&&resumeLoop&&fv.paused&&!reduced.matches){resumeLoop=false;loop.start()}
}
document.addEventListener('visibilitychange',syncBackground);
if('IntersectionObserver' in window)new IntersectionObserver(syncBackground).observe(hero);
pause.onclick=()=>{if(hero.paused){fv.pause();loop.start()}else loop.stop()};
fv.onplay=()=>{resumeLoop=false;loop.stop()};
fv.onplaying=()=>fb.classList.add('on');
const playTour=()=>{loop.stop();fv.controls=true;tour.start()};
document.getElementById('filmplay').addEventListener('click',playTour);
const floating=document.querySelector('.float');
const faqBlock=document.querySelector('#faq'),contactBlock=document.querySelector('#contact');
const pin=()=>{
  const inFAQ=innerWidth<=960 && faqBlock.getBoundingClientRect().top<innerHeight;
  const bounds = grid.getBoundingClientRect();
  const coversCatalog = bounds.top < innerHeight && bounds.bottom > innerHeight-92;
  floating.hidden=coversCatalog||scrollY<250||inFAQ||contactBlock.getBoundingClientRect().top<innerHeight*.85;
};
addEventListener('resize',pin,{passive:true});
addEventListener('scroll',pin,{passive:true});pin();
})();

(() => {
 const panel = document.getElementById('registry');
 if (!panel || !panel.showModal) return;
 const link = document.querySelector('.registry-link');
 link.addEventListener('click', event => {
   if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
   event.preventDefault();
   panel.showModal();
 });
 if(location.hash==='#film' && new URL(location.href).searchParams.get('document')==='registration')panel.showModal();
 panel.querySelector('button').addEventListener('click', () => panel.close());
 panel.addEventListener('click', event => {
   if (event.target !== panel) return;
   const box = panel.getBoundingClientRect();
   if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) panel.close();
 });
})();

(() => {
  const lb = document.getElementById('ws-lightbox');
  const cards = [...document.querySelectorAll('#facility .ws-card[data-ws-src]')];
  if (!lb || !lb.showModal || !cards.length) return;
  const img = document.getElementById('ws-lb-img');
  const cap = document.getElementById('ws-lb-cap');
  const cnt = document.getElementById('ws-lb-cnt');
  let cur = 0;
  function show(idx) {
    cur = (idx + cards.length) % cards.length;
    const c = cards[cur];
    img.src = c.dataset.wsSrc || '';
    img.alt = c.dataset.wsCaption || '';
    cap.textContent = c.dataset.wsCaption || '';
    cnt.textContent = `${String(cur + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
  }
  function openAt(idx) { show(idx); if (!lb.open) lb.showModal(); }
  cards.forEach((c, i) => {
    c.addEventListener('click', () => openAt(i));
    c.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAt(i); }
    });
  });
  lb.querySelector('.ws-lb-close').addEventListener('click', () => lb.close());
  lb.querySelector('.ws-lb-prev').addEventListener('click', () => show(cur - 1));
  lb.querySelector('.ws-lb-next').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(cur - 1);
    else if (e.key === 'ArrowRight') show(cur + 1);
  });
})();
