/* AI settings + Pro card (standalone build only) — shown on the dashboard's "Backup & settings" tab.
   Every text follows the app language (Urdu / English / Arabic) and the cards are rebuilt when it changes. */
(function(){
  if(!window.TC_STANDALONE||!window.APP_AI)return;
  var A=window.APP_AI,X=A.ext;
  function $(i){return document.getElementById(i)}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function LG(){var l='';try{l=localStorage.getItem('hh-ui-lang')||''}catch(x){}if(!/^(ur|en|ar)$/.test(l)){try{l=(window.ZH&&ZH.lang&&ZH.lang())||'ur'}catch(x){l='ur'}}return l}
  function T(u,e,a){var l=LG();return l==='en'?e:l==='ar'?(a||e):u}
  var host=$('t-bk');
  if(!host||!X)return; /* only on the main page */
  function rows(){var F=T('مفت','free','مجاني'),FL=T('مفت حد','free tier','حد مجاني'),PD=T('پیسوں والی','paid','مدفوع'),IT=T('تصویر اور ٹیکسٹ دونوں پڑھتا ہے','reads pictures and text','يقرأ الصور والنص'),TO=T('صرف ٹیکسٹ پڑھتا ہے (تصویر نہیں)','reads text only (no pictures)','يقرأ النص فقط');
    return[
    ['gemini','Google Gemini ⭐ '+F,'AIza...','gemini-3.5-flash-lite',T('مفت چابی: aistudio.google.com/apikey پر Google اکاؤنٹ سے «Create API key» — ','Free key: aistudio.google.com/apikey with your Google account, «Create API key» — ','مفتاح مجاني: aistudio.google.com/apikey — ')+IT+T('۔ سب سے پہلے یہی لگائیں۔','. Add this one first.','. أضفه أولاً.')],
    ['groq','Groq ⭐ '+F,'gsk_...','llama-3.3-70b-versatile',T('مفت چابی: ','Free key: ','مفتاح مجاني: ')+'console.groq.com › API Keys — '+T('بہت تیز، ','very fast, ','سريع جدًا، ')+TO],
    ['openrouter','OpenRouter ⭐ '+T('مفت ماڈل','free models','نماذج مجانية'),'sk-or-...','openrouter/auto','openrouter.ai › Keys — '+T('مفت ماڈل کے نام کے آخر میں :free ہوتا ہے (ماڈل والے خانے میں لکھیں)۔ ','free model names end with :free (write it in the model box). ','أسماء النماذج المجانية تنتهي بـ :free. ')+TO],
    ['mistral','Mistral ⭐ '+FL,'...','mistral-small-latest','console.mistral.ai › API keys — '+TO],
    ['cerebras','Cerebras ⭐ '+FL,'csk-...','llama-3.3-70b','cloud.cerebras.ai › API Keys — '+T('بہت تیز، ','very fast, ','سريع جدًا، ')+TO],
    ['claude','Claude','sk-ant-...','claude-sonnet-5-5','console.anthropic.com — '+PD+T('، ',', ','، ')+IT],
    ['openai','ChatGPT (OpenAI)','sk-...','gpt-5-mini','platform.openai.com — '+PD+T('، ',', ','، ')+IT],
    ['deepseek','DeepSeek','sk-...','deepseek-chat','platform.deepseek.com — '+T('سستی، ','cheap, ','رخيص، ')+TO],
    ['ollama',T('میرا اپنا AI (لیپ ٹاپ، Ollama)','My own AI (laptop, Ollama)','ذكائي المحلي (Ollama)'),'http://localhost:11434','qwen2.5vl:7b',T('صرف لیپ ٹاپ پر، بغیر انٹرنیٹ اور بغیر خرچ۔ «پتہ» میں لکھیں: http://localhost:11434 — انسٹال کا طریقہ نیچے دیکھیں۔','Laptop only, no internet and no cost. Address: http://localhost:11434 — see how to install below.','على الحاسوب فقط، بلا إنترنت ولا تكلفة. العنوان: http://localhost:11434')]]}
  function err(e){var c=e&&e.code||'';return c==='nokey'?T('اس کی چابی نہیں لگی۔','No key set for this.','لا يوجد مفتاح.'):c==='local_off'?T('لیپ ٹاپ والا AI نہیں ملا — Ollama چل رہا ہے؟ OLLAMA_ORIGINS لگایا ہے؟','Laptop AI not found — is Ollama running? Is OLLAMA_ORIGINS set?','الذكاء المحلي غير متاح.'):c==='offline'?T('انٹرنیٹ نہیں ہے۔','No internet.','لا يوجد إنترنت.'):c==='badkey'?T('چابی درست نہیں: ','Key not valid: ','المفتاح غير صالح: ')+esc(e.message||''):c==='busy'||c==='rate_limited'?T('ابھی مصروف ہے یا حد پوری ہو گئی، کچھ دیر بعد کوشش کریں۔ ','Busy or limit reached, try later. ','مشغول أو انتهى الحد. ')+esc(e.message||''):T('مسئلہ: ','Problem: ','مشكلة: ')+esc(c+' '+(e&&e.message||''))}
  function build(){
    var old=$('proCard');if(old)old.remove();old=$('aiCard');if(old)old.remove();
    var R=rows();
    var pro=document.createElement('div');pro.className='card';pro.id='proCard';pro.style.marginBottom='16px';
    pro.innerHTML='<h3>⭐ '+T('پرو ورژن','Pro version','النسخة الاحترافية')+'</h3><p class="note" id="proTxt" style="margin-top:0"></p><div class="btns"><button type="button" id="proBtn"></button></div>';
    var box=document.createElement('div');box.className='card';box.id='aiCard';box.style.marginBottom='16px';
    box.innerHTML='<h3>'+T('AI کی ترتیبات (اپنی چابیاں)','AI settings (your own keys)','إعدادات الذكاء الاصطناعي (مفاتيحك)')+'</h3>'+
     '<p class="note" style="margin-top:0">'+T('AI سے واؤچر، ریٹ لسٹ اور بروشر پڑھوانے کے لیے جس AI کی چابی آپ کے پاس ہے وہ لگائیں۔ ایک سے زیادہ چابیاں لگائیں تو «AI سے پڑھیں» کے ساتھ چننے کا خانہ آ جائے گا۔ چابیاں صرف اسی ڈیوائس پر محفوظ رہتی ہیں۔ (AI پرو ورژن میں چلتا ہے)','Add the key of any AI you have, to read vouchers, rate lists and brochures. With more than one key a box appears next to «Read with AI» to choose which one. Keys stay only on this device. (AI works in the Pro version)','أضف مفتاح أي ذكاء اصطناعي لديك لقراءة القسائم والقوائم والبروشورات. تبقى المفاتيح على هذا الجهاز فقط.')+'</p>'+
     R.map(function(r){return '<div style="margin:10px 0;padding:10px;border:1px solid #e6dcc2;border-radius:12px"><b>'+esc(r[1])+'</b>'+
       '<div class="f c2" style="margin-top:6px"><div><label for="k_'+r[0]+'">'+(r[0]==='ollama'?T('پتہ','Address','العنوان'):T('چابی','Key','المفتاح'))+'</label><input id="k_'+r[0]+'" dir="ltr" type="'+(r[0]==='ollama'?'text':'password')+'" autocomplete="off" placeholder="'+r[2]+'"></div>'+
       '<div><label for="m_'+r[0]+'">'+T('ماڈل (خالی چھوڑ دیں)','Model (leave empty)','النموذج (اتركه فارغًا)')+'</label><input id="m_'+r[0]+'" dir="ltr" placeholder="'+r[3]+'"></div></div>'+
       '<p class="note" style="margin:4px 0">'+esc(r[4])+'</p><div class="btns"><button type="button" class="alt" data-t="'+r[0]+'">'+T('آزمائیں','Test','اختبار')+'</button></div><p class="note" id="o_'+r[0]+'"></p></div>'}).join('')+
     '<p class="note">'+T('کئی چابیاں لگائیں تو ایک کی حد پوری ہونے یا مصروف ہونے پر ایپ خود اگلی والی سے پڑھ لیتی ہے۔ ایک بار پڑھی ہوئی تصویر/ٹیکسٹ دوبارہ AI کو نہیں بھیجی جاتی۔','With several keys, when one is busy or out of its limit the app reads with the next one. A picture/text already read is not sent to AI again.','مع عدة مفاتيح، إذا كان أحدها مشغولاً يقرأ التطبيق بالتالي.')+'</p>'+
     '<div class="btns" style="margin-top:10px"><button type="button" id="aiSave">'+T('محفوظ کریں','Save','حفظ')+'</button><button type="button" class="alt" id="aiClr">'+T('پڑھے ہوئے جواب بھلا دیں','Forget saved answers','نسيان الإجابات المحفوظة')+'</button></div><p class="note" id="aiOut"></p>'+
     '<details style="margin-top:12px"><summary><b>'+T('لیپ ٹاپ کا اپنا AI (Ollama) — انسٹال کا طریقہ','Your own laptop AI (Ollama) — how to install','ذكاؤك المحلي (Ollama) — طريقة التثبيت')+'</b></summary><ol class="note" style="line-height:2">'+
     '<li>'+T('ollama.com سے Windows والا Ollama ڈاؤن لوڈ کر کے انسٹال کریں۔','Download Ollama for Windows from ollama.com and install it.','نزّل Ollama لنظام Windows من ollama.com وثبّته.')+'</li>'+
     '<li>'+T('Windows کا Start دبا کر «Edit the system environment variables» کھولیں › Environment Variables › New: نام <code>OLLAMA_ORIGINS</code> اور قیمت <code>*</code> لکھ کر OK کریں، پھر Ollama بند کر کے دوبارہ چلائیں۔','Press Start, open «Edit the system environment variables» › Environment Variables › New: name <code>OLLAMA_ORIGINS</code>, value <code>*</code>, OK; then close and restart Ollama.','افتح «Edit the system environment variables» وأضف المتغير <code>OLLAMA_ORIGINS</code> بالقيمة <code>*</code> ثم أعد تشغيل Ollama.')+'</li>'+
     '<li>'+T('Command Prompt کھول کر <code>ollama pull qwen2.5vl:7b</code> لکھیں (چند GB، ایک ہی بار)۔ صرف ٹیکسٹ کے لیے ہلکا: <code>ollama pull qwen2.5:7b</code>','Open Command Prompt and type <code>ollama pull qwen2.5vl:7b</code> (a few GB, once). Lighter, text only: <code>ollama pull qwen2.5:7b</code>','في موجه الأوامر اكتب <code>ollama pull qwen2.5vl:7b</code>.')+'</li>'+
     '<li>'+T('اوپر «میرا اپنا AI» میں پتہ <code>http://localhost:11434</code> اور ماڈل کا نام لکھ کر «آزمائیں» دبائیں۔','In «My own AI» above write <code>http://localhost:11434</code> and the model name, then press «Test».','اكتب العنوان واسم النموذج أعلاه ثم اضغط «اختبار».')+'</li></ol></details>'+
     '<details style="margin-top:12px"><summary><b>'+T('ہوٹلوں کی لغت (بغیر AI پڑھائی کے لیے)','Hotel dictionary (for reading without AI)','قاموس الفنادق (للقراءة بدون ذكاء)')+'</b></summary><p class="note">'+T('ایپ مکہ/مدینہ کے عام ہوٹل پہلے سے جانتی ہے، اور جو ہوٹل آپ ریٹ کارڈ میں رکھتے ہیں یا AI سے پڑھواتے ہیں وہ خود سیکھ لیتی ہے۔ نئے ہوٹل یہاں لکھیں — ہر لائن:','The app already knows common Makkah/Madina hotels and learns the ones in your Rate Card or read by AI. Add new hotels here — one per line:','يعرف التطبيق فنادق مكة والمدينة الشائعة ويتعلم الجديدة. أضف فنادق هنا — سطر لكل فندق:')+' <code>HOTEL NAME | MAKKAH</code> / <code>| MADINA</code></p>'+
     '<textarea id="lexIn" dir="ltr" style="width:100%;min-height:140px;border-radius:10px;border:1px solid #ddd;padding:8px;box-sizing:border-box"></textarea><div class="btns"><button type="button" id="lexSave">'+T('لغت محفوظ کریں','Save dictionary','حفظ القاموس')+'</button></div><p class="note" id="lexOut"></p></details>';
    var fc=host.querySelector('.card');if(fc&&fc.parentNode){fc.parentNode.insertBefore(pro,fc);fc.parentNode.insertBefore(box,fc)}else{host.appendChild(pro);host.appendChild(box)}
    function proUI(){var on=window.TC_PRO===true;if(!$('proTxt'))return;$('proTxt').textContent=on?T('✅ آپ کے پاس پرو ورژن ہے۔ مدت دیکھنے یا تجدید کے لیے نیچے بٹن دبائیں۔','✅ You have the Pro version. Press the button to see its period or renew.','✅ لديك النسخة الاحترافية.'):
      T('مفت: کوٹیشن، ٹریول واؤچر، رسید، CRM اور بیک اپ۔ پرو (سالانہ): AI سے پڑھوانا، ٹیکسٹ سے خود بھرنا، ریٹ کارڈ، پیکج بروشر، ہوٹل تلاش و لسٹ، کلائنٹ حساب اور منافع و نقصان۔','Free: quotation, travel voucher, receipt, CRM and backup. Pro (yearly): reading with AI, filling from text, Rate Card, Package Brochure, hotel search and list, client accounts and Profit & Loss.','مجاني: عرض السعر، القسيمة، الإيصال، CRM والنسخ الاحتياطي. الاحترافية (سنوية): القراءة بالذكاء، بطاقة الأسعار، البروشور، الفنادق، الحسابات والأرباح.');
      $('proBtn').textContent=on?T('میرا پرو ورژن','My Pro version','نسختي الاحترافية'):T('پرو ورژن لیں','Get Pro','احصل على الاحترافية')}
    $('proBtn').onclick=function(){window.FW_LIC&&window.FW_LIC.buy&&window.FW_LIC.buy()};
    proUI();build.proUI=proUI;
    $('k_gemini').value=A.key()||'';try{$('m_gemini').value=localStorage.getItem('tc-ai-model')||''}catch(e){}
    R.forEach(function(r){if(r[0]!=='gemini'){$('k_'+r[0]).value=X.key(r[0]);$('m_'+r[0]).value=X.model(r[0])}});
    function save(){A.setKey($('k_gemini').value.trim());A.setModel($('m_gemini').value.trim());
      R.forEach(function(r){if(r[0]!=='gemini'){X.setKey(r[0],$('k_'+r[0]).value.trim());X.setModel(r[0],$('m_'+r[0]).value.trim())}})}
    $('aiSave').onclick=function(){save();$('aiOut').textContent=T('✅ محفوظ ہو گیا۔','✅ Saved.','✅ تم الحفظ.')};
    $('aiClr').onclick=function(){X.clearCache();$('aiOut').textContent=T('✅ پرانے جواب بھلا دیے گئے — اب ہر تصویر دوبارہ AI سے پڑھی جائے گی۔','✅ Saved answers forgotten — every picture will be read by AI again.','✅ تم النسيان.')};
    function lexShow(){var u=X.lex.user();$('lexIn').value=u.map(function(x){return x.n+' | '+(x.c||'')}).join('\n');$('lexOut').textContent=T('کل '+X.lex.all().length+' ہوٹل لغت میں ہیں (ان میں '+u.length+' آپ کے یا سیکھے ہوئے)۔',X.lex.all().length+' hotels in the dictionary ('+u.length+' yours or learned).',X.lex.all().length+' فندقًا في القاموس.')}
    lexShow();
    $('lexSave').onclick=function(){var a=$('lexIn').value.split(/\r?\n/).map(function(l){var p=l.split('|');var n=(p[0]||'').trim().toUpperCase(),c=(p[1]||'').trim().toUpperCase();c=/MAK|MEC/.test(c)?'MAKKAH':/MAD|MED/.test(c)?'MADINA':'';return n.length>2?{n:n,c:c}:null}).filter(Boolean);X.lex.set(a);lexShow();$('lexOut').textContent='✅ '+$('lexOut').textContent};
    R.forEach(function(r){['k_','m_'].forEach(function(p){$(p+r[0]).addEventListener('change',save)})});
    [].forEach.call(box.querySelectorAll('[data-t]'),function(b){b.onclick=async function(){var p=b.dataset.t,o=$('o_'+p);save();o.textContent=T('آزما رہا ہے…','Testing…','جارٍ الاختبار…');
      try{var r=await X.test(p);o.textContent=T('✅ چل رہا ہے: ','✅ Working: ','✅ يعمل: ')+String(r.text||'').slice(0,40)}catch(e){o.textContent='❌ '+err(e)}}});
  }
  build();
  addEventListener('tc-pro',function(){build.proUI&&build.proUI()});
  addEventListener('zh-change',function(){setTimeout(build,0)});
})();
