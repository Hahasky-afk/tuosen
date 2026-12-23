(() => {
  const script = document.currentScript;
  const codes = new Set(script.dataset.codes.split(' '));
  const tones={"TS-001":[["Black","#19191b"],["White","#fdfdfc"]],"TS-002":[["Black","#19191b"],["Grey","#979899"]],"TS-003":[["White","#fdfdfc"],["Black","#19191b"],["Charcoal","#45464c"]],"TS-004":[["Denim blue","#536786"],["Black","#19191b"],["Olive","#4b4b32"]],"TS-005":[["Black","#19191b"],["Charcoal heather","#505155"],["Oatmeal & navy","#C6C4BC"]],"TS-006":[["Black","#19191b"],["White","#fdfdfc"],["Navy & yellow","#202842"],["Washed blue","#718699"],["Rust, layered hem","#764232"],["Grey, no pocket","#b7b8b6"]],"TS-007":[["Mint","#a3c8b0"],["White","#fdfdfc"],["Black","#19191b"],["Steel blue","#5c7297"],["Grey","#979899"]],"TS-008":[["White","#fdfdfc"],["Charcoal","#393a3b"]],"TS-010":[["Sand","#e0cba8"],["White","#fdfdfc"],["Olive","#575a40"],["Black","#19191b"]],"TS-016":[["Grey","#979899"],["White","#fdfdfc"]],"TS-017":[["White","#fdfdfc"],["Sand","#e0cba8"]],"TS-018":[["Grey","#979899"],["Black","#19191b"]],"TS-022":[["Brown","#543b30"],["Black","#19191b"],["Burgundy","#642d35"]],"TS-023":[["Lime","#c6f343"],["Navy, curved seam","#161e36"],["Grey & yellow","#f3dc79"],["Grey & burgundy","#702737"]],"TS-024":[["Taupe","#877268"],["Light heather grey","#cecece"],["Cocoa","#573528"],["Yellow, wide neckband","#F1E29B"]],"TS-026":[["Grey & charcoal","#525153"],["Navy & grey","#1e2a46"],["Grey & navy","#adb0b6"],["White, black piping","#EFECE6"],["Grey","#a3a3a3"],["Black & lime","#18181a"],["Cream, green panels","#ECEAE4"],["Burgundy & cream","#661926"],["Black, curved panels","#262726"],["Sage, shoulder panels","#869888"]],"TS-027":[["Blue, raglan","#376691"],["Charcoal, mesh panels","#393b3c"]],"TS-030":[["Cocoa","#4b2b22"],["Butter yellow","#ffeca5"],["Pink","#efa0b1"],["Grey, line print","#555259"]],"TS-031":[["Graphite","#515055"],["Slate blue","#566e93"],["Lime, flatlock","#B7C47B"]],"TS-033":[["Navy","#17243e"],["Sand","#d5bda1"],["Green","#136b43"],["Ice blue, tailored","#A6C4DD"],["Navy, slim","#162039"],["Blue, concealed placket","#206085"]],"TS-034":[["Green, sleeve stripe","#0D5B2F"],["Black, gold piping","#1E1F21"],["Navy, diagonal stripe","#192746"],["Sage, contrast cuffs","#9ba998"]],"TS-040":[["Heather grey","#b2b2b2"],["Ivory","#f0e5d0"],["Black","#19191b"],["Green, contrast stitching","#1D422B"],["Washed charcoal","#646466"],["Black, shoulder tacks","#18181A"],["Black, tacks & cords","#2E3033"],["Cream, blanket stitch","#f0e2c8"]],"TS-042":[["Mauve","#896476"],["Lilac","#af9baa"],["Brown, two-way zip","#4B392F"],["Charcoal, orange piping","#343638"],["Rose, two-way zip","#c98591"],["Light grey, layered hem","#b8b8b8"],["Grey, star patches","#8b898a"]],"TS-046":[["Cream","#ece2cd"],["Brown, flatlock","#43281b"],["Burgundy, rib trim","#7c1026"],["Charcoal, sleeve pocket","#474344"]],"TS-051":[["Navy & grey","#2b3242"],["Olive & black","#49543B"]],"TS-056":[["Khaki","#c0a17d"],["Olive","#575a40"],["Navy","#202945"],["White","#fdfdfc"],["Light grey","#c6c6c4"],["Stone","#b9aa99"]],"TS-057":[["Grey, drawcord","#b7b7b7"],["Grey, elastic waist","#cecece"]],"TS-058":[["Khaki","#c0a17d"],["Olive","#575a40"],["Grey","#979899"],["Black","#19191b"]],"TS-059":[["Charcoal","#393a3b"],["Navy","#202945"],["Olive","#575a40"]],"TS-061":[["Lavender","#b598c1"],["Mint","#a3c8b0"],["Forest green","#2d513a"],["Heather grey","#aeafb0"],["Off-white","#f0ebe3"],["Sky blue","#93aed3"],["Navy","#202945"],["Oatmeal","#d4c5b0"],["Coffee","#795641"]],"TS-062":[["Navy","#202945"],["Black","#19191b"]],"TS-063":[["Black","#19191b"],["Navy","#202945"]],"TS-064":[["Black","#19191b"],["White","#fdfdfc"],["Red","#bd1b28"],["Navy","#202945"],["Grey","#979899"],["Neon green","#94ef23"],["Purple","#773caf"]],"TS-065":[["Sky blue","#93aed3"],["Light grey","#c6c6c4"]],"TS-066":[["Khaki","#c0a17d"],["Marine blue","#344459"],["Dark navy","#171e31"],["Black","#19191b"],["Graphite","#4d5058"]],"TS-069":[["Blue, single layer","#386086"],["Black, double layer","#17171a"]],"TS-074":[["Grey, rib cuffs","#bcbcbc"],["Olive, ankle zip","#535737"]],"TS-078":[["Black & lime","#19191b"],["Grey & navy","#b0b2b6"]]};
  const savedTones = window.tuosenColors = {};
  try {const raw=JSON.parse(sessionStorage.getItem('ts-tone-v3')||'{}');for(const [k,v] of Object.entries(raw))if(Number.isInteger(v)&&tones[k]?.[v]) savedTones[k]=v} catch{}

  const aliases=window.tsAliases={"TS-01":["TS-001","Black"],"TS-12":["TS-002","Black"],"TS-09":["TS-003","White"],"TS-88":["TS-003","Charcoal"],"TS-29":["TS-004","Denim blue"],"TS-55":["TS-004","Olive"],"TS-06":["TS-005","Black"],"TS-78":["TS-005","Oatmeal & navy"],"TS-11":["TS-006","Black"],"TS-61":["TS-006","Navy & yellow"],"TS-107":["TS-006","Washed blue"],"TS-105":["TS-006","Rust, layered hem"],"TS-33":["TS-006","Grey, no pocket"],"TS-130":["TS-007","Mint"],"TS-131":["TS-008","White"],"TS-121":["TS-009",""],"TS-124":["TS-010","Sand"],"TS-120":["TS-011",""],"TS-122":["TS-012",""],"TS-10":["TS-013",""],"TS-83":["TS-014",""],"TS-138":["TS-015",""],"TS-136":["TS-016","Grey"],"TS-141":["TS-017","White"],"TS-128":["TS-018","Grey"],"TS-129":["TS-019",""],"TS-127":["TS-020",""],"TS-140":["TS-021",""],"TS-134":["TS-022","Brown"],"TS-37":["TS-023","Lime"],"TS-42":["TS-023","Navy, curved seam"],"TS-48":["TS-023","Grey & yellow"],"TS-49":["TS-023","Grey & burgundy"],"TS-50":["TS-024","Taupe"],"TS-63":["TS-024","Light heather grey"],"TS-64":["TS-024","Cocoa"],"TS-57":["TS-024","Yellow, wide neckband"],"TS-20":["TS-025",""],"TS-35":["TS-026","Grey & charcoal"],"TS-39":["TS-026","Navy & grey"],"TS-92":["TS-026","Grey & navy"],"TS-38":["TS-026","White, black piping"],"TS-27":["TS-026","Grey"],"TS-70":["TS-026","Black & lime"],"TS-71":["TS-026","Cream, green panels"],"TS-72":["TS-026","Burgundy & cream"],"TS-36":["TS-026","Black, curved panels"],"TS-43":["TS-026","Sage, shoulder panels"],"TS-82":["TS-027","Blue, raglan"],"TS-100":["TS-027","Charcoal, mesh panels"],"TS-30":["TS-028",""],"TS-23":["TS-029",""],"TS-31":["TS-030","Cocoa"],"TS-46":["TS-030","Butter yellow"],"TS-96":["TS-030","Pink"],"TS-56":["TS-030","Grey, line print"],"TS-26":["TS-031","Graphite"],"TS-73":["TS-031","Slate blue"],"TS-47":["TS-031","Lime, flatlock"],"TS-101":["TS-032",""],"TS-67":["TS-033","Navy"],"TS-68":["TS-033","Sand"],"TS-85":["TS-033","Green"],"TS-69":["TS-033","Ice blue, tailored"],"TS-95":["TS-033","Navy, slim"],"TS-97":["TS-033","Blue, concealed placket"],"TS-28":["TS-034","Green, sleeve stripe"],"TS-74":["TS-034","Black, gold piping"],"TS-75":["TS-034","Navy, diagonal stripe"],"TS-44":["TS-034","Sage, contrast cuffs"],"TS-91":["TS-035",""],"TS-94":["TS-036",""],"TS-45":["TS-037",""],"TS-99":["TS-038",""],"TS-98":["TS-039",""],"TS-51":["TS-040","Heather grey"],"TS-19":["TS-040","Ivory"],"TS-52":["TS-040","Black"],"TS-76":["TS-040","Green, contrast stitching"],"TS-24":["TS-040","Washed charcoal"],"TS-58":["TS-040","Black, shoulder tacks"],"TS-62":["TS-040","Black, tacks & cords"],"TS-54":["TS-040","Cream, blanket stitch"],"TS-65":["TS-041",""],"TS-41":["TS-042","Mauve"],"TS-89":["TS-042","Lilac"],"TS-18":["TS-042","Brown, two-way zip"],"TS-77":["TS-042","Charcoal, orange piping"],"TS-93":["TS-042","Rose, two-way zip"],"TS-59":["TS-042","Light grey, layered hem"],"TS-34":["TS-042","Grey, star patches"],"TS-53":["TS-043",""],"TS-104":["TS-044",""],"TS-25":["TS-045",""],"TS-22":["TS-046","Cream"],"TS-40":["TS-046","Brown, flatlock"],"TS-66":["TS-046","Burgundy, rib trim"],"TS-106":["TS-046","Charcoal, sleeve pocket"],"TS-60":["TS-047",""],"TS-117":["TS-048",""],"TS-16":["TS-049",""],"TS-17":["TS-050",""],"TS-108":["TS-051","Navy & grey"],"TS-79":["TS-051","Olive & black"],"TS-32":["TS-052",""],"TS-115":["TS-053",""],"TS-114":["TS-054",""],"TS-116":["TS-055",""],"TS-08":["TS-056","Khaki"],"TS-111":["TS-056","Stone"],"TS-02":["TS-057","Grey, drawcord"],"TS-03":["TS-057","Grey, elastic waist"],"TS-125":["TS-058","Khaki"],"TS-123":["TS-059","Charcoal"],"TS-118":["TS-060",""],"TS-126":["TS-061","Lavender"],"TS-139":["TS-062","Navy"],"TS-119":["TS-063","Black"],"TS-133":["TS-064","Black"],"TS-132":["TS-065","Sky blue"],"TS-137":["TS-066","Khaki"],"TS-135":["TS-067",""],"TS-87":["TS-068",""],"TS-84":["TS-069","Blue, single layer"],"TS-21":["TS-069","Black, double layer"],"TS-90":["TS-070",""],"TS-112":["TS-071",""],"TS-103":["TS-072",""],"TS-110":["TS-073",""],"TS-86":["TS-074","Grey, rib cuffs"],"TS-109":["TS-074","Olive, ankle zip"],"TS-07":["TS-075",""],"TS-102":["TS-076",""],"TS-113":["TS-077",""],"TS-80":["TS-078","Black & lime"],"TS-81":["TS-078","Grey & navy"]};
  const macros=new Set(["TS-001-c1","TS-002-c1","TS-003-c1","TS-003-c2","TS-004-c1","TS-004-c2","TS-005-c1","TS-005-c2","TS-006-c1","TS-006-c2","TS-006-c3","TS-006-c4","TS-006-c5","TS-007-c1","TS-007-c2","TS-007-c3","TS-007-c4","TS-008-c1","TS-010-c1","TS-010-c2","TS-010-c3","TS-016-c1","TS-017-c1","TS-018-c1","TS-022-c1","TS-022-c2","TS-023-c1","TS-023-c2","TS-023-c3","TS-024-c1","TS-024-c2","TS-024-c3","TS-026-c1","TS-026-c2","TS-026-c3","TS-026-c4","TS-026-c5","TS-026-c6","TS-026-c7","TS-026-c8","TS-026-c9","TS-027-c1","TS-030-c1","TS-030-c2","TS-030-c3","TS-031-c1","TS-031-c2","TS-033-c1","TS-033-c2","TS-033-c3","TS-033-c4","TS-033-c5","TS-034-c1","TS-034-c2","TS-034-c3","TS-040-c1","TS-040-c2","TS-040-c3","TS-040-c4","TS-040-c5","TS-040-c6","TS-040-c7","TS-042-c1","TS-042-c2","TS-042-c3","TS-042-c4","TS-042-c5","TS-042-c6","TS-046-c1","TS-046-c2","TS-046-c3","TS-051-c1","TS-056-c1","TS-056-c2","TS-056-c3","TS-056-c4","TS-056-c5","TS-057-c1","TS-058-c1","TS-058-c2","TS-058-c3","TS-059-c1","TS-059-c2","TS-061-c1","TS-061-c2","TS-061-c3","TS-061-c4","TS-061-c5","TS-061-c6","TS-061-c7","TS-061-c8","TS-062-c1","TS-063-c1","TS-064-c1","TS-064-c2","TS-064-c3","TS-064-c4","TS-064-c5","TS-064-c6","TS-065-c1","TS-066-c1","TS-066-c2","TS-066-c3","TS-066-c4","TS-069-c1","TS-074-c1","TS-078-c1"]);
  const moreViews={"TS-004":6,"TS-010":6,"TS-058":7,"TS-059":7};
  const legacy=aliases[location.hash.match(/^#variant=(TS-\d+)$/)?.[1]];
  if(legacy&&document.querySelector('.sheet')&&document.querySelector('.sheet').dataset.parent!==legacy[0]){
    location.replace('../'+legacy[0].toLowerCase()+'/?shade='+encodeURIComponent(legacy[1]));return;
  }
  if(legacy && document.querySelector('.sheet')?.dataset.parent===legacy[0]){
    const u=new URL(location.href);u.hash='';u.searchParams.set('shade',legacy[1]);history.replaceState(null,'',u);
  }
  window.tsKey=c=>tones[c]?c+'~'+(savedTones[c]||0):c;
  window.tsRestore=k=>{
    if(typeof k!=='string')return '';
    const [c,n]=k.split('~');
    if(aliases[c]){
      const [d,t]=aliases[c];if(!tones[d])return d;
      return d+'~'+tones[d].findIndex(v=>v[0]===t);
    }
    if(!codes.has(c))return '';
    if(n!==undefined&&/^\d+$/.test(n)&&tones[c]?.[n])return c+'~'+n;
    return window.tsKey(c);
  };
  window.tsColors=c=>(tones[c]||[]).map(t=>t[0]);
  
  window.styleWithTone = key=>{
    const [c,n]=key.split('~'),t=tones[c]?.[n??savedTones[c]??0];
    return t?c+' ('+t[0]+')':c;
  };
  const persist=()=>{try{sessionStorage.setItem('ts-tone-v3',JSON.stringify(savedTones))}catch{}};
  window.setInquiryTone=(c,t)=>{let i=tones[c]?.findIndex(a=>a[0]===t);if(i>=0){savedTones[c]=i;persist()}};
  const lang=document.documentElement.lang.split('-')[0];
  const chooseLabel=({zh:'配色与细节',es:'Opciones',pt:'Opções',fr:'Variantes',ar:'الخيارات'})[lang]||'Color and trim';
  const cn={"Black":"黑","White":"白","Denim blue":"牛仔蓝","Olive":"橄榄绿","Navy":"藏青","Light grey":"浅灰","Grey":"灰","Charcoal heather":"深花灰","Charcoal":"炭灰","Sand":"沙色","Khaki":"卡其","Lavender":"淡紫","Mint":"薄荷绿","Forest green":"森林绿","Heather grey":"花灰","Off-white":"米白","Sky blue":"天蓝","Oatmeal":"燕麦","Coffee":"咖啡","Steel blue":"蓝灰","Red":"红","Neon green":"荧光绿","Purple":"紫","Brown":"棕","Burgundy":"酒红","Marine blue":"海蓝","Dark navy":"深藏青","Graphite":"石墨灰","Stone":"石米灰","Navy & yellow":"藏青拼黄","Grey & yellow":"灰拼黄","Grey & burgundy":"灰拼酒红","Taupe":"灰褐","Light heather grey":"浅花灰","Cocoa":"可可棕","Grey & charcoal":"灰拼炭灰","Navy & grey":"藏青拼灰","Grey & navy":"灰拼藏青","Black & lime":"黑拼青柠","Butter yellow":"奶油黄","Pink":"粉色","Slate blue":"岩蓝","Green":"绿色","Ivory":"象牙白","Mauve":"豆沙紫","Lilac":"丁香紫","Oatmeal & navy":"燕麦拼藏青","Washed blue":"水洗蓝","Rust, layered hem":"铁锈红 · 双层下摆","Grey, no pocket":"灰色 · 无袋","Lime":"青柠绿","Navy, curved seam":"藏青 · 弧线拼缝","Yellow, wide neckband":"浅黄 · 宽领边","White, black piping":"白底黑滚边","Cream, green panels":"奶白拼绿","Burgundy & cream":"酒红拼米白","Black, curved panels":"黑色 · 弧形拼片","Sage, shoulder panels":"鼠尾草绿 · 拼肩","Blue, raglan":"蓝色 · 插肩","Charcoal, mesh panels":"炭灰 · 网眼拼片","Grey, line print":"灰色 · 线条印花","Lime, flatlock":"青柠绿 · 平缝","Ice blue, tailored":"冰蓝 · 合体版","Navy, slim":"藏青 · 修身版","Blue, concealed placket":"蓝色 · 暗门襟","Green, sleeve stripe":"绿色 · 袖条纹","Black, gold piping":"黑色 · 金滚边","Navy, diagonal stripe":"藏青 · 斜条纹","Sage, contrast cuffs":"鼠尾草绿 · 撞色袖口","Green, contrast stitching":"深绿 · 撞色明线","Washed charcoal":"水洗炭灰","Black, shoulder tacks":"黑色 · 肩部打枣","Black, tacks & cords":"黑色 · 打枣带绳","Cream, blanket stitch":"米白 · 锁边装饰","Brown, two-way zip":"棕色 · 双向拉链","Charcoal, orange piping":"炭灰 · 橙滚边","Rose, two-way zip":"玫粉 · 双向拉链","Light grey, layered hem":"浅灰 · 双层下摆","Grey, star patches":"灰色 · 星形贴布","Cream":"米白","Brown, flatlock":"棕色 · 平缝","Burgundy, rib trim":"酒红 · 罗纹边","Charcoal, sleeve pocket":"炭灰 · 袖袋","Olive & black":"橄榄绿拼黑","Grey, drawcord":"花灰 · 带绳","Grey, elastic waist":"浅灰 · 无绳","Blue, single layer":"蓝色 · 单层","Black, double layer":"黑色 · 双层","Grey, rib cuffs":"灰色 · 罗纹脚口","Olive, ankle zip":"橄榄绿 · 脚口拉链"};
  const hantPairs=document.documentElement.lang==='zh-Hant'?'与與产產体體侧側单單参參双雙图圖宽寬层層带帶张張摆擺无無条條枣棗柠檸榄欖浅淺滚滾红紅纹紋线線细細绳繩绿綠缝縫网網罗羅脚腳节節荧熒蓝藍装裝贴貼边邊铁鐵链鏈锁鎖锈鏽门門领領饰飾麦麥黄黃':'';
  const hant=t=>hantPairs?t.replace(/[\u4e00-\u9fff]/g,c=>{const i=hantPairs.indexOf(c);return i>=0&&i%2===0?hantPairs[i+1]:c}):t;
  const names4={"Black":["Negro","Preto","Noir","أسود"],"White":["Blanco","Branco","Blanc","أبيض"],"Grey":["Gris","Cinza","Gris","رمادي"],"Charcoal":["Gris carbón","Grafite","Anthracite","رمادي فحمي"],"Denim blue":["Azul denim","Azul jeans","Bleu denim","أزرق جينز"],"Olive":["Verde olivo","Verde oliva","Vert olive","زيتي"],"Charcoal heather":["Carbón jaspeado","Grafite mescla","Anthracite chiné","فحمي ميلانج"],"Oatmeal":["Avena","Aveia","Avoine","بيج شوفاني"],"Washed blue":["Azul lavado","Azul estonado","Bleu délavé","أزرق مغسول"],"Rust":["Óxido","Ferrugem","Rouille","صدئي"],"Mint":["Menta","Menta","Menthe","نعناعي"],"Steel blue":["Azul acero","Azul aço","Bleu acier","أزرق فولاذي"],"Sand":["Arena","Areia","Sable","رملي"],"Brown":["Marrón","Marrom","Marron","بني"],"Burgundy":["Borgoña","Bordô","Bordeaux","خمري"],"Lime":["Lima","Verde-limão","Citron vert","أخضر ليموني"],"Navy":["Azul marino","Azul-marinho","Bleu marine","كحلي"],"Yellow":["Amarillo","Amarelo","Jaune","أصفر"],"Taupe":["Topo","Taupe","Taupe","بني رمادي"],"Light heather grey":["Gris claro jaspeado","Cinza-claro mescla","Gris clair chiné","رمادي فاتح ميلانج"],"Heather grey":["Gris jaspeado","Cinza mescla","Gris chiné","رمادي ميلانج"],"Cocoa":["Cacao","Cacau","Cacao","كاكاوي"],"Cream":["Crema","Creme","Crème","كريمي"],"Sage":["Verde salvia","Verde-sálvia","Vert sauge","أخضر مريمية"],"Blue":["Azul","Azul","Bleu","أزرق"],"Butter yellow":["Amarillo mantequilla","Amarelo-manteiga","Jaune beurre","أصفر زبدي"],"Pink":["Rosa","Rosa","Rose","وردي"],"Rose":["Rosa viejo","Rosé","Vieux rose","وردي داكن"],"Graphite":["Grafito","Grafite","Graphite","جرافيتي"],"Slate blue":["Azul pizarra","Azul-ardósia","Bleu ardoise","أزرق أردوازي"],"Green":["Verde","Verde","Vert","أخضر"],"Ice blue":["Azul hielo","Azul-gelo","Bleu glacier","أزرق ثلجي"],"Ivory":["Marfil","Marfim","Ivoire","عاجي"],"Washed charcoal":["Carbón lavado","Grafite estonado","Anthracite délavé","فحمي مغسول"],"Mauve":["Malva","Malva","Mauve","موف"],"Lilac":["Lila","Lilás","Lilas","ليلكي"],"Light grey":["Gris claro","Cinza-claro","Gris clair","رمادي فاتح"],"Khaki":["Caqui","Cáqui","Kaki","كاكي"],"Stone":["Piedra","Pedra","Pierre","حجري"],"Lavender":["Lavanda","Lavanda","Lavande","لافندر"],"Forest green":["Verde bosque","Verde-floresta","Vert forêt","أخضر غامق"],"Off-white":["Blanco roto","Off-white","Blanc cassé","أوف وايت"],"Sky blue":["Azul cielo","Azul-celeste","Bleu ciel","سماوي"],"Coffee":["Café","Café","Café","قهوي"],"Red":["Rojo","Vermelho","Rouge","أحمر"],"Neon green":["Verde neón","Verde neon","Vert fluo","أخضر نيون"],"Purple":["Morado","Roxo","Violet","بنفسجي"],"Marine blue":["Azul mar","Azul-mar","Bleu océan","أزرق بحري"],"Dark navy":["Marino oscuro","Marinho-escuro","Marine foncé","كحلي غامق"],"layered hem":["bajo doble","barra dupla","ourlet superposé","حاشية مزدوجة"],"no pocket":["sin bolsillo","sem bolso","sans poche","بدون جيب"],"curved seam":["costura curva","costura curva","couture courbe","خياطة منحنية"],"wide neckband":["cuello ancho","gola larga","col large","ياقة عريضة"],"black piping":["vivo negro","vivo preto","passepoil noir","حافة سوداء"],"green panels":["paneles verdes","recortes verdes","empiècements verts","قطع خضراء"],"curved panels":["paneles curvos","recortes curvos","empiècements courbes","قطع منحنية"],"shoulder panels":["paneles en hombros","recortes nos ombros","empiècements aux épaules","قطع على الأكتاف"],"raglan":["ranglan","raglã","raglan","كم رجلان"],"mesh panels":["paneles de malla","recortes em tela","empiècements en maille ajourée","قطع شبكية"],"line print":["estampado de líneas","estampa de linhas","imprimé lignes","طباعة خطوط"],"flatlock":["costura plana","costura flatlock","couture plate","خياطة مسطحة"],"tailored":["corte sastre","corte alfaiataria","coupe tailleur","قصة مفصلة"],"slim":["ajustado","slim","ajusté","ضيق"],"concealed placket":["tapeta oculta","vista embutida","patte cachée","مرد مخفي"],"sleeve stripe":["franja en la manga","listra na manga","rayure sur la manche","خط على الكم"],"gold piping":["vivo dorado","vivo dourado","passepoil doré","حافة ذهبية"],"diagonal stripe":["raya diagonal","listra diagonal","rayure diagonale","خط مائل"],"contrast cuffs":["puños en contraste","punhos contrastantes","poignets contrastés","أساور متباينة"],"contrast stitching":["pespunte en contraste","pesponto contrastante","surpiqûres contrastées","خياطة متباينة"],"shoulder tacks":["remates en hombros","travetes nos ombros","brides aux épaules","غرز تثبيت على الأكتاف"],"tacks & cords":["remates y cordones","travetes e cordões","brides et cordons","غرز تثبيت وأربطة"],"blanket stitch":["punto festón","ponto caseado","point de feston","غرزة البطانية"],"two-way zip":["cierre doble","zíper duplo","zip double sens","سحّاب باتجاهين"],"orange piping":["vivo naranja","vivo laranja","passepoil orange","حافة برتقالية"],"star patches":["parches de estrella","aplicações de estrela","empiècements étoiles","رقع نجوم"],"rib trim":["ribetes en canalé","acabamento canelado","finitions côtelées","حواف مضلعة"],"sleeve pocket":["bolsillo en la manga","bolso na manga","poche sur la manche","جيب على الكم"],"drawcord":["con cordón","com cordão","cordon de serrage","برباط"],"elastic waist":["cintura elástica","cós elástico","taille élastique","خصر مطاطي"],"single layer":["una capa","uma camada","une couche","طبقة واحدة"],"double layer":["doble capa","duas camadas","double couche","طبقتان"],"rib cuffs":["puños en canalé","punhos canelados","poignets côtelés","أساور مضلعة"],"ankle zip":["cierre en el tobillo","zíper no tornozelo","zip à la cheville","سحّاب عند الكاحل"]};
  const at4=['es','pt','fr','ar'].indexOf(lang),one4=x=>(names4[x]||names4[x[0].toUpperCase()+x.slice(1)]||[x,x,x,x])[at4];
  const loc4=n=>{const i=n.indexOf(', '),a=i<0?n:n.slice(0,i),q=i<0?'':n.slice(i+2);
    return (names4[a]?one4(a):a.split(' & ').map(one4).join(' / '))+(q?(lang==='ar'?'، ':', ')+one4(q):'')};
  const toneName=(name)=>lang==='zh'?hant(cn[name]||name):at4>=0?loc4(name):name;

  const labels = ({zh:['上一张','下一张'],es:['Anterior','Siguiente'],pt:['Anterior','Próxima'],
    fr:['Précédente','Suivante'],ar:['السابقة','التالية']})[document.documentElement.lang.split('-')[0]] || ['Previous','Next'];

  // Horizontal centring per photo, in px of a 432 px wide photo. Ignored for the new 900 px wide photos.
  const shifts={"TS-001-01":-13,"TS-001-02":-12,"TS-001-03":-7,"TS-057-02":-3,"TS-057-03":3,"TS-057-c1-01":-20,"TS-057-c1-03":9,"TS-005-01":-5,"TS-005-02":-3,"TS-005-03":-6,"TS-075-02":-12,"TS-075-03":-17,"TS-056-01":-12,"TS-056-02":-2,"TS-056-03":4,"TS-003-01":7,"TS-003-02":-12,"TS-003-03":-3,"TS-013-01":-3,"TS-013-03":1,"TS-027-c1-02":-3,"TS-027-c1-03":-3,"TS-032-03":2,"TS-076-02":-5,"TS-076-03":-16,"TS-072-02":-3,"TS-072-03":-2,"TS-044-01":-8,"TS-044-03":-14,"TS-006-c4-02":-8,"TS-006-c4-03":-7,"TS-046-c3-02":-5,"TS-046-c3-03":-7,"TS-006-c3-02":-13,"TS-006-c3-03":-4,"TS-051-02":-7,"TS-051-03":-6,"TS-074-c1-02":-5,"TS-074-c1-03":-15,"TS-006-01":-2,"TS-006-03":-10,"TS-073-02":-5,"TS-073-03":-15,"TS-056-c5-01":-6,"TS-056-c5-03":-23,"TS-071-02":-5,"TS-071-03":-17,"TS-077-02":-12,"TS-077-03":-4,"TS-054-02":-12,"TS-053-02":3,"TS-053-03":-3,"TS-055-02":-9,"TS-055-03":-9,"TS-048-02":-10,"TS-048-03":-10,"TS-060-01":-22,"TS-063-01":-22,"TS-063-03":7,"TS-011-01":-9,"TS-009-02":-6,"TS-009-03":-6,"TS-012-02":-3,"TS-012-03":2,"TS-010-02":-3,"TS-010-03":-10,"TS-061-01":-23,"TS-061-02":1,"TS-061-03":22,"TS-020-01":-7,"TS-018-02":-6,"TS-018-03":-8,"TS-019-02":-2,"TS-019-03":-13,"TS-007-02":-12,"TS-007-03":4,"TS-008-02":-7,"TS-008-03":9,"TS-065-02":-8,"TS-065-03":-8,"TS-064-02":-5,"TS-064-03":-2,"TS-022-02":-4,"TS-067-02":-19,"TS-067-03":-14,"TS-016-02":15,"TS-016-03":5,"TS-066-01":-4,"TS-066-02":20,"TS-066-03":-7,"TS-015-02":-12,"TS-015-03":-4,"TS-062-01":-22,"TS-062-02":-6,"TS-021-02":-7,"TS-017-02":-4,"TS-017-03":-5,"TS-049-02":-9,"TS-049-03":-4,"TS-050-02":-8,"TS-050-03":-5,"TS-042-c2-02":-9,"TS-040-c1-02":-15,"TS-040-c1-03":-10,"TS-025-01":-13,"TS-025-02":-12,"TS-025-03":-6,"TS-069-c1-02":-8,"TS-069-c1-03":-14,"TS-046-01":-3,"TS-046-02":-11,"TS-046-03":-9,"TS-029-01":-7,"TS-029-02":-5,"TS-029-03":-5,"TS-040-c4-02":-3,"TS-040-c4-03":-3,"TS-045-01":-10,"TS-045-02":-2,"TS-031-02":-7,"TS-031-03":2,"TS-026-c4-01":-5,"TS-026-c4-02":-7,"TS-026-c4-03":-3,"TS-034-02":-7,"TS-034-03":-5,"TS-004-03":-6,"TS-028-01":-8,"TS-028-02":-4,"TS-028-03":-6,"TS-030-01":-2,"TS-030-03":-2,"TS-052-02":2,"TS-052-03":-2,"TS-006-c5-02":-4,"TS-006-c5-03":-13,"TS-042-c6-02":-9,"TS-026-01":-5,"TS-026-02":-10,"TS-026-03":-6,"TS-026-c8-02":-4,"TS-026-c8-03":-5,"TS-023-02":-8,"TS-023-03":-13,"TS-026-c3-02":-4,"TS-026-c3-03":-7,"TS-026-c1-02":-7,"TS-026-c1-03":-10,"TS-046-c1-02":-6,"TS-046-c1-03":-8,"TS-042-01":-6,"TS-042-02":-9,"TS-023-c1-02":-10,"TS-023-c1-03":-13,"TS-026-c9-02":-2,"TS-034-c3-02":-4,"TS-034-c3-03":-8,"TS-037-02":-5,"TS-037-03":-6,"TS-030-c1-02":-2,"TS-030-c1-03":-7,"TS-031-c2-02":-7,"TS-031-c2-03":5,"TS-023-c2-02":-15,"TS-023-c2-03":-2,"TS-023-c3-02":-15,"TS-024-02":-5,"TS-024-03":-5,"TS-040-02":2,"TS-040-03":-5,"TS-040-c2-02":-7,"TS-040-c2-03":-7,"TS-043-02":-3,"TS-040-c7-02":-5,"TS-040-c7-03":-10,"TS-004-c2-03":-5,"TS-030-c3-01":-7,"TS-030-c3-03":-6,"TS-024-c3-02":-4,"TS-040-c5-02":-11,"TS-040-c5-03":-6,"TS-042-c5-02":3,"TS-042-c5-03":7,"TS-047-02":-8,"TS-047-03":-5,"TS-006-c2-02":-7,"TS-006-c2-03":-9,"TS-040-c6-02":-10,"TS-040-c6-03":-6,"TS-024-c1-02":-6,"TS-024-c1-03":-11,"TS-024-c2-02":-4,"TS-024-c2-03":2,"TS-046-c2-03":-5,"TS-033-02":-4,"TS-033-03":-5,"TS-033-c1-02":-5,"TS-033-c1-03":-10,"TS-033-c3-02":-11,"TS-033-c3-03":-5,"TS-026-c5-02":-7,"TS-026-c5-03":-5,"TS-026-c6-02":-6,"TS-026-c6-03":-17,"TS-026-c7-02":-6,"TS-026-c7-03":-7,"TS-031-c1-01":-3,"TS-031-c1-03":-4,"TS-034-c1-02":-7,"TS-034-c1-03":-6,"TS-034-c2-02":-11,"TS-034-c2-03":-4,"TS-040-c3-02":-10,"TS-040-c3-03":3,"TS-042-c3-02":-11,"TS-042-c3-03":-9,"TS-005-c2-02":-5,"TS-005-c2-03":-8,"TS-078-02":-9,"TS-078-03":5,"TS-078-c1-02":-10,"TS-078-c1-03":-2,"TS-027-01":2,"TS-027-02":1,"TS-014-02":1,"TS-069-01":-8,"TS-069-03":-2,"TS-033-c2-02":-12,"TS-033-c2-03":-5,"TS-074-02":-13,"TS-074-03":-16,"TS-068-01":-23,"TS-068-02":-2,"TS-068-03":-5,"TS-003-c2-02":-11,"TS-003-c2-03":-4,"TS-042-c1-02":-10,"TS-042-c1-03":-9,"TS-070-02":-11,"TS-070-03":-19,"TS-035-02":-5,"TS-035-03":-3,"TS-026-c2-02":-9,"TS-042-c4-02":-4,"TS-042-c4-03":3,"TS-036-02":-6,"TS-036-03":-10,"TS-033-c4-02":-15,"TS-033-c4-03":-14,"TS-030-c2-01":-5,"TS-030-c2-03":-16,"TS-033-c5-02":-5,"TS-033-c5-03":-4,"TS-039-01":-4,"TS-039-03":-16,"TS-038-01":-4,"TS-038-02":1,"TS-038-03":-2,"TS-030-02":-2,"TS-039-02":-1,"TS-020-02":-1,"TS-060-02":8,"TS-060-03":22,"TS-057-c1-02":19,"TS-062-03":19,"TS-006-c1-01":-1,"TS-006-c1-03":-9,"TS-002-c1-01":-6,"TS-002-c1-02":1,"TS-002-c1-03":-8,"TS-004-c1-01":-3,"TS-004-c1-02":2,"TS-004-c1-03":-1,"TS-063-c1-01":-10,"TS-063-c1-02":-1,"TS-063-c1-03":-3,"TS-010-c1-02":3,"TS-010-c1-03":-1,"TS-010-c2-02":2,"TS-010-c2-03":-1,"TS-010-c3-01":-16,"TS-010-c3-03":7,"TS-061-c1-01":4,"TS-061-c1-02":-22,"TS-061-c1-03":22,"TS-061-c2-01":31,"TS-061-c2-02":-1,"TS-061-c2-03":-7,"TS-061-c3-01":-15,"TS-061-c3-02":15,"TS-061-c3-03":17,"TS-061-c4-01":11,"TS-061-c4-03":-9,"TS-061-c5-01":11,"TS-061-c5-03":-6,"TS-061-c6-01":-14,"TS-061-c6-03":-6,"TS-061-c7-01":-1,"TS-061-c7-02":-1,"TS-061-c7-03":-12,"TS-061-c8-01":17,"TS-061-c8-02":-1,"TS-061-c8-03":-12,"TS-018-c1-01":-11,"TS-018-c1-02":1,"TS-018-c1-03":-9,"TS-007-c1-03":-9,"TS-007-c2-03":-8,"TS-007-c3-02":-1,"TS-007-c3-03":-9,"TS-007-c4-02":-1,"TS-007-c4-03":-10,"TS-008-c1-01":-3,"TS-008-c1-02":1,"TS-008-c1-03":4,"TS-065-c1-01":-20,"TS-065-c1-02":1,"TS-065-c1-03":10,"TS-064-c1-01":-13,"TS-064-c1-02":-1,"TS-064-c1-03":3,"TS-064-c2-01":-14,"TS-064-c2-02":-1,"TS-064-c2-03":4,"TS-064-c3-01":-19,"TS-064-c3-02":-1,"TS-064-c3-03":-6,"TS-064-c4-01":-20,"TS-064-c4-02":-1,"TS-064-c4-03":-6,"TS-064-c5-01":-22,"TS-064-c5-02":-5,"TS-064-c5-03":3,"TS-064-c6-01":-22,"TS-064-c6-02":-6,"TS-064-c6-03":2,"TS-022-c1-03":3,"TS-022-c2-03":1,"TS-016-c1-01":-9,"TS-016-c1-03":4,"TS-066-c1-02":-3,"TS-066-c1-03":-4,"TS-066-c2-02":-3,"TS-066-c2-03":-6,"TS-066-c3-02":-1,"TS-066-c3-03":-6,"TS-066-c4-02":-2,"TS-066-c4-03":-6,"TS-062-c1-01":-15,"TS-017-c1-01":-15,"TS-017-c1-02":-3,"TS-017-c1-03":-5,"TS-001-c1-01":-6,"TS-001-c1-02":-1,"TS-001-c1-03":-10,"TS-005-c1-01":-7,"TS-005-c1-02":-1,"TS-005-c1-03":-2,"TS-056-c1-02":-3,"TS-056-c1-03":-12,"TS-056-c2-02":-3,"TS-056-c2-03":-12,"TS-056-c3-02":-3,"TS-056-c3-03":1,"TS-056-c4-02":-3,"TS-056-c4-03":-6,"TS-003-c1-01":-4,"TS-003-c1-02":2,"TS-003-c1-03":4};
  const saveData = !!navigator.connection?.saveData;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const rtl = document.documentElement.dir === 'rtl';
  const FADE = 240;

  // front, back, side, detail, reference colour, photo gallery
  const words = (({
    zh:['正面','背面','侧面','细节','参考色','产品图片'],
    es:['Frente','Espalda','Perfil','Detalle','Color de referencia','Fotos del producto'],
    pt:['Frente','Costas','Perfil','Detalhe','Cor de referência','Fotos do produto'],
    fr:['Face','Dos','Profil','Détail','Coloris de référence','Photos du produit'],
    ar:['أمام','خلف','جانب','تفاصيل','لون مرجعي','صور المنتج']
  })[lang]||['Front','Back','Side','Detail','Reference color','Product photos']).map(hant);
  const viewName = i => i<3 ? words[i] : words[3]+' '+(i-2);

  // Warm the HTTP cache once per file, so a later swap can decode at once.
  const warmed = new Set();
  function preload(src) {
    if (saveData || warmed.has(src)) return;
    warmed.add(src);
    const img = new Image();
    img.fetchPriority = 'low';
    img.onerror = () => warmed.delete(src);
    img.src = src;
  }

  // One photo. The small per-photo offset keeps the model centred and is part of
  // the layer from the start, so nothing moves once the photo is visible.
  function makeLayer(view) {
    const layer = document.createElement('div');
    layer.className = 'ts-layer';
    const img = new Image();
    img.className = 'studio-photo';
    img.alt = view.alt;
    img.draggable = false;
    img.src = view.src;
    const shift = shifts[view.file]||0;
    if (shift) {
      layer.style.backgroundImage = 'url("'+view.src+'")';
      layer.style.backgroundPosition = shift>0 ? 'left top' : 'right top';
      img.style.transform = 'translateX('+(shift/4.32).toFixed(2)+'%)';
    }
    // New photos are 900 px wide and already centred: their old offset no longer applies.
    const check = ok => {
      if (ok && img.naturalWidth === 900) { img.style.transform = ''; layer.style.backgroundImage = ''; }
      return ok;
    };
    layer.append(img);
    return {layer, ready: img.decode().then(() => check(true), () => false)};
  }

  const arming = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      arming.unobserve(entry.target);
      entry.target.dispatchEvent(new Event('studioarm'));
    }
  }, {rootMargin:'300px'}) : null;

  function setup(card) {
    const full = card.matches('.sheet');
    const anchor = card.querySelector('a.ph');
    const picture = card.querySelector('picture');
    const target = anchor || picture;
    const frame = document.createElement('div');
    frame.className = 'studio-frame active';
    target.before(frame);
    frame.append(target);

    const track = document.createElement('div');
    track.className = 'ts-track';
    if (full) {
      frame.setAttribute('role','group');
      frame.setAttribute('aria-label',words[5]);
      track.tabIndex = 0;
      track.setAttribute('role','group');
      track.setAttribute('aria-label',words[5]);
    } else track.tabIndex = -1;
    (anchor || frame).append(track);

    const counter = document.createElement('output');
    counter.dir = 'ltr';
    const arrows = labels.map((label,i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ts-arrow '+(i ? 'ts-next' : 'ts-prev');
      btn.setAttribute('aria-label',label);
      btn.onclick = () => go(index+(i ? 1 : -1));
      return btn;
    });
    frame.append(...arrows,counter);
    // The buttons lie over the track. A swipe that starts on one does not scroll it, so finish it here.
    let from = null;
    frame.addEventListener('touchstart', e => {
      from = e.touches.length===1 ? {x:e.touches[0].clientX, y:e.touches[0].clientY, left:track.scrollLeft} : null;
    }, {passive:true});
    frame.addEventListener('touchend', e => {
      if (!from || Math.abs(track.scrollLeft-from.left) > 1) return;
      const dx = e.changedTouches[0].clientX-from.x, dy = e.changedTouches[0].clientY-from.y;
      from = null;
      if (Math.abs(dx) < 24 || Math.abs(dx) < Math.abs(dy)*1.4) return;
      if (e.cancelable) e.preventDefault();
      go(index+((dx<0) !== rtl ? 1 : -1));
    });

    let thumbs = null;
    if (full) {
      thumbs = document.createElement('div');
      thumbs.className = 'ts-thumbs';
      frame.after(thumbs);
    }

    let code, shade = 0, index = 0, views = [], slides = [], strip, armed = false;

    function viewsFor(n) {
      const tone = tones[code]?.[n];
      const prefix = code+(n ? '-c'+n : '');
      const title = picture.querySelector('img').alt;
      return Array.from({length:moreViews[prefix]||5}, (_,k) => {
        // No own close-up for this colour: show the first colour, clearly labelled.
        const shared = k>2 && n>0 && !macros.has(prefix);
        const file = (shared ? code : prefix)+'-0'+(k+1);
        const note = shared ? words[4]+' · '+toneName(tones[code][0][0]) : '';
        const label = [code, note||(tone ? toneName(tone[0]) : ''), viewName(k)].filter(Boolean).join(' · ');
        return {file, note, label, alt:title+' · '+label, src:'/studio/'+file+'.webp?v=261222p'};
      });
    }

    function state() {
      const {note} = views[index];
      counter.textContent = (index+1)+' / '+views.length+(note ? ' · '+note : '');
      counter.classList.toggle('reference',!!note);
      arrows[0].setAttribute('aria-disabled',index===0);
      arrows[1].setAttribute('aria-disabled',index===views.length-1);
      slides.forEach((s,i) => s.el.setAttribute('aria-hidden',i!==index));
      if (thumbs) [...thumbs.children].forEach((b,i) => b.setAttribute('aria-pressed',i===index));
    }

    // Put the wanted photo in a slide. The old photo stays until the new one is decoded.
    function fill(i, fade) {
      const slide = slides[i], view = views[i];
      if (!slide || !view) return Promise.resolve();
      if (slide.file === view.file) return slide.ready;
      slide.file = view.file;
      const {layer, ready} = makeLayer(view);
      return slide.ready = ready.then(ok => {
        if (slide.file !== view.file) return;
        const old = [...slide.el.children];
        const clear = () => old.forEach(n => n.remove());
        if (!ok) {
          slide.file = null; clear();
          if (i===0 && !shade) frame.classList.remove('ready');
          return;
        }
        slide.el.append(layer);
        frame.classList.add('ready');
        if (fade && old.length && !reduced.matches && layer.animate) {
          const run = layer.animate([{opacity:0},{opacity:1}],{duration:FADE,easing:'ease-in-out'});
          run.onfinish = run.oncancel = clear;
        } else clear();
      });
    }
    function fillNear() {
      fill(index);
      if (!saveData) { fill(index+1); fill(index-1); }
    }
    function warmColours() {
      tones[code]?.forEach((_,n) => {
        const view = n!==shade && viewsFor(n)[index];
        if (view) preload(view.src);
      });
    }

    function syncSlides() {
      while (slides.length>views.length) slides.pop().el.remove();
      while (slides.length<views.length) {
        const el = document.createElement('div');
        el.className = 'ts-slide';
        track.append(el);
        slides.push({el, file:null, ready:Promise.resolve()});
      }
    }
    function syncThumbs() {
      if (!thumbs) return;
      while (thumbs.children.length>views.length) thumbs.lastChild.remove();
      views.forEach((view,i) => {
        let b = thumbs.children[i];
        if (!b) {
          b = document.createElement('button');
          b.type = 'button';
          const img = new Image();
          img.alt = ''; img.width = 60; img.height = 80; img.fetchPriority = 'low';
          b.append(img);
          b.onclick = () => go(i);
          thumbs.append(b);
        }
        b.title = view.label;
        b.setAttribute('aria-label',view.label);
        b.classList.toggle('is-reference',!!view.note);
        const img = b.firstChild;
        if (img.dataset.file === view.file) return;
        img.dataset.file = view.file;
        if (!img.src) { img.src = view.src; return; }
        const next = new Image();
        next.src = view.src;
        next.decode().catch(() => {}).then(() => { if (img.dataset.file === view.file) img.src = view.src; });
      });
    }

    // Native scrolling moves the photos. While a button scrolls, its target stays the index.
    let auto = false, settle, trip = 0;
    const left = i => i*track.clientWidth*(rtl ? -1 : 1);
    const align = () => { if (!auto && track.clientWidth) track.scrollTo({left:left(index),behavior:'instant'}); };
    function release() { auto = false; }
    async function go(i) {
      arm();
      i = Math.max(0,Math.min(views.length-1,i));
      if (i === index && !auto) return;
      index = i; auto = true; state();
      const mine = ++trip;
      clearTimeout(settle);
      // A cached photo is ready at once. A slow network must not block the control.
      await Promise.race([fill(i), new Promise(done => setTimeout(done,350))]);
      if (mine !== trip) return;
      track.scrollTo({left:left(i),behavior:reduced.matches ? 'instant' : 'smooth'});
      settle = setTimeout(release,900);
      fillNear();
    }
    track.addEventListener('scroll', () => {
      clearTimeout(settle);
      settle = setTimeout(() => { release(); read(); },160);
      if (!auto) read();
    }, {passive:true});
    function read() {
      if (!track.clientWidth) return;
      const i = Math.max(0,Math.min(views.length-1,Math.round(Math.abs(track.scrollLeft)/track.clientWidth)));
      if (i === index) return;
      index = i; state(); fillNear();
    }
    for (const type of ['touchstart','pointerdown','wheel']) track.addEventListener(type, () => { trip++; release(); }, {passive:true});
    frame.addEventListener('keydown', e => {
      if (!['ArrowLeft','ArrowRight'].includes(e.key) || e.altKey || e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      go(index+((e.key==='ArrowRight') !== rtl ? 1 : -1));
    });
    if ('ResizeObserver' in window) new ResizeObserver(align).observe(track);

    // Cards build their slides near the viewport and load neighbours on first use only.
    function arm() {
      if (armed) return;
      armed = true;
      arming?.unobserve(card);
      syncSlides(); state(); fill(0);
    }
    for (const type of ['pointerenter','touchstart','focusin']) frame.addEventListener(type, () => { arm(); fillNear(); }, {once:true,passive:true});

    function setLinks() {
      const list = tones[code];
      if (!list) return;
      const name = list[shade][0];
      const put = a => { const u = new URL(a.href); u.searchParams.set('shade',name); a.href = u.href; };
      card.querySelectorAll('a.add,a.ph').forEach(put);
      if (!full) return;
      document.querySelectorAll('.lang a').forEach(put);
      for (const a of document.querySelectorAll('a[href*="#quote="],a[href^="https://wa.me/"]')) {
        const u = new URL(a.href);
        if (u.hostname !== 'wa.me') { put(a); continue; }
        if (!a.dataset.basic) a.dataset.basic = u.searchParams.get('text')||'';
        const base = a.dataset.basic.replace(/TS-\d+/,code);
        u.searchParams.set('text',base+(base.includes(code) ? ' / ' : ' · '+code+' / ')+name);
        a.href = u.href;
      }
    }
    function syncStrip() {
      if (!strip) return;
      strip.querySelectorAll('.tone').forEach((b,i) => b.setAttribute('aria-pressed',i===shade));
      strip.lastChild.textContent = toneName(tones[code][shade][0]);
    }
    function setShade(n) {
      if (n === shade) return;
      arm();
      shade = savedTones[code] = n;
      persist(); setLinks(); syncStrip();
      views = viewsFor(n);
      if (index >= views.length) {
        // This colour has fewer photos: stay on its last one, without a visible jump.
        const from = slides[index], last = views.length-1;
        slides[last].el.replaceChildren(...from.el.childNodes);
        slides[last].file = null;
        index = last; trip++; auto = false;
        syncSlides(); align();
      } else syncSlides();
      slides.forEach((s,i) => { if (i!==index) { s.el.replaceChildren(); s.file = null; } });
      state(); syncThumbs();
      fill(index,true).then(() => { fillNear(); warmColours(); });
      if (full) { const u = new URL(location.href); u.searchParams.set('shade',tones[code][n][0]); history.replaceState(null,'',u); }
      document.dispatchEvent(new Event('shadechange'));
    }
    function buildStrip() {
      strip?.remove(); strip = null;
      const list = tones[code];
      if (!list) return;
      strip = document.createElement('div');
      strip.className = 'tone-row';
      strip.setAttribute('role','group');
      strip.setAttribute('aria-label',hant(chooseLabel));
      list.forEach(([name,hex],i) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'tone';
        b.style.setProperty('--tone',hex);
        b.title = toneName(name);
        b.setAttribute('aria-label',code+' '+toneName(name));
        b.onclick = () => setShade(i);
        strip.append(b);
      });
      strip.append(document.createElement('small'));
      for (const type of ['pointerenter','touchstart','focusin']) strip.addEventListener(type,warmColours,{once:true,passive:true});
      card.querySelector(full ? 'h1' : '.tx h3').after(strip);
    }

    // Runs at start and when the page switches this card to another style code.
    function refresh() {
      const next = card.dataset.studio || card.querySelector('.add')?.dataset.code;
      if (!codes.has(next)) return;
      const list = tones[next], changed = next !== code;
      let n = 0;
      if (list) {
        const wanted = new URL(location.href).searchParams.get('shade')||card.dataset.firstShade;
        const match = list.findIndex(t => t[0]===wanted);
        n = match>=0 && (full||card.dataset.firstShade&&savedTones[next]==null) ? match : savedTones[next]||0;
      }
      if (!changed) { setShade(n); setLinks(); return; }
      code = next; shade = n; index = 0;
      if (list) { savedTones[code] = n; persist(); }
      views = viewsFor(n);
      if (n) {
        picture.querySelector('source')?.setAttribute('srcset',views[0].src);
        picture.querySelector('img').src = views[0].src;
      }
      buildStrip(); setLinks(); syncStrip();
      if (armed) { syncSlides(); fill(0,true); align(); }
      if (armed || full) { arm(); syncThumbs(); }
      state();
    }
    refresh();
    card.addEventListener('studiochange',refresh);
    if (full || !arming) arm();
    else { card.addEventListener('studioarm',arm,{once:true}); arming.observe(card); }
    if (full) {
      // Other colours are fetched after the first sign of use, not during page load.
      const types = ['pointermove','touchstart','keydown','scroll'];
      const first = () => { types.forEach(t => removeEventListener(t,first)); fillNear(); warmColours(); };
      types.forEach(t => addEventListener(t,first,{passive:true}));
    }
  }

  function init(card) {
    if (!card.matches('.item,.sheet') || card.querySelector('.studio-frame')) return;
    const code = card.dataset.studio || card.querySelector('.add')?.dataset.code;
    if (codes.has(code)) setup(card);
  }
  document.querySelectorAll('#grid .item,.sheet').forEach(init);
  // Filtering and “load more” insert new cards into the same grid.
  const grid = document.getElementById('grid');
  if (grid) new MutationObserver(records => {
    for (const record of records) for (const node of record.addedNodes) if (node.nodeType === 1) init(node);
  }).observe(grid,{childList:true});
})();
