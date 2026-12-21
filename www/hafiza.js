let oturumHafiza=[];
const hafMod=()=>localStorage.getItem('edith_hafmod')||'kalici';
function hafizaOku(){
  if(hafMod()==='oturum')return oturumHafiza;
  try{return JSON.parse(localStorage.getItem('edith_hafiza')||'[]');}catch(e){return [];}
}
function hafizaYaz(l){
  if(hafMod()==='oturum'){oturumHafiza=l;return;}
  localStorage.setItem('edith_hafiza',JSON.stringify(l));
}
function hafizaMetni(){const l=hafizaOku();return l.length?'Sahibinin hafızandaki notları:\n- '+l.join('\n- '):'';}
function komutIsle(metin,kisi){
  const t=metin.trim();
  let m=t.match(/^(hatırla|remember)\s*:\s*(.+)$/i);
  if(m){
    if(!KISILER[kisi].hafiza)return 'Bu kişi için hafıza kapalı, kişisel bilgi saklamıyorum.';
    const l=hafizaOku().slice();l.push(m[2].trim());hafizaYaz(l);return 'Not aldım: '+m[2].trim();
  }
  if(/^unut\s*:\s*hepsi$/i.test(t)){hafizaYaz([]);return 'Hafızamı temizledim.';}
  m=t.match(/^(\d+)\s*(dakika|dk|saniye|sn)\s*sonra\s*hatırlat\s*:\s*(.+)$/i);
  if(m){
    const n=parseInt(m[1]),ms=/^(dakika|dk)$/i.test(m[2])?n*60000:n*1000,not=m[3].trim();
    bildirimPlanla(not,ms);
    setTimeout(()=>{if(!kilitli){mesajEkle('edith','⏰ Hatırlatma: '+not);konus('Hatırlatma. '+not);if(navigator.vibrate)navigator.vibrate([300,150,300]);}},ms);
    return 'Tamam, '+m[1]+' '+m[2]+' sonra hatırlatacağım. (Kapalıyken de bildirim gelir.)';
  }
  return null;
}

function LN(){return window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications;}
async function bildirimIzni(){
  const ln=LN();if(!ln)return false;
  try{const p=await ln.requestPermissions();return p.display==='granted';}catch(e){return false;}
}
async function bildirimPlanla(metin,ms){
  const ln=LN();if(!ln||!(await bildirimIzni()))return;
  try{await ln.schedule({notifications:[{id:Date.now()%2000000000,title:'VORAIX',body:metin,schedule:{at:new Date(Date.now()+ms),allowWhileIdle:true}}]});}catch(e){}
}
async function gunlukOzetAyarla(acik){
  const ln=LN();if(!ln)return;
  try{
    await ln.cancel({notifications:[{id:9001}]});
    if(acik&&(await bildirimIzni()))await ln.schedule({notifications:[{id:9001,title:'VORAIX',body:'Bugünü birlikte değerlendirelim mi? Yarın için planın var mı?',schedule:{on:{hour:21,minute:0},allowWhileIdle:true}}]});
  }catch(e){}
}
