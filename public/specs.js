(()=>{
'use strict';
const db={"fabric":{"F01":{"en":"Cotton jersey","zh":"棉汗布","grams":[160,180,200,220,230]},"F02":{"en":"Heavy jersey","zh":"重磅汗布","grams":[230,240,280,320]},"F03":{"en":"Piqué","zh":"珠地布","grams":[180,200,220,240,260]},"F04":{"en":"Sport mesh","zh":"运动网眼布","grams":[120,150,180,200]},"F05":{"en":"French terry","zh":"毛圈布","grams":[220,260,300,340,380]},"F06":{"en":"Brushed fleece","zh":"抓绒卫衣布","grams":[280,320,360,400,450]},"F07":{"en":"Polar fleece","zh":"摇粒绒","grams":[200,240,280,320]},"F08":{"en":"Nylon shell","zh":"尼龙梭织","grams":[70,100,140]},"F09":{"en":"Canvas","zh":"帆布","grams":[220,280,340]},"F10":{"en":"Denim","zh":"牛仔布","grams":[270,340,400]},"F11":{"en":"Stretch jersey","zh":"弹力针织","grams":[150,180,200,220,250]},"F12":{"en":"Cotton twill","zh":"棉斜纹布","grams":[180,220,260,300]},"F13":{"en":"Shirting","zh":"衬衫布","grams":[110,140,170]},"F14":{"en":"Waffle knit","zh":"华夫格","grams":[200,240,280,320]},"F15":{"en":"Jacquard knit","zh":"提花针织","grams":[180,220,260]},"F16":{"en":"Stretch woven","zh":"弹力梭织","grams":[140,180,220,260]},"F17":{"en":"Plush pile","zh":"毛绒布","grams":[260,320,380]},"F18":{"en":"Coated shell","zh":"涂层面料","grams":[220,280,340]},"F19":{"en":"Coating","zh":"大衣面料","grams":[300,400,500]},"F20":{"en":"Suiting","zh":"西装面料","grams":[200,240,280]}},"charts":{"tank":{"title":"Wide-shoulder tank","zh":"无袖套肩背心","weight":null,"columns":["length","chest","shoulder"],"rows":[["S",69,102,35],["M",71,108,36],["L",73,113,37],["XL",75,118,38],["2XL",77,123,39]]},"shorts":{"title":"Elastic-waist shorts","zh":"松紧腰休闲短裤","weight":220,"columns":["waist","hip","outseam","inseam"],"rows":[["M",77,109,48.5,16],["L",81,113,49.5,16.5],["XL",85,117,50.5,17],["2XL",89,121,51.5,17.5]]},"washed":{"title":"Washed vintage tee","zh":"水洗复古短袖","weight":230,"columns":["length","chest","shoulder","sleeve"],"rows":[["S",68,106,52,20],["M",71,112,55,21.5],["L",74,118,58,23],["XL",77,124,61,24.5],["2XL",80,130,64,26]]},"crew":{"title":"Crewneck sweatshirt","zh":"圆领卫衣","weight":220,"columns":["length","chest","shoulder","sleeve"],"rows":[["S",70,110,47.5,63.5],["M",72,114,49,64],["L",74,119,50.8,64.5],["XL",76,124,52.6,65],["2XL",78,129,54.4,65.5],["3XL",80,134,56.2,66]]},"hood":{"title":"Pullover hoodie","zh":"连帽卫衣","weight":220,"columns":["length","chest","shoulder","sleeve"],"rows":[["S",70,110,47.5,63.5],["M",72,114,49,64],["L",74,119,50.8,64.5],["XL",76,124,52.6,65],["2XL",78,129,54.4,65.5],["3XL",80,134,56.2,66]]},"drop":{"title":"Drop-shoulder tee","zh":"落肩短袖","weight":180,"columns":["length","chest","shoulder","sleeve"],"rows":[["S",70,96,43,23.5],["M",71,104,45,24],["L",73,112,47,24.5],["XL",76,120,49,25],["2XL",80,128,52,25.5],["3XL",84,132,55,26],["4XL",87,142,58,26.5],["5XL",89,152,61,27]]}},"items":{"TS-001":{"f":["F01","F11","F02"],"g":[160,180,200,220],"chart":"drop","fit":"top"},"TS-023":{"f":["F01","F11","F02"],"g":[160,180,200,220],"chart":"drop","fit":"top"},"TS-030":{"f":["F01","F11","F02"],"g":[160,180,200,220],"fit":"top"},"TS-002":{"f":["F11","F01","F04"],"g":[150,180,200,220],"chart":"tank","fit":"top"},"TS-013":{"f":["F11","F01","F04"],"g":[150,180,200,220],"fit":"top"},"TS-014":{"f":["F11","F01","F04"],"g":[150,180,200,220],"fit":"top"},"TS-015":{"f":["F11","F01","F04"],"g":[150,180,200,220],"fit":"top"},"TS-003":{"f":["F11","F04"],"g":[150,180,200],"fit":"top"},"TS-007":{"f":["F11","F04"],"g":[150,180,200],"fit":"top"},"TS-019":{"f":["F11","F04"],"g":[150,180,200],"fit":"top"},"TS-026":{"f":["F11","F04"],"g":[150,180,200],"fit":"top"},"TS-027":{"f":["F11","F04"],"g":[150,180,200],"fit":"top"},"TS-028":{"f":["F11","F04"],"g":[150,180,200],"fit":"top"},"TS-031":{"f":["F11","F04"],"g":[150,180,200],"fit":"top"},"TS-037":{"f":["F11","F04"],"g":[150,180,200],"fit":"top"},"TS-038":{"f":["F11","F04"],"g":[150,180,200],"fit":"top"},"TS-078":{"f":["F11","F04"],"g":[150,180,200],"fit":"set"},"TS-004":{"f":["F13","F12"],"g":[110,140,170],"fit":"top"},"TS-020":{"f":["F13","F12"],"g":[110,140,170],"fit":"top"},"TS-005":{"f":["F07","F06"],"g":[200,240,280,320],"fit":"top"},"TS-048":{"f":["F07","F06"],"g":[200,240,280,320],"fit":"outer"},"TS-052":{"f":["F07","F06"],"g":[200,240,280,320],"fit":"outer"},"TS-006":{"f":["F05","F06"],"g":[220,260,300,340],"chart":"hood","fit":"top"},"TS-042":{"f":["F05","F06"],"g":[220,260,300,340],"fit":"top"},"TS-043":{"f":["F05","F06"],"g":[220,260,300,340],"fit":"top"},"TS-044":{"f":["F05","F06"],"g":[220,260,300,340],"fit":"top"},"TS-045":{"f":["F05","F06"],"g":[220,260,300,340],"fit":"top"},"TS-046":{"f":["F05","F06"],"g":[220,260,300,340],"chart":"crew","fit":"top"},"TS-047":{"f":["F05","F06"],"g":[220,260,300,340],"fit":"top"},"TS-057":{"f":["F05","F06"],"g":[220,260,300,340],"fit":"bottom"},"TS-060":{"f":["F05","F06"],"g":[220,260,300,340],"fit":"bottom"},"TS-063":{"f":["F05","F06"],"g":[220,260,300,340],"fit":"bottom"},"TS-075":{"f":["F05","F06"],"g":[220,260,300,340],"fit":"bottom"},"TS-008":{"f":["F08","F16"],"g":[70,100,140],"fit":"outer"},"TS-050":{"f":["F08","F16"],"g":[70,100,140],"fit":"outer"},"TS-051":{"f":["F08","F16"],"g":[70,100,140],"fit":"outer"},"TS-009":{"f":["F19","F17"],"g":[300,400,500],"fit":"outer"},"TS-055":{"f":["F19","F17"],"g":[300,400,500],"fit":"outer"},"TS-010":{"f":["F15","F03"],"g":[180,220,260],"fit":"top"},"TS-017":{"f":["F15","F03"],"g":[180,220,260],"fit":"top"},"TS-018":{"f":["F15","F03"],"g":[180,220,260],"fit":"top"},"TS-021":{"f":["F15","F03"],"g":[180,220,260],"fit":"top"},"TS-011":{"f":["F17","F07"],"g":[260,320,380],"fit":"outer"},"TS-012":{"f":["F17","F07"],"g":[260,320,380],"fit":"outer"},"TS-016":{"f":["F03","F11"],"g":[180,200,220,240],"fit":"top"},"TS-033":{"f":["F03","F11"],"g":[180,200,220,240],"fit":"top"},"TS-034":{"f":["F03","F11"],"g":[180,200,220,240],"fit":"top"},"TS-035":{"f":["F03","F11"],"g":[180,200,220,240],"fit":"top"},"TS-036":{"f":["F03","F11"],"g":[180,200,220,240],"fit":"top"},"TS-039":{"f":["F03","F11"],"g":[180,200,220,240],"fit":"top"},"TS-022":{"f":["F18"],"g":[220,280,340],"fit":"outer"},"TS-024":{"f":["F02","F01"],"g":[230,240,280,320],"fit":"top"},"TS-025":{"f":["F02","F01"],"g":[230,240,280,320],"chart":"washed","fit":"top"},"TS-029":{"f":["F01","F11"],"g":[160,180,200,220],"fit":"top"},"TS-032":{"f":["F01","F11"],"g":[160,180,200,220],"fit":"top"},"TS-040":{"f":["F06","F05"],"g":[280,320,360,400],"fit":"top"},"TS-041":{"f":["F06","F05"],"g":[280,320,360,400],"fit":"top"},"TS-049":{"f":["F09","F12"],"g":[220,280,340],"fit":"outer"},"TS-053":{"f":["F10"],"g":[270,340,400],"fit":"outer"},"TS-054":{"f":["F12","F16","F09"],"g":[180,220,260,300],"fit":"outer"},"TS-056":{"f":["F12","F16","F09"],"g":[180,220,260,300],"fit":"bottom"},"TS-058":{"f":["F12","F16","F09"],"g":[180,220,260,300],"fit":"bottom"},"TS-059":{"f":["F12","F16","F09"],"g":[180,220,260,300],"fit":"bottom"},"TS-067":{"f":["F12","F16","F09"],"g":[180,220,260,300],"fit":"bottom"},"TS-068":{"f":["F12","F16","F09"],"g":[180,220,260,300],"fit":"bottom"},"TS-061":{"f":["F14"],"g":[200,240,280,320],"fit":"bottom"},"TS-062":{"f":["F05","F11","F16"],"g":[180,200,220,260],"chart":"shorts","fit":"bottom"},"TS-064":{"f":["F11"],"g":[180,200,220,250],"fit":"bottom"},"TS-071":{"f":["F11"],"g":[180,200,220,250],"fit":"bottom"},"TS-076":{"f":["F11"],"g":[180,200,220,250],"fit":"bottom"},"TS-065":{"f":["F16","F11"],"g":[140,180,220,260],"fit":"bottom"},"TS-070":{"f":["F16","F11"],"g":[140,180,220,260],"fit":"bottom"},"TS-072":{"f":["F16","F11"],"g":[140,180,220,260],"fit":"bottom"},"TS-073":{"f":["F16","F11"],"g":[140,180,220,260],"fit":"bottom"},"TS-074":{"f":["F16","F11"],"g":[140,180,220,260],"fit":"bottom"},"TS-066":{"f":["F20","F16"],"g":[200,240,280],"fit":"bottom"},"TS-077":{"f":["F20","F16"],"g":[200,240,280],"fit":"outer"},"TS-069":{"f":["F04","F11"],"g":[120,150,180,200],"fit":"bottom"}}};
const lang=document.documentElement.lang.slice(0,2),cn=lang==='zh';
const cloth={"es":["Punto jersey de algodón","Jersey grueso","Piqué","Malla deportiva","French terry","Felpa afelpada","Forro polar","Nailon plano","Lona","Denim","Jersey elástico","Sarga de algodón","Tela de camisería","Punto waffle","Punto jacquard","Tejido plano elástico","Pelo afelpado","Tejido recubierto","Paño para abrigo","Tela de sastrería"],"pt":["Meia-malha de algodão","Meia-malha encorpada","Piquê","Tela esportiva","Moletom sem felpa","Moletom felpado","Fleece","Nylon plano","Lona","Jeans","Malha com elastano","Sarja de algodão","Tecido de camisa","Malha waffle","Malha jacquard","Tecido plano com elastano","Pelúcia","Tecido revestido","Lã para casaco","Tecido de alfaiataria"],"fr":["Jersey de coton","Jersey épais","Piqué","Maille ajourée","Molleton non gratté","Molleton gratté","Polaire","Nylon tissé","Toile de coton","Denim","Jersey stretch","Sergé de coton","Tissu chemise","Maille gaufrée","Maille jacquard","Tissé stretch","Peluche","Tissu enduit","Drap de manteau","Tissu tailleur"],"ar":["جيرسيه قطن","جيرسيه ثقيل","بيكيه","قماش شبكي رياضي","فرنش تيري","فليس ممشّط","بولار فليس","نايلون منسوج","كانفاس","دنيم","جيرسيه مطاطي","تويل قطن","قماش قمصان","وافل","جاكار محبوك","منسوج مطاطي","قماش وبري","قماش مطلي","قماش معاطف","قماش بدلات"]}[lang];
if(cloth)Object.keys(db.fabric).forEach(k=>{db.fabric[k].en=cloth[+k.slice(1)-1]});
// Traditional Chinese pages reuse the Simplified strings, character by character.
const hantPairs=document.documentElement.lang==='zh-Hant'?'个個为為义義于於仅僅们們价價会會体體侧側关關内內准準动動匀勻华華卫衛参參发發后後围圍图圖圆圓坠墜复復实實宽寬层層带帶开開弹彈择擇摇搖数數无無构構标標样樣泽澤涂塗点點现現码碼确確签籤紧緊纹紋细細织織绒絨结結绣繡网網腻膩艺藝荐薦衬襯装裝裤褲规規触觸认認询詢请請轮輪软軟轻輕输輸运運连連选選针針长長闭閉闲閒项項领領颜顏龙龍松鬆制製这這':'';
const hant=t=>hantPairs?t.replace(/[\u4e00-\u9fff]/g,c=>{const i=hantPairs.indexOf(c);return i>=0&&i%2===0?hantPairs[i+1]:c}):t;
for(const row of [...Object.values(db.fabric),...Object.values(db.charts)])row.zh=hant(row.zh);
const tr=(en,zh,es,pt,fr,ar)=>({zh:hant(zh),es,pt,fr,ar}[lang]||en);
const say=tr(
'Skip anything you are not sure about. We will suggest what suits this style.|Clear choices|Tap the smallest and the largest size.|Light|Heavy|Options',
'全部选填，不确定就留空，我们会按款式推荐。|清除选择|点第一个和最后一个尺码，可选中整段。|轻|重|选项',
'Todo es opcional. Lo que deje en blanco se lo recomendamos según el modelo.|Borrar selección|Toque la primera y la última talla para elegir un rango.|Ligero|Pesado|Opciones',
'Tudo é opcional. O que ficar em branco, nós sugerimos para este modelo.|Limpar escolhas|Toque no primeiro e no último tamanho para selecionar o intervalo.|Leve|Pesado|Opções',
'Tout est facultatif. Laissez vide et nous vous conseillerons selon le modèle.|Effacer les choix|Touchez la première et la dernière taille pour choisir une plage.|Léger|Lourd|Options',
'كل الخيارات اختيارية. اترك ما لا تعرفه وسنقترح الأنسب لهذا الموديل.|مسح الاختيارات|المس أول مقاس وآخر مقاس لتحديد النطاق.|خفيف|ثقيل|الخيارات'
).split('|');
const txt=tr(
'Fabric|Target weight|Sizes|Quantity (pcs)|Custom|Recommend for me|Fit|Regular|Relaxed|Oversized|Slim|Branding|Printing|Embroidery|Private label|Size guide|We confirm fabric, weight and measurements with your sample.|Select one or more sizes or send your size chart.|Other sizes|Target GSM|Fabric or composition|Reference measurements for a similar cut. Custom patterns are welcome.|Chest and waist are full circumferences. Measure a finished garment, not the body.|Garment measurements|Use my size chart|Other details',
'面料|目标克重|尺码|数量（件）|自定义|请推荐|版型|常规|宽松|廓形|修身|定制工艺|印花|刺绣|自有品牌标签|尺码参考|这些选项用于询价，面料、克重和尺寸以确认样为准。|可多选尺码，也可以提供自己的尺寸表。|其他尺码|输入克重|面料或成分|下表为相近版型的参考尺寸，可按原样或尺寸表开发。|胸围、腰围和臀围为整圈成衣尺寸。|成衣尺寸|使用我的尺寸表|其他要求',
'Tejido|Gramaje deseado|Tallas|Cantidad (uds.)|Otro|Recomiéndenme|Corte|Normal|Holgado|Oversize|Ajustado|Personalización|Estampado|Bordado|Marca propia|Guía de tallas|Opciones orientativas. Confirmamos tejido, gramaje y medidas con la muestra.|Elija tallas o envíe su tabla.|Otras tallas|Gramaje|Tejido o composición|Medidas de referencia de un corte similar. Aceptamos patrones propios.|Pecho y cintura son contornos completos de la prenda.|Medidas de prenda|Usar mi tabla|Otros detalles',
'Tecido|Gramatura desejada|Tamanhos|Quantidade (peças)|Outro|Pedir sugestão|Modelagem|Regular|Solta|Oversized|Ajustada|Personalização|Estampa|Bordado|Marca própria|Guia de tamanhos|Opções de referência. Confirme tecido, gramatura e medidas com a amostra.|Escolha tamanhos ou envie sua tabela.|Outros tamanhos|Gramatura|Tecido ou composição|Referência para um corte similar. Aceitamos moldes personalizados.|Peito e cintura são circunferências completas da peça.|Medidas da peça|Usar minha tabela|Outros detalhes',
'Tissu|Grammage cible|Tailles|Quantité (pièces)|Autre|Demander conseil|Coupe|Classique|Ample|Oversize|Ajustée|Personnalisation|Impression|Broderie|Marque privée|Guide des tailles|Options indicatives. Tissu, grammage et mesures à confirmer sur échantillon.|Choisissez les tailles ou envoyez votre barème.|Autres tailles|Grammage|Tissu ou composition|Mesures indicatives pour une coupe similaire. Patron sur demande.|La poitrine et la taille sont des tours complets du vêtement.|Mesures du vêtement|Mon barème|Autres détails',
'القماش|الوزن المطلوب|المقاسات|العدد بالقطعة|مخصص|اطلب اقتراحاً|القصة|عادية|مريحة|واسعة|ضيقة|التخصيص|طباعة|تطريز|علامة خاصة|دليل المقاسات|خيارات استرشادية. يُعتمد القماش والوزن والمقاسات حسب العينة.|اختر المقاسات أو أرسل جدولك.|مقاسات أخرى|الوزن|القماش أو التركيب|قياسات استرشادية لقصة مشابهة. يمكن تطوير نمط خاص.|الصدر والخصر محيط كامل للقطعة.|قياسات القطعة|جدولي الخاص|تفاصيل أخرى'
).split('|');
const custom=document.documentElement.lang==='zh-Hant'?'自訂':txt[4];
const heads=tr('Size|Length|Chest|Shoulder|Sleeve|Waist|Hip|Outseam|Inseam','尺码|衣长|胸围|肩宽|袖长|腰围|臀围|裤长|裤内长','Talla|Largo|Pecho|Hombro|Manga|Cintura|Cadera|Largo|Entrepierna','Tam.|Comp.|Peito|Ombro|Manga|Cintura|Quadril|Comp.|Entreperna','Taille|Long.|Poitrine|Épaules|Manche|Taille|Bassin|Extérieur|Entrejambe','مقاس|طول|صدر|كتف|كم|خصر|ورك|الطول|داخلي').split('|');
const cols='size length chest shoulder sleeve waist hip outseam inseam'.split(' ');
const sheet=document.querySelector('.sheet[data-parent]'),code=sheet?.dataset.parent,plan=db.items[code];
const sizes=document.getElementById('sizes');
const render=(tag,cl,html)=>{const el=document.createElement(tag);el.className=cl;el.innerHTML=html;return el};
const opt=(v,t)=>'<option value="'+v+'">'+t+'</option>';
const title=f=>(cn?f.zh:f.title)+(f.weight?' · '+f.weight+' GSM':'');
function guide(ref){
 const types=Object.keys(db.charts);
 if(ref)types.splice(0,types.length,ref);
 const d=render('details','ts-guide','<summary>'+txt[15]+(ref?' · '+(cn?db.charts[ref].zh:db.charts[ref].title):'')+'</summary><div class="ts-guide-body"><div class="ts-guide-row">'+(!ref?'<select aria-label="'+txt[15]+'">'+types.map(k=>opt(k,title(db.charts[k]))).join('')+'</select>':'<strong>'+(db.charts[ref]?.weight?(cn?hant('参考样衣'):tr('Sample','样衣','Muestra','Amostra','Échantillon','العينة'))+' · '+db.charts[ref].weight+' GSM':txt[23])+'</strong>')+'<button type="button" aria-label="cm / in" dir="ltr">cm / in</button></div><div class="ts-table"></div><small>'+txt[21]+' '+txt[22]+'</small></div>');
 let unit='cm';const sel=d.querySelector('select'),b=d.querySelector('button');
 function refresh(){
   const f=db.charts[sel?.value||ref];
   const line=(row,tag)=>'<tr>'+row.map(x=>'<'+tag+'>'+x+'</'+tag+'>').join('')+'</tr>';
   d.querySelector('.ts-table').innerHTML='<table><caption>'+((ref&&!db.charts[ref]?.weight)?unit:txt[23]+' · '+unit)+'</caption><thead>'+line([heads[0],...f.columns.map(x=>heads[cols.indexOf(x)])],'th')+'</thead><tbody>'+f.rows.map(([sz,...vals])=>line([sz,...vals.map(v=>unit==='cm'?v:(v/2.54).toFixed(1))],'td')).join('')+'</tbody></table>';
   b.textContent=unit==='cm'?'cm → in':'in → cm';
 }
 if(sel)sel.onchange=refresh;
 b.onclick=()=>{unit=unit==='cm'?'in':'cm';refresh()};refresh();return d;
}
const store='ts-specs-v1';let configs={};
try{const raw=JSON.parse(sessionStorage.getItem(store));if(raw&&typeof raw==='object'&&!Array.isArray(raw)) configs=raw}catch{}
const save=()=>{try{sessionStorage.setItem(store,JSON.stringify(configs))}catch{}};
const format=key=>{
 const val=configs[key];return typeof val==='string'?val.slice(0,340):'';
};
const previous=window.styleWithTone;
window.styleWithTone=key=>[previous(key),format(key)].filter(Boolean).join(' · ');
window.clearSpec=key=>{delete configs[key];save()};
const loc=new URL(location.href);
if(sizes){
 const cta=sizes.querySelector('a');
 sizes.insertBefore(guide(),cta);
 const raw=loc.hash.match(/^#quote=(TS-\d+)$/)?.[1],spec=loc.searchParams.get('spec'),tone=loc.searchParams.get('shade');
 if(raw&&db.items[raw]&&spec!==null){
  if(tone)window.setInquiryTone(raw,tone);
  const k=window.tsKey(raw);
  if(spec)configs[k]=spec.replace(/[\u0000-\u001F<>]/g,' ').slice(0,340);else delete configs[k];
  save();loc.searchParams.delete('spec');history.replaceState(null,'',loc);
 }
}
if(!plan)return;
const fields=render('div','ts-config','');
const select=(key,name,options)=>'<label><span>'+name+'</span><select class="ts-'+key+'">'+opt('',txt[5])+options+opt('custom',custom)+'</select></label>';
const input=(key,name,number=false)=>'<input aria-label="'+name+'" class="ts-'+key+'" placeholder="'+name+'" '+(number?'type="number" min="1" max="9999" inputmode="numeric"':'maxlength="50"')+' hidden>';
let s=plan.chart?db.charts[plan.chart].rows.map(r=>r[0]):['XS','S','M','L','XL','2XL','3XL'];
// Larger sizes go through “Custom”: every size is made to the buyer's own chart.
if(code==='TS-062')s=['2XL','3XL','4XL','5XL'];
fields.innerHTML='<div class="ts-lead"><strong>'+say[5]+'</strong><button type="button" class="ts-clear" hidden>'+say[1]+'</button><small>'+say[0]+'</small></div><div class="ts-opts">'+select('fabric',txt[0],plan.f.map(id=>opt(id,id+' · '+db.fabric[id][cn?'zh':'en'])).join(''))+select('weight',txt[1]+' · GSM','')+input('ownfabric',txt[20])+input('owngsm',txt[19],true)+'</div><div class="ts-sizes"><div class="ts-opt-head"><strong>'+txt[2]+'</strong><div class="ts-other"><button type="button" aria-pressed="false" class="ts-sizecustom">'+custom+'</button></div></div><div class="ts-seg" role="group" aria-label="'+txt[2]+'">'+s.map(x=>'<button type="button" aria-pressed="false">'+x+'</button>').join('')+'</div><small>'+say[2]+'</small>'+input('ownsize',txt[18])+'</div><div class="ts-opts">'+select('fit',txt[6],['Regular','Relaxed','Oversized','Slim'].map((x,i)=>opt(x,txt[7+i])).join(''))+'<label><span>'+txt[3]+'</span><input type="number" min="1" max="99999999" inputmode="numeric" class="ts-quantity" placeholder="'+tr('e.g. 500','如 500','p. ej., 500','ex.: 500','ex. 500','مثلاً 500')+'"></label>'+input('ownfit',txt[6])+'</div><details class="ts-trim"><summary>'+txt[11]+'</summary><div class="ts-chips">'+['Print','Embroidery','Private label'].map((x,i)=>'<button type="button" data-trim="'+x+'" aria-pressed="false">'+txt[12+i]+'</button>').join('')+'</div></details><small>'+txt[16]+'</small>';
// The buttons come first, so a quote needs no choices. A second quote button closes the options.
const actions=sheet.querySelector('.actions');
(sheet.querySelector('.spec')||actions).after(fields);
const again=actions.querySelector('.btn').cloneNode(true);
again.classList.add('ts-again');fields.append(again);
if(plan.chart)fields.querySelector('.ts-sizes').after(guide(plan.chart));
const get=key=>fields.querySelector('.ts-'+key),val=key=>get(key).value.trim().slice(0,50);
const weights=()=>{
 const options=db.fabric[val('fabric')]?.grams||plan.g;
 const now=val('weight');
 get('weight').innerHTML=opt('',txt[5])+options.map(g=>opt(g,g+' GSM')).join('')+opt('custom',custom);
 if(options.includes(+now)||now==='custom')get('weight').value=now;
};
weights();
const links=[...document.querySelectorAll('a[href*="#quote="],a[href^="https://wa.me/"]')];
function update(){
 const f=val('fabric'),g=val('weight'),fit=val('fit'),q=val('quantity');
 const customSize=get('sizecustom').getAttribute('aria-pressed')==='true';
 get('ownfabric').hidden=f!=='custom';get('owngsm').hidden=g!=='custom';get('ownsize').hidden=!customSize;get('ownfit').hidden=fit!=='custom';
 const chosen=[...fields.querySelectorAll('.ts-sizes button[aria-pressed=true]:not(.ts-sizecustom)')].map(b=>b.textContent);
 if(customSize)chosen.push(val('ownsize')||'Buyer size chart');
 const trim=[...fields.querySelectorAll('[data-trim][aria-pressed=true]')].map(b=>b.dataset.trim);
 const grams=g==='custom'?val('owngsm'):g;
 const data=[f==='custom'?val('ownfabric')||'Custom fabric':f&&f+' '+db.fabric[f].en,grams&&get('owngsm').validity.valid&&+grams>0?'Target '+grams+' GSM':'',chosen.length?'Sizes '+chosen.join('/'):'',fit==='custom'?val('ownfit')||'Custom fit':fit,q&&get('quantity').validity.valid?q+' pcs':'',trim.join(' + ')].filter(Boolean).join(' · ').slice(0,340);
 get('clear').hidden=!data;
 const key=window.tsKey(code);
 for(const a of links){
   const u=new URL(a.href);
   if(u.hostname==='wa.me'){
     if(!a.dataset.basic)a.dataset.basic=u.searchParams.get('text')||'';
     const state=previous(key);
     const shade=state.startsWith(code+' (')?state.slice(code.length+2,-1):'';
     u.searchParams.set('text',a.dataset.basic+(a.dataset.basic.includes(code)?'':' · '+code)+(shade?' / '+shade:'')+(data?'\n'+data:''));
   }else u.searchParams.set('spec',data);
   a.href=u.href;
 }
}
get('fabric').addEventListener('change',()=>{weights();update()});
fields.addEventListener('input',update);
fields.addEventListener('change',update);
const sizeButtons=[...fields.querySelectorAll('.ts-sizes .ts-seg button')];
const on=b=>b.getAttribute('aria-pressed')==='true',press=(b,v)=>b.setAttribute('aria-pressed',String(v));
fields.addEventListener('click',e=>{
 const b=e.target.closest('.ts-chips button,.ts-sizes button');
 if(b){
   const picked=sizeButtons.filter(on),at=sizeButtons.indexOf(b);
   if(at>=0&&picked.length===1&&picked[0]!==b){
     const from=sizeButtons.indexOf(picked[0]);
     sizeButtons.forEach((x,i)=>press(x,i>=Math.min(from,at)&&i<=Math.max(from,at)));
   }else press(b,!on(b));
   update();
   if(b===get('sizecustom')&&on(b))get('ownsize').focus();
 }
 if(e.target.closest('.ts-clear')){
   fields.querySelectorAll('select,input').forEach(x=>x.value='');
   fields.querySelectorAll('.ts-chips button,.ts-sizes button').forEach(x=>press(x,false));
   weights();paintWeight();syncVisual();update();
   sizeButtons[0].closest('.ts-config').querySelector('.ts-sample')?.focus({preventScroll:true});
 }
});
const mediaRoot = new URL('fabrics/',document.currentScript.src);
const swatch=id=>new URL(id+'.webp?v=261222p',mediaRoot).href;
const note=tr(
 'Preview picture. You approve the real fabric with your sample.','示意图，实际面料以确认样为准。',
 'Textura ilustrativa generada con IA. Color y acabado según muestra.','Textura ilustrativa gerada com IA. Cor e acabamento conforme a amostra.',
 'Texture indicative générée par IA. Couleur et finition selon échantillon.','نسيج توضيحي بالذكاء الاصطناعي. اللون والملمس حسب العينة المعتمدة.');
const fitNote=tr('For comparison only.','版型轮廓仅供参考。','Siluetas orientativas.','Silhuetas de referência.','Silhouettes indicatives.','القصات للتوضيح فقط.');
const props=[
 ['Soft and light. For T-shirts and prints.','细密平纹，布面平整'],
 ['Thick and firm. For boxy T-shirts.','织面紧密，廓形挺括'],
 ['Small raised cells. For polos.','微凸的蜂巢纹理'],
 ['Open holes, dries fast. For sportswear.','网孔清晰，开放结构'],
 ['Smooth outside, loops inside.','正面平整，背面毛圈'],
 ['Smooth outside, soft and warm inside.','内侧拉绒，触感柔软'],
 ['Short, dense pile on both sides.','均匀细密的短绒'],
 ['Light, tight weave. For coach jackets.','细密梭织，表面微光泽'],
 ['Thick and stiff. For work jackets.','紧密平纹，布身挺实'],
 ['Indigo twill, paler on the back.','清晰的斜纹纹路'],
 ['Smooth, stretches and springs back.','细针织面，带弹性'],
 ['Matt, fine diagonal lines. For chinos.','细斜纹，纹路清楚'],
 ['Thin and crisp. For shirts.','平整细密的梭织表面'],
 ['Deep square texture.','立体凹凸方格纹'],
 ['The pattern is knitted in, not printed.','织纹呈现图案'],
 ['Smooth weave with stretch. For trousers.','梭织结构，带弹性'],
 ['Curly and thick. For teddy jackets.','蓬松柔软的长绒'],
 ['Leather look with a textile back.','平整的涂层表面'],
 ['Thick felted surface. For coats.','表面绒毛细密'],
 ['Fine twill. For smart trousers.','纹理细腻，自然垂坠']
];
const make=(tag,cls,text)=>{
 const el=document.createElement(tag);el.className=cls;
 if(text!=null)el.textContent=text;
 return el;
};
const choice=(key,o,cls)=>{
 const b=make('button',cls);
 b.type='button';b.dataset.val=o.value;
 b.onclick=()=>{
   const select=get(key);
   // Pressing the chosen option again goes back to “recommend for me”.
   select.value=select.value===o.value?'':o.value;
   select.dispatchEvent(new Event('change',{bubbles:true}));
   if(select.value==='custom')get({weight:'owngsm',fabric:'ownfabric',fit:'ownfit'}[key]).focus();
 };
 return b;
};
const groups={};
for(const [key,title] of [['fabric',txt[0]],['weight',txt[1]+' · GSM'],['fit',txt[6]]]){
 const select=get(key),wrap=select.parentElement;
 const g=groups[key]=make('section','ts-options ts-options-'+key);
 wrap.hidden=true;wrap.before(g);
 g.setAttribute('aria-label',title);
 const bar=make('div','ts-opt-head');
 bar.append(make('strong','',title));
 const extra=make('div','ts-other');
 for (const o of select.options)if(o.value==='custom'){
   const b=choice(key,o,'');b.textContent=o.textContent;extra.append(b);
 }
 bar.append(extra);g.append(bar,make('div',key==='weight'?'ts-picks ts-seg':'ts-picks'));
}
const controls=key=>groups[key].querySelector('.ts-picks');
for(const id of plan.f){
 const f=db.fabric[id],name=cn?f.zh:f.en;
 const b=choice('fabric',{value:id},'ts-sample');
 const img=new Image();img.alt='';img.src=swatch(id);
 const line=make('span','');line.append(make('span','',name),make('small','',id));b.append(img,line);
 controls('fabric').append(b);
}
const legend=make('div','ts-legend');legend.setAttribute('aria-live','polite');
groups.fabric.append(legend);
const ends=make('div','ts-ends');ends.append(make('span','',say[3]),make('span','',say[4]));groups.weight.append(ends);
groups.fabric.after(get('ownfabric'));groups.weight.after(get('owngsm'));groups.fit.after(get('ownfit'));
function paintWeight(){
 const c=controls('weight');c.replaceChildren();
 for(const o of get('weight').options)if(o.value&&o.value!=='custom'){
   const b=choice('weight',o,'');b.setAttribute('aria-label',o.value+' GSM');b.append(make('i',''),make('span','',o.value));c.append(b);
 }
}
function silhouette(index) {
 const id=Number(code.slice(3));
 const width=[10,13.5,17.5,22][index],taper=[2,0,0,0][index];
 const shorts=[56,62,65,68,69,70,71].includes(id);
 const tank=[2,7,13,14,15].includes(id);
 const leg=[4,8,12.5,17.5][index],hem=shorts?40:55;
 let path;
 if(id===72)path='M-15 9H15L'+(width+5)+' 49H-'+(width+5)+'Z M-15 13H15 M-9 13L-13 49 M9 13L13 49';
 else if(id>=56&&id<=76)path='M-14 5H14L'+(width+3)+' 20L'+(leg+3)+' '+hem+'H3L0 23L-3 '+hem+'H-'+(leg+3)+'L-'+(width+3)+' 20Z M-14 10H14 M0 10V19';
 else {
   const long=id>=40||[4,5,6,8,9,11,12,16,17,18,29,36,37,45].includes(id);
   const w=width-taper,h=[32,44].includes(id)?42:[9,54,55].includes(id)?57:52;
   const shoulder=width+1;
   const side=s=>tank?'L'+s*10+' 7Q'+s*9+' 20 '+s*width+' 24L'+s*w+' '+h:
     'L'+s*shoulder+' 11L'+s*(width+9)+' '+(long?48:24)+'L'+s*(width+2)+' '+(long?49:28)+'L'+s*width+' 22L'+s*w+' '+h;
   path='M6 6'+side(1)+'H-'+w;
   const left=side(-1).split('L').slice(1);
   path+=tank?'L-'+width+' 24Q-9 20 -10 7L-6 6':'L'+left.slice(0,-1).reverse().join('L')+'L-6 6';
   path+='Q0 '+(tank?24:15)+' 6 6Z M-6 6Q0 8 6 6';
   if([4,8,9,11,12,20,22,42,45,49,50,51,52,53,54,55,77].includes(id))path+='M0 11V'+h;
 }
 // The ruler under each outline makes the width difference easy to compare.
 const half=id>=56&&id<=76?width+3:width;
 return '<svg aria-hidden="true" viewBox="-33 2 66 67" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"><path class="ts-body" d="'+path+'"/><path class="ts-rule" d="M-'+half+' 65H'+half+'M-'+half+' 62.5v5M'+half+' 62.5v5"/></svg>';
}
['Slim','Regular','Relaxed','Oversized'].forEach((value,i)=>{
 const o=[...get('fit').options].find(o=>o.value===value),b=choice('fit',o,'ts-cut');
 b.innerHTML=silhouette(i);b.append(make('span','',o.textContent));controls('fit').append(b);
});
groups.fit.append(make('small','',fitNote));
function syncVisual(){
 for(const [key,g] of Object.entries(groups)){
   for(const b of g.querySelectorAll('[data-val]'))b.setAttribute('aria-pressed',String(b.dataset.val===val(key)));
 }
 const id=val('fabric'),f=db.fabric[id];
 legend.hidden=!f;
 if(f){
   legend.replaceChildren();
   if(['en','zh'].includes(lang))legend.append(make('span','',cn?hant(props[+id.slice(1)-1][1]):props[+id.slice(1)-1][0]));
   legend.append(make('small','',note));
 }
}
fields.addEventListener('change',e=>{
 if(e.target===get('fabric'))paintWeight();
 if(e.target.matches('select'))syncVisual();
});
paintWeight();syncVisual();


document.addEventListener('shadechange',update);update();
})();
