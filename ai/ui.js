/* AI settings card (standalone build only) — shown on the dashboard's "Backup & settings" tab */
(function(){
  if(!window.TC_STANDALONE||!window.APP_AI)return;
  var A=window.APP_AI;
  function $(i){return document.getElementById(i)}
  function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  var host=$('t-bk');
  if(!host)return; /* only on the main page */
  var box=document.createElement('div');box.className='card';box.id='aiCard';box.style.marginBottom='16px';
  box.innerHTML=
   '<h3>AI کی ترتیبات</h3>'+
   '<p class="note" style="margin-top:0">AI سے واؤچر، ریٹ لسٹ اور بروشر خود پڑھوانے کے لیے یا تو اپنی Gemini چابی لگائیں، یا ایڈمن سے AI سروس منظور کروائیں (فیس کے بعد)۔ AI کے بغیر باقی ساری ایپ ویسے ہی چلتی ہے۔</p>'+
   '<p id="aiSvcN" class="alert good" hidden style="margin:0 0 8px"></p>'+
   '<div class="f c2"><div><label for="aiKey">اپنی Gemini API چابی</label><input id="aiKey" dir="ltr" type="password" autocomplete="off" placeholder="AIza..."></div>'+
   '<div><label for="aiModel">ماڈل (خالی چھوڑیں تو خود بہتر لگے گا)</label><input id="aiModel" dir="ltr" placeholder="gemini-3.5-flash-lite"></div></div>'+
   '<div class="btns" style="margin-top:10px"><button type="button" id="aiSave">محفوظ کریں</button><button type="button" class="alt" id="aiTest">چابی آزمائیں</button><button type="button" class="alt" id="aiLic">لائسنس / ایڈمن پینل</button></div>'+
   '<p class="note" id="aiOut"></p>'+
   '<p class="note">چابی مفت بنتی ہے: aistudio.google.com/apikey پر جا کر «Create API key» دبائیں۔ بالکل مفت رکھنے کے لیے اس پراجیکٹ سے بلنگ (Billing) نہ جوڑیں۔ اپنی چابی لگی ہو تو وہی استعمال ہوگی؛ نہ ہو تو ایڈمن کی AI سروس (اگر منظور ہے)۔</p>'+
   '<div style="margin-top:12px;padding-top:10px;border-top:1px dashed #d8cfb8"><b>Claude سے پڑھوانا (اختیاری)</b>'+
   '<p class="note" style="margin:4px 0 6px">Claude کی چابی لگائیں تو ریٹ کارڈ اور پیکج بروشر میں «Gemini سے پڑھیں» کے ساتھ «Claude سے پڑھیں» کا بٹن بھی آ جائے گا۔ یہ چابی console.anthropic.com سے بنتی ہے اور پیسوں والی ہے۔</p>'+
   '<div class="f c2"><div><label for="clKey">اپنی Claude API چابی</label><input id="clKey" dir="ltr" type="password" autocomplete="off" placeholder="sk-ant-..."></div>'+
   '<div><label for="clModel">Claude ماڈل (خالی چھوڑ دیں)</label><input id="clModel" dir="ltr" placeholder="claude-sonnet-5-5"></div></div>'+
   '<div class="btns" style="margin-top:8px"><button type="button" class="alt" id="clTest">Claude چابی آزمائیں</button></div><p class="note" id="clOut"></p></div>'+
   '<details style="margin-top:8px"><summary>دوسرا AI (اختیاری)</summary>'+
   '<p class="note">Gemini کی حد ختم ہو یا جواب نہ دے تو ایپ خود اس پر چلی جائے گی (صرف لکھائی کے کام، تصویر پڑھنا صرف Gemini کرتا ہے)۔ Groq مفت ہے؛ ChatGPT اور DeepSeek پیسوں والی ہیں۔</p>'+
   '<div class="f c2"><div><label for="ai2Kind">کون سا</label><select id="ai2Kind"><option value="">کوئی نہیں</option><option value="groq">Groq — مفت</option><option value="openrouter">OpenRouter — مفت ماڈلز</option><option value="openai">ChatGPT (OpenAI) — پیسوں والی</option><option value="deepseek">DeepSeek — پیسوں والی</option></select></div>'+
   '<div><label for="ai2Key">اس کی چابی</label><input id="ai2Key" dir="ltr" type="password" autocomplete="off"></div>'+
   '<div><label for="ai2Model">ماڈل</label><input id="ai2Model" dir="ltr"></div>'+
   '<div><label for="aiMode">پہلے کس سے پوچھے</label><select id="aiMode"><option value="gemini">پہلے Gemini، نہ چلے تو دوسرا</option><option value="second">پہلے دوسرا AI، نہ چلے تو Gemini</option></select></div></div>'+
   '<div class="btns" style="margin-top:8px"><button type="button" class="alt" id="ai2Test">دوسرا AI آزمائیں</button></div><p class="note" id="ai2Out"></p></details>';
  var fc=host.querySelector('.card');if(fc&&fc.parentNode)fc.parentNode.insertBefore(box,fc);else host.appendChild(box);
  $('aiKey').value=A.key()||'';
  try{var m=localStorage.getItem('tc-ai-model')||'';$('aiModel').value=m}catch(e){}
  $('ai2Kind').value=A.second.kind()||'';$('ai2Key').value=A.second.key()||'';
  try{$('ai2Model').value=localStorage.getItem('tc-ai2-model')||''}catch(e){}
  $('aiMode').value=A.mode();
  if(A.claude){$('clKey').value=A.claude.key()||'';$('clModel').value=A.claude.model()||''}
  function svc(){var n=$('aiSvcN'),s=window.FW_AISVC;if(!s||!A.svc()){n.hidden=true;return}
    var d=new Date(s.exp()),lim=s.lim(),left=s.left;
    n.hidden=false;n.textContent='✅ آپ کو ایڈمن کی طرف سے AI سروس ملی ہوئی ہے — '+d.toLocaleDateString('ur-PK-u-nu-latn')+' تک'+(lim?('، مہینے کی حد '+lim+(left!=null?' (باقی '+left+')':'')):'')+'۔ چابی لگانے کی ضرورت نہیں۔'}
  svc();setInterval(svc,4000);
  function save(){A.setKey($('aiKey').value.trim());A.setModel($('aiModel').value.trim());A.second.set($('ai2Kind').value,$('ai2Key').value.trim(),$('ai2Model').value.trim());A.setMode($('aiMode').value);if(A.claude){A.claude.setKey($('clKey').value.trim());A.claude.setModel($('clModel').value.trim())}}
  $('aiSave').onclick=function(){save();$('aiOut').textContent='✅ محفوظ ہو گیا۔'};
  ['aiKey','aiModel','ai2Kind','ai2Key','ai2Model','aiMode','clKey','clModel'].forEach(function(i){$(i).addEventListener('change',save)});
  function err(e){var c=e&&e.code||'';return c==='nokey'?'چابی نہیں لگی، اور ایڈمن کی AI سروس بھی منظور نہیں۔':c==='offline'?'انٹرنیٹ نہیں ہے۔':c==='badkey'?'چابی درست نہیں: '+esc(e.message||''):c==='rate_limited'?'حد پوری ہو گئی، کچھ دیر بعد کوشش کریں۔':c==='svc_off'?'ایڈمن کی AI سروس بند ہے یا مدت ختم ہو گئی۔':c==='svc_limit'?'اس مہینے کی AI حد پوری ہو گئی۔':'مسئلہ: '+esc(c+' '+(e&&e.message||''))}
  $('aiTest').onclick=async function(){save();$('aiOut').textContent='آزما رہا ہے…';try{var r=await A.sample('Reply with the single word: OK');$('aiOut').textContent='✅ چل رہا ہے ('+(r.by||'AI')+'): '+r.text.slice(0,40)}catch(e){$('aiOut').textContent='❌ '+err(e)}};
  $('ai2Test').onclick=async function(){save();$('ai2Out').textContent='آزما رہا ہے…';try{var r=await A.test2();$('ai2Out').textContent='✅ '+r.by+': '+r.text.slice(0,40)}catch(e){$('ai2Out').textContent='❌ '+err(e)}};
  $('clTest').onclick=async function(){save();$('clOut').textContent='آزما رہا ہے…';try{var r=await A.claude.test();$('clOut').textContent='✅ Claude چل رہا ہے: '+r.text.slice(0,40)}catch(e){$('clOut').textContent='❌ '+(e&&e.code==='nokey'?'Claude کی چابی نہیں لگی۔':err(e))}};
  $('aiLic').onclick=function(){if(window.FW_LIC)window.FW_LIC.panel()};
})();
