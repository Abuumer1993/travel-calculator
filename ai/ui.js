/* AI settings + Pro card (standalone build only) — shown on the dashboard's "Backup & settings" tab */
(function(){
  if(!window.TC_STANDALONE||!window.APP_AI)return;
  var A=window.APP_AI,X=A.ext;
  function $(i){return document.getElementById(i)}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  var host=$('t-bk');
  if(!host||!X)return; /* only on the main page */
  var ROWS=[
    ['gemini','Google Gemini ⭐ مفت','AIza...','gemini-3.5-flash-lite','مفت چابی: aistudio.google.com/apikey پر Google اکاؤنٹ سے «Create API key» — تصویر اور ٹیکسٹ دونوں پڑھتا ہے۔ سب سے پہلے یہی لگائیں۔'],
    ['groq','Groq ⭐ مفت','gsk_...','llama-3.3-70b-versatile','مفت چابی: console.groq.com › API Keys — بہت تیز، صرف ٹیکسٹ پڑھتا ہے۔'],
    ['openrouter','OpenRouter ⭐ مفت ماڈل','sk-or-...','openrouter/auto','چابی: openrouter.ai › Keys — مفت ماڈل کے نام کے آخر میں :free ہوتا ہے (ماڈل والے خانے میں لکھیں)۔ صرف ٹیکسٹ۔'],
    ['mistral','Mistral ⭐ مفت حد','...','mistral-small-latest','چابی: console.mistral.ai › API keys — مفت حد کے ساتھ، صرف ٹیکسٹ۔'],
    ['cerebras','Cerebras ⭐ مفت حد','csk-...','llama-3.3-70b','چابی: cloud.cerebras.ai › API Keys — مفت حد کے ساتھ، بہت تیز، صرف ٹیکسٹ۔'],
    ['claude','Claude','sk-ant-...','claude-sonnet-5-5','console.anthropic.com سے — پیسوں والی، تصویر اور ٹیکسٹ دونوں پڑھتا ہے۔'],
    ['openai','ChatGPT (OpenAI)','sk-...','gpt-5-mini','platform.openai.com سے — پیسوں والی، تصویر اور ٹیکسٹ دونوں پڑھتا ہے۔'],
    ['deepseek','DeepSeek','sk-...','deepseek-chat','platform.deepseek.com سے — سستی، صرف ٹیکسٹ۔'],
    ['ollama','میرا اپنا AI (لیپ ٹاپ، Ollama)','http://localhost:11434','qwen2.5vl:7b','صرف لیپ ٹاپ پر، بغیر انٹرنیٹ اور بغیر خرچ۔ «چابی» کی جگہ پتہ لکھیں: http://localhost:11434 — انسٹال کا طریقہ نیچے «لیپ ٹاپ کا اپنا AI» میں دیکھیں۔']];
  var pro=document.createElement('div');pro.className='card';pro.id='proCard';pro.style.marginBottom='16px';
  pro.innerHTML='<h3>⭐ پرو ورژن</h3><p class="note" id="proTxt" style="margin-top:0"></p><div class="btns"><button type="button" id="proBtn"></button></div>';
  var box=document.createElement('div');box.className='card';box.id='aiCard';box.style.marginBottom='16px';
  box.innerHTML='<h3>AI کی ترتیبات (اپنی چابیاں)</h3>'+
   '<p class="note" style="margin-top:0">AI سے واؤچر، ریٹ لسٹ اور بروشر پڑھوانے کے لیے جس AI کی چابی آپ کے پاس ہے وہ لگائیں۔ ایک سے زیادہ چابیاں لگائیں تو «AI سے پڑھیں» کے ساتھ چننے کا خانہ آ جائے گا کہ کس AI سے پڑھوانا ہے۔ چابیاں صرف اسی ڈیوائس پر محفوظ رہتی ہیں۔ (AI پرو ورژن میں چلتا ہے)</p>'+
   ROWS.map(function(r){return '<div style="margin:10px 0;padding:10px;border:1px solid #e6dcc2;border-radius:12px"><b>'+r[1]+'</b>'+
     '<div class="f c2" style="margin-top:6px"><div><label for="k_'+r[0]+'">'+(r[0]==='ollama'?'پتہ':'چابی')+'</label><input id="k_'+r[0]+'" dir="ltr" type="'+(r[0]==='ollama'?'text':'password')+'" autocomplete="off" placeholder="'+r[2]+'"></div>'+
     '<div><label for="m_'+r[0]+'">ماڈل (خالی چھوڑ دیں)</label><input id="m_'+r[0]+'" dir="ltr" placeholder="'+r[3]+'"></div></div>'+
     '<p class="note" style="margin:4px 0">'+r[4]+'</p><div class="btns"><button type="button" class="alt" data-t="'+r[0]+'">آزمائیں</button></div><p class="note" id="o_'+r[0]+'"></p></div>'}).join('')+
   '<p class="note">کئی چابیاں لگائیں تو ایک کی حد پوری ہونے یا مصروف ہونے پر ایپ خود اگلی والی سے پڑھ لیتی ہے۔ ایک بار پڑھی ہوئی تصویر/ٹیکسٹ دوبارہ AI کو نہیں بھیجی جاتی۔</p>'+
   '<div class="btns" style="margin-top:10px"><button type="button" id="aiSave">محفوظ کریں</button><button type="button" class="alt" id="aiClr">پڑھے ہوئے جواب بھلا دیں</button></div><p class="note" id="aiOut"></p>'+
   '<details style="margin-top:12px"><summary><b>لیپ ٹاپ کا اپنا AI (Ollama) — انسٹال کا طریقہ</b></summary><ol class="note" style="line-height:2">'+
   '<li>ollama.com سے Windows والا Ollama ڈاؤن لوڈ کر کے انسٹال کریں۔</li>'+
   '<li>Windows کا Start دبا کر «Edit the system environment variables» کھولیں › Environment Variables › New: نام <code>OLLAMA_ORIGINS</code> اور قیمت <code>*</code> لکھ کر OK کریں، پھر Ollama بند کر کے دوبارہ چلائیں۔</li>'+
   '<li>Command Prompt کھول کر <code>ollama pull qwen2.5vl:7b</code> لکھیں (چند GB ڈاؤن لوڈ ہو گا، ایک ہی بار)۔ صرف ٹیکسٹ کے لیے ہلکا: <code>ollama pull qwen2.5:7b</code></li>'+
   '<li>اوپر «میرا اپنا AI» میں پتہ <code>http://localhost:11434</code> اور ماڈل کا نام لکھ کر «آزمائیں» دبائیں۔</li></ol></details>'+
   '<details style="margin-top:12px"><summary><b>ہوٹلوں کی لغت (بغیر AI پڑھائی کے لیے)</b></summary><p class="note">ایپ مکہ/مدینہ کے عام ہوٹل پہلے سے جانتی ہے، اور جو ہوٹل آپ ریٹ کارڈ میں رکھتے ہیں یا AI سے پڑھواتے ہیں وہ خود سیکھ لیتی ہے۔ نئے ہوٹل یہاں لکھیں — ہر لائن: <code>ہوٹل کا نام | MAKKAH</code> یا <code>| MADINA</code></p>'+
   '<textarea id="lexIn" dir="ltr" style="width:100%;min-height:140px;border-radius:10px;border:1px solid #ddd;padding:8px;box-sizing:border-box"></textarea><div class="btns"><button type="button" id="lexSave">لغت محفوظ کریں</button></div><p class="note" id="lexOut"></p></details>';
  var fc=host.querySelector('.card');if(fc&&fc.parentNode){fc.parentNode.insertBefore(pro,fc);fc.parentNode.insertBefore(box,fc)}else{host.appendChild(pro);host.appendChild(box)}
  function proUI(){var on=window.TC_PRO===true;$('proTxt').textContent=on?'✅ آپ کے پاس پرو ورژن ہے۔ مدت دیکھنے یا تجدید کے لیے نیچے بٹن دبائیں۔':
    'مفت: کوٹیشن، ٹریول واؤچر، رسید، CRM اور بیک اپ۔ پرو (سالانہ): AI سے پڑھوانا، ٹیکسٹ سے خود بھرنا، ریٹ کارڈ، پیکج بروشر، ہوٹل تلاش و لسٹ، کلائنٹ حساب اور منافع و نقصان۔';
    $('proBtn').textContent=on?'میرا پرو ورژن':'پرو ورژن لیں'}
  $('proBtn').onclick=function(){window.FW_LIC&&window.FW_LIC.buy&&window.FW_LIC.buy()};
  proUI();addEventListener('tc-pro',proUI);
  $('k_gemini').value=A.key()||'';try{$('m_gemini').value=localStorage.getItem('tc-ai-model')||''}catch(e){}
  ROWS.forEach(function(r){if(r[0]!=='gemini'){$('k_'+r[0]).value=X.key(r[0]);$('m_'+r[0]).value=X.model(r[0])}});
  function save(){A.setKey($('k_gemini').value.trim());A.setModel($('m_gemini').value.trim());
    ROWS.forEach(function(r){if(r[0]!=='gemini'){X.setKey(r[0],$('k_'+r[0]).value.trim());X.setModel(r[0],$('m_'+r[0]).value.trim())}})}
  $('aiSave').onclick=function(){save();$('aiOut').textContent='✅ محفوظ ہو گیا۔'};
  $('aiClr').onclick=function(){X.clearCache();$('aiOut').textContent='✅ پرانے جواب بھلا دیے گئے — اب ہر تصویر دوبارہ AI سے پڑھی جائے گی۔'};
  function lexShow(){var u=X.lex.user();$('lexIn').value=u.map(function(x){return x.n+' | '+(x.c||'')}).join('\n');$('lexOut').textContent='کل '+X.lex.all().length+' ہوٹل لغت میں ہیں (ان میں '+u.length+' آپ کے یا سیکھے ہوئے)۔'}
  lexShow();
  $('lexSave').onclick=function(){var a=$('lexIn').value.split(/\r?\n/).map(function(l){var p=l.split('|');var n=(p[0]||'').trim().toUpperCase(),c=(p[1]||'').trim().toUpperCase();c=/MAK|MEC/.test(c)?'MAKKAH':/MAD|MED/.test(c)?'MADINA':'';return n.length>2?{n:n,c:c}:null}).filter(Boolean);X.lex.set(a);lexShow();$('lexOut').textContent='✅ محفوظ — '+$('lexOut').textContent}
  ROWS.forEach(function(r){['k_','m_'].forEach(function(p){$(p+r[0]).addEventListener('change',save)})});
  function err(e){var c=e&&e.code||'';return c==='nokey'?'اس کی چابی نہیں لگی۔':c==='local_off'?'لیپ ٹاپ والا AI نہیں ملا — Ollama چل رہا ہے؟ OLLAMA_ORIGINS لگایا ہے؟':c==='offline'?'انٹرنیٹ نہیں ہے۔':c==='badkey'?'چابی درست نہیں: '+esc(e.message||''):c==='busy'||c==='rate_limited'?'ابھی مصروف ہے یا حد پوری ہو گئی، کچھ دیر بعد کوشش کریں۔ '+esc(e.message||''):'مسئلہ: '+esc(c+' '+(e&&e.message||''))}
  [].forEach.call(box.querySelectorAll('[data-t]'),function(b){b.onclick=async function(){var p=b.dataset.t,o=$('o_'+p);save();o.textContent='آزما رہا ہے…';
    try{var r=await X.test(p);o.textContent='✅ چل رہا ہے: '+String(r.text||'').slice(0,40)}catch(e){o.textContent='❌ '+err(e)}}});
})();
