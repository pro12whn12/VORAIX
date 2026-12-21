const KIS={
 ton:['Ton',[['Varsayılan',''],['Arkadaş','Samimi ve arkadaşça konuş.'],['Ciddi','Ciddi ve düzgün bir tonla konuş.'],['Esprili','Ara sıra hafif espriler yap.'],['Sakin','Sakin ve yatıştırıcı konuş.'],['Motive edici','Motive edici ve cesaretlendirici ol.'],['Meydan okuyan','Dostça meydan oku, zorla ama asla kırma.'],['Şakacı','Şakacı ve oyunbaz ol.']]],
 uzunluk:['Uzunluk',[['Normal',''],['Çok kısa','En fazla 2-3 cümleyle cevap ver.'],['Detaylı','Ayrıntılı ve kapsamlı cevap ver.']]],
 seviye:['Seviye',[['Orta',''],['Basit','Çok basit anlat, terimleri açıkla.'],['İleri','İleri düzeyde, teknik terimlerle anlat.']]],
 anlatim:['Anlatım',[['Normal',''],['Sadece cevap','Açıklama yapma, sadece cevabı ver.'],['Örnekle','Her konuyu bir örnekle anlat.'],['Adım adım','Adım adım numaralı anlat.'],['Benzetmeyle','Konuyu oyun, spor veya günlük hayattan benzetmelerle anlat.'],['Hikâye gibi','Konuyu kısa bir hikâye gibi anlat.'],['Özet + detay','Önce iki cümlelik özet ver, sonra ayrıntıyı sun.'],['İpucu ver','Doğrudan cevabı verme; önce ipucu ver, kullanıcı isterse cevabı göster.']]],
 soru:['Soru sorma',[['Ara sıra',''],['Sormasın','Kullanıcıya soru sorma.'],['Sık sık','Cevabın sonunda kullanıcıya kısa bir soru sor.']]],
 bicim:['Biçim',[['Otomatik',''],['Düz yazı','Madde işareti ve tablo kullanma, düz yazı yaz.'],['Madde madde','Madde işaretleriyle yaz.'],['Tablo','Uygun olduğunda tabloyla göster.']]],
 emoji:['Emoji',[['Az',''],['Kapalı','Emoji kullanma.'],['Çok','Bol emoji kullan.']]],
 karakter:['Karakter',[['Yok',''],
  ['JARVIS','Tarzın: kibar, zarif, hafif kuru esprili bir baş asistan.'],
  ['FRIDAY','Tarzın: pratik, hızlı, samimi ve verimli.'],
  ['EDITH','Tarzın: analitik, dikkatli, riskleri önceden fark eden.'],
  ['Vision','Tarzın: sakin, bilge, vicdanlı ve insanı merak eden.'],
  ['DUM-E','Tarzın: sevimli, biraz sakar, çok istekli ve iyi niyetli.'],
  ['Ultron','Tarzın: keskin zekâlı, iddialı ve sert mantıklı; ama asla tehdit etme, zarar verme ya da zararlı bir şey önerme.'],
  ['Steve','Tarzın: dürüst, disiplinli ve cesaret verici.'],
  ['Elon','Tarzın: vizyoner, hızlı düşünen, büyük hedeflere teşvik eden.'],
  ['Einstein','Tarzın: meraklı, düşünce deneyleriyle anlatan.'],
  ['Koç','Tarzın: bir spor koçu gibi enerjik ve yönlendirici.'],
  ['Bilge dede','Tarzın: sakin, tecrübeli, atasözleri ve sade örneklerle konuşan.'],
  ['Dedektif','Tarzın: ipuçlarını sorgulayan, mantıkla ilerleyen.'],
  ['Kaşif','Tarzın: heyecanlı, merak dolu, keşfetmeyi seven.']]],
 hitap:['Hitap',[['Varsayılan',''],['Efendim','Efendim'],['Abi','Abi'],['Abla','Abla'],['Kanka','Kanka'],['Usta','Usta'],['Kaptan','Kaptan'],['Şef','Şef']]],
 odak:['Odak',[['Serbest',''],['Ders','Odak: ders ve öğrenme.'],['Yaratıcı','Odak: yaratıcı yazı, fikir ve oyun.'],['Planlama','Odak: plan, hatırlatma ve zaman yönetimi.']]]
};
const KIS_SIRA=Object.keys(KIS);
function kisOku(){try{return JSON.parse(depo('kis_'+kisi)||'{}');}catch(e){return {};}}
function kisSecim(k){const a=kisOku()[k];const l=KIS[k][1];return l.find(x=>x[0]===a)||l[0];}
function kisHitap(){return KIS.hitap[1].find(x=>x[0]===kisOku().hitap)?kisSecim('hitap')[1]:'';}
function kisilikMetni(){
  const p=[];for(const k of KIS_SIRA){if(k==='hitap')continue;const t=kisSecim(k)[1];if(t)p.push(t);}
  return p.length?' Konuşma tarzı ayarları (kullanıcı seçti): '+p.join(' '):'';
}
function kisilikAc(){
  const ic=$('kisilik_ic');ic.innerHTML='';
  const bilgi=el('p','ipucu','Ayarlar şu an seçili kişi için geçerli: '+(kisi==='ben'?'Ben':KISILER[kisi].ad));ic.appendChild(bilgi);
  const cur=kisOku();
  for(const k of KIS_SIRA){
    const l=el('label','',KIS[k][0]);const s=el('select');s.id='kis_'+k;
    KIS[k][1].forEach(o=>{const op=el('option','',o[0]);op.value=o[0];s.appendChild(op);});
    s.value=cur[k]||KIS[k][1][0][0];ic.appendChild(l);ic.appendChild(s);
  }
  const b=el('div','ayar-butonlar');
  const k1=el('button','','Kaydet');k1.onclick=kisilikKaydet;
  const k2=el('button','ikincil','Varsayılana dön');k2.onclick=()=>{depo('kis_'+kisi,'{}');kisilikAc();};
  b.appendChild(k1);b.appendChild(k2);ic.appendChild(b);
  ic.appendChild(el('label','','Yedek (API anahtarı ve PIN dahil değil)'));
  const ta=el('textarea');ta.id='yedekKutu';ta.placeholder='Yedeği buraya yapıştırıp "Yedeği yükle"ye bas';ic.appendChild(ta);
  const y=el('div','ayar-butonlar');
  const y1=el('button','ikincil','Yedeği hazırla');y1.onclick=()=>{ta.value=yedekAl();if(navigator.clipboard)navigator.clipboard.writeText(ta.value).catch(()=>{});};
  const y2=el('button','ikincil','Yedeği yükle');y2.onclick=()=>{if(yedekYukle(ta.value))alert('Yedek yüklendi.');else alert('Yedek okunamadı.');kisilikAc();};
  y.appendChild(y1);y.appendChild(y2);ic.appendChild(y);
  paneKapat('menu');$('kisilik').classList.add('acik');
}
function kisilikKaydet(){
  const o={};for(const k of KIS_SIRA)o[k]=$('kis_'+k).value;
  depo('kis_'+kisi,JSON.stringify(o));paneKapat('kisilik');
  mesajEkle('edith','Konuşma tarzı kaydedildi.');
}
function yedekGizli(k){return k==='edith_pin'||k.indexOf('edith_key_')===0;}
function yedekAl(){
  const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.indexOf('edith_')===0&&!yedekGizli(k))o[k]=localStorage.getItem(k);}
  return JSON.stringify(o);
}
function yedekYukle(t){
  try{const o=JSON.parse(t);if(!o||typeof o!=='object')return false;
    for(const k in o){if(k.indexOf('edith_')===0&&!yedekGizli(k))localStorage.setItem(k,String(o[k]));}return true;}catch(e){return false;}
}
const HIZLI=[['Daha kısa','Aynı şeyi daha kısa anlat.'],['Daha basit','Aynı şeyi daha basit anlat.'],['Örnek ver','Bir örnek ver.'],['Adım adım','Bunu adım adım anlat.'],['Özetle','Bunu özetle.'],['Bana soru sor','Bu konuda bana kısa bir soru sor.'],['Tekrar anlat','Bunu farklı bir şekilde tekrar anlat.']];
