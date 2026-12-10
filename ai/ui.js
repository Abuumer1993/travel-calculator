/* AI settings + Pro card (standalone build only) — shown on the dashboard's "Backup & settings" tab */
(function(){
  if(!window.TC_STANDALONE||!window.APP_AI)return;
  var A=window.APP_AI,X=A.ext;
  function $(i){return document.getElementById(i)}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  var host=$('t-bk');
  if(!host||!X)return; /* only on the main page */
  var ROWS=[
    ['gemini','Google Gemini','AIza...','gemini-3.5-flash-lite','مفت بھی مل جاتی ہے: aistudio.google.com/apikey — تصویر اور ٹیکسٹ دونوں پڑھتا ہے۔'],
    ['claude','Claude','sk-ant-...','claude-sonnet-5-5','console.anthropic.com سے — پیسوں والی، تصویر اور ٹیکسٹ دونوں پڑھتا ہے۔'],
    ['openai','ChatGPT (OpenAI)','sk-...','gpt-5-mini','platform.openai.com سے — پیسوں والی، تصویر اور ٹیکسٹ دونوں پڑھتا ہے۔'],
    ['deepseek','DeepSeek','sk-...','deepseek-chat','platform.deepseek.com سے — سستی، صرف ٹیکسٹ پڑھتا ہے (تصویر نہیں)۔'],
    ['groq','Groq','gsk_...','llama-3.3-70b-versatile','console.groq.com سے — مفت، صرف ٹیکسٹ پڑھتا ہے (تصویر نہیں)۔']];
  var pro=document.createElement('div');pro.className='card';pro.id='proCard';pro.style.marginBottom='16px';
  pro.innerHTML='<h3>⭐ پرو ورژن</h3><p class="note" id="proTxt" style="margin-top:0"></p><div class="btns"><button type="button" id="proBtn"></button></div>';
  var box=document.createElement('div');box.className='card';box.id='aiCard';box.style.marginBottom='16px';
  box.innerHTML='<h3>AI کی ترتیبات (اپنی چابیاں)</h3>'+
   '<p class="note" style="margin-top:0">AI سے واؤچر، ریٹ لسٹ اور بروشر پڑھوانے کے لیے جس AI کی چابی آپ کے پاس ہے وہ لگائیں۔ ایک سے زیادہ چابیاں لگائیں تو «AI سے پڑھیں» کے ساتھ چننے کا خانہ آ جائے گا کہ کس AI سے پڑھوانا ہے۔ چابیاں صرف اسی ڈیوائس پر محفوظ رہتی ہیں۔ (AI پرو ورژن میں چلتا ہے)</p>'+
   ROWS.map(function(r){return '<div style="margin:10px 0;padding:10px;border:1px solid #e6dcc2;border-radius:12px"><b>'+r[1]+'</b>'+
     '<div class="f c2" style="margin-top:6px"><div><label for="k_'+r[0]+'">چابی</label><input id="k_'+r[0]+'" dir="ltr" type="password" autocomplete="off" placeholder="'+r[2]+'"></div>'+
     '<div><label for="m_'+r[0]+'">ماڈل (خالی چھوڑ دیں)</label><input id="m_'+r[0]+'" dir="ltr" placeholder="'+r[3]+'"></div></div>'+
     '<p class="note" style="margin:4px 0">'+r[4]+'</p><div class="btns"><button type="button" class="alt" data-t="'+r[0]+'">آزمائیں</button></div><p class="note" id="o_'+r[0]+'"></p></div>'}).join('')+
   '<div class="btns" style="margin-top:10px"><button type="button" id="aiSave">محفوظ کریں</button></div><p class="note" id="aiOut"></p>';
  var fc=host.querySelector('.card');if(fc&&fc.parentNode){fc.parentNode.insertBefore(pro,fc);fc.parentNode.insertBefore(box,fc)}else{host.appendChild(pro);host.appendChild(box)}
  function proUI(){var on=window.TC_PRO===true;$('proTxt').textContent=on?'✅ آپ کے پاس پرو ورژن ہے۔ مدت دیکھنے یا تجدید کے لیے نیچے بٹن دبائیں۔':
    'مفت: کوٹیشن، ٹریول واؤچر، رسید، CRM اور بیک اپ۔ پرو (سالانہ): AI سے پڑھوانا، ٹیکسٹ سے خود بھرنا، ریٹ کارڈ، پیکج بروشر، ہوٹل تلاش و لسٹ، کلائنٹ حساب اور منافع و نقصان۔';
    $('proBtn').textContent=on?'میرا پرو ورژن':'پرو ورژن لیں'}
  $('proBtn').onclick=function(){window.FW_LIC&&window.FW_LIC.buy&&window.FW_LIC.buy()};
  proUI();addEventListener('tc-pro',proUI);
  $('k_gemini').value=A.key()||'';try{$('m_gemini').value=localStorage.getItem('tc-ai-model')||''}catch(e){}
  ROWS.slice(1).forEach(function(r){$('k_'+r[0]).value=X.key(r[0]);$('m_'+r[0]).value=X.model(r[0])});
  function save(){A.setKey($('k_gemini').value.trim());A.setModel($('m_gemini').value.trim());
    ROWS.slice(1).forEach(function(r){X.setKey(r[0],$('k_'+r[0]).value.trim());X.setModel(r[0],$('m_'+r[0]).value.trim())})}
  $('aiSave').onclick=function(){save();$('aiOut').textContent='✅ محفوظ ہو گیا۔'};
  ROWS.forEach(function(r){['k_','m_'].forEach(function(p){$(p+r[0]).addEventListener('change',save)})});
  function err(e){var c=e&&e.code||'';return c==='nokey'?'اس کی چابی نہیں لگی۔':c==='offline'?'انٹرنیٹ نہیں ہے۔':c==='badkey'?'چابی درست نہیں: '+esc(e.message||''):c==='busy'||c==='rate_limited'?'ابھی مصروف ہے یا حد پوری ہو گئی، کچھ دیر بعد کوشش کریں۔ '+esc(e.message||''):'مسئلہ: '+esc(c+' '+(e&&e.message||''))}
  [].forEach.call(box.querySelectorAll('[data-t]'),function(b){b.onclick=async function(){var p=b.dataset.t,o=$('o_'+p);save();o.textContent='آزما رہا ہے…';
    try{var r=await X.test(p);o.textContent='✅ چل رہا ہے: '+String(r.text||'').slice(0,40)}catch(e){o.textContent='❌ '+err(e)}}});
})();
