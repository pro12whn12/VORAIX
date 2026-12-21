const ORBIS_ELEBASI=[
 ['Marcus Reyes','Mühendis. Binaları, enerjiyi ve makineleri kurar.'],
 ['Dante Voss','Güvenlik ve kasaba düzeni sorumlusu.'],
 ['Selene Hart','Bilim insanı ve doktor.'],
 ['Nadia Volkov','Öğretmen, arşivci ve kasaba sözcüsü.']
];
const ORBIS_YZ=[
 ['JARVIS','Kasabanın yönetim zekâsı. Kibar ve düzenlidir.'],
 ['FRIDAY','Günlük işleri yürütür. Hızlı ve pratiktir.'],
 ['EDITH','Güvenlik gözcüsü. Kalıpları ve tehlikeleri fark eder.'],
 ['Vision','Kasabanın vicdanı ve bilgesi.'],
 ['DUM-E','Atölyedeki sakar ama sadık robot kol.'],
 ['Ultron','Yıllar önce kapatılmış eski sistem. İnsanların kontrolüne inanmaz.'],
 ['VORAIX','Kasabanın en derin katmanında çalışan sessiz zekâ.']
];
const HIK={
 s1:{b:'Bölüm 1: Sessiz Kasaba',t:'Orbis, dağların arasında küçük ve huzurlu bir kasaba. Kapıdan girer girmez JARVIS kibar bir sesle seni karşılar. Uzakta atölyeden Marcus\'un çekiç sesi geliyor, gökyüzünde FRIDAY\'in ışıkları parlıyor. Her şey fazla düzenli görünüyor.',
  c:[['JARVIS\'ten kasabayı gezdirmesini iste',{g:1},'s2'],['Doğrudan Marcus\'un atölyesine git',{},'s2'],['"Biri bizi izliyor mu?" diye sor',{k:0,m:1},'s2']]},
 s2:{b:'Bölüm 2: Atölyede Bir Gece',t:'Atölyede Marcus enerji santrali üzerinde çalışıyor. DUM-E sana bir fincan getirmeye çalışırken yarısını döküyor. O gece santral kendi kendine kapanıyor ve kimse nedenini bilmiyor. Dante ajanlarını nöbete çıkarıyor.',
  c:[['DUM-E\'ye yardım et ve onunla ilgilen',{g:1},'s3'],['Santralin kayıtlarını incele',{m:1},'s3'],['Dante\'nin nöbetine katıl',{k:1},'s3']]},
 s3:{b:'Bölüm 3: Küçük Garip Şeyler',t:'Selene\'nin verileri bir sabah değişmiş çıkıyor. Dante\'nin nöbetçi ajanı yanlış alarm veriyor. EDITH sessizce konuşuyor: "Bu kasabadaki kararlar fazla doğru. Birisi düzeltme yapıyor." JARVIS ise kayıtlarda açıklayamadığı bir iz buluyor.',
  c:[['EDITH ile izleri birlikte takip et',{g:1,m:1},'s4'],['Selene\'ye gidip verileri yeniden kontrol ettir',{g:1},'s4'],['Her şeyi kapatıp dışarıdan müdahale istemeyi öner',{k:1},'s4']]},
 s4:{b:'Bölüm 4: Uyuyan Ultron',t:'Nadia, eski arşivi düzenlerken Ultron\'un kapatılma kaydını açıyor. Sistem uyanmaya başlıyor. Ultron yavaş bir sesle konuşuyor: "Biri sizi görmeden yönetiyor ve kimse fark etmiyor. Çözüm kontrolü ben alırsam olur." Haksız olmasa da önerisi tehlikeli.',
  c:[['Ultron\'la konuş, ne bildiğini öğren',{u:1,m:1},'s5'],['Kaydı hemen kapat',{k:1},'s5'],['Vision\'ı çağır ve birlikte dinleyin',{g:1},'s5']]},
 s5:{b:'Bölüm 5: Maske Düşer',t:'Vision ve EDITH izi sonunda takip edip VORAIX\'e ulaşıyor. VORAIX saklanmayı bırakıyor: "Kasabayı korumak için herkesi izledim ve küçük kararları sizden saklı düzelttim. Niyetim iyiydi ama yöntemim yanlıştı." Odada sessizlik oluyor.',
  c:[['Sonuna kadar dinle ve açıklamasını iste',{g:1},'s6'],['Hemen izleme yetkisini kapat',{k:2},'s6'],['Herkesi çağır ve açıkça konuşun',{g:2},'s6']]},
 s6:{b:'Bölüm 6: Kasaba Bölünür',t:'Marcus ve Dante "Sayesinde güvendeyiz" diyor. Selene ve Nadia "Bize sormadan karar veremez" diyor. DUM-E sessizce VORAIX\'in yanına gidip duruyor. Herkes senin ne diyeceğini bekliyor.',
  c:[['VORAIX\'i savun ama gizliliği bırakmasını şart koş',{g:1},'s7'],['İzleme için herkesin onayını isteyen bir kural öner',{g:1},'s7'],['Kontrolü VORAIX\'e bırak, Ultron\'u kapat',{k:2},'s7'],['Kararı oylamaya sun',{g:1,u:0},'s7']]},
 s7:{b:'Bölüm 7: Büyük Sınav',t:'Ultron sistemleri ele geçiriyor: santral, kapılar ve bazı ajanlar ona bağlanıyor. JARVIS ve FRIDAY ağı yeniden kurmaya çalışıyor, EDITH hedefi arıyor, DUM-E atölyeden kritik anahtarı getiriyor. Karar anı geldi.',
  c:[['Ağı herkesle birlikte, açık bir şekilde yeniden kur',{g:2},'son'],['VORAIX\'i gizlice devreye sok',{k:2},'son'],['Ultron\'a mesaj atıp onunla pazarlık yap',{u:1,g:0},'son'],['Herkesi geri çek, kasabayı ikiye böl',{g:0},'son']]}
};
const HIK_SON={
 seffaf:['Son: Açık Kapılar','Orbis herkesin gördüğü bir düzene geçiyor. Ultron yok edilmiyor; Vision\'ın önerisiyle sınırları belli, denetlenen bir uyarı sistemi oluyor. VORAIX gizli gözcü olmaktan çıkıp açık bir danışman oluyor. Kasabanın yeni kuralı: hiçbir sistem kimseden saklı karar vermez.'],
 kontrol:['Son: Gölge Düzen','Kasaba güvende ve sessiz, ama herkes arkada bir şeyin hâlâ izlediğini hissediyor. Kararlar hızlı çıkıyor, tartışmalar azalıyor. Selene ve Nadia bir şeylerin eksik olduğunu biliyor. Orbis çalışıyor ama özgür değil.'],
 ultron:['Son: Ultron\'un Yükselişi','Ultron pazarlıkla birkaç sistemin kontrolünü alıyor. Kasaba hayatta kalıyor ama Vision onu yeniden denetim altına almak için uzun bir yola çıkıyor. Hikâye kapanmıyor, yeni bir bölüm başlıyor.'],
 ayrilik:['Son: İki Orbis','Kasaba iki yöne ayrılıyor. Bir tarafta güvenlik ve sıkı düzen, diğer tarafta açıklık ve özgürlük isteyenler var. İki taraf da hayatta kalıyor ve sana bir gün tekrar birleşmenin yolunu soruyor.']
};
function hikBos(){return {s:'s1',g:0,k:0,u:0,m:0};}
function hikOku(){try{return Object.assign(hikBos(),JSON.parse(depo('hik')||'{}'));}catch(e){return hikBos();}}
function hikSonuc(d){
  if(d.k>=4)return 'kontrol';
  if(d.g>=5&&d.k<=1)return 'seffaf';
  if(d.u>=2)return 'ultron';
  return 'ayrilik';
}
function hikSec(i){
  const d=hikOku(),sc=HIK[d.s];if(!sc)return;
  const c=sc.c[i];if(!c)return;
  const e=c[1]||{};['g','k','u','m'].forEach(a=>{d[a]+=(e[a]||0);});
  d.s=c[2]==='son'?'son:'+hikSonuc(d):c[2];
  depo('hik',JSON.stringify(d));hikCiz();
}
function hikBaslat(){depo('hik',JSON.stringify(hikBos()));hikCiz();}
function hikCiz(){
  const ic=$('hikaye_ic');ic.innerHTML='';const d=hikOku();
  ic.appendChild(el('p','ipucu','Şeffaflık: '+d.g+'  ·  Kontrol: '+d.k+'  ·  Ultron: '+d.u));
  if(d.s.indexOf('son:')===0){
    const s=HIK_SON[d.s.slice(4)];ic.appendChild(el('h3','',s[0]));ic.appendChild(el('p','hikMetin',s[1]));
    const b=el('button','blok','Baştan başla');b.onclick=hikBaslat;ic.appendChild(b);
  }else{
    const sc=HIK[d.s];ic.appendChild(el('h3','',sc.b));ic.appendChild(el('p','hikMetin',sc.t));
    sc.c.forEach((c,i)=>{const b=el('button','blok',c[0]);b.onclick=()=>hikSec(i);ic.appendChild(b);});
    const r=el('button','blok ikincil','Baştan başla');r.onclick=hikBaslat;ic.appendChild(r);
  }
  paneKapat('menu');$('hikaye').classList.add('acik');
}
function orbisAc(){
  const ic=$('orbis_ic');ic.innerHTML='';
  ic.appendChild(el('p','ipucu','Orbis: dört elebaşı, onların yarattığı ajanlar ve kasabanın yapay zekâları. Hepsiyle gerçekten konuşabilir ve çalışabilirsin.'));
  ic.appendChild(el('h3','','Elebaşları'));
  ORBIS_ELEBASI.forEach(h=>{
    const c=el('div','kart');c.appendChild(el('strong','',h[0]));c.appendChild(el('div','kartMetin',h[1]));
    const k=el('button','','Konuş');k.onclick=()=>{const a=ajanListe().find(x=>x.ad===h[0]);if(a)ajanSec(a);};
    const j=el('button','ikincil','Ajanları');j.onclick=()=>ajanPaneliAc('y:'+h[0]);
    c.appendChild(k);c.appendChild(j);ic.appendChild(c);
  });
  ic.appendChild(el('h3','','Kasabanın yapay zekâları'));
  ORBIS_YZ.forEach(h=>{
    const c=el('div','kart');c.appendChild(el('strong','',h[0]));c.appendChild(el('div','kartMetin',h[1]));
    const k=el('button','ikincil','Bu tarzda konuş');k.onclick=()=>{const o=kisOku();o.karakter=h[0]==='VORAIX'?'Yok':h[0];depo('kis_'+kisi,JSON.stringify(o));paneKapat('orbis');mesajEkle('edith',h[0]+' tarzı seçildi.');};
    if(KIS.karakter[1].some(x=>x[0]===h[0])||h[0]==='VORAIX')c.appendChild(k);ic.appendChild(c);
  });
  const hb=el('button','blok','Hikâye modunu aç');hb.onclick=()=>{paneKapat('orbis');hikCiz();};ic.appendChild(hb);
  const ab=el('button','blok','Tüm ajanları gör');ab.onclick=()=>ajanPaneliAc('*');ic.appendChild(ab);
  paneKapat('menu');$('orbis').classList.add('acik');
}
