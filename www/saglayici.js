const SAGLAYICI={
 gemini:{ad:'Google Gemini',varsayilan:'gemini-3.5-flash-lite'},
 openrouter:{ad:'OpenRouter',varsayilan:''},
 openai:{ad:'OpenAI',varsayilan:''}
};
async function cagir(sistem,mesajlar,sinyal){
  const s=localStorage.getItem('edith_saglayici')||'gemini';
  const anahtar=localStorage.getItem('edith_key_'+s);
  const model=localStorage.getItem('edith_model_'+s)||SAGLAYICI[s].varsayilan;
  if(!anahtar)throw new Error('API anahtarı yok. Ayarlar bölümünden girin.');
  if(!model)throw new Error('Model adı yok. Ayarlar bölümüne model adını yazın.');
  let r,d;
  if(s==='gemini'){
    r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{
      method:'POST',signal:sinyal,headers:{'Content-Type':'application/json','x-goog-api-key':anahtar},
      body:JSON.stringify({systemInstruction:{parts:[{text:sistem}]},
        contents:mesajlar.map(m=>({role:m.rol==='user'?'user':'model',parts:[{text:m.text}].concat(m.img?[{inlineData:{mimeType:'image/jpeg',data:m.img.split(',')[1]}}]:[])}))})});
    d=await r.json();
    if(d.candidates&&d.candidates[0]&&d.candidates[0].content)return d.candidates[0].content.parts.map(p=>p.text||'').join('');
    throw new Error(d.error?d.error.message:'Beklenmeyen yanıt');
  }
  const url=s==='openrouter'?'https://openrouter.ai/api/v1/chat/completions':'https://api.openai.com/v1/chat/completions';
  r=await fetch(url,{method:'POST',signal:sinyal,headers:{'Content-Type':'application/json','Authorization':'Bearer '+anahtar},
    body:JSON.stringify({model:model,messages:[{role:'system',content:sistem}].concat(mesajlar.map(m=>({role:m.rol==='user'?'user':'assistant',content:m.img?[{type:'text',text:m.text},{type:'image_url',image_url:{url:m.img}}]:m.text})))})});
  d=await r.json();
  if(d.choices&&d.choices[0]&&d.choices[0].message)return d.choices[0].message.content;
  throw new Error(d.error?(d.error.message||JSON.stringify(d.error)):'Beklenmeyen yanıt');
}
