let bekleyenFoto=null,mikAktif=false;
let gecmis=[],kisi='ben',kilitli=false,iptal=null,rehberAdim=[],rehberNo=0;
const $=i=>document.getElementById(i);
const depo=(k,v)=>v===undefined?localStorage.getItem('edith_'+k):localStorage.setItem('edith_'+k,v);
const dil=()=>DIL[depo('dil')||'tr'];
const hitap=()=>KISILER[kisi].hitap||kisHitap()||depo('hitap')||'Efendim';

window.addEventListener('load',()=>{
  if(!depo('pin')){$('kilitAlt').innerText='İlk kurulum: bir PIN belirleyin (4-6 hane).';$('pinGiris').placeholder='Yeni PIN';}
  const s=$('kisiSec');
  for(const k in KISILER){const o=document.createElement('option');o.value=k;o.textContent=k==='ben'?'Ben':KISILER[k].ad;s.appendChild(o);}
  for(const k in SAGLAYICI){const o=document.createElement('option');o.value=k;o.textContent=SAGLAYICI[k].ad;$('sagSec').appendChild(o);}
  const il=$('ilSec');il.innerHTML='<option value="">—</option>'+ILLER.map(x=>'<option>'+x+'</option>').join('');
  dilUygula();
});
function dilUygula(){
  const t=dil();document.documentElement.dir=t.dir;
  $('mesaj').placeholder=t.ph;$('bGonder').innerText=t.gonder;$('bAcil').innerText=t.acil;
  $('kTitle')&&($('kTitle').innerText=t.karsi);$('kAlt')&&($('kAlt').innerText=t.karsiAlt);
  $('mAyar').innerText=t.ayarlar;$('mArac').innerText=t.arac;$('mTemiz').innerText=t.temizle;$('mKilit').innerText=t.kilit;
  $('aBaslik').innerText=t.ayarlar;$('lDil').innerText=t.dil;$('lSag').innerText=t.saglayici;$('lIl').innerText=t.il;
  $('lHaf').innerText=t.hafmod;$('lSesli').innerText=t.sesli;$('bKaydet').innerText=t.kaydet;$('bKapat').innerText=t.kapat;
  $('hafModSec').options[0].text=t.kalici;$('hafModSec').options[1].text=t.oturum;
  $('tBaslik').innerText=t.arac;$('tTaslak').innerText=t.taslak;$('tRehber').innerText=t.rehber;
  $('bTaslak').innerText=t.uret;$('bRehber').innerText=t.uret;$('bKopya').innerText=t.kopyala;$('bOnce').innerText=t.onceki;$('bSonra').innerText=t.sonraki;
}
function kisiDegis(){
  kisi=$('kisiSec').value;gecmis=[];$('sohbet').innerHTML='';
  mesajEkle('edith','Merhaba '+(kisi==='ben'?'':KISILER[kisi].ad+', ')+hitap()+'.');
}
function pinKontrol(){
  const g=$('pinGiris').value.trim(),k=depo('pin');
  if(!k){if(g.length<4){$('pinHata').innerText='PIN en az 4 haneli olmalı.';return;}depo('pin',g);ac();return;}
  if(g===k)ac();else{$('pinHata').innerText='Hatalı PIN.';$('pinGiris').value='';}
}
function ac(){
  $('kilit').classList.add('gizli');$('uygulama').classList.remove('gizli');
  const s=depo('saglayici')||'gemini';
  if(!depo('key_'+s))mesajEkle('edith','Hoş geldiniz, '+hitap()+'. ☰ menüsünden Ayarlar\'a girip API anahtarınızı yazın. (Gemini anahtarı için aistudio.google.com)');
}
function mesajEkle(rol,m){
  const k=document.querySelector('.karsilama');if(k)k.remove();
  const d=document.createElement('div');d.className='mesaj '+rol;d.innerText=m;
  if(rol==='edith'&&m.length>40&&window.mesajAraclar)mesajAraclar(d,m);
  $('sohbet').appendChild(d);$('sohbet').scrollTop=$('sohbet').scrollHeight;return d;
}
function sohbetTemizle(){gecmis=[];$('sohbet').innerHTML='';}
function konus(m){
  if(depo('sesli')!=='1'||!window.speechSynthesis)return;
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(m);u.lang={tr:'tr-TR',en:'en-US',ar:'ar-SA'}[depo('dil')||'tr'];speechSynthesis.speak(u);}catch(e){}
}
function acilDurdur(){
  kilitli=true;if(iptal)iptal.abort();gecmis=[];oturumHafiza=[];
  if(window.speechSynthesis)speechSynthesis.cancel();
  rehberKapat();$('durBanner').innerText=dil().dur;$('durBanner').classList.remove('gizli');
  $('durum').innerText='⛔';$('mesaj').disabled=true;
}
function kilidiAc(){
  kilitli=false;$('durBanner').classList.add('gizli');$('mesaj').disabled=false;$('durum').innerText='Hazır';
  paneKapat('menu');mesajEkle('edith',dil().acildi);
}
function sistemMetni(){
  const diller={tr:'Türkçe',en:'English',ar:'العربية'};
  let s="Sen VORAIX'sin. "+diller[depo('dil')||'tr']+" konuşan, kibar, zeki ve sadık bir kişisel asistansın. Kısa, net, sıcak cevap ver. Bilmediğini uydurma; hava durumu, haber gibi canlı verilere erişimin yok, bunu dürüstçe söyle. Kullanıcıya her zaman '"+hitap()+"' diye hitap et.";
  if(kisi==='ben'){
    s+=" "+KISILER[kisi].profil+(depo('il')?" Kullanıcı "+depo('il')+" ilinde yaşıyor.":"")+" "+hafizaMetni();
  }else s+=" "+KISILER[kisi].profil;
  s+=kisilikMetni()+ajanMetni();
  return s;
}
async function gonder(){
  const soru=$('mesaj').value.trim();
  if(!soru||kilitli)return;
  $('mesaj').value='';
  const k=komutIsle(soru,kisi);
  if(k){mesajEkle('kullanici',soru);mesajEkle('edith',k);return;}
  const foto=bekleyenFoto;fotoKaldir();
  mesajEkle('kullanici',(foto?'📷 ':'')+soru);gecmis.push({rol:'user',text:soru,img:foto});
  $('durum').innerText='...';const b=mesajEkle('dusunuyor',dil().dus);
  iptal=new AbortController();
  try{
    const c=await cagir(sistemMetni(),gecmis,iptal.signal);
    b.remove();if(kilitli)return;
    gecmis.forEach(m=>{delete m.img;});
    mesajEkle('edith',c);gecmis.push({rol:'model',text:c});$('durum').innerText='Hazır';konus(c);
  }catch(e){
    b.remove();gecmis.pop();
    if(e.name==='AbortError')return;
    mesajEkle('edith','Hata: '+(e.message||'Bağlantı kurulamadı'));$('durum').innerText='Hata';
  }
}
function menuAc(){$('menu').classList.add('acik');}
function paneKapat(i){$(i).classList.remove('acik');}
function aracAc(){paneKapat('menu');$('araclar').classList.add('acik');}
function saglayiciDegis(){
  const s=$('sagSec').value;
  $('apiAnahtari').value=depo('key_'+s)||'';$('modelAd').value=depo('model_'+s)||SAGLAYICI[s].varsayilan;
}
function ayarlarAc(){
  paneKapat('menu');
  $('dilSec').value=depo('dil')||'tr';$('sagSec').value=depo('saglayici')||'gemini';saglayiciDegis();
  $('pinAyar').value='';$('hitapAyar').value=depo('hitap')||'';$('ilSec').value=depo('il')||'';
  $('hafModSec').value=depo('hafmod')||'kalici';$('sesliCevap').checked=depo('sesli')==='1';
  $('gunlukOzet').checked=depo('ozet')==='1';$('hafizaKutu').value=hafizaOku().join('\n');$('ayarlar').classList.add('acik');
}
function ayarKaydet(){
  const s=$('sagSec').value,a=$('apiAnahtari').value.trim(),m=$('modelAd').value.trim(),p=$('pinAyar').value.trim(),h=$('hitapAyar').value.trim();
  depo('saglayici',s);if(a)depo('key_'+s,a);if(m)depo('model_'+s,m);if(h)depo('hitap',h);
  depo('dil',$('dilSec').value);depo('il',$('ilSec').value);depo('hafmod',$('hafModSec').value);depo('sesli',$('sesliCevap').checked?'1':'0');depo('ozet',$('gunlukOzet').checked?'1':'0');gunlukOzetAyarla($('gunlukOzet').checked);
  hafizaYaz($('hafizaKutu').value.split('\n').map(x=>x.trim()).filter(Boolean));
  if(p){if(p.length<4){alert('PIN en az 4 haneli olmalı.');return;}depo('pin',p);}
  dilUygula();paneKapat('ayarlar');
}
function anahtarSil(){const s=$('sagSec').value;localStorage.removeItem('edith_key_'+s);$('apiAnahtari').value='';}

async function taslakUret(){
  if(kilitli)return;const konu=$('taslakKonu').value.trim(),tur=$('taslakTur').value;if(!konu)return;
  $('taslakCikti').innerText='...';
  try{
    const c=await cagir("Sen dosya taslağı yazan bir asistansın. Sadece istenen dosyanın içeriğini ver, açıklama ekleme. Format: "+tur+".",[{rol:'user',text:'Konu: '+konu}]);
    $('taslakCikti').innerText=c.replace(/^```\w*\n?/,'').replace(/```\s*$/,'');
  }catch(e){$('taslakCikti').innerText='Hata: '+e.message;}
}
function taslakKopyala(){
  const t=$('taslakCikti').innerText;
  if(navigator.clipboard)navigator.clipboard.writeText(t);
}
async function rehberUret(){
  if(kilitli)return;const konu=$('rehberKonu').value.trim();if(!konu)return;
  try{
    const c=await cagir("Verilen işi yapmak için kısa, net, numaralı adımlar yaz. Her adım tek satır olsun. Giriş veya sonuç cümlesi yazma.",[{rol:'user',text:konu}]);
    rehberAdim=c.split('\n').map(x=>x.replace(/^\s*(\d+[.)]|[-*])\s*/,'').trim()).filter(Boolean);
    if(!rehberAdim.length)return;rehberNo=0;paneKapat('araclar');rehberGoster();
  }catch(e){paneKapat('araclar');mesajEkle('edith','Hata: '+e.message);}
}
function rehberGoster(){
  $('rehberKaplama').classList.remove('gizli');$('rehberMetin').innerText=rehberAdim[rehberNo];
  $('rehberSayi').innerText=(rehberNo+1)+'/'+rehberAdim.length;konus(rehberAdim[rehberNo]);
}
function rehberGit(d){rehberNo=Math.max(0,Math.min(rehberAdim.length-1,rehberNo+d));rehberGoster();}
function rehberKapat(){$('rehberKaplama').classList.add('gizli');}

function fotoSec(e){
  const f=e.target.files&&e.target.files[0];if(!f)return;
  const fr=new FileReader();
  fr.onload=()=>{
    const im=new Image();
    im.onload=()=>{
      const m=1280,k=Math.min(1,m/Math.max(im.width,im.height));
      const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
      c.getContext('2d').drawImage(im,0,0,c.width,c.height);
      bekleyenFoto=c.toDataURL('image/jpeg',0.8);$('fotoOn').classList.remove('gizli');
      if(!$('mesaj').value.trim())$('mesaj').value='Bu fotoğraftaki soruyu adım adım çöz ve anlat.';
    };
    im.onerror=()=>mesajEkle('edith','Fotoğraf okunamadı.');
    im.src=fr.result;
  };
  fr.readAsDataURL(f);e.target.value='';
}
function fotoKaldir(){bekleyenFoto=null;$('fotoOn').classList.add('gizli');}

async function mikrofon(){
  if(kilitli||mikAktif)return;
  const SR=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.SpeechRecognition;
  if(!SR){mesajEkle('edith','Bu cihazda mikrofon eklentisi bulunamadı. Yazarak devam edelim.');return;}
  try{
    const a=await SR.available();
    if(!a.available){mesajEkle('edith','Bu telefonda ses tanıma servisi yok. Yazarak devam edelim.');return;}
    const p=await SR.requestPermissions();
    if(p.speechRecognition!=='granted'){mesajEkle('edith','Mikrofon izni verilmedi.');return;}
    mikAktif=true;$('bMik').classList.add('dinliyor');$('durum').innerText='Dinliyor...';
    const dilKod={tr:'tr-TR',en:'en-US',ar:'ar-SA'}[depo('dil')||'tr'];
    const r=await SR.start({language:dilKod,maxResults:1,prompt:'Konuşun',partialResults:false,popup:true});
    if(r&&r.matches&&r.matches[0]){$('mesaj').value=r.matches[0];gonder();}
  }catch(e){mesajEkle('edith','Ses tanıma çalışmadı. Yazarak devam edelim.');}
  mikAktif=false;$('bMik').classList.remove('dinliyor');$('durum').innerText='Hazır';
}
