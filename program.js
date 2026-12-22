/* Vita — hareket kütüphanesi, animasyonlu çizimler ve 4 haftalık program */

/* ============ ÇİZİM MOTORU ============
   Poz: h=kalça, t=gövde açısı (90 dik, 0 sağa yatay), a/b=yakın/uzak el, f/g=yakın/uzak ayak.
   Diz ve dirsek iki kemikli ters kinematikle hesaplanır; uzuv boyları hep sabit kalır. */
var UZUV = { govde:40, bacak:29, kol:21, bas:17 };

function eklem(a, b, l, yon){
  var dx=b[0]-a[0], dy=b[1]-a[1], d=Math.sqrt(dx*dx+dy*dy)||0.01, max=2*l-0.2;
  if(d>max){ b=[a[0]+dx/d*max, a[1]+dy/d*max]; dx=b[0]-a[0]; dy=b[1]-a[1]; d=max; }
  var y=Math.sqrt(Math.max(0,l*l-d*d/4))*yon;
  return { orta:[(a[0]+b[0])/2+dy/d*y, (a[1]+b[1])/2-dx/d*y], uc:b };
}
function pozTamamla(p){
  var r={h:p.h,t:p.t,a:p.a,b:p.b||p.a,f:p.f,g:p.g||p.f,hd:p.hd||0,cv:p.cv||0,fa:p.fa||0};
  return r;
}
function pozAra(p,q,o){
  function k(x,y){ return typeof x==='number' ? x+(y-x)*o : [x[0]+(y[0]-x[0])*o, x[1]+(y[1]-x[1])*o]; }
  var r={}; Object.keys(p).forEach(function(n){ r[n]=k(p[n],q[n]); }); return r;
}
function pozCiz(p, m){
  var rad=Math.PI/180, c=Math.cos(p.t*rad), s=Math.sin(p.t*rad);
  var om=[p.h[0]+UZUV.govde*c, p.h[1]-UZUV.govde*s];
  var ba=(p.t+p.hd)*rad, bas=[om[0]+UZUV.bas*Math.cos(ba), om[1]-UZUV.bas*Math.sin(ba)];
  var on=m.on?1:0, sx=s*12*on, sy=c*12*on, kx=s*7*on, ky=c*7*on;
  var oA=[om[0]+sx,om[1]+sy], oB=[om[0]-sx,om[1]-sy], kF=[p.h[0]+kx,p.h[1]+ky], kG=[p.h[0]-kx,p.h[1]-ky];
  var dirs=m.yon||(on?[1,-1]:[-1,-1]);
  var kolA=eklem(oA,p.a,UZUV.kol,dirs[0]), kolB=eklem(oB,p.b,UZUV.kol,dirs[1]);
  var bF=eklem(kF,p.f,UZUV.bacak,1), bG=eklem(kG,p.g,UZUV.bacak,on?-1:1);
  function n(x){ return x[0].toFixed(1)+' '+x[1].toFixed(1); }
  function cizgi(x,y,z,cls){ return '<path class="'+cls+'" d="M'+n(x)+'L'+n(y)+'L'+n(z)+'"/>'; }
  function ayak(u,cls,yon){ var a=p.fa*rad, e=[u[0]+9*Math.cos(a)*yon,u[1]+9*Math.sin(a)]; return '<path class="'+cls+'" d="M'+n(u)+'L'+n(e)+'"/>'; }
  function agirlik(u){
    return '<g class="v-db" transform="translate('+n(u)+')"><rect x="-10" y="-1.8" width="20" height="3.6" rx="1.5"/><rect x="-12" y="-5.5" width="6" height="11" rx="2"/><rect x="6" y="-5.5" width="6" height="11" rx="2"/></g>';
  }
  var uzak=on?'v-u':'v-u v-uzak';
  var ctl=[(p.h[0]+om[0])/2-s*p.cv, (p.h[1]+om[1])/2-c*p.cv];
  var govde='<path class="v-g" d="M'+n(p.h)+'Q'+n(ctl)+' '+n(om)+'"/>';
  if(on) govde+='<path class="v-u" d="M'+n(oA)+'L'+n(oB)+'"/><path class="v-u" d="M'+n(kF)+'L'+n(kG)+'"/>';
  return cizgi(kG,bG.orta,bG.uc,uzak)+ayak(bG.uc,uzak,on?-0.5:1)+
    cizgi(oB,kolB.orta,kolB.uc,uzak)+(m.db?agirlik(kolB.uc):'')+
    govde+'<circle class="v-b" cx="'+bas[0].toFixed(1)+'" cy="'+bas[1].toFixed(1)+'" r="9.5"/>'+
    cizgi(kF,bF.orta,bF.uc,'v-u')+ayak(bF.uc,'v-u',on?0.5:1)+
    cizgi(oA,kolA.orta,kolA.uc,'v-u')+(m.db?agirlik(kolA.uc):'');
}
var DEKOR = {
  duvar:'<path class="v-d" d="M147 8V151"/>',
  duvar2:'<path class="v-d" d="M128 8V151"/>',
  tezgah:'<path class="v-d" d="M131 100H176V151"/>',
  alcak:'<path class="v-d" d="M130 127H178V151"/>',
  sandalye:'<path class="v-d" d="M50 82V151M50 121H84V151"/>',
  destek:'<path class="v-d" d="M126 90H156M130 90V151M156 60V151"/>'
};
/* Gövdesi düz (plank/şınav) pozu ayak noktası ve açıdan üretir */
function duz(fx,fy,aci,el,ek){
  var r=aci*Math.PI/180, p={h:[fx+57*Math.cos(r),fy-57*Math.sin(r)],t:aci,a:el,f:[fx,fy]};
  return Object.assign(p,ek||{});
}

/* ============ HAREKETLER ============
   sn:1 → süreyle yapılır, yan:1 → her taraf için ayrı */
var AYAKTA={h:[95,90],t:90,a:[97,90],f:[95,147]};
var DORT={h:[80,118],t:15,a:[119,147],f:[52,145],hd:-10};
var SIRTUSTU={h:[100,142],t:180,a:[60,101],f:[129,113]};
var ON={h:[100,90],t:90,a:[117,90],b:[83,90],f:[108,147],g:[92,147]};
function poz(t,e){ return Object.assign({},t,e); }

var HAREKET = {
  /* --- Şınav basamakları --- */
  sinavDuvar:{ad:'Duvar şınavı',kas:'Göğüs, ön omuz, arka kol',dekor:'duvar',d:3.4,
    p:[duz(70,147,72,[143,60]),duz(70,147,62,[143,60])],
    adim:['Duvardan bir büyük adım uzakta dur, ellerini omuz hizasında duvara koy.','Vücudun baştan topuğa tek çizgi olsun, karnını ve kalçanı sık.','Dirseklerini gövdeye yaklaşık 45° açıyla bükerek 2 saniyede duvara yaklaş.','Nefes vererek kendini geri it.'],
    hata:['Kalçayı geride bırakmak','Dirsekleri tam yana açmak']},
  sinavTezgah:{ad:'Tezgâhta şınav',kas:'Göğüs, ön omuz, arka kol, karın',dekor:'tezgah',d:3.4,
    p:[duz(48,147,52,[140,97]),duz(48,147,42,[140,97])],
    adim:['Ellerini mutfak tezgâhı gibi sabit bir yüzeye, omuzdan biraz geniş koy.','Ayaklarını geri al; baş, kalça ve topuk aynı çizgide.','Göğsünü 2 saniyede kenara indir.','Nefes vererek it. Tezgâhın kaymadığından emin ol.'],
    hata:['Belin çökmesi','Yarım inmek','Tekerlekli ya da oynak bir yüzey kullanmak']},
  sinavAlcak:{ad:'Alçak yükseltide şınav',kas:'Göğüs, ön omuz, arka kol, karın',dekor:'alcak',d:3.4,
    p:[duz(36,147,36,[138,125]),duz(36,147,27,[138,125])],
    adim:['Ellerini duvara dayalı sağlam bir sandalyeye ya da koltuk kenarına koy.','Vücudunu düz bir tahta gibi sabitle.','Kontrollü in, göğsün kenara yaklaşsın.','Nefes vererek tek parça hâlinde yüksel.'],
    hata:['Kalçayı havaya dikmek','Kaygan zeminde sandalyeyi sabitlememek']},
  sinavDiz:{ad:'Diz üstünde şınav',kas:'Göğüs, ön omuz, arka kol, karın',d:3.4,
    p:[{h:[86,128.6],t:34.4,a:[121,147],f:[38,129],fa:200},{h:[90.4,139],t:12,a:[121,147],f:[40,127],fa:200}],
    adim:['Dizlerinin altına havlu veya mat koy, ellerin omuz genişliğinden biraz açık.','Dizden başa kadar düz bir çizgi kur, kalçanı sık.','Göğsünü yere 2–3 saniyede indir.','Nefes vererek yukarı it.'],
    hata:['Kalçadan bükülüp sadece başı indirmek','Omuzları kulağa çekmek']},
  sinavTam:{ad:'Tam şınav',kas:'Göğüs, ön omuz, arka kol, karın',d:3.4,
    p:[duz(30,140,20.5,[121,147],{fa:80}),duz(30,140,5,[121,147],{fa:80})],
    adim:['Eller omuzdan biraz geniş, ayak parmakları yerde, vücut düz.','Karnını ve kalçanı sıkarak göğsünü yere yaklaştır.','Dirsekler gövdeye 45° civarında kalsın.','Formun bozulduğu anda seti bitir.'],
    hata:['Belin çökmesi','Boynu öne uzatmak']},

  /* --- Alt vücut --- */
  squatSandalye:{ad:'Sandalyeye otur-kalk',kas:'Ön bacak, kalça',dekor:'sandalye',d:3.6,
    p:[poz(AYAKTA,{a:[128,66]}),{h:[70,114],t:70,a:[122,78],f:[95,147]}],
    adim:['Sandalyenin önünde, ayaklar omuz genişliğinde dur.','Kalçanı geriye göndererek 3 saniyede otur.','Tam bırakmadan sandalyeye hafifçe dokun.','Topuklarından iterek nefes ver ve kalk.'],
    hata:['Kendini sandalyeye bırakmak','Dizlerin içe kapanması']},
  squat:{ad:'Squat',kas:'Ön bacak, kalça, karın',d:3.4,
    p:[poz(AYAKTA,{a:[128,66]}),{h:[78,114],t:65,a:[134,78],f:[95,147]}],
    adim:['Ayaklar omuz genişliğinde, uçları hafif dışa dönük.','Kalçanı geriye ve aşağı indir, göğsün açık kalsın.','Dizlerin ayak uçlarınla aynı yönde ilerlesin.','Topuklarından iterek kalk. Ağrısız inebildiğin kadar in.'],
    hata:['Topukların kalkması','Belin yuvarlanması','Dizlerin içe kaçması']},
  squatGoblet:{ad:'Dambıllı squat',kas:'Ön bacak, kalça, karın',db:1,d:3.8,
    p:[poz(AYAKTA,{a:[109,66]}),{h:[78,114],t:65,a:[110,92],f:[95,147]}],
    adim:['İki dambılı göğsünün önünde, vücuduna yakın tut.','3 saniyede in, altta 1 saniye bekle.','Göğsünü dik tut, ağırlık öne kaymasın.','Topuklarından iterek kalk.'],
    hata:['Ağırlığı vücuttan uzaklaştırmak','Altta zıplayarak kalkmak']},
  lungeDestek:{ad:'Destekli geri hamle',kas:'Kalça, ön bacak, denge',dekor:'destek',yan:1,d:3.6,
    p:[{h:[95,90],t:90,a:[128,88],b:[97,90],f:[100,147],g:[95,147]},{h:[92,112],t:88,a:[128,90],b:[92,110],f:[100,147],g:[56,143]}],
    adim:['Bir elinle sandalye sırtına ya da tezgâha tutun.','Bir ayağını geriye uzat, iki dizini de bük.','Rahat ettiğin derinlikte dur, ön topuğun yerde kalsın.','Ön ayağınla iterek başa dön.'],
    hata:['Ön dizin içe kaçması','Desteğe tüm ağırlığı vermek']},
  lunge:{ad:'Geri hamle',kas:'Kalça, ön bacak, denge',yan:1,d:3.4,
    p:[{h:[95,90],t:90,a:[99,86],f:[100,147],g:[95,147]},{h:[90,116],t:86,a:[94,110],f:[100,147],g:[54,143]}],
    adim:['Dik dur, karnını sık.','Bir ayağınla geriye uzun bir adım at.','Arka dizini yere yaklaştır, gövden dik kalsın.','Ön topuğunla iterek kalk.'],
    hata:['Çok kısa adım atmak','Arka dizi yere çarpmak']},
  lungeDb:{ad:'Dambıllı geri hamle',kas:'Kalça, ön bacak, denge',db:1,yan:1,d:3.6,
    p:[{h:[95,90],t:90,a:[97,91],f:[100,147],g:[95,147]},{h:[90,116],t:86,a:[94,116],f:[100,147],g:[54,143]}],
    adim:['Dambılları iki yanında tut, omuzların aşağıda.','Geriye uzun bir adım at ve kontrollü in.','Altta yarım saniye dur.','Ön topuğunla iterek kalk.'],
    hata:['Gövdeyi öne düşürmek','Hızlı ve kontrolsüz inmek']},
  mentese:{ad:'Kalça menteşesi',kas:'Arka bacak, kalça, bel kontrolü',d:3.4,sn:1,
    p:[poz(AYAKTA,{a:[99,86]}),{h:[82,92],t:22,a:[90,88],f:[95,147]}],
    adim:['Ellerini kalçana koy, dizlerini hafif gevşet.','Kalçanı arkandaki duvara dokunacakmış gibi geriye it.','Sırtın düz kalsın, arka bacağında gerilme hisset.','Kalçanı öne getirerek doğrul.'],
    hata:['Belden yuvarlanmak','Squat gibi çömelmek']},
  rdl:{ad:'Dambıllı Romen kaldırış',kas:'Arka bacak, kalça, sırt',db:1,d:4,
    p:[poz(AYAKTA,{a:[102,91]}),{h:[82,92],t:15,a:[116,122],f:[95,147]}],
    adim:['Dambıllar bacaklarının önünde, dizler hafif bükük.','Kalçanı geriye iterek 3 saniyede eğil.','Dambıllar bacağına yakın insin, sırtın düz kalsın.','Kalçanı sıkarak doğrul.'],
    hata:['Sırtın yuvarlanması','Ağırlığı vücuttan uzaklaştırmak']},
  kopru:{ad:'Kalça köprüsü',kas:'Kalça, arka bacak',d:3.4,
    p:[{h:[98,140],t:180,a:[98,146],f:[130,147]},{h:[92,119],t:212,a:[98,146],f:[130,147],hd:-32}],
    adim:['Sırtüstü yat, dizlerin bükük, ayakların kalça genişliğinde.','Topuklarından iterek kalçanı kaldır.','Üstte kalçanı 2 saniye sık.','Omurganı yavaşça yere geri indir.'],
    hata:['Belden aşırı kavis yapmak','Ayakları çok uzağa koymak']},
  kopruTek:{ad:'Tek bacak kalça köprüsü',kas:'Kalça, arka bacak, karın',yan:1,d:3.4,
    p:[{h:[98,140],t:180,a:[98,146],f:[130,147],g:[150,118]},{h:[92,119],t:212,a:[98,146],f:[130,147],g:[143,94],hd:-32}],
    adim:['Köprü pozisyonunda bir bacağını uzat.','Yerdeki topuğunla iterek kalk.','Leğen kemiğin iki yana eğilmesin.','Üstte 1 saniye dur, yavaş in.'],
    hata:['Kalçanın bir yana düşmesi','Bel ağrısına rağmen devam etmek']},
  baldir:{ad:'Topuk yükseltme',kas:'Baldır',dekor:'duvar2',d:2.8,
    p:[poz(AYAKTA,{a:[125,62]}),{h:[95,82],t:90,a:[125,60],f:[95,139],fa:50}],
    adim:['Denge için duvara hafifçe dokun.','Parmak uçlarında olabildiğince yüksel.','Üstte 1 saniye dur.','2–3 saniyede in.'],
    hata:['Yaylanarak yapmak']},

  /* --- Üst vücut, dambıl --- */
  row:{ad:'Eğilerek dambıl çekiş',kas:'Sırt, arka omuz, ön kol',db:1,d:3.8,
    p:[{h:[82,94],t:20,a:[119,121],f:[95,147]},{h:[82,94],t:20,a:[98,92],f:[95,147]}],
    adim:['Kalçadan eğil, sırtın düz, dizlerin hafif bükük.','Dirseklerini kalçana doğru geriye çek.','Üstte 2 saniye kürek kemiklerini sıkıştır.','3 saniyede indir. Hafif ağırlıkta zorluğu bu yavaşlık yaratır.'],
    hata:['Gövdeyi sallamak','Omuzları kulağa çekmek']},
  pres:{ad:'Dambıl omuz presi',kas:'Omuz, arka kol',db:1,on:1,yon:[-1,1],d:3.4,
    p:[poz(ON,{a:[127,45],b:[73,45]}),poz(ON,{a:[116,11],b:[84,11]})],
    adim:['Dambılları omuz hizasında tut, karnını sık.','Nefes vererek yukarı it.','Kolların kulak hizasına gelsin, belin kavislenmesin.','3 saniyede omuz hizasına indir.'],
    hata:['Beli geriye bükmek','Bacaktan güç almak']},
  yanAcis:{ad:'Yana açış',kas:'Yan omuz',db:1,on:1,d:3.6,
    p:[ON,poz(ON,{a:[152,56],b:[48,56]})],
    adim:['Dambıllar yanında, dirsekler hafif bükük.','Kollarını omuz hizasına kadar yana aç.','Üstte 1 saniye dur.','3 saniyede indir.'],
    hata:['Sallanarak kaldırmak','Omuz hizasının çok üstüne çıkmak']},
  curl:{ad:'Dambıl kol bükme',kas:'Ön kol',db:1,d:3.4,
    p:[AYAKTA,poz(AYAKTA,{a:[109,58]})],
    adim:['Dik dur, dirseklerin gövdene yapışık.','Dambılları omzuna doğru bük.','Üstte 1 saniye sık.','3 saniyede tamamen indir.'],
    hata:['Dirsekleri öne kaçırmak','Gövdeyi sallamak']},
  triseps:{ad:'Dambıl geriye açış',kas:'Arka kol',db:1,d:3.2,
    p:[{h:[82,94],t:20,a:[102,92],f:[95,147]},{h:[82,94],t:20,a:[80,72],f:[95,147]}],
    adim:['Kalçadan eğil, dirseklerini gövdenin yanında yukarıda tut.','Yalnızca ön kolunu hareket ettirerek kolunu geriye uzat.','Üstte 1–2 saniye sık.','Yavaşça geri bük.'],
    hata:['Dirseği aşağı düşürmek','Hız kullanmak']},
  super:{ad:'Yüzüstü kaldırma',kas:'Bel, kalça, sırt',d:3.4,
    p:[{h:[85,142],t:3,a:[165,145],f:[28,145],fa:180},{h:[85,142],t:14,a:[163,122],f:[30,130],fa:180}],
    adim:['Yüzüstü uzan, kolların önde.','Kollarını, göğsünü ve bacaklarını birkaç santim kaldır.','1–2 saniye tut, bakışın yerde kalsın.','Yavaşça bırak. Belin rahatsız olursa yalnızca kollarını kaldır.'],
    hata:['Boynu geriye kırmak','Çok yükseğe zorlamak']},

  /* --- Karın ve gövde --- */
  plankDiz:{ad:'Diz üstünde plank',kas:'Karın, omuz',sn:1,d:3,
    p:[{h:[79.9,137],t:16,a:[139,147],f:[28,130],fa:200},{h:[79.9,136],t:17,a:[139,147],f:[28,130],fa:200}],
    adim:['Dirseklerin omuzlarının altında, dizlerin yerde.','Dizden başa düz bir çizgi kur.','Karnını ve kalçanı sık.','Nefesini tutma, sakin nefes al.'],
    hata:['Kalçanın havada kalması','Nefes tutmak']},
  plank:{ad:'Plank',kas:'Karın, omuz, kalça',sn:1,d:3,
    p:[duz(24,140,8.3,[141,147],{fa:80}),duz(24,140,9.2,[141,147],{fa:80})],
    adim:['Dirsekler omuz altında, ayak parmakları yerde.','Vücudunu tek parça tahta gibi sabitle.','Karnını sık, kalçanı hafif içeri al.','Belin çökmeye başlarsa dizlerine in.'],
    hata:['Belin çökmesi','Kalçayı yukarı dikmek']},
  kusKopek:{ad:'Çapraz uzanma (bird-dog)',kas:'Karın, bel, kalça',yan:1,d:5.6,
    p:[DORT,poz(DORT,{a:[158,95],b:[119,147],g:[24,112]}),DORT,poz(DORT,{b:[158,95],f:[24,112]})],
    adim:['Eller omuz, dizler kalça altında dört ayak dur.','Karşılıklı kol ve bacağını uzat.','2 saniye sabit kal, leğen kemiğin dönmesin.','Yavaşça dön, taraf değiştir.'],
    hata:['Bacağı çok yükseltip beli çukurlaştırmak','Acele etmek']},
  oluBocek:{ad:'Ölü böcek (dead bug)',kas:'Derin karın',yan:1,d:5.6,
    p:[SIRTUSTU,poz(SIRTUSTU,{a:[20,134],b:[60,101],g:[156,134]}),SIRTUSTU,poz(SIRTUSTU,{b:[20,134],f:[156,134]})],
    adim:['Sırtüstü yat, kollar yukarıda, dizler 90°.','Belini yere hafifçe bastır.','Karşılıklı kol ve bacağını yavaşça uzat.','Belin yerden kalkmadan geri dön.'],
    hata:['Belin yerden kopması','Nefes tutmak']},
  tirmanTezgah:{ad:'Tezgâhta diz çekme',kas:'Karın, kondisyon',dekor:'tezgah',sn:1,d:2.2,
    p:[duz(48,147,52,[140,97]),duz(48,147,52,[140,97],{f:[100,128],g:[48,147]}),duz(48,147,52,[140,97]),duz(48,147,52,[140,97],{f:[48,147],g:[100,128]})],
    adim:['Ellerin tezgâhta, vücudun düz bir çizgide.','Bir dizini göğsüne çek.','Geri koy ve diğer dizini çek.','Kalçan sabit kalsın, konuşabilecek tempoda git.'],
    hata:['Kalçanın yukarı zıplaması']},
  tirman:{ad:'Yerde diz çekme (dağcı)',kas:'Karın, omuz, kondisyon',sn:1,d:1.9,
    p:[duz(30,140,20.5,[121,147],{fa:80}),duz(30,140,20.5,[121,147],{f:[92,141],g:[30,140],fa:80}),duz(30,140,20.5,[121,147],{fa:80}),duz(30,140,20.5,[121,147],{f:[30,140],g:[92,141],fa:80})],
    adim:['Şınav başlangıç pozisyonu al.','Dizlerini sırayla göğsüne çek.','Omuzların ellerinin üstünde kalsın.','Zıplamadan, adım adım yap.'],
    hata:['Kalçayı dikmek','Tempo uğruna formu bozmak']},

  /* --- Düşük darbeli kardiyo --- */
  yuruyus:{ad:'Yerinde yürüyüş',kas:'Kondisyon, ısınma',sn:1,d:1.6,
    p:[poz(AYAKTA,{f:[106,124],g:[95,147],a:[86,86],b:[110,74]}),AYAKTA,poz(AYAKTA,{f:[95,147],g:[106,124],a:[110,74],b:[86,86]}),AYAKTA],
    adim:['Dik dur, karşılıklı kol ve bacakla yürü.','Ayağını yumuşak bas.','Kollarını canlı salla.','Nefesin hızlansın ama konuşabil.'],
    hata:['Öne eğilmek']},
  dizCek:{ad:'Yüksek diz yürüyüş',kas:'Kondisyon, karın, kalça',sn:1,d:1.4,
    p:[poz(AYAKTA,{f:[112,108],g:[95,147],a:[84,84],b:[112,64]}),AYAKTA,poz(AYAKTA,{f:[95,147],g:[112,108],a:[112,64],b:[84,84]}),AYAKTA],
    adim:['Dizlerini sırayla kalça hizasına çek.','Bir ayağın hep yerde kalsın, zıplama yok.','Karnını sık, gövden dik.','Kollarınla ritim tut.'],
    hata:['Geriye yaslanmak']},
  topuk:{ad:'Topuk kalçaya',kas:'Arka bacak, kondisyon',sn:1,d:1.4,
    p:[poz(AYAKTA,{f:[74,120],g:[95,147],a:[110,68]}),AYAKTA,poz(AYAKTA,{f:[95,147],g:[74,120],a:[110,68]}),AYAKTA],
    adim:['Topuklarını sırayla kalçana doğru çek.','Dizlerin yere baksın.','Zıplamadan, adım adım yap.'],
    hata:['Öne eğilmek']},
  yanAdim:{ad:'Yana adım',kas:'Kondisyon, dış kalça',sn:1,on:1,d:2,
    p:[poz(ON,{h:[85,92],a:[104,72],b:[66,72],f:[93,147],g:[77,147]}),poz(ON,{h:[100,95],a:[132,62],b:[68,62],f:[121,147],g:[79,147]}),poz(ON,{h:[115,92],a:[134,72],b:[96,72],f:[123,147],g:[107,147]}),poz(ON,{h:[100,95],a:[132,62],b:[68,62],f:[121,147],g:[79,147]})],
    adim:['Dizlerin yumuşak, yana geniş bir adım at.','Diğer ayağını yanına getir.','Yön değiştir, kollarını da kat.','Ayaklarını sessiz bas.'],
    hata:['Dizleri kilitlemek']},
  adimJack:{ad:'Zıplamasız jumping jack',kas:'Tüm vücut, kondisyon',sn:1,on:1,d:3,
    p:[ON,poz(ON,{a:[150,52],b:[50,52],f:[120,147]}),poz(ON,{a:[124,13],b:[76,13],f:[126,147]}),poz(ON,{a:[150,52],b:[50,52],f:[116,147]}),
       ON,poz(ON,{a:[150,52],b:[50,52],g:[80,147]}),poz(ON,{a:[124,13],b:[76,13],g:[74,147]}),poz(ON,{a:[150,52],b:[50,52],g:[84,147]})],
    adim:['Bir ayağını yana açarken kollarını yukarı kaldır.','Ortaya dön, diğer tarafa geç.','Eklemlerini korumak için zıplama.','Tempoyu kollarınla yükselt.'],
    hata:['Ayağı sert vurmak']},
  boks:{ad:'Gölge boksu',kas:'Omuz, karın, kondisyon',sn:1,d:1.5,
    p:[{h:[95,93],t:88,a:[114,54],b:[112,58],f:[108,147],g:[80,147]},{h:[96,93],t:85,a:[138,50],b:[112,58],f:[108,147],g:[80,147]},{h:[95,93],t:88,a:[114,54],b:[112,58],f:[108,147],g:[80,147]},{h:[96,93],t:85,a:[114,54],b:[138,50],f:[108,147],g:[80,147]}],
    adim:['Bir ayağın önde, ellerin çene hizasında.','Sırayla düz yumruk at, gövdeni hafif döndür.','Elini hemen yüzüne geri çek.','Dirseğini tam kilitleme. Dambıl kullanma.'],
    hata:['Nefes tutmak','Dirseği sert kilitlemek']},
  thruster:{ad:'Squat + omuz presi',kas:'Tüm vücut',db:1,sn:1,d:3.6,
    p:[{h:[78,114],t:68,a:[104,78],f:[95,147]},poz(AYAKTA,{a:[106,52]}),poz(AYAKTA,{a:[99,10]}),poz(AYAKTA,{a:[106,52]})],
    adim:['Dambıllar omuzda, squat yap.','Kalkarken nefes ver ve dambılları yukarı it.','Önce dambılları omzuna indir, sonra çömel.','Acele etme, akıcı tempo tut.'],
    hata:['Beli geriye bükmek','Topukların kalkması']},
  yanHamle:{ad:'Yana hamle',kas:'İç ve dış bacak, kalça',sn:1,on:1,d:3.6,
    p:[poz(ON,{a:[106,66],b:[94,66],f:[112,147],g:[88,147]}),poz(ON,{h:[118,106],t:84,a:[126,82],b:[114,82],f:[140,147],g:[76,147]}),poz(ON,{a:[106,66],b:[94,66],f:[112,147],g:[88,147]}),poz(ON,{h:[82,106],t:96,a:[86,82],b:[74,82],f:[124,147],g:[60,147]})],
    adim:['Yana geniş bir adım at.','O tarafın dizini bük, diğer bacağın düz kalsın.','Kalçan geriye gitsin, topuğun yerde.','İterek ortaya dön, taraf değiştir.'],
    hata:['Dizin içe kaçması','Belden eğilmek']},
  yanMekik:{ad:'Ayakta yan mekik',kas:'Yan karın, kondisyon',sn:1,on:1,yon:[-1,1],d:2.6,
    p:[poz(ON,{a:[118,34],b:[82,34]}),poz(ON,{t:78,a:[126,40],b:[90,30],f:[112,116]}),poz(ON,{a:[118,34],b:[82,34]}),poz(ON,{t:102,a:[110,30],b:[74,40],g:[88,116]})],
    adim:['Ellerin başının yanında, dik dur.','Dizini yana kaldırırken aynı taraftaki dirseğini ona yaklaştır.','Yan karnını sık.','Yavaşça dön, taraf değiştir.'],
    hata:['Boynu elle çekmek']},
  kolCevir:{ad:'Kol açma',kas:'Omuz hareketliliği',sn:1,on:1,d:3.6,
    p:[ON,poz(ON,{a:[151,56],b:[49,56]}),poz(ON,{a:[118,11],b:[82,11]}),poz(ON,{a:[151,56],b:[49,56]})],
    adim:['Kollarını yandan geniş bir yay çizerek yukarı kaldır.','Aynı yoldan indir.','Omuzların gevşek kalsın.'],
    hata:['Ağrı sınırını zorlamak']},

  /* --- Hareketlilik ve esneme --- */
  kediDeve:{ad:'Kedi-deve',kas:'Omurga hareketliliği',sn:1,d:4.4,
    p:[poz(DORT,{cv:-13,hd:28}),poz(DORT,{cv:16,hd:-55})],
    adim:['Dört ayak pozisyonunda dur.','Nefes alırken belini yavaşça çukurlaştır.','Nefes verirken sırtını kamburlaştır.','Rahat aralıkta, akıcı hareket et.'],
    hata:['Zorlamak']},
  cocuk:{ad:'Çocuk pozu',kas:'Sırt, kalça, omuz',sn:1,d:5,
    p:[{h:[66,126],t:-6,a:[145,146],f:[61,146],hd:-12,cv:4,fa:180},{h:[65,127],t:-8,a:[147,146],f:[61,146],hd:-12,cv:6,fa:180}],
    adim:['Dizlerinin üstünde topuklarına doğru otur.','Kollarını öne uzat, alnını yere yaklaştır.','Derin ve yavaş nefes al.','Dizin rahatsız olursa araya yastık koy.'],
    hata:['Nefes tutmak']},
  kobra:{ad:'Yüzüstü göğüs açma',kas:'Karın, göğüs, bel',sn:1,d:5,
    p:[{h:[80,143],t:8,a:[122,147],f:[24,146],fa:180},{h:[80,143],t:36,a:[122,147],f:[24,146],fa:180,cv:-6}],
    adim:['Yüzüstü yat, ellerin omuz altında.','Göğsünü rahat olduğun kadar kaldır.','Kalçan yerde, omuzların aşağıda.','Belinde ağrı olursa alçal.'],
    hata:['Belden zorlamak']},
  onBacakEsne:{ad:'Ön bacak esnetme',kas:'Ön bacak',dekor:'duvar2',sn:1,yan:1,d:5,
    p:[poz(AYAKTA,{a:[82,90],b:[125,60],f:[82,94],g:[95,147],fa:200}),poz(AYAKTA,{a:[81,89],b:[125,60],f:[81,92],g:[95,147],fa:200})],
    adim:['Bir elinle duvara tutun.','Ayağını arkadan tutup topuğunu kalçana yaklaştır.','Dizlerin yan yana, gövden dik.','Ulaşamıyorsan paçandan tut.'],
    hata:['Beli kavislemek']},
  arkaBacakEsne:{ad:'Arka bacak esnetme',kas:'Arka bacak',sn:1,yan:1,d:5,
    p:[{h:[84,95],t:58,a:[100,98],f:[112,146],g:[84,147],fa:-15},{h:[82,95],t:42,a:[103,106],f:[112,146],g:[84,147],fa:-15}],
    adim:['Bir topuğunu öne koy, o bacağın düz kalsın.','Kalçanı geriye iterek öne eğil.','Sırtın düz, gerilmeyi baldır üstünde hisset.','Yaylanmadan bekle.'],
    hata:['Sırtı yuvarlamak','Yaylanmak']},
  kalcaEsne:{ad:'Kalça önü esnetme',kas:'Kalça ön yüzü',sn:1,yan:1,d:5,
    p:[{h:[86,118],t:90,a:[110,110],f:[118,147],g:[44,145]},{h:[92,121],t:92,a:[114,110],f:[118,147],g:[46,145]}],
    adim:['Bir dizin yerde, diğer ayağın önde.','Kalçanı sık ve hafifçe öne ilerle.','Gövden dik kalsın.','Yerdeki dizinin altına yastık koy.'],
    hata:['Belden geriye kaykılmak']},
  gogusAc:{ad:'Göğüs açma',kas:'Göğüs, ön omuz',sn:1,on:1,yon:[-1,1],d:4.6,
    p:[poz(ON,{a:[108,38],b:[92,38]}),poz(ON,{a:[134,30],b:[66,30]})],
    adim:['Dirseklerin omuz hizasında, 90° bükük.','Kollarını yana açıp kürek kemiklerini yaklaştır.','2–3 nefes tut, yavaşça kapat.'],
    hata:['Omuzları kulağa çekmek']},
  dizGogus:{ad:'Dizleri göğse çekme',kas:'Bel, kalça',sn:1,d:5,
    p:[{h:[100,140],t:183,a:[86,112],f:[111,104]},{h:[99,139],t:184,a:[83,112],f:[106,103]}],
    adim:['Sırtüstü yat, iki dizini göğsüne çek.','Ellerinle bacaklarını sar.','Derin nefes al, belini gevşet.'],
    hata:['Başı yerden kaldırmak']}
};

/* Zorluk basamakları: antrenman sırasında "daha kolay / daha zor" bu sırada gezinir */
var ZINCIR = {
  sinav:['sinavDuvar','sinavTezgah','sinavAlcak','sinavDiz','sinavTam'],
  squat:['squatSandalye','squat','squatGoblet'],
  hamle:['lungeDestek','lunge','lungeDb'],
  kopru:['kopru','kopruTek'],
  plank:['plankDiz','plank'],
  tirman:['tirmanTezgah','tirman'],
  yuru:['yuruyus','dizCek']
};

/* ============ 4 HAFTALIK PROGRAM ============
   Hareket: [zincir|hareket, haftalık basamak, haftalık tekrar/saniye] */
var ISINMA = [['yuruyus',0,[60,60,60,60]],['kolCevir',0,[40,40,40,40]],['mentese',0,[40,40,40,40]],['kediDeve',0,[40,40,40,40]],['yanAdim',0,[45,45,45,45]]];
var KURAL = 'Her sette 2–3 tekrar daha yapabilecekken dur. Formun bozulursa daha kolay basamağa geç.';

var SEANS = {
  A:{ad:'Kuvvet A',alt:'Şınav, bacak ve sırt',tip:'kuvvet',not:KURAL,isinma:ISINMA,
    blok:[
      {ad:'1. blok',tur:[3,3,3,4],din:[45,45,40,40],h:[['squat',[0,1,1,2],[10,10,12,12]],['sinav',[0,1,1,2],[10,8,10,8]]]},
      {ad:'2. blok',tur:[3,3,3,3],din:[45,45,40,40],h:[['row',0,[12,12,14,15]],['kopru',[0,0,0,0],[12,14,15,18]]]},
      {ad:'3. blok',tur:[2,2,3,3],din:[35,35,30,30],h:[['yanAcis',0,[10,12,12,14]],['plank',[0,0,1,1],[20,30,20,30]]]}],
    soguma:[['gogusAc',0,[40,40,40,40]],['onBacakEsne',0,[25,25,25,25]],['cocuk',0,[45,45,45,45]]]},
  B:{ad:'Kuvvet B',alt:'Kalça, omuz ve denge',tip:'kuvvet',not:KURAL,isinma:ISINMA,
    blok:[
      {ad:'1. blok',tur:[3,3,3,3],din:[45,45,40,40],h:[['hamle',[0,0,1,2],[6,7,8,8]],['pres',0,[10,10,12,14]]]},
      {ad:'2. blok',tur:[3,3,3,3],din:[45,45,40,40],h:[['rdl',0,[12,12,14,15]],['super',0,[8,10,12,12]]]},
      {ad:'3. blok',tur:[2,2,2,3],din:[35,35,30,30],h:[['curl',0,[10,12,14,15]],['kusKopek',0,[6,7,8,8]]]}],
    soguma:[['kalcaEsne',0,[25,25,25,25]],['arkaBacakEsne',0,[25,25,25,25]],['cocuk',0,[45,45,45,45]]]},
  C:{ad:'Kuvvet C',alt:'Tüm vücut',tip:'kuvvet',not:KURAL,isinma:ISINMA,
    blok:[
      {ad:'1. blok',tur:[3,3,3,3],din:[45,45,40,40],h:[['sinav',[0,1,1,2],[10,8,12,10]],['row',0,[12,12,14,15]]]},
      {ad:'2. blok',tur:[2,3,3,3],din:[45,45,40,40],h:[['squat',[0,1,2,2],[10,12,10,14]],['pres',0,[10,10,12,12]]]},
      {ad:'3. blok',tur:[2,2,3,3],din:[35,35,30,30],h:[['triseps',0,[10,12,12,14]],['oluBocek',0,[5,6,7,8]],['baldir',0,[12,15,15,18]]]}],
    soguma:[['gogusAc',0,[40,40,40,40]],['onBacakEsne',0,[25,25,25,25]],['dizGogus',0,[45,45,45,45]]]},
  K1:{ad:'Kondisyon 1',alt:'Zıplamasız aralıklı kardiyo',tip:'kardiyo',
    not:'Çalışırken kısa cümleler kurabilmelisin. Kuramıyorsan tempoyu düşür.',isinma:ISINMA,
    blok:[{ad:'Devre',tur:[3,3,4,4],din:[30,25,20,20],h:[['yuru',[0,1,1,1],[30,35,40,40]],['boks',0,[30,35,40,40]],['yanAdim',0,[30,35,40,40]],['yanMekik',0,[30,35,40,40]],['adimJack',0,[30,35,40,40]],['tirman',[0,0,0,0],[20,25,30,30]]]}],
    soguma:[['yuruyus',0,[240,210,120,120]],['arkaBacakEsne',0,[25,25,25,25]],['kalcaEsne',0,[25,25,25,25]]]},
  K2:{ad:'Kondisyon 2',alt:'Dambıllı yağ yakım devresi',tip:'kardiyo',
    not:'Hedef 10 üzerinden 6–7 zorluk. Nefesin hızlansın, formun bozulmasın.',isinma:ISINMA,
    blok:[{ad:'Devre',tur:[3,3,4,4],din:[30,25,20,20],h:[['adimJack',0,[30,35,40,40]],['thruster',0,[25,30,35,40]],['topuk',0,[30,35,40,40]],['yanHamle',0,[30,35,40,40]],['boks',0,[30,35,40,40]],['yuru',[1,1,1,1],[30,35,40,40]]]}],
    soguma:[['yuruyus',0,[240,210,120,120]],['onBacakEsne',0,[25,25,25,25]],['gogusAc',0,[40,40,40,40]]]},
  H:{ad:'Hareketlilik ve karın',alt:'Hafif gün, toparlanma',tip:'hafif',
    not:'Bugün yorulmak yok. Yavaş hareket et, derin nefes al.',
    isinma:[['yuruyus',0,[180,180,180,180]],['kolCevir',0,[60,60,60,60]],['mentese',0,[45,45,45,45]]],
    blok:[
      {ad:'Karın ve denge',tur:[3,3,3,3],din:[25,25,20,20],h:[['kediDeve',0,[40,40,40,40]],['kusKopek',0,[5,6,7,8]],['oluBocek',0,[5,6,7,8]],['kopru',[0,0,0,0],[10,12,12,15]],['plank',[0,0,0,1],[20,25,30,30]]]},
      {ad:'Esneme',tur:[2,2,2,2],din:[8,8,8,8],h:[['kalcaEsne',0,[30,30,30,30]],['arkaBacakEsne',0,[30,30,30,30]],['kobra',0,[30,30,30,30]],['cocuk',0,[45,45,45,45]]]}],
    soguma:[['dizGogus',0,[60,60,60,60]]]},
  Y:{ad:'Yüzme',alt:'Rahat tempo, 30–45 dakika',tip:'yuzme',
    not:'Rahat bir tempoyla başla. İki boy yüz, 30–60 saniye dinlen. Haftalar ilerledikçe dinlenmeyi kısalt.'}
};
var SIRA = ['A','K1','B','K2','C','H'];       // kuvvet günleri hiçbir zaman art arda gelmez
var TIP = {
  kuvvet:{ad:'Kuvvet',met:3.8,ikon:'dumbbell'}, kardiyo:{ad:'Kondisyon',met:5,ikon:'pulse'},
  hafif:{ad:'Hafif',met:2.8,ikon:'leaf'}, yuzme:{ad:'Yüzme',met:5.8,ikon:'drop'}
};
var HAFTA_ADI = ['Alışma','Oturtma','Artırma','Zirve'];

/* zincir + basamak + kişisel ayar → hareket anahtarı */
function hareketSec(z, basamak, ayar){
  var zn=ZINCIR[z]; if(!zn) return z;
  return zn[Math.max(0,Math.min(zn.length-1,basamak+((ayar||{})[z]||0)))];
}
/* Seansı (hafta 0–3) ekranda gösterilecek bölümlere açar. ek = zorluk geri bildirimi (-2…3) */
function seansAc(kod, hafta, ayar, ek){
  var s=SEANS[kod]; if(!s.blok) return [];
  function ac(x, sabit){
    var b=Array.isArray(x[1])?x[1][hafta]:x[1], id=hareketSec(x[0],b,ayar), m=x[2][hafta];
    if(!sabit&&ek) m=HAREKET[id].sn ? Math.max(15,m+ek*5) : Math.max(4,m+ek);
    return {z:x[0],basamak:b,id:id,m:m};
  }
  var r=[{ad:'Isınma',tur:1,din:0,h:s.isinma.map(function(x){return ac(x,true);})}];
  s.blok.forEach(function(b){ r.push({ad:b.ad,tur:b.tur[hafta],din:b.din[hafta],ana:true,h:b.h.map(function(x){return ac(x,false);})}); });
  r.push({ad:'Soğuma',tur:1,din:0,h:s.soguma.map(function(x){return ac(x,true);})});
  return r;
}
function adimlar(bolumler){
  var a=[];
  bolumler.forEach(function(b,bi){
    for(var t=1;t<=b.tur;t++) b.h.forEach(function(x,hi){
      a.push({tip:'is',z:x.z,basamak:x.basamak,id:x.id,m:x.m,tur:t,turN:b.tur,bolum:b.ad,ana:!!b.ana});
      var son=t===b.tur&&hi===b.h.length-1;
      if(b.din&&!(son&&bi===bolumler.length-1)) a.push({tip:'din',m:b.din});
    });
  });
  return a;
}
function isSuresi(x){ var h=HAREKET[x.id]; return h.sn ? x.m*(h.yan?2:1) : x.m*(h.yan?2:1)*(h.d>5?2.8:h.d); }
function seansDakika(kod,hafta,ayar,ek){
  if(kod==='Y') return 40;
  var sn=adimlar(seansAc(kod,hafta,ayar,ek)).reduce(function(t,x){ return t+(x.tip==='din'?x.m:isSuresi(x)+5); },0);
  return Math.round(sn/60);
}
