/* Vita — uygulama mantığı. Veriler yalnızca bu cihazda tutulur (localStorage + IndexedDB kopyası). */
'use strict';
var ICONS = {
  home:'<path d="M4 11l8-7 8 7v8a1.5 1.5 0 0 1-1.5 1.5H15v-6H9v6H5.500A1.5 1.5 0 0 1 4 19z"/>',
  dumbbell:'<path d="M7 7v10M17 7v10M4 9.500v5M20 9.500v5M7 12h10"/>',
  food:'<path d="M7 3v7a2.500 2.500 0 0 0 0 0M4.500 3v5a2.500 2.500 0 0 0 5 0V3M7 10.500V21M17 21v-7M17 14c-2 0-3-1.500-3-5s1.500-6 3-6z"/>',
  scale:'<rect x="3.500" y="4" width="17" height="16" rx="4"/><path d="M8 10a5.500 5.500 0 0 1 8 0l-2.500 2.500h-3z"/>',
  user:'<circle cx="12" cy="8.200" r="3.800"/><path d="M4.600 20a7.600 7.600 0 0 1 14.800 0"/>',
  pulse:'<path d="M3 12h3.600l1.800-5 3.200 10.400 2.400-9 1.600 3.600h4.800"/>',
  leaf:'<path d="M5 19c0-9 5-14 15-14 0 10-5 14-11 14-1.500 0-3-.5-4-1.500M5 21c1-5 4-8 9-10"/>',
  drop:'<path d="M2.500 9c2 0 2 1.500 4 1.500S8.700 9 10.700 9s2 1.500 4 1.500 2-1.500 4-1.500 2 1 2.800 1.300M2.500 15c2 0 2 1.500 4 1.500s2.200-1.500 4.200-1.500 2 1.500 4 1.500 2-1.500 4-1.500 2 1 2.800 1.300"/>',
  check:'<path d="M4.800 12.600l4.600 4.600L19.200 7.200"/>',
  plus:'<path d="M12 5.400v13.200M5.400 12h13.200"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
  sol:'<path d="M15 5l-7 7 7 7"/>', sag:'<path d="M9 5l7 7-7 7"/>',
  play:'<path class="fl" d="M8 5.200v13.600L19 12z"/>', pause:'<path d="M8.500 6v12M15.500 6v12"/>',
  trash:'<path d="M4.200 6.800h15.600M10 11v6M14 11v6M6.200 6.800l.9 12.100a2 2 0 0 0 2 1.900h5.800a2 2 0 0 0 2-1.900l.9-12.100M9.300 6.800V5a1.400 1.400 0 0 1 1.400-1.400h2.600A1.400 1.400 0 0 1 14.700 5v1.800"/>',
  spark:'<path d="M12 3l1.800 6.200L20 11l-6.200 1.800L12 19l-1.800-6.200L4 11l6.200-1.800z"/>',
  camera:'<rect x="3.200" y="6.500" width="17.600" height="13" rx="3"/><path d="M8 6.500l1.300-2h5.400l1.300 2"/><circle cx="12" cy="13" r="3.500"/>'
};
function ico(n){ return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[n]||'')+'</svg>'; }
function $(id){ return document.getElementById(id); }

var SPORLAR = [
  ['Kardiyo', [
    ['Yürüyüş — yavaş (4 km/s)', 3.0], ['Yürüyüş — tempolu (5.5 km/s)', 4.3],
    ['Yürüyüş — hızlı (6.5 km/s)', 5.0], ['Yürüyüş — yokuş / arazi', 6.0],
    ['Koşu — 8 km/s', 8.3], ['Koşu — 10 km/s', 9.8], ['Koşu — 12 km/s', 11.5],
    ['Bisiklet — hafif (16-19 km/s)', 6.8], ['Bisiklet — orta (19-22 km/s)', 8.0],
    ['Bisiklet — hızlı (22-26 km/s)', 10.0], ['Spinning', 8.5],
    ['Eliptik', 5.0], ['Kürek makinesi — orta', 7.0], ['Kürek makinesi — yoğun', 8.5],
    ['İp atlama', 12.3], ['Merdiven / step makinesi', 8.8], ['Koşu bandı — eğimli yürüyüş', 6.3]
  ]],
  ['Yüzme & su', [
    ['Yüzme — serbest, rahat', 5.8], ['Yüzme — serbest, tempolu', 8.3],
    ['Yüzme — kurbağalama', 10.3], ['Yüzme — sırtüstü', 7.0],
    ['Yüzme — kelebek', 13.8], ['Su aerobiği', 5.5], ['Su topu', 10.0]
  ]],
  ['Raket sporları', [
    ['Squash — genel', 7.3], ['Squash — rekabetçi', 12.0],
    ['Tenis — tekli', 8.0], ['Tenis — çiftli', 6.0],
    ['Masa tenisi', 4.0], ['Badminton — genel', 5.5], ['Badminton — rekabetçi', 7.0],
    ['Padel', 6.0]
  ]],
  ['Takım sporları', [
    ['Futbol — genel', 7.0], ['Futbol — rekabetçi', 10.0],
    ['Basketbol — genel', 6.5], ['Basketbol — maç', 8.0],
    ['Voleybol — genel', 4.0], ['Voleybol — plaj', 8.0], ['Hentbol', 8.0]
  ]],
  ['Kuvvet & stüdyo', [
    ['Ağırlık — hafif / orta', 3.5], ['Ağırlık — yoğun, serbest ağırlık', 6.0],
    ['Vücut ağırlığı / HIIT', 8.0], ['Fonksiyonel / crossfit tarzı', 8.0],
    ['Kettlebell', 8.0], ['Pilates', 3.0],
    ['Yoga — hatha', 2.5], ['Yoga — power / vinyasa', 4.0], ['Esneme / mobilite', 2.3]
  ]],
  ['Diğer', [
    ['Dövüş sanatları', 10.3], ['Boks — kum torbası', 5.5], ['Boks — ringde', 12.8],
    ['Kaya tırmanışı', 8.0], ['Dans — genel', 5.0], ['Zumba', 6.5],
    ['Golf — yürüyerek', 4.8], ['Kayak — pist', 7.0], ['Paten / kaykay', 7.0],
    ['Doğa yürüyüşü — sırt çantalı', 7.8], ['Bahçe / ev işi', 3.5]
  ]]
];
var MET_INDEX = {};
SPORLAR.forEach(function(g){ g[1].forEach(function(s){ MET_INDEX[s[0]] = s[1]; }); });

/* ============ DEPOLAMA ============
   Eski Vita anahtarları aynen korunur; her yazma IndexedDB'ye de kopyalanır. */
var PFX='vita:', mem={}, GEMINI_MODEL='gemini-3.5-flash-lite', aiFotoOptimizeCache=new WeakMap();
var dbSoz=new Promise(function(ok){
  try{
    var r=indexedDB.open('vita',1);
    r.onupgradeneeded=function(){ r.result.createObjectStore('kv'); };
    r.onsuccess=function(){ ok(r.result); }; r.onerror=r.onblocked=function(){ ok(null); };
  }catch(e){ ok(null); }
});
async function idb(mod, fn){
  var db=await dbSoz; if(!db) return null;
  return new Promise(function(ok){
    try{ var t=db.transaction('kv',mod), r=fn(t.objectStore('kv')); t.oncomplete=function(){ok(r.result===undefined?null:r.result);}; t.onerror=t.onabort=function(){ok(null);}; }catch(e){ ok(null); }
  });
}
async function getRaw(k){
  try{ var v=localStorage.getItem(PFX+k); if(v!==null) return v; }catch(e){}
  if(mem[k]!==undefined) return mem[k];
  return idb('readonly',function(s){return s.get(k);});
}
async function setRaw(k,v){
  mem[k]=v; var tamam=false;
  try{ localStorage.setItem(PFX+k,v); tamam=true; }catch(e){ try{localStorage.removeItem(PFX+k);}catch(_){} }
  var y=await idb('readwrite',function(s){return s.put(v,k);});
  if(!tamam&&y===null) toast('Kayıt cihaza yazılamadı. Yedek al.');
}
async function loadJSON(k){ var r=await getRaw(k); if(!r) return null; try{ return JSON.parse(r); }catch(e){ return null; } }
async function loadList(k){ var p=await loadJSON(k); return Array.isArray(p)?p:[]; }
function saveJSON(k,v){ return setRaw(k,JSON.stringify(v)); }

function localDay(d){
  d=d instanceof Date?d:new Date(d);
  if(isNaN(d.getTime())) return '';
  return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function dayDate(k){ var p=String(k).slice(0,10).split('-'); return new Date(+p[0],(+p[1]||1)-1,+p[2]||1,12,0,0); }
function addDays(k,n){ var d=dayDate(k); d.setDate(d.getDate()+n); return d; }
function todayISO(){ return localDay(new Date()); }
function dayKey(x){
  var s=String(x||'');
  if(/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  return localDay(new Date(x));
}
function fmtShort(x){ return dayDate(dayKey(x)).toLocaleDateString('tr-TR',{day:'numeric',month:'short'}); }
function fmtLong(x){ return dayDate(dayKey(x)).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'}); }
function fmtGun(x){ return dayDate(dayKey(x)).toLocaleDateString('tr-TR',{weekday:'long',day:'numeric',month:'long'}); }
function daysBetween(a,b){ return Math.round((dayDate(dayKey(b))-dayDate(dayKey(a)))/86400000); }
function gunKaydir(k,n){ return localDay(addDays(k,n)); }
function yuvarla(v){ return Math.round((Number(v)||0)*10)/10; }
function sayi(v){ return (Number(v)||0).toLocaleString('tr-TR'); }
function esc(v){ return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
function val(id){ return parseFloat(String($(id).value||'').replace(',','.')); }
function saat(sn){ sn=Math.max(0,Math.ceil(sn)); return Math.floor(sn/60)+':'+String(sn%60).padStart(2,'0'); }

/* ============ HESAPLAR ============ */
function mifflin(kilo,p){ return 10*kilo+6.25*p.boy-5*p.yas+(p.cinsiyet==='erkek'?5:-161); }
function enerjiYogunlugu(bmi){ return 6500+1300*Math.max(0,Math.min(1,(bmi-22)/16)); }
function sporKcal(met,dk,kilo,p){
  if(!kilo) return 0;
  return Math.round(p ? met*mifflin(kilo,p)/24*(dk/60) : met*3.5*kilo/200*dk);
}
function hesap(p,kilo){
  if(!p||!p.boy||!p.yas||!kilo) return null;
  var bmr=mifflin(kilo,p), tdee=bmr*(p.aktivite||1.3), bmi=kilo/Math.pow(p.boy/100,2);
  var acik=(p.hiz||0.5)*enerjiYogunlugu(bmi)/7, taban=p.cinsiyet==='erkek'?1800:1200;
  var ideal=25*Math.pow(p.boy/100,2), dva=kilo>ideal?ideal+0.4*(kilo-ideal):kilo;
  return {bmr:Math.round(bmr),tdee:Math.round(tdee),bmi:bmi,taban:taban,kisitli:tdee-acik<taban,
    hedef:Math.round(Math.max(taban,tdee-acik)/10)*10,protein:Math.round(dva*1.6/5)*5};
}
/* Hedef kiloya tahmini hafta. Harcamanın zamanla düşmesi (uyum) hesaba katılır. */
function hedefHafta(p,kilo,sporGunluk){
  var w=kilo;
  for(var i=1;i<=156;i++){
    var bmi=w/Math.pow(p.boy/100,2), ed=enerjiYogunlugu(bmi), t=mifflin(w,p)*(p.aktivite||1.3)*(1-0.12*(1-Math.exp(-i/16)));
    var alim=Math.max(p.cinsiyet==='erkek'?1800:1200,t-(p.hiz||0.5)*ed/7);
    w-=(t-alim+sporGunluk)*7/ed; if(w<=p.hedef) return i;
  }
  return null;
}
async function sortedKilo(){ return (await loadList('kiloKayitlari')).slice().sort(function(a,b){return new Date(a.tarih)-new Date(b.tarih);}); }
function besinTopla(l){
  return l.reduce(function(t,i){ Object.keys(t).forEach(function(k){t[k]+=Number(i[k])||0;}); return t; },{kalori:0,protein:0,karbonhidrat:0,yag:0,lif:0,seker:0,sodyum:0});
}

/* ============ YAPAY ZEKÂ (BESİN) ============ */
function fileBase64(file){
  return new Promise(function(resolve,reject){
    var rd=new FileReader();
    rd.onload=function(){ resolve(String(rd.result).split(',')[1]||''); };
    rd.onerror=function(){ reject(new Error('Fotoğraf okunamadı')); };
    rd.readAsDataURL(file);
  });
}

function fotoOptimize(file){
  if(aiFotoOptimizeCache.has(file)) return aiFotoOptimizeCache.get(file);
  var islem=new Promise(function(resolve,reject){
    if(file.size>40*1024*1024){reject(new Error('Fotoğraf en fazla 40 MB olabilir'));return;}
    var url=URL.createObjectURL(file), img=new Image();
    function temizle(){URL.revokeObjectURL(url);}
    img.onload=function(){
      try{
        var max=1600, oran=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
        var w=Math.max(1,Math.round(img.naturalWidth*oran)), h=Math.max(1,Math.round(img.naturalHeight*oran));
        var canvas=document.createElement('canvas'); canvas.width=w; canvas.height=h;
        var ctx=canvas.getContext('2d'); ctx.fillStyle='#FFFFFF'; ctx.fillRect(0,0,w,h); ctx.drawImage(img,0,0,w,h);
        temizle();
        canvas.toBlob(function(blob){
          if(!blob){reject(new Error('Fotoğraf optimize edilemedi'));return;}
          resolve(blob);
        },'image/jpeg',.82);
      }catch(e){temizle();reject(new Error('Fotoğraf işlenemedi'));}
    };
    img.onerror=function(){
      temizle();
      reject(new Error(/hei[cf]/i.test(file.type||file.name)?'HEIC fotoğrafı işlenemedi. JPG seç veya ekran görüntüsü kullan.':'Fotoğraf formatı okunamadı'));
    };
    img.src=url;
  });
  aiFotoOptimizeCache.set(file,islem);
  return islem;
}

async function geminiBesinAnaliz(metin,file,ayar,ekCevaplar,durumCb){
  var schema={type:'object',properties:{
    durum:{type:'string',enum:['sonuc','soru']},soru:{type:'string'},secenekler:{type:'array',items:{type:'string'}},
    ad:{type:'string'},porsiyon:{type:'string'},kalori:{type:'number'},protein:{type:'number'},
    karbonhidrat:{type:'number'},yag:{type:'number'},lif:{type:'number'},seker:{type:'number'},
    sodyum:{type:'number'},guven:{type:'string',enum:['düşük','orta','yüksek']},aciklama:{type:'string'}
  },required:['durum','soru','secenekler','ad','porsiyon','kalori','protein','karbonhidrat','yag','lif','seker','sodyum','guven','aciklama']};
  var ek=(ekCevaplar&&ekCevaplar.length)?' Kullanıcının verdiği ek yanıtlar: '+ekCevaplar.join(' | '):'';
  var prompt='Bir beslenme uzmanı gibi verilen yemek veya öğünün toplam besin değerlerini tahmin et. Sonuç tüm porsiyonun toplamı olsun. Kalori kcal, makrolar/lif/şeker gram, sodyum mg biriminde olsun. Görsel veya açıklamada sonucu önemli ölçüde değiştirecek bir belirsizlik varsa durum "soru" olsun; tek ve kısa bir soru sor, 2-4 olası seçeneği secenekler alanına yaz ve seçeneklerden birini "Emin değilim" yap. Bu durumda besin alanlarını 0 veya boş metin olarak doldur. Bilgi yeterliyse durum "sonuc", soru boş ve secenekler boş dizi olsun. Küçük belirsizliklerde soru sorma; makul varsayımı açıklamada belirt. Kullanıcı açıklaması: '+(metin||'Yalnızca fotoğrafı analiz et.')+'.'+ek;
  var parts=[{text:prompt}];
  if(file){
    if(durumCb) durumCb('Fotoğraf optimize ediliyor','Görsel analiz için hazırlanıyor.');
    var optimize=await fotoOptimize(file);
    if(optimize.size>8*1024*1024) throw new Error('Optimize edilen fotoğraf 8 MB sınırını aşıyor');
    parts.push({inline_data:{mime_type:optimize.type||'image/jpeg',data:await fileBase64(optimize)}});
  }
  if(durumCb) durumCb('AI analiz ediyor','Besinler, porsiyon ve makrolar hesaplanıyor.');
  var res;
  try{
    res=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(GEMINI_MODEL)+':generateContent',{
      method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':ayar.apiKey},
      body:JSON.stringify({contents:[{role:'user',parts:parts}],generationConfig:{responseMimeType:'application/json',responseSchema:schema}})
    });
  }catch(e){throw new Error('İnternet bağlantısı kurulamadı');}
  var data=await res.json().catch(function(){return {};});
  if(!res.ok){
    if(res.status===401||res.status===403) throw new Error('Gemini API anahtarı geçersiz veya yetkisiz');
    if(res.status===429) throw new Error('API kullanım sınırına ulaşıldı. Biraz sonra yeniden dene.');
    throw new Error(data.error&&data.error.message?data.error.message:'Gemini isteği başarısız ('+res.status+')');
  }
  var raw=data.candidates&&data.candidates[0]&&data.candidates[0].content
    ? data.candidates[0].content.parts.map(function(p){return p.text||'';}).join('') : '';
  raw=raw.replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,'').trim();
  if(!raw) throw new Error('Gemini boş yanıt verdi');
  var sonuc; try{sonuc=JSON.parse(raw);}catch(e){throw new Error('AI yanıtı işlenemedi');}
  sonuc.durum=String(sonuc.durum||'sonuc');
  sonuc.soru=String(sonuc.soru||'');
  sonuc.secenekler=Array.isArray(sonuc.secenekler)?sonuc.secenekler.map(String).filter(Boolean).slice(0,4):[];
  if(sonuc.durum==='soru'&&(!sonuc.soru||sonuc.secenekler.length<2)) throw new Error('AI geçerli soru seçenekleri oluşturamadı');
  ['kalori','protein','karbonhidrat','yag','lif','seker','sodyum'].forEach(function(k){sonuc[k]=Math.max(0,yuvarla(sonuc[k]));});
  sonuc.ad=String(sonuc.ad||'AI besin tahmini');
  sonuc.porsiyon=String(sonuc.porsiyon||'');
  sonuc.aciklama=String(sonuc.aciklama||'');
  sonuc.guven=String(sonuc.guven||'orta');
  return sonuc;
}

/* ============ PROGRAM / TAKVİM ============ */
var PLAN=null, SPOR=[], P=null, KILO=[], BESIN=[];
async function yukle(){
  PLAN=await loadJSON('plan'); SPOR=await loadList('sporKayitlari'); P=await loadJSON('profil');
  KILO=await sortedKilo(); BESIN=await loadList('kaloriKayitlari');
}
function kilom(){ return KILO.length?Number(KILO[KILO.length-1].kilo):null; }
function planGunu(iso){
  if(!PLAN) return null;
  var n=daysBetween(PLAN.baslangic,iso); if(n<0||n>27) return null;
  var h=Math.floor(n/7), bas=gunKaydir(PLAN.baslangic,h*7), s=0, kod='';
  for(var i=0;i<=n%7;i++) kod = dayDate(gunKaydir(bas,i)).getDay()===PLAN.yuzme ? 'Y' : SIRA[s++];
  return {h:h,kod:kod,tip:SEANS[kod].tip};
}
function seansKaydi(h,kod){ return SPOR.find(function(i){return i.program&&i.program.plan===PLAN.id&&i.program.h===h&&i.program.kod===kod;}); }
function gunDurumu(iso){
  var g=planGunu(iso), kayit=SPOR.filter(function(i){return dayKey(i.tarih)===iso;});
  var r={g:g,kayit:kayit};
  if(g){ r.ok=seansKaydi(g.h,g.kod); r.kacti=!r.ok&&iso<todayISO(); }
  return r;
}
function dk(g){ return seansDakika(g.kod,g.h,PLAN.ayar,PLAN.ek); }
function bolumler(g){ return seansAc(g.kod,g.h,PLAN.ayar,PLAN.ek); }
function miktar(x){ var h=HAREKET[x.id]; return x.m+(h.sn?' sn':' tekrar')+(h.yan?' / taraf':''); }

/* ============ ÇİZİM ============ */
var azHareket=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
Object.keys(HAREKET).forEach(function(k){ HAREKET[k].p=HAREKET[k].p.map(pozTamamla); });
function figIc(id,p){ return '<path class="v-d" d="M8 153H192"/>'+(DEKOR[HAREKET[id].dekor]||'')+pozCiz(p,HAREKET[id]); }
function fig(id,canli){ var h=HAREKET[id]; return '<svg class="fig" viewBox="0 0 200 160" role="img" aria-label="'+h.ad+'"'+(canli?' data-canli="'+id+'"':'')+'>'+figIc(id,h.p[1])+'</svg>'; }
function animasyon(t){
  document.querySelectorAll('[data-canli]').forEach(function(el){
    var h=HAREKET[el.dataset.canli], n=h.p.length, x=(t/1000%h.d)/h.d*n, i=Math.floor(x)%n, o=x-i;
    o=azHareket?0:o*o*(3-2*o);
    el.innerHTML=figIc(el.dataset.canli,pozAra(h.p[i],h.p[(i+1)%n],o));
  });
  requestAnimationFrame(animasyon);
}
requestAnimationFrame(animasyon);

/* ============ GRAFİK ============ */
function sutunGrafik(gunler,vals,hedef,secili){
  var W=340,H=150,ust=Math.max(hedef||0,Math.max.apply(null,vals),1)*1.12,g=W/vals.length,y=function(v){return 122-v/ust*108;};
  return '<svg class="grafik" viewBox="0 0 '+W+' '+H+'">'+vals.map(function(v,i){
    var d=dayDate(gunler[i]).toLocaleDateString('tr-TR',{weekday:'short'}), s=gunler[i]===secili;
    return '<g data-act="besinGun" data-v="'+gunler[i]+'" style="cursor:pointer"><rect x="'+(i*g)+'" y="0" width="'+g+'" height="'+H+'" fill="transparent"/><rect x="'+(i*g+g*.22)+'" y="'+Math.min(119,y(v)).toFixed(1)+'" width="'+(g*.56)+'" height="'+Math.max(3,122-y(v)).toFixed(1)+'" rx="5" fill="'+(s?'#4ADE80':v?'#5B6F63':'#2C322F')+'"/><text x="'+(i*g+g/2)+'" y="143" text-anchor="middle"'+(s?' style="fill:#F2F5F3"':'')+'>'+d+'</text></g>';
  }).join('')+(hedef?'<path d="M0 '+y(hedef).toFixed(1)+'H'+W+'" stroke="#8B948F" stroke-dasharray="3 5" fill="none"/>':'')+'</svg>';
}
function kiloGrafik(l,hedef){
  if(l.length<2) return '<p class="empty">İkinci ölçümden sonra grafiğin burada oluşur.</p>';
  var W=340,H=180,v=l.map(function(i){return Number(i.kilo);}), t=l.map(function(i){return +dayDate(dayKey(i.tarih));});
  var min=Math.min.apply(null,v),max=Math.max.apply(null,v);
  var goster=hedef&&min-hedef<=Math.max(6,(max-min)*1.5); if(goster) min=Math.min(min,hedef);
  var pay=Math.max(.6,(max-min)*.12); min-=pay; max+=pay;
  var x=function(i){return 34+(t[i]-t[0])/((t[t.length-1]-t[0])||1)*(W-44);}, y=function(k){return 8+(max-k)/(max-min)*(H-34);};
  var yol=v.map(function(k,i){return (i?'L':'M')+x(i).toFixed(1)+' '+y(k).toFixed(1);}).join('');
  var iz=[0,.5,1].map(function(o){var k=min+(max-min)*o;return '<path d="M34 '+y(k).toFixed(1)+'H'+W+'" stroke="rgba(255,255,255,.07)"/><text x="0" y="'+(y(k)+4).toFixed(1)+'">'+k.toFixed(max-min<8?1:0)+'</text>';}).join('');
  var n=v.length-1;
  return '<svg class="grafik" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Kilo grafiği">'+iz+
    (goster?'<path d="M34 '+y(hedef).toFixed(1)+'H'+W+'" stroke="#FBA94C" stroke-dasharray="3 5"/><text x="'+W+'" y="'+(y(hedef)-5).toFixed(1)+'" text-anchor="end" style="fill:#FBA94C">hedef</text>':'')+
    '<path d="'+yol+'" fill="none" stroke="#4ADE80" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="'+x(n)+'" cy="'+y(v[n])+'" r="4.5" fill="#4ADE80"/>'+
    '<text x="34" y="'+(H-4)+'">'+fmtShort(l[0].tarih)+'</text><text x="'+W+'" y="'+(H-4)+'" text-anchor="end">'+fmtShort(l[n].tarih)+'</text></svg>';
}

/* ============ SAYFALAR ============ */
var SAYFALAR={bugun:['Bugün','home'],antrenman:['Antrenman','dumbbell'],beslenme:['Beslenme','food'],kilo:['Kilo','scale'],profil:['Profil','user']};
var aktif='bugun', secGun=todayISO(), secAy=todayISO().slice(0,7), besinGun=todayISO(), oyunVar=false;

function haftaSeridi(){
  var n=Math.max(0,Math.min(27,daysBetween(PLAN.baslangic,todayISO()))), bas=gunKaydir(PLAN.baslangic,Math.floor(n/7)*7), s='';
  for(var i=0;i<7;i++){
    var iso=gunKaydir(bas,i), d=gunDurumu(iso);
    s+='<button class="t-'+d.g.tip+(iso===todayISO()?' bg':'')+'" data-act="takvimAc" data-v="'+iso+'" aria-label="'+fmtGun(iso)+', '+SEANS[d.g.kod].ad+(d.ok?', yapıldı':'')+'">'+dayDate(iso).toLocaleDateString('tr-TR',{weekday:'short'})+'<span class="dot'+(d.ok?' ok':d.kacti?' kacti':'')+'">'+ico(d.ok?'check':TIP[d.g.tip].ikon)+'</span></button>';
  }
  return '<div class="hafta">'+s+'</div>';
}
function seansKarti(iso){
  var d=gunDurumu(iso), g=d.g, s=SEANS[g.kod];
  var ornek={A:'sinavTezgah',B:'lunge',C:'row',K1:'boks',K2:'thruster',H:'kusKopek'}[g.kod];
  var h='<section class="card bugun t-'+g.tip+'"><div class="row"><div><div class="tip">'+(g.h+1)+'. hafta · '+HAFTA_ADI[g.h]+'</div><h2>'+s.ad+'</h2><p class="sub">'+s.alt+'</p><p class="mut">'+(g.kod==='Y'?'':'Yaklaşık '+dk(g)+' dakika')+'</p></div>'+(ornek?fig(ornek,true):'<div class="yuv" style="color:var(--t);width:72px;height:72px">'+ico('drop')+'</div>')+'</div>';
  if(d.ok) h+='<div class="row mt"><span class="rozet">'+ico('check')+'Tamamlandı · '+Number(d.ok.dakika)+' dk</span><button class="link" data-act="takvimAc" data-v="'+iso+'">Ayrıntı</button></div>';
  else if(g.kod==='Y') h+='<button class="btn ana mt2" data-act="isaretle" data-v="'+iso+'">Yüzmeyi kaydet</button>';
  else h+='<button class="btn ana mt2" data-act="basla" data-v="'+iso+'">'+ico('play')+'Antrenmanı başlat</button><button class="btn mt" data-act="takvimAc" data-v="'+iso+'">Hareketleri gör</button>';
  return h+'</section>';
}
function programKarti(){
  var bg=todayISO();
  if(!PLAN) return '<section class="card bugun t-kuvvet"><div class="row"><div><div class="tip">4 haftalık program</div><h2>Programın hazır</h2><p class="sub">Haftada 6 gün ev antrenmanı, 1 gün yüzme. Günde yaklaşık 30–40 dakika.</p></div>'+fig('squatGoblet',true)+'</div><button class="btn ana mt2" data-act="kur">Programı başlat</button></section>';
  if(planGunu(bg)) return seansKarti(bg)+'<section class="card">'+haftaSeridi()+'</section>';
  if(bg<PLAN.baslangic) return '<section class="card bugun"><h2>Program '+fmtGun(PLAN.baslangic)+' başlıyor</h2><p class="sub mt">İlk antrenman: Kuvvet A. O güne kadar hareketlere göz atabilirsin.</p><button class="btn mt2" data-act="kutuphane">Hareketleri incele</button></section>';
  var n=SPOR.filter(function(i){return i.program&&i.program.plan===PLAN.id;}).length;
  return '<section class="card bugun"><h2>4 hafta bitti</h2><p class="sub mt">28 günün '+n+' tanesini tamamladın. Yeni tur, seçtiğin zorluk basamaklarıyla devam eder.</p><button class="btn ana mt2" data-act="kur">Yeni 4 hafta başlat</button></section>';
}
var CIZ={
  bugun:function(){
    var k=hesap(P,kilom()), t=besinTopla(BESIN.filter(function(i){return dayKey(i.tarih)===todayISO();})), h='';
    if(oyunVar) h+='<section class="card row"><div><b>Yarım kalan antrenmanın var</b><p class="mut">Kaldığın yerden sürdürebilirsin.</p></div><button class="link" data-act="surdur">Devam et</button></section>';
    h+=programKarti();
    h+='<section class="card"><div class="row"><h2>Beslenme</h2><button class="yuv" data-act="besinEkle" data-v="'+todayISO()+'" aria-label="Besin ekle">'+ico('plus')+'</button></div>';
    if(k) h+='<div class="row mt sub"><span>Kalori</span><b class="num">'+sayi(Math.round(t.kalori))+' / '+sayi(k.hedef)+' kcal</b></div><div class="track mt" style="margin-top:6px"><i style="width:'+Math.min(100,t.kalori/k.hedef*100)+'%"></i></div><div class="row mt sub"><span>Protein</span><b class="num">'+sayi(Math.round(t.protein))+' / '+k.protein+' g</b></div><div class="track pro" style="margin-top:6px"><i style="width:'+Math.min(100,t.protein/k.protein*100)+'%"></i></div>';
    else h+='<p class="sub">'+sayi(Math.round(t.kalori))+' kcal · '+yuvarla(t.protein)+' g protein</p><p class="mut mt">Günlük hedefini görmek için boyunu ve kilonu gir.</p><button class="link" data-act="git" data-v="profil">Bilgilerimi gir</button>';
    h+='</section><button class="card row" style="width:100%;text-align:left" data-act="git" data-v="kilo"><div><h2>Kilo</h2><p class="mut">'+(KILO.length?'Son ölçüm '+fmtShort(KILO[KILO.length-1].tarih):'İlk ölçümünü ekle')+'</p></div>'+(KILO.length?'<div class="big num" style="font-size:28px">'+sayi(kilom())+'<small>kg</small></div>':ico('sag'))+'</button>';
    return h;
  },
  antrenman:function(){
    var h='';
    if(!PLAN) h+=programKarti();
    else{
      var n=SPOR.filter(function(i){return i.program&&i.program.plan===PLAN.id;}).length;
      h+='<section class="card"><div class="row"><h2>4 haftalık program</h2><b class="num">'+n+' / 28</b></div><div class="track mt"><i style="width:'+n/28*100+'%"></i></div></section>';
    }
    var ilk=dayDate(secAy+'-01'), y=ilk.getFullYear(), a=ilk.getMonth(), son=new Date(y,a+1,0).getDate(), bosluk=(ilk.getDay()+6)%7, s='';
    ['Pt','Sa','Ça','Pe','Cu','Ct','Pz'].forEach(function(x){s+='<div class="g">'+x+'</div>';});
    for(var b=0;b<bosluk;b++) s+='<div></div>';
    for(var d=1;d<=son;d++){
      var iso=secAy+'-'+String(d).padStart(2,'0'), x=gunDurumu(iso), ek=x.kayit.length, tip=x.g?x.g.tip:!ek?'':/^Yüzme/.test(x.kayit[0].ad)?'yuzme':x.kayit[0].direnc?'kuvvet':'kardiyo';
      s+='<button class="gun '+(tip?'t-'+tip:'bos')+(x.ok||(!x.g&&ek)?' ok':x.kacti?' kacti':'')+(iso===todayISO()?' bugunku':'')+(iso===secGun?' sec':'')+'" data-act="gunSec" data-v="'+iso+'" aria-label="'+fmtGun(iso)+(x.g?', '+SEANS[x.g.kod].ad:'')+(x.ok?', yapıldı':x.kacti?', yapılmadı':'')+'">'+d+'<i></i></button>';
    }
    h+='<section class="card"><div class="row"><button class="yuv" data-act="ay" data-v="-1" aria-label="Önceki ay">'+ico('sol')+'</button><h2>'+ilk.toLocaleDateString('tr-TR',{month:'long',year:'numeric'})+'</h2><button class="yuv" data-act="ay" data-v="1" aria-label="Sonraki ay">'+ico('sag')+'</button></div><div class="tkv">'+s+'</div><div class="lej">'+Object.keys(TIP).map(function(t){return '<span class="t-'+t+'"><i></i>'+TIP[t].ad+'</span>';}).join('')+'</div></section>';
    h+=gunDetay(secGun);
    h+='<div class="f2"><button class="btn" data-act="kutuphane">Tüm hareketler</button><button class="btn" data-act="sporEkle" data-v="'+(secGun<todayISO()?secGun:todayISO())+'">Başka spor ekle</button></div>';
    return h;
  },
  beslenme:function(){
    var k=hesap(P,kilom()), l=BESIN.filter(function(i){return dayKey(i.tarih)===besinGun;}), t=besinTopla(l), g=[],v=[];
    var bit=daysBetween(besinGun,todayISO())<7?todayISO():besinGun;
    for(var i=6;i>=0;i--){ var iso=gunKaydir(bit,-i); g.push(iso); v.push(Math.round(besinTopla(BESIN.filter(function(x){return dayKey(x.tarih)===iso;})).kalori)); }
    var kalan=k?k.hedef-Math.round(t.kalori):0;
    return '<section class="card"><div class="row"><button class="yuv" data-act="besinKaydir" data-v="-1" aria-label="Önceki gün">'+ico('sol')+'</button><h2>'+(besinGun===todayISO()?'Bugün':fmtGun(besinGun))+'</h2><button class="yuv" data-act="besinKaydir" data-v="1" aria-label="Sonraki gün"'+(besinGun>=todayISO()?' disabled style="opacity:.3"':'')+'>'+ico('sag')+'</button></div><div class="big num mt2">'+sayi(Math.round(t.kalori))+'<small>'+(k?'/ '+sayi(k.hedef)+' ':'')+'kcal</small></div>'+(k?'<p class="sub">'+(kalan>=0?sayi(kalan)+' kcal kaldı':'Hedefin '+sayi(-kalan)+' kcal üstünde')+'</p>':'')+
      '<div class="mak num"><div><b>'+Math.round(t.protein)+(k?'<span>/'+k.protein+'</span>':'')+' g</b><span>Protein</span></div><div><b>'+Math.round(t.karbonhidrat)+' g</b><span>Karb.</span></div><div><b>'+Math.round(t.yag)+' g</b><span>Yağ</span></div><div><b>'+Math.round(t.lif)+' g</b><span>Lif</span></div></div>'+sutunGrafik(g,v,k&&k.hedef,besinGun)+'</section>'+
      '<div class="f2" style="margin-bottom:12px"><button class="btn ana" data-act="aiAc">'+ico('camera')+'Fotoğraf / AI</button><button class="btn" data-act="besinEkle" data-v="'+besinGun+'">'+ico('plus')+'Elle ekle</button></div>'+
      '<section class="card"><h2>Yediklerin</h2>'+(l.length?l.slice().reverse().map(function(i){
        return '<div class="li"><div><b>'+esc(i.ad||'Besin')+'</b><span>'+yuvarla(i.protein)+' g protein · '+yuvarla(i.karbonhidrat)+' g karb. · '+yuvarla(i.yag)+' g yağ</span></div><div class="m num">'+Math.round(Number(i.kalori)||0)+' kcal</div><button class="rm" data-act="sil" data-k="kaloriKayitlari" data-v="'+esc(i.id)+'" aria-label="Sil">'+ico('trash')+'</button></div>';
      }).join(''):'<p class="empty">Bu gün için kayıt yok.</p>')+'</section>';
  },
  kilo:function(){
    var l=KILO, h='<section class="card"><h2>Yeni ölçüm</h2><div class="f2 mt"><div class="fld"><label for="iKilo">Kilo (kg)</label><input id="iKilo" type="text" inputmode="decimal" autocomplete="off" placeholder="'+(kilom()||'Örn. 95,4')+'"></div><div class="fld"><label for="iKiloT">Tarih</label><input id="iKiloT" type="date" max="'+todayISO()+'" value="'+todayISO()+'"></div></div><p class="hata" id="hKilo" hidden></p><button class="btn ana" data-act="kiloKaydet">Kaydet</button></section>';
    if(!l.length) return h+'<p class="empty">Haftada 2–3 kez, sabah aç karnına ölçmen yeterli.</p>';
    var bas=l[0], son=l[l.length-1], fark=son.kilo-bas.kilo, gun=daysBetween(bas.tarih,son.tarih), isaret=function(x,n){return (x>0?'+':'')+x.toLocaleString('tr-TR',{maximumFractionDigits:n});};
    var es=gunKaydir(son.tarih,-28), pen=l.filter(function(i){return dayKey(i.tarih)>=es;}), pg=daysBetween(pen[0].tarih,son.tarih), hiz=pg>=7?(son.kilo-pen[0].kilo)/pg*7:null;
    h+='<section class="card"><div class="big num">'+sayi(son.kilo)+'<small>kg</small></div>'+(gun?'<p class="sub">Başlangıçtan beri '+isaret(fark,1)+' kg</p>':'')+kiloGrafik(l,P&&P.hedef)+'</section><section class="card">';
    h+='<div class="kv"><span>Haftalık değişim (son 4 hafta)</span><b>'+(hiz===null?'En az 7 günlük kayıt gerekli':isaret(hiz,2)+' kg')+'</b></div>';
    if(P&&P.boy) h+='<div class="kv"><span>Beden kitle indeksi</span><b>'+(son.kilo/Math.pow(P.boy/100,2)).toLocaleString('tr-TR',{maximumFractionDigits:1})+'</b></div>';
    if(P&&P.hedef){
      if(son.kilo<=P.hedef) h+='<div class="kv"><span>Hedef '+sayi(P.hedef)+' kg</span><b>Ulaştın</b></div>';
      else{
        var s14=gunKaydir(todayISO(),-13), sg=SPOR.filter(function(i){return dayKey(i.tarih)>=s14;}).reduce(function(a,b){return a+(Number(b.kcal)||0);},0)/14;
        var hf=P.yas?hedefHafta(P,Number(son.kilo),sg):null;
        h+='<div class="kv"><span>Hedefe kalan</span><b>'+yuvarla(son.kilo-P.hedef).toLocaleString('tr-TR')+' kg</b></div><div class="kv"><span>Tahmini varış</span><b>'+(hf?addDays(todayISO(),hf*7).toLocaleDateString('tr-TR',{month:'long',year:'numeric'}):'3 yıldan uzun')+'</b></div>';
      }
    }
    h+='</section>';
    if(hiz!==null&&-hiz>Math.max(1,son.kilo*.01)) h+='<div class="uyari" style="margin:0 0 12px">Son 4 haftada haftada '+Math.abs(hiz).toLocaleString('tr-TR',{maximumFractionDigits:1})+' kg veriyorsun. Bu hız kas kaybını artırabilir. Proteini ve kaloriyi biraz yükselt; sürerse doktoruna danış.</div>';
    return h+'<section class="card"><h2>Ölçümler</h2>'+l.slice().reverse().slice(0,60).map(function(i){return '<div class="li"><div><b class="num">'+sayi(i.kilo)+' kg</b><span>'+fmtLong(i.tarih)+'</span></div><button class="rm" data-act="sil" data-k="kiloKayitlari" data-v="'+esc(i.id)+'" aria-label="Sil">'+ico('trash')+'</button></div>';}).join('')+'</section>';
  },
  profil:function(){
    var p=P||{}, k=hesap(P,kilom());
    function sec(id,l,v){ return '<select id="'+id+'">'+l.map(function(o){return '<option value="'+o[0]+'"'+(String(o[0])===String(v)?' selected':'')+'>'+o[1]+'</option>';}).join('')+'</select>'; }
    var hizlar=[[0.25,'0,25 kg'],[0.5,'0,5 kg'],[0.75,'0,75 kg'],[1,'1 kg']]; if(p.hiz>1) hizlar.push([p.hiz,sayi(p.hiz)+' kg']);
    var h='<section class="card"><h2>Bilgilerin</h2><div class="f2 mt"><div class="fld"><label for="iBoy">Boy (cm)</label><input id="iBoy" type="text" inputmode="numeric" value="'+esc(p.boy)+'"></div><div class="fld"><label for="iYas">Yaş</label><input id="iYas" type="text" inputmode="numeric" value="'+esc(p.yas)+'"></div></div>'+
      '<div class="f2"><div class="fld"><label for="iPKilo">Güncel kilo (kg)</label><input id="iPKilo" type="text" inputmode="decimal" value="'+esc(kilom())+'"></div><div class="fld"><label for="iHedef">Hedef kilo (kg)</label><input id="iHedef" type="text" inputmode="decimal" value="'+esc(p.hedef)+'"></div></div>'+
      '<div class="f2"><div class="fld"><label for="iCins">Cinsiyet</label>'+sec('iCins',[['erkek','Erkek'],['kadin','Kadın']],p.cinsiyet)+'</div><div class="fld"><label for="iHiz">Haftalık kayıp hedefi</label>'+sec('iHiz',hizlar,p.hiz||0.75)+'</div></div>'+
      '<div class="fld"><label for="iAkt">Günlük hareket (spor hariç)</label>'+sec('iAkt',[[1.2,'Masa başı, çok az hareket'],[1.3,'Hafif, biraz yürüyüş'],[1.4,'Çoğunlukla ayakta'],[1.5,'Fiziksel iş']],p.aktivite||1.3)+'</div><p class="hata" id="hProfil" hidden></p><button class="btn ana" data-act="profilKaydet">Kaydet</button></section>';
    if(k){
      h+='<section class="card"><h2>Günlük hedefin</h2><div class="kv mt"><span>Kalori</span><b>'+sayi(k.hedef)+' kcal</b></div><div class="kv"><span>Protein</span><b>'+k.protein+' g</b></div><div class="kv"><span>Spor hariç yakım</span><b>'+sayi(k.tdee)+' kcal</b></div><p class="mut mt">Sporla yaktığın kalori hedefe eklenmez, çünkü tahminler kolayca şişer. Bunlar başlangıç tahminidir; kilonun seyrine göre ayarla.</p>'+
        (k.kisitli?'<div class="uyari">Seçtiğin hız için gereken kalori çok düşük kalıyordu. Hedefi '+sayi(k.taban)+' kcal alt sınırında tuttum, bu yüzden kayıp daha yavaş olabilir.</div>':'')+
        (P.hiz>Math.max(1,kilom()*.01)?'<div class="uyari">Haftada '+sayi(P.hiz)+' kg, kas korumak için hızlı bir hedef. 0,5–1 kg daha uygun.</div>':'')+'</section>';
    }
    if(PLAN) h+='<section class="card"><h2>Program</h2><div class="kv mt"><span>Başlangıç</span><b>'+fmtLong(PLAN.baslangic)+'</b></div><div class="kv"><span>Yüzme günü</span><b>'+gunAdi(PLAN.yuzme)+'</b></div><button class="btn mt" data-act="kur" data-v="duzenle">Programı düzenle</button></section>';
    h+='<section class="card"><h2>Yedek</h2><p class="mut" style="margin:6px 0 12px">Kayıtların yalnızca bu telefonda durur. Uygulamayı ana ekrandan silmeden veya telefon değiştirmeden önce yedek al.</p><div class="f2"><button class="btn" data-act="disa">Yedek al</button><button class="btn" data-act="ice">Yedek yükle</button></div></section>';
    h+='<section class="card"><details><summary>AI ile kalori analizi ayarı</summary><div class="fld mt"><label for="iAiKey">Gemini API anahtarı</label><input id="iAiKey" type="password" autocomplete="off" placeholder="'+(aiAnahtarVar?'Kayıtlı. Değiştirmek için yenisini yaz':'Anahtarını yapıştır')+'"></div><button class="btn" data-act="aiKaydet">Anahtarı kaydet</button><p class="mut mt">Anahtar bu cihazda saklanır, yedeğe eklenmez. Yazdığın öğün ve fotoğraf analiz için Google\'a gönderilir.</p></details><details><summary>Program neye dayanıyor?</summary><ul style="padding-left:20px;margin:4px 0;color:var(--tx2);font-size:14px"><li>Her büyük kas grubu haftada en az iki kez çalışır. Evde, vücut ağırlığıyla yapılan kuvvet çalışması da etkilidir. <a href="https://acsm.org/resistance-training-guidelines-update-2026/" target="_blank" rel="noopener">ACSM 2026</a></li><li>Yağ kaybı için kondisyon, kas korumak için kuvvet: program ikisini birleştirir. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12107660/" target="_blank" rel="noopener">Meta-analiz</a></li><li>Hafif ağırlık, set zorlayıcı olduğunda kas geliştirir. 3 kg bu yüzden yavaş tempoyla kullanılır. <a href="https://pubmed.ncbi.nlm.nih.gov/33433148/" target="_blank" rel="noopener">Ağ meta-analizi</a></li></ul><p class="mut">Tıbbi tavsiye yerine geçmez.</p></details></section>';
    return h;
  }
};
function gunAdi(n){ return ['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'][n]; }
function gunDetay(iso){
  var d=gunDurumu(iso), g=d.g, h='<section class="card'+(g?' t-'+g.tip:'')+'"><div class="mut">'+fmtGun(iso)+'</div>';
  if(g){
    var s=SEANS[g.kod];
    h+='<div class="row"><h2 style="font-size:21px">'+s.ad+'</h2><span class="tip">'+(g.kod==='Y'?'30–45 dk':dk(g)+' dk')+'</span></div><p class="sub">'+s.alt+'</p>';
    if(d.ok) h+='<div class="row mt"><span class="rozet">'+ico('check')+fmtShort(d.ok.tarih)+' · '+Number(d.ok.dakika)+' dk</span><button class="link" style="color:var(--rose)" data-act="sil" data-k="sporKayitlari" data-v="'+esc(d.ok.id)+'">İşareti kaldır</button></div>';
    else if(g.kod==='Y') h+='<button class="btn ana mt" data-act="isaretle" data-v="'+iso+'">Yüzmeyi kaydet</button>';
    else h+='<div class="f2 mt"><button class="btn ana" data-act="basla" data-v="'+iso+'">'+ico('play')+'Başlat</button><button class="btn" data-act="isaretle" data-v="'+iso+'">'+ico('check')+'Yapıldı</button></div>';
    h+='<p class="mut mt">'+s.not+'</p>';
    h+=bolumler(g).map(function(b){return '<div class="bol">'+b.ad+(b.tur>1?'<span>'+b.tur+' tur · arada '+b.din+' sn</span>':'')+'</div>'+b.h.map(function(x){return hareketSatiri(x.id,(b.tur>1?b.tur+' × ':'')+miktar(x));}).join('');}).join('');
  }else if(!d.kayit.length) h+='<p class="sub">Bu gün program dışında.</p>';
  var diger=d.kayit.filter(function(i){return !d.ok||i.id!==d.ok.id;});
  if(diger.length) h+='<div class="bol">Bu gün yaptıkların</div>'+diger.map(function(i){return '<div class="li"><div><b>'+esc(i.ad)+'</b><span>'+Number(i.dakika)+' dk'+(Number(i.kcal)?' · yaklaşık '+Number(i.kcal)+' kcal':'')+'</span></div><button class="rm" data-act="sil" data-k="sporKayitlari" data-v="'+esc(i.id)+'" aria-label="Sil">'+ico('trash')+'</button></div>';}).join('');
  return h+'</section>';
}
function hareketSatiri(id,m){ var h=HAREKET[id]; return '<button class="li" data-act="hareket" data-v="'+id+'">'+fig(id)+'<div><b>'+h.ad+'</b><span>'+(m||h.kas)+'</span></div>'+ico('sag')+'</button>'; }

async function ciz(){
  await yukle();
  $('baslik').textContent=SAYFALAR[aktif][0];
  $('tarih').textContent=new Date().toLocaleDateString('tr-TR',{weekday:'long',day:'numeric',month:'long'});
  $('dock').innerHTML=Object.keys(SAYFALAR).map(function(k){return '<button data-act="git" data-v="'+k+'"'+(k===aktif?' aria-current="page"':'')+'>'+ico(SAYFALAR[k][1])+SAYFALAR[k][0]+'</button>';}).join('');
  $('sayfa').innerHTML=CIZ[aktif]();
}
function toast(m,geri){
  var t=$('toast'); t.textContent=m; t._geri=geri;
  if(geri){ var b=document.createElement('button'); b.textContent='Geri al'; b.dataset.act='geriAl'; t.appendChild(b); }
  t.classList.add('on'); clearTimeout(t._h); t._h=setTimeout(function(){t.classList.remove('on');},geri?5000:2400);
}
function hata(id,m){ var e=$(id); e.textContent=m||''; e.hidden=!m; }

/* ============ PANEL ============ */
var oncekiOdak=null;
function panel(baslik,ic){
  if($('perde').hidden) oncekiOdak=document.activeElement;
  $('panel').innerHTML='<div class="pb"><h2>'+baslik+'</h2><button class="yuv" data-act="kapat" aria-label="Kapat">'+ico('x')+'</button></div>'+ic;
  $('perde').hidden=false; document.body.classList.add('kilit'); $('panel').scrollTop=0; $('panel').focus();
}
function kapat(){
  $('perde').hidden=true; $('panel').innerHTML=''; AI=null;
  if($('oynatici').hidden) document.body.classList.remove('kilit');
  if(oncekiOdak&&oncekiOdak.isConnected) oncekiOdak.focus({preventScroll:true});
}
$('perde').addEventListener('click',function(e){ if(e.target===this) kapat(); });
document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!$('perde').hidden) kapat(); });
var onayIsi=null;
function onayla(baslik,metin,dugme,fn){ onayIsi=fn; panel(baslik,'<p class="sub">'+metin+'</p><button class="btn ana mt2" data-act="onay">'+dugme+'</button><button class="btn mt" data-act="kapat">Vazgeç</button>'); }

function hareketPaneli(id){
  var h=HAREKET[id];
  panel(h.ad,'<div class="sahne">'+fig(id,true)+'</div><p class="sub mt">'+h.kas+(h.db?' · dambıl ile':'')+'</p><h3>Nasıl yapılır?</h3><ol>'+h.adim.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ol><h3>Dikkat et</h3><ul>'+h.hata.map(function(x){return '<li>'+x+'</li>';}).join('')+'</ul><a class="btn mt2" style="text-decoration:none" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query='+encodeURIComponent(h.ad.replace(/[()]/g,'')+' nasıl yapılır')+'">YouTube\'da videosunu ara</a>');
}

/* ============ KAYIT ============ */
async function sporYaz(k){ SPOR=await loadList('sporKayitlari'); k.id='sp'+Date.now(); SPOR.push(k); await saveJSON('sporKayitlari',SPOR); }
async function seansYaz(g,tarih,dakika,setler,his){
  await yukle();
  if(seansKaydi(g.h,g.kod)) return;
  var t=TIP[g.tip];
  await sporYaz({ad:SEANS[g.kod].ad,met:t.met,dakika:dakika,kcal:sporKcal(t.met,dakika,kilom(),P),kilo:kilom(),tarih:tarih,direnc:g.tip==='kuvvet',kaynak:'program',program:{plan:PLAN.id,h:g.h,kod:g.kod,setler:setler||{},his:his||''}});
  if(his==='kolay'||his==='zor'){ PLAN.ek=Math.max(-2,Math.min(3,(PLAN.ek||0)+(his==='kolay'?1:-1))); await saveJSON('plan',PLAN); }
}

/* ============ AI PANELİ ============ */
var AI=null, aiAnahtarVar=false;
function aiPanel(){
  var s=AI.sonuc, f=function(id,ad,v,t){return '<div class="fld"><label for="'+id+'">'+ad+'</label><input id="'+id+'" type="text" inputmode="'+(t||'decimal')+'" value="'+esc(v)+'"></div>';}, h='';
  if(AI.url) h+='<img class="ai-foto" alt="Seçtiğin öğün" src="'+AI.url+'">';
  if(s&&s.durum!=='soru') h+=besinFormu(s)+'<p class="mut mt">'+esc(s.aciklama)+' (güven: '+esc(s.guven)+')</p>';
  else if(s) h+='<h3 style="margin:0 0 12px">'+esc(s.soru)+'</h3><div class="sec">'+s.secenekler.map(function(x,i){return '<button class="btn" data-act="aiCevap" data-v="'+i+'">'+esc(x)+'</button>';}).join('')+'</div>';
  else h+='<div class="fld"><label for="iAi">Ne yedin?</label><textarea id="iAi" placeholder="Örn. 180 g ızgara tavuk, bir kase pilav, ayran"'+(AI.bekle?' disabled':'')+'>'+esc(AI.metin)+'</textarea></div><div class="f2"><button class="btn" data-act="aiFoto" data-v="iKamera"'+(AI.bekle?' disabled':'')+'>Fotoğraf çek</button><button class="btn" data-act="aiFoto" data-v="iGaleri"'+(AI.bekle?' disabled':'')+'>Galeriden seç</button></div><p class="hata mt" '+(AI.hata?'':'hidden')+'>'+esc(AI.hata)+'</p><button class="btn ana mt" data-act="aiGonder"'+(AI.bekle?' disabled':'')+'>'+(AI.bekle?'Hesaplanıyor…':'Kalorisini hesapla')+'</button><p class="mut mt">Sonuç tahminidir. Kaydetmeden önce düzeltebilirsin.</p>';
  var o=AI; panel('AI ile ekle',h); AI=o;
}
async function aiCalistir(){
  var o=AI; o.bekle=true; o.hata=''; o.sonuc=null; aiPanel();
  try{ o.sonuc=await geminiBesinAnaliz(o.metin,o.dosya,await loadJSON('aiAyarlar'),o.cevap); }
  catch(e){ o.hata=e.message||'Analiz tamamlanamadı'; }
  o.bekle=false; if(AI===o) aiPanel();
}
['iKamera','iGaleri'].forEach(function(id){ $(id).addEventListener('change',function(){
  var f=this.files[0]; this.value=''; if(!f||!AI) return;
  if($('iAi')) AI.metin=$('iAi').value; if(AI.url) URL.revokeObjectURL(AI.url);
  AI.dosya=f; AI.url=URL.createObjectURL(f); AI.cevap=[]; aiPanel();
}); });
function besinFormu(s){
  function f(id,ad,v){ return '<div class="fld"><label for="'+id+'">'+ad+'</label><input id="'+id+'" type="text" inputmode="decimal" autocomplete="off" value="'+(v?esc(v):'')+'"></div>'; }
  return '<div class="fld"><label for="bAd">Yemek</label><input id="bAd" type="text" value="'+esc(s.ad)+'" placeholder="Örn. tavuklu pilav"></div><div class="f2">'+f('bKal','Kalori (kcal)',s.kalori)+f('bPro','Protein (g)',s.protein)+f('bKarb','Karbonhidrat (g)',s.karbonhidrat)+f('bYag','Yağ (g)',s.yag)+'</div><details><summary>Lif, şeker, sodyum</summary><div class="f2">'+f('bLif','Lif (g)',s.lif)+f('bSek','Şeker (g)',s.seker)+f('bSod','Sodyum (mg)',s.sodyum)+'</div></details><p class="hata" id="hBesin" hidden></p><button class="btn ana" data-act="besinKaydet">Kaydet</button>';
}

/* ============ ANTRENMAN OYNATICI ============ */
var O=null, sayacH=null, kilitEkran=null, ses=null, sonBip=0;
function oyunSakla(){ return O?saveJSON('aktifAntrenman',O):setRaw('aktifAntrenman',''); }
function bip(f,s){
  try{ if(!ses) return; var o=ses.createOscillator(), g=ses.createGain(); o.frequency.value=f; g.gain.setValueAtTime(.18,ses.currentTime); g.gain.exponentialRampToValueAtTime(.001,ses.currentTime+s); o.connect(g); g.connect(ses.destination); o.start(); o.stop(ses.currentTime+s); }catch(e){}
}
function sesAc(){ try{ ses=ses||new (window.AudioContext||window.webkitAudioContext)(); ses.resume(); }catch(e){} }
async function ekranAcikKalsin(){ try{ if(O&&!document.hidden) kilitEkran=await navigator.wakeLock.request('screen'); }catch(e){} }
function sureli(a){ return a.tip==='din'||!!HAREKET[a.id].sn; }
function adimSuresi(a){ return a.tip==='din'?a.m:a.m*(HAREKET[a.id].yan?2:1); }
function adimaGit(i){
  if(O.giris) O.gecen+=Math.min(300,(Date.now()-O.giris)/1000);
  O.i=i; O.giris=Date.now(); sonBip=0;
  if(i>=O.a.length){ O.bitti=true; oyunSakla(); bitirPaneli(); return; }
  var a=O.a[i]; O.kalan=sureli(a)?adimSuresi(a):0; O.durdu=false; O.son=Date.now()+O.kalan*1000;
  oyunSakla(); oyunCiz();
}
function gecmis(id){
  for(var i=SPOR.length-1;i>=0;i--){ var s=SPOR[i].program&&SPOR[i].program.setler&&SPOR[i].program.setler[id]; if(s&&s.length) return s.map(Number).join(', '); }
  return '';
}
function oyunCiz(){
  var a=O.a[O.i], el=$('oynatici'), din=a.tip==='din', x=din?O.a[O.i+1]:a, h=HAREKET[x.id], ust=din?'Dinlen':x.bolum+(x.turN>1?' · Tur '+x.tur+'/'+x.turN:'');
  var s='<div class="row"><button class="yuv" data-act="oyunCik" aria-label="Antrenmandan çık">'+ico('x')+'</button><span class="sub">'+ust+'</span><button class="link" data-act="hareket" data-v="'+x.id+'" style="width:44px;justify-content:center" aria-label="Nasıl yapılır?">Nasıl?</button></div><div class="track"><i style="width:'+(O.i/O.a.length*100)+'%"></i></div><div class="orta'+(din?' din':'')+'">'+fig(x.id,true);
  if(din) s+='<div class="sayac" id="sayac">'+saat(O.kalan)+'</div><p class="sub">Sıradaki</p><h2>'+h.ad+'</h2><p class="sub">'+miktar(x)+'</p>';
  else{
    s+='<h2>'+h.ad+'</h2>';
    if(h.sn) s+='<div class="sayac" id="sayac">'+saat(O.kalan)+'</div><p class="sub" id="taraf">'+(h.yan?'İlk taraf':h.adim[0])+'</p>';
    else{
      var g=O.gir[O.i]||a.m, eski=gecmis(a.id);
      s+='<div class="adet"><button class="yuv" data-act="adet" data-v="-1" aria-label="Azalt">−</button><div class="sayac" id="adet">'+g+'</div><button class="yuv" data-act="adet" data-v="1" aria-label="Artır">+</button></div><p class="sub">'+(h.yan?'tekrar, her taraf için':'tekrar')+'</p>'+(eski?'<p class="mut">Geçen sefer: '+eski+'</p>':'');
    }
    var z=ZINCIR[a.z]; if(z&&a.ana){ var n=z.indexOf(a.id); s+='<div class="basamak">'+(n>0?'<button class="link" data-act="basamak" data-v="-1">Daha kolayı</button>':'')+(n<z.length-1?'<button class="link" data-act="basamak" data-v="1">Daha zoru</button>':'')+'</div>'; }
  }
  s+='</div><div class="kon"><button class="btn" data-act="oyunGeri" aria-label="Önceki"'+(O.i?'':' disabled')+'>'+ico('sol')+'</button>';
  if(din) s+='<button class="btn" data-act="sureEkle">+15 saniye</button>';
  else if(h.sn) s+='<button class="btn ana" id="bDur" data-act="oyunDur">'+(O.durdu?ico('play')+'Devam':ico('pause')+'Duraklat')+'</button>';
  else s+='<button class="btn ana" data-act="oyunTamam">'+ico('check')+'Seti tamamla</button>';
  s+='<button class="btn" data-act="oyunIleri" aria-label="'+(din?'Dinlenmeyi atla':'Bu adımı atla')+'">'+ico('sag')+'</button></div>';
  el.innerHTML=s; el.hidden=false; document.body.classList.add('kilit');
}
function oyunTik(){
  if(!O||O.bitti||O.durdu||$('oynatici').hidden) return;
  var a=O.a[O.i]; if(!a||!sureli(a)) return;
  var k=(O.son-Date.now())/1000, s=Math.ceil(k); O.kalan=Math.max(0,k);
  if(k<=0){ bip(1040,.35); try{navigator.vibrate&&navigator.vibrate(180);}catch(e){} adimaGit(O.i+1); return; }
  var e=$('sayac'); if(e) e.textContent=saat(k);
  if(s<=3&&s!==sonBip){ sonBip=s; bip(660,.12); }
  if(a.tip==='is'&&HAREKET[a.id].yan&&$('taraf')){ var ikinci=k<=a.m, y=ikinci?'Diğer taraf':'İlk taraf'; if($('taraf').textContent!==y){ $('taraf').textContent=y; if(ikinci) bip(880,.25); } }
}
async function oyunBaslat(g){
  sesAc(); await yukle();
  O={g:g,plan:PLAN.id,a:adimlar(bolumler(g)),i:0,gir:{},gecen:0,giris:0,bas:Date.now()};
  adimaGit(0); clearInterval(sayacH); sayacH=setInterval(oyunTik,200); ekranAcikKalsin();
}
function oyunKapat(){ clearInterval(sayacH); $('oynatici').hidden=true; $('oynatici').innerHTML=''; try{kilitEkran&&kilitEkran.release();}catch(e){} kilitEkran=null; if($('perde').hidden) document.body.classList.remove('kilit'); }
function bitirPaneli(){
  clearInterval(sayacH);
  var set=Object.keys(O.gir).length;
  $('oynatici').innerHTML='<div class="orta"><h2 style="font-size:32px">Eline sağlık</h2><p class="sub mt">'+SEANS[O.g.kod].ad+' bitti.'+(set?' '+set+' set tamamladın.':'')+'</p><div class="card mt2" style="text-align:left"><div class="fld"><label for="oDk">Süre (dakika)</label><input id="oDk" type="text" inputmode="numeric" value="'+Math.max(1,Math.round(O.gecen/60))+'"></div><div class="fld"><label>Nasıl geçti?</label><div class="his"><button class="btn" data-act="his" data-v="kolay" aria-pressed="false">Kolay</button><button class="btn" data-act="his" data-v="tam" aria-pressed="true">Tam kararında</button><button class="btn" data-act="his" data-v="zor" aria-pressed="false">Zor</button></div></div><p class="mut">Yanıtına göre sonraki antrenmanların tekrarları ve süreleri hafifçe değişir.</p><p class="hata mt" id="hBit" hidden></p><button class="btn ana mt" data-act="oyunKaydet">Kaydet</button></div></div>';
  $('oynatici').hidden=false; document.body.classList.add('kilit');
}
document.addEventListener('visibilitychange',function(){ if(!document.hidden){ ekranAcikKalsin(); if(ses) ses.resume(); gunKontrol(); } });

/* ============ OLAYLAR ============ */
var ACT={
  git:async function(v){ aktif=v; await ciz(); scrollTo(0,0); },
  takvimAc:function(v){ secGun=v; secAy=v.slice(0,7); return ACT.git('antrenman'); },
  gunSec:function(v){ secGun=v; return ciz(); },
  ay:function(v){ var d=dayDate(secAy+'-01'); d.setMonth(d.getMonth()+Number(v)); secAy=localDay(d).slice(0,7); return ciz(); },
  kapat:kapat, onay:function(){ var f=onayIsi; onayIsi=null; kapat(); return f&&f(); },
  geriAl:function(){ var f=$('toast')._geri; $('toast').classList.remove('on'); return f&&f(); },
  hareket:function(v){ if(O&&!O.durdu&&!$('oynatici').hidden&&sureli(O.a[O.i])) ACT.oyunDur(); hareketPaneli(v); },
  kutuphane:function(){
    var g=[['Şınav basamakları',ZINCIR.sinav],['Bacak ve kalça',['squatSandalye','squat','squatGoblet','lungeDestek','lunge','lungeDb','rdl','kopru','kopruTek','baldir']],['Üst vücut',['row','pres','yanAcis','curl','triseps','super']],['Karın',['plankDiz','plank','kusKopek','oluBocek','tirmanTezgah','tirman']],['Kondisyon',['yuruyus','dizCek','topuk','yanAdim','adimJack','boks','thruster','yanHamle','yanMekik']],['Isınma ve esneme',['kolCevir','mentese','kediDeve','cocuk','kobra','onBacakEsne','arkaBacakEsne','kalcaEsne','gogusAc','dizGogus']]];
    panel('Tüm hareketler',g.map(function(x){return '<div class="bol">'+x[0]+'</div>'+x[1].map(function(id){return hareketSatiri(id);}).join('');}).join(''));
  },
  kur:function(v){
    var d=v==='duzenle', y=PLAN?PLAN.yuzme:0;
    panel(d?'Programı düzenle':'Programı başlat','<div class="fld"><label for="kBas">Başlangıç günü</label><input id="kBas" type="date" value="'+(d?PLAN.baslangic:todayISO())+'"></div><div class="fld"><label for="kYuz">Yüzmeye gittiğin gün</label><select id="kYuz">'+[1,2,3,4,5,6,0].map(function(n){return '<option value="'+n+'"'+(n===y?' selected':'')+'>'+gunAdi(n)+'</option>';}).join('')+'</select></div>'+(d?'':'<div class="uyari" style="margin:4px 0 16px"><b>Başlamadan önce</b><br>Kalp, tansiyon, şeker ya da ciddi eklem sorunun varsa veya ilaç kullanıyorsan önce doktoruna danış. Göğüs ağrısı, baş dönmesi ya da olağan dışı nefes darlığında hemen bırak; geçmezse 112\'yi ara.</div>')+'<p class="hata" id="hKur" hidden></p><button class="btn ana" data-act="kurKaydet" data-v="'+(d?'duzenle':'')+'">'+(d?'Kaydet':'Başlat')+'</button>'+(d?'<button class="btn sil mt" data-act="yeniTur">Programı baştan başlat</button>':''));
  },
  kurKaydet:async function(v){
    var b=$('kBas').value; if(!b) return hata('hKur','Başlangıç gününü seç');
    var y=Number($('kYuz').value);
    if(v==='duzenle'){ PLAN.baslangic=b; PLAN.yuzme=y; } else PLAN={id:'p'+Date.now(),baslangic:b,yuzme:y,ayar:PLAN&&PLAN.ayar||{},ek:PLAN&&PLAN.ek||0};
    await saveJSON('plan',PLAN); kapat(); secGun=todayISO(); secAy=secGun.slice(0,7); await ACT.git(v==='duzenle'?aktif:'bugun'); toast(v==='duzenle'?'Program güncellendi':'Program başladı');
    try{ navigator.storage&&navigator.storage.persist&&navigator.storage.persist(); }catch(e){}
  },
  yeniTur:function(){ kapat(); ACT.kur(); },
  isaretle:function(iso){
    var g=planGunu(iso), t=iso>todayISO()?todayISO():iso;
    panel(g.kod==='Y'?'Yüzmeyi kaydet':SEANS[g.kod].ad,'<div class="f2"><div class="fld"><label for="mDk">Süre (dakika)</label><input id="mDk" type="text" inputmode="numeric" value="'+dk(g)+'"></div><div class="fld"><label for="mT">Tarih</label><input id="mT" type="date" max="'+todayISO()+'" value="'+t+'"></div></div><p class="hata" id="hIs" hidden></p><button class="btn ana" data-act="isaretKaydet" data-v="'+iso+'">Yapıldı olarak kaydet</button>');
  },
  isaretKaydet:async function(iso){
    var d=Math.round(val('mDk')); if(!(d>0&&d<=600)) return hata('hIs','1–600 arası bir süre gir');
    var t=$('mT').value||todayISO(); if(t>todayISO()) return hata('hIs','İleri bir tarih seçilemez');
    await seansYaz(planGunu(iso),t,d); kapat(); await ciz(); toast('Kaydedildi');
  },
  sporEkle:function(v){
    panel('Başka spor ekle','<div class="fld"><label for="sAd">Aktivite</label><select id="sAd">'+SPORLAR.map(function(g){return '<optgroup label="'+esc(g[0])+'">'+g[1].map(function(s){return '<option>'+esc(s[0])+'</option>';}).join('')+'</optgroup>';}).join('')+'</select></div><div class="f2"><div class="fld"><label for="sDk">Süre (dakika)</label><input id="sDk" type="text" inputmode="numeric" value="30"></div><div class="fld"><label for="sT">Tarih</label><input id="sT" type="date" max="'+todayISO()+'" value="'+v+'"></div></div><p class="hata" id="hSp" hidden></p><button class="btn ana" data-act="sporKaydet">Kaydet</button>');
    $('sAd').value='Yürüyüş — tempolu (5.5 km/s)';
  },
  sporKaydet:async function(){
    var ad=$('sAd').value, d=Math.round(val('sDk')), t=$('sT').value||todayISO();
    if(!(d>0&&d<=600)) return hata('hSp','1–600 arası bir süre gir');
    if(t>todayISO()) return hata('hSp','İleri bir tarih seçilemez');
    await sporYaz({ad:ad,met:MET_INDEX[ad],dakika:d,kcal:sporKcal(MET_INDEX[ad],d,kilom(),P),kilo:kilom(),tarih:t,kaynak:'manuel'});
    kapat(); secGun=t; secAy=t.slice(0,7); await ciz(); toast('Kaydedildi');
  },
  sil:async function(id,el){
    var k=el.dataset.k, l=await loadList(k), x=l.find(function(i){return String(i.id)===id;});
    await saveJSON(k,l.filter(function(i){return String(i.id)!==id;})); await ciz();
    toast('Silindi',x&&async function(){ var y=await loadList(k); y.push(x); await saveJSON(k,y); await ciz(); });
  },
  besinGun:function(v){ besinGun=v; return ciz(); },
  besinKaydir:function(v){ var g=gunKaydir(besinGun,Number(v)); if(g<=todayISO()) besinGun=g; return ciz(); },
  besinEkle:function(v){ besinGun=v; panel('Besin ekle',besinFormu({})); },
  besinKaydet:async function(){
    var kal=val('bKal'); if(!(kal>0&&kal<=20000)) return hata('hBesin','Geçerli bir kalori değeri gir');
    var n=function(id){return Math.max(0,yuvarla(val(id)));}, ai=!!AI, l=await loadList('kaloriKayitlari');
    l.push({id:'y'+Date.now(),ad:$('bAd').value.trim()||'Besin',kalori:Math.round(kal),protein:n('bPro'),karbonhidrat:n('bKarb'),yag:n('bYag'),lif:n('bLif'),seker:n('bSek'),sodyum:n('bSod'),tarih:besinGun,kaynak:ai?'ai':'manuel'});
    await saveJSON('kaloriKayitlari',l); kapat(); await ciz(); toast('Besin eklendi');
  },
  aiAc:async function(){
    if(!aiAnahtarVar){ panel('AI ile ekle','<p class="sub">Fotoğraftan kalori hesaplamak için önce Gemini API anahtarını Profil sayfasında kaydet. Anahtarsız elle ekleyebilirsin.</p><button class="btn ana mt2" data-act="profileGit">Profile git</button>'); return; }
    AI={metin:'',dosya:null,cevap:[]}; aiPanel();
  },
  profileGit:function(){ kapat(); return ACT.git('profil'); },
  aiFoto:function(v){ if($('iAi')) AI.metin=$('iAi').value; $(v).click(); },
  aiGonder:function(){ AI.metin=$('iAi').value.trim(); if(!AI.metin&&!AI.dosya){ AI.hata='Ne yediğini yaz veya fotoğraf ekle'; return aiPanel(); } return aiCalistir(); },
  aiCevap:function(v){ AI.cevap.push('Soru: '+AI.sonuc.soru+' Yanıt: '+AI.sonuc.secenekler[v]); return aiCalistir(); },
  aiKaydet:async function(){ var k=$('iAiKey').value.trim(); if(!k) return toast('Önce anahtarı yapıştır'); await saveJSON('aiAyarlar',{saglayici:'gemini',apiKey:k}); aiAnahtarVar=true; await ciz(); toast('Anahtar kaydedildi'); },
  kiloKaydet:async function(){
    var t=$('iKiloT').value||todayISO(), v=val('iKilo');
    if(!(v>=30&&v<=350)) return hata('hKilo','30–350 kg arası bir değer gir');
    if(t>todayISO()) return hata('hKilo','İleri bir tarih seçilemez');
    await kiloYaz(v,t); await ciz(); toast('Kilo kaydedildi');
  },
  profilKaydet:async function(){
    var boy=Math.round(val('iBoy')), yas=Math.round(val('iYas')), hed=val('iHedef'), k=val('iPKilo');
    if(!(boy>=120&&boy<=230)) return hata('hProfil','Boyunu santimetre olarak gir (örn. 178)');
    if(!(yas>=18&&yas<=100)) return hata('hProfil','Yaş 18–100 arasında olmalı');
    if(!(k>=30&&k<=350)) return hata('hProfil','Güncel kilonu gir');
    if(!(hed>=30&&hed<=350)) return hata('hProfil','Hedef kilonu gir');
    if(hed/Math.pow(boy/100,2)<18.5) return hata('hProfil','Bu hedef boyuna göre sağlıklı aralığın altında');
    await saveJSON('profil',Object.assign({},P||{},{boy:boy,yas:yas,hedef:yuvarla(hed),cinsiyet:$('iCins').value,hiz:Number($('iHiz').value),aktivite:Number($('iAkt').value)}));
    if(yuvarla(k)!==kilom()) await kiloYaz(k,todayISO());
    await ciz(); toast('Bilgilerin kaydedildi');
  },
  disa:async function(){
    var d={v:5,tarih:new Date().toISOString()}; for(var i=0;i<YEDEK.length;i++) d[YEDEK[i]]=await getRaw(YEDEK[i]);
    var ad='vita-yedek-'+todayISO()+'.json', f=new File([JSON.stringify(d)],ad,{type:'application/json'});
    if(navigator.canShare&&navigator.canShare({files:[f]})&&matchMedia('(pointer:coarse)').matches){ try{ await navigator.share({files:[f]}); }catch(e){} return; }
    var a=document.createElement('a'); a.href=URL.createObjectURL(f); a.download=ad; a.click(); setTimeout(function(){URL.revokeObjectURL(a.href);},9000); toast('Yedek indirildi');
  },
  ice:function(){ $('iDosya').click(); },
  basla:function(iso){ var g=planGunu(iso); if(oyunVar) return onayla('Yarım kalan antrenman var','Yeni antrenmanı başlatırsan yarım kalanın ilerlemesi silinir.','Yenisini başlat',function(){oyunVar=false;return oyunBaslat(g);}); return oyunBaslat(g); },
  surdur:async function(){
    sesAc(); O=await loadJSON('aktifAntrenman'); oyunVar=false; if(!O) return ciz();
    if(O.bitti) return bitirPaneli();
    O.giris=Date.now(); O.durdu=sureli(O.a[O.i]); oyunCiz(); clearInterval(sayacH); sayacH=setInterval(oyunTik,200); ekranAcikKalsin();
  },
  oyunDur:function(){ if(O.durdu){ O.durdu=false; O.son=Date.now()+O.kalan*1000; } else O.durdu=true; oyunSakla(); oyunCiz(); },
  oyunTamam:function(){ O.gir[O.i]=Number($('adet').textContent); adimaGit(O.i+1); },
  oyunIleri:function(){ delete O.gir[O.i]; adimaGit(O.i+1); },
  oyunGeri:function(){ var i=O.i-1; if(O.a[i]&&O.a[i].tip==='din') i--; adimaGit(Math.max(0,i)); },
  sureEkle:function(){ O.son+=15000; sonBip=0; oyunTik(); oyunSakla(); },
  adet:function(v){ $('adet').textContent=Math.max(1,Math.min(99,Number($('adet').textContent)+Number(v))); },
  basamak:async function(v){
    var a=O.a[O.i], z=ZINCIR[a.z], n=Math.max(0,Math.min(z.length-1,z.indexOf(a.id)+Number(v)));
    PLAN.ayar=PLAN.ayar||{}; PLAN.ayar[a.z]=n-a.basamak; await saveJSON('plan',PLAN);
    for(var i=O.i;i<O.a.length;i++) if(O.a[i].z===a.z&&O.a[i].ana) O.a[i].id=hareketSec(a.z,O.a[i].basamak,PLAN.ayar);
    adimaGit(O.i); toast(HAREKET[O.a[O.i].id].ad+' seçildi');
  },
  oyunCik:function(){
    if(sureli(O.a[O.i])&&!O.durdu) ACT.oyunDur();
    panel('Antrenmana ara ver','<p class="sub">İlerlemen saklanır, istersen sonra devam edersin.</p><button class="btn ana mt2" data-act="kapat">Antrenmana dön</button><button class="btn mt" data-act="oyunSonra">Sonra devam et</button><button class="btn mt" data-act="oyunErken">Burada bitir ve kaydet</button><button class="btn sil mt" data-act="oyunSil">Kaydetmeden çık</button>');
  },
  oyunSonra:async function(){ O.gecen+=Math.min(300,(Date.now()-O.giris)/1000); O.giris=0; await oyunSakla(); O=null; oyunVar=true; kapat(); oyunKapat(); await ciz(); },
  oyunErken:function(){ kapat(); O.gecen+=Math.min(300,(Date.now()-O.giris)/1000); O.bitti=true; oyunSakla(); bitirPaneli(); },
  oyunSil:async function(){ O=null; await oyunSakla(); kapat(); oyunKapat(); await ciz(); },
  his:function(v,el){ document.querySelectorAll('.his .btn').forEach(function(b){b.setAttribute('aria-pressed',b===el);}); },
  oyunKaydet:async function(){
    var d=Math.round(val('oDk')); if(!(d>0&&d<=600)) return hata('hBit','1–600 arası bir süre gir');
    var s={}; Object.keys(O.gir).map(Number).sort(function(a,b){return a-b;}).forEach(function(i){ var id=O.a[i].id; (s[id]=s[id]||[]).push(O.gir[i]); });
    if(PLAN&&PLAN.id===O.plan) await seansYaz(O.g,dayKey(new Date(O.bas)),d,s,document.querySelector('.his [aria-pressed=true]').dataset.v);
    O=null; await oyunSakla(); oyunKapat(); await ACT.git('bugun'); toast('Antrenman kaydedildi');
  }
};
async function kiloYaz(v,t){ var l=(await loadList('kiloKayitlari')).filter(function(i){return dayKey(i.tarih)!==t;}); l.push({id:'k'+Date.now(),kilo:yuvarla(v),tarih:t}); await saveJSON('kiloKayitlari',l); }
var mesgul=false;
document.addEventListener('click',async function(e){
  var el=e.target.closest('[data-act]'); if(!el||el.disabled||mesgul) return;
  mesgul=true; try{ var r=ACT[el.dataset.act](el.dataset.v,el); if(el.dataset.act!=='aiGonder'&&el.dataset.act!=='aiCevap') await r; } finally{ mesgul=false; }
});

/* ============ YEDEK ============ */
var YEDEK=['profil','kiloKayitlari','kaloriKayitlari','sporKayitlari','plan'];
$('iDosya').addEventListener('change',async function(){
  var f=this.files[0]; this.value=''; if(!f) return;
  try{
    var d=JSON.parse(await f.text()), al=[];
    YEDEK.forEach(function(k){
      if(!d[k]) return; var j=JSON.parse(d[k]);
      if(/Kayitlari$/.test(k)!==Array.isArray(j)) throw 0;
      if(k==='plan'&&!(j&&/^\d{4}-\d\d-\d\d$/.test(j.baslangic))) return;
      al.push([k,d[k]]);
    });
    if(!al.length) throw 0;
    onayla('Yedeği yükle','Bu telefondaki kayıtların yerine yedektekiler geçecek.','Yedeği yükle',async function(){ for(var i=0;i<al.length;i++) await setRaw(al[i][0],al[i][1]); await ciz(); toast('Yedek yüklendi'); });
  }catch(e){ toast('Bu dosya geçerli bir Vita yedeği değil'); }
});

/* ============ BAŞLANGIÇ ============ */
var sonGun=todayISO();
function gunKontrol(){ var g=todayISO(); if(g===sonGun) return; if(secGun===sonGun){secGun=g;secAy=g.slice(0,7);} if(besinGun===sonGun) besinGun=g; sonGun=g; if(!O&&$('perde').hidden) ciz(); }
setInterval(gunKontrol,60000);
(async function(){
  var ai=await loadJSON('aiAyarlar'); aiAnahtarVar=!!(ai&&ai.apiKey);
  oyunVar=!!(await loadJSON('aktifAntrenman'));
  await ciz();
  // eski sürümden kalan kayıtların da ikinci kopyasını oluştur
  for(var i=0;i<YEDEK.length;i++){ var v=await getRaw(YEDEK[i]); if(v) await idb('readwrite',(function(k,x){return function(s){return s.put(x,k);};})(YEDEK[i],v)); }
  if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function(){});
})();
