(function(){const x="tc-ai-key",T="tc-ai-model",g=(t,e)=>{try{return localStorage.getItem(t)||e}catch{return e}},w=(t,e)=>{try{e?localStorage.setItem(t,e):localStorage.removeItem(t)}catch{}},k=()=>g(x,""),A=()=>{const t=g(T,"");return!t||t==="gemini-flash-latest"||/gemini-2\.5|gemini-3\.8-flash$/.test(t)?"gemini-3.5-flash-lite":t},J=t=>new Promise((e,a)=>{const n=new FileReader;n.onload=()=>e(String(n.result).split(",")[1]||""),n.onerror=a,n.readAsDataURL(t)});function j(t){return typeof t=="string"?t:Array.isArray(t)?t.map(e=>(e.role==="assistant"?"Assistant: ":"")+e.content).join(`

`):String(t)}const b={groq:{base:"https://api.groq.com/openai/v1",model:"openai/gpt-oss-120b",name:"Groq"},openai:{base:"https://api.openai.com/v1",model:"gpt-5-mini",name:"ChatGPT"},deepseek:{base:"https://api.deepseek.com/v1",model:"deepseek-chat",name:"DeepSeek"},openrouter:{base:"https://openrouter.ai/api/v1",model:"openrouter/free",name:"OpenRouter"}},S=()=>g("tc-ai2-key",""),u=()=>g("tc-ai2-kind",""),C=()=>g("tc-ai2-model","")||(b[u()]||{}).model||"",O=()=>g("tc-ai-mode","gemini"),h=()=>!!(b[u()]&&S()),_=()=>!!(window.FW_AISVC&&window.FW_AISVC.ok()),P=()=>!!(k()||_());async function E(t,e={}){if(!navigator.onLine)throw{code:"offline"};const a=b[u()];if(!a||!S())throw{code:"nokey"};const n={model:C(),messages:[{role:"user",content:j(t)}]};e.json&&u()!=="openrouter"&&(n.response_format={type:"json_object"});const i=new AbortController;let m=!1;const c=setTimeout(()=>{m=!0,i.abort()},15e4);e.signal&&(e.signal.aborted?i.abort():e.signal.addEventListener("abort",()=>i.abort()));let o,l;try{o=await fetch(a.base+"/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+S()},body:JSON.stringify(n),signal:i.signal}),l=await o.json().catch(()=>({}))}catch(d){throw clearTimeout(c),m?{code:"timeout"}:e.signal&&e.signal.aborted?d:{code:navigator.onLine?"upstream_error":"offline",message:String(d&&d.message||d)}}if(clearTimeout(c),!o.ok){const d=l.error&&(l.error.message||l.error)||"HTTP "+o.status;throw o.status===429?{code:"rate_limited",message:String(d)}:o.status===400||o.status===401||o.status===403||o.status===404?{code:"badkey",message:String(d)}:{code:"upstream_error",message:String(d)}}const p=(((l.choices||[])[0]||{}).message||{}).content||"";if(!String(p).trim())throw{code:"empty_completion"};return{text:String(p).trim(),urls:[],by:a.name}}async function L(t,e={}){const a=!!e.images,n=e.only||"",i=n==="second"?["2"]:n==="gemini"?["1"]:O()==="second"&&h()&&!a&&!e.search?["2","1"]:["1","2"];let m;for(const c of i)if(!(c==="2"&&(!h()||a))&&!(c==="1"&&!P()&&i.length>1&&h()))try{return c==="1"?await I(t,e):await E(t,e)}catch(o){if(m=o,o&&(o.code==="offline"||e.signal&&e.signal.aborted)||o&&o.code==="nokey"&&c==="1"&&!h())throw o}throw m||{code:"nokey"}}async function I(t,e={}){if(!navigator.onLine)throw{code:"offline"};const a=e.__svc?"":k(),n=!a&&_();if(!a&&!n)throw{code:"nokey"};let i="";if(n&&(i=await window.FW_AISVC.url(),!i))throw{code:"svc_off",message:"AI \u0633\u0631\u0648\u0633 \u06A9\u0627 \u0633\u0631\u0648\u0631 \u0627\u0628\u06BE\u06CC \u0627\u06CC\u0688\u0645\u0646 \u0646\u06D2 \u062F\u0631\u062C \u0646\u06C1\u06CC\u06BA \u06A9\u06CC\u0627"};const m=[{text:j(t)}];if(e.images){const s=e.images instanceof Blob?[e.images]:[...e.images];for(const f of s.slice(0,10))m.push({inline_data:{mime_type:f.type||"image/jpeg",data:await J(f)}})}const c={contents:[{role:"user",parts:m}]};e.search?c.tools=[{google_search:{}}]:e.json&&(c.generationConfig={responseMimeType:"application/json"});const TH=M=>{const G=c.generationConfig||(c.generationConfig={});G.thinkingConfig=/gemini-2\.5/.test(M)?{thinkingBudget:/pro/.test(M)?128:0}:{thinkingLevel:"low"}};let md=A();TH(md);let o;const l=new AbortController;let p=!1;const d=setTimeout(()=>{p=!0,l.abort()},e.search?18e4:18e4);e.signal&&(e.signal.aborted?l.abort():e.signal.addEventListener("abort",()=>l.abort()));let r;const R=async()=>n?await fetch(i+"/?m="+encodeURIComponent(md),{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+await window.FW_AISVC.tok()},body:JSON.stringify(c),signal:l.signal}):await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(md)}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":a},body:JSON.stringify(c),signal:l.signal});try{o=await R();if((o.status===400||o.status===502)&&c.generationConfig&&c.generationConfig.thinkingConfig){const q=await o.clone().text().catch(()=>"");/thinking/i.test(q)&&(delete c.generationConfig.thinkingConfig,o=await R())}const CH=[md,...["gemini-3.5-flash-lite","gemini-flash-lite-latest","gemini-3.8-flash","gemini-3.5-flash","gemini-flash-latest"].filter(x=>x!==md)];for(let s=1;s<CH.length&&[404,429,500,503].includes(o.status);s++){const q=await o.clone().text().catch(()=>"");if(/svc_/.test(q))break;md=CH[s];TH(md);await new Promise(f=>setTimeout(f,800));o=await R()}if(n){const s=o.headers.get("X-Left");if(s!==null){window.FW_AISVC.left=+s;const f=+(window.FW_AISVC.lim()||0);if(f&&+s<=f*.2&&!window.__fwWarn){window.__fwWarn=1;try{window.dispatchEvent(new CustomEvent("tc-ailow",{detail:{left:+s,lim:f}}))}catch{}}}}r=await o.json().catch(()=>({}))}catch(s){throw clearTimeout(d),p?{code:"timeout"}:e.signal&&e.signal.aborted?s:{code:navigator.onLine?"upstream_error":"offline",message:String(s&&s.message||s)}}if(clearTimeout(d),!o.ok&&n&&r.error&&/^svc_/.test(r.error.code||""))throw{code:r.error.code,message:r.error.message};if(a&&(o.status===400||o.status===403)&&/API key not valid|API_KEY_INVALID|API key expired|PERMISSION_DENIED/i.test(JSON.stringify(r))&&_()){window.APP_AI.badKey=!0;try{window.dispatchEvent(new CustomEvent("tc-badkey"))}catch{}return I(t,Object.assign({},e,{__svc:!0}))}if(o.status===503||o.status===429&&/high demand|overloaded|UNAVAILABLE/i.test(JSON.stringify(r)))throw{code:"busy",message:r.error&&r.error.message||""};if(!o.ok){const s=r.error&&r.error.message||"HTTP "+o.status;throw o.status===429?{code:"rate_limited",message:s}:o.status===400||o.status===401||o.status===403||o.status===404?{code:"badkey",message:s}:{code:"upstream_error",message:s}}const y=(r.candidates||[])[0]||{},F=(y.content&&y.content.parts||[]).map(s=>s.text||"").join("").trim();if(!F)throw{code:y.finishReason==="SAFETY"?"refused":"empty_completion",message:"finishReason: "+(y.finishReason||r.promptFeedback&&r.promptFeedback.blockReason||"none")};const M=((y.groundingMetadata||{}).groundingChunks||[]).map(s=>s.web).filter(Boolean);return{text:F,urls:M,by:"Gemini"}}function N(t){t=String(t).trim();try{return JSON.parse(t)}catch{}const e=t.match(/```(?:json)?\s*([\s\S]*?)```/);if(e)try{return JSON.parse(e[1])}catch{}const a=Math.min(...["{","["].map(i=>{const m=t.indexOf(i);return m<0?1e9:m})),n=Math.max(t.lastIndexOf("}"),t.lastIndexOf("]"));if(a<1e9&&n>a)return JSON.parse(t.slice(a,n+1));throw{code:"invalid_json",text:t}}const v=async(t,e={})=>{const a=await L(t,e);if(e.onText)try{e.onText({text:a.text,delta:a.text})}catch{}return{text:a.text,truncated:!1,by:a.by}};v.json=async(t,e={})=>N((await L(t,Object.assign({},e,{json:!0}))).text),v.limits=async()=>({maxPromptBytes:9e5,images:{maxCount:10,maxInputBytes:2e7,mediaTypes:["image/jpeg","image/png","image/webp"]}}),window.APP_AI={key:k,ready:P,svc:_,model:A,setKey:t=>w(x,t),setModel:t=>w(T,t),sample:v,parse:N,search:async t=>I(t,{search:!0}),PRE:b,has2:h,second:{kind:u,key:S,model:C,set:(t,e,a)=>{w("tc-ai2-kind",t),w("tc-ai2-key",e),w("tc-ai2-model",a)}},mode:O,setMode:t=>w("tc-ai-mode",t),test2:()=>E("Reply with the single word: OK")}})();

/* ===== Travel Calculator add-on: several AI keys, "which AI" picker, text-to-fields, Pro gate ===== */
;(function(){var A=window.APP_AI;if(!A||A.ext)return;
function g(k){try{return localStorage.getItem(k)||""}catch(x){return""}}
function st(k,v){try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(x){}}
var PV={
 claude:{name:"Claude",vision:true,def:"claude-sonnet-5-5"},
 openai:{name:"ChatGPT",vision:true,def:"gpt-5-mini",url:"https://api.openai.com/v1/chat/completions"},
 deepseek:{name:"DeepSeek",vision:false,def:"deepseek-chat",url:"https://api.deepseek.com/chat/completions"},
 groq:{name:"Groq",vision:false,def:"llama-3.3-70b-versatile",url:"https://api.groq.com/openai/v1/chat/completions"}};
function key(p){return g("tc-"+p+"-key").trim()}
function model(p){return g("tc-"+p+"-model").trim()||PV[p].def}
function b64(f){return new Promise(function(r,j){var n=new FileReader;n.onload=function(){r(String(n.result))};n.onerror=j;n.readAsDataURL(f)})}
function txtOf(t){return typeof t==="string"?t:Array.isArray(t)?t.map(function(x){return x.content}).join("\n\n"):String(t)}
async function call(p,t,e){e=e||{};if(!navigator.onLine)throw{code:"offline"};var k=key(p),P=PV[p];if(!k)throw{code:"nokey",message:P.name};
 var imgs=e.images?(e.images instanceof Blob?[e.images]:Array.from(e.images)).slice(0,10):[];
 if(imgs.length&&!P.vision)throw{code:"novision",message:P.name};
 var urls=[];for(var f of imgs)urls.push(await b64(f));
 var ctl=new AbortController,tm=setTimeout(function(){ctl.abort()},18e4),o,r,body,url,hd;if(e.signal)e.signal.addEventListener("abort",function(){ctl.abort()});
 if(p==="claude"){url="https://api.anthropic.com/v1/messages";hd={"content-type":"application/json","x-api-key":k,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"};
  var c=urls.map(function(u){return{type:"image",source:{type:"base64",media_type:(u.match(/^data:([^;]+)/)||[])[1]||"image/jpeg",data:u.split(",")[1]}}});c.push({type:"text",text:txtOf(t)});
  body={model:model(p),max_tokens:16000,messages:[{role:"user",content:c}]}}
 else{url=P.url;hd={"content-type":"application/json",Authorization:"Bearer "+k};
  var c2=urls.length?[{type:"text",text:txtOf(t)}].concat(urls.map(function(u){return{type:"image_url",image_url:{url:u}}})):txtOf(t);
  body={model:model(p),messages:[{role:"user",content:c2}]}}
 try{o=await fetch(url,{method:"POST",headers:hd,body:JSON.stringify(body),signal:ctl.signal});r=await o.json().catch(function(){return{}})}
 catch(x){clearTimeout(tm);throw ctl.signal.aborted?{code:"timeout"}:{code:"upstream_error",message:P.name+": "+String(x&&x.message||x)}}
 clearTimeout(tm);
 if(!o.ok){var m=(r.error&&(r.error.message||r.error))||("HTTP "+o.status);m=P.name+": "+(typeof m==="string"?m:JSON.stringify(m));throw o.status===401||o.status===403?{code:"badkey",message:m}:(o.status===429||o.status===529||o.status===503)?{code:"busy",message:m}:{code:"upstream_error",message:m}}
 var out=p==="claude"?(r.content||[]).filter(function(x){return x.type==="text"}).map(function(x){return x.text}).join(""):((((r.choices||[])[0]||{}).message||{}).content||"");
 out=String(out||"").trim();if(!out)throw{code:"empty_completion",message:P.name};
 return{text:out,truncated:p==="claude"?r.stop_reason==="max_tokens":(((r.choices||[])[0]||{}).finish_reason==="length"),by:P.name}}
function pj(t){t=String(t).trim();try{return JSON.parse(t)}catch(x){}var m=t.match(/```(?:json)?\s*([\s\S]*?)```/);if(m)try{return JSON.parse(m[1])}catch(x){}
 var a=Math.min.apply(null,["{","["].map(function(c){var i=t.indexOf(c);return i<0?1e9:i})),b=Math.max(t.lastIndexOf("}"),t.lastIndexOf("]"));if(a<1e9&&b>a)try{return JSON.parse(t.slice(a,b+1))}catch(x){}throw{code:"invalid_json",message:"JSON"}}
/* which AIs can be used now */
function avail(vision){var l=[];if(A.key())l.push("gemini");Object.keys(PV).forEach(function(p){if(key(p)&&(!vision||PV[p].vision))l.push(p)});return l}
function pick(vision){var l=avail(vision),w=g("tc-ai-pick")||"gemini";return l.indexOf(w)>=0?w:(l[0]||"gemini")}
function isPro(){return !window.TC_STANDALONE||window.TC_PRO===true}
var TXT="\n\nIMPORTANT: there is NO picture this time. The user pasted the brochure / voucher as TEXT below. Read every detail from this text instead of an image and answer in exactly the same JSON format as asked above.\n<<<TEXT\n";
var orig=A.sample;
async function run(t,e,asJson){e=e||{};
 if(window.__aiJSON!=null){var j=window.__aiJSON;return asJson?pj(j):{text:typeof j==="string"?j:JSON.stringify(j),by:"paste"}}
 if(window.__aiCapture){window.__aiCaptured=txtOf(t);throw{code:"captured"}}
 if(!isPro())throw{code:"pro"};
 var text=window.__aiText;if(text){t=txtOf(t)+TXT+text+"\nTEXT>>>";e=Object.assign({},e);delete e.images}
 var p=e.only&&e.only!=="second"?e.only:pick(!!(e.images&&!text));
 if(p==="gemini"||!PV[p])return asJson?orig.json(t,e):orig(t,e);
 var r=await call(p,t,e);return asJson?pj(r.text):r}
var w=function(t,e){return run(t,e,false)};Object.keys(orig).forEach(function(k){w[k]=orig[k]});w.json=function(t,e){return run(t,e,true)};
A.sample=w;
A.ext={PV:PV,key:key,setKey:function(p,v){st("tc-"+p+"-key",v)},model:function(p){return g("tc-"+p+"-model")},setModel:function(p,v){st("tc-"+p+"-model",v)},
 test:function(p){return p==="gemini"?orig("Reply with the single word: OK",{only:"gemini"}):call(p,"Reply with the single word: OK")},avail:avail,pick:pick,setPick:function(v){st("tc-ai-pick",v)},isPro:isPro};
A.svc=function(){return false};
})();

/* ===== page helpers: AI picker next to read buttons, "read from text" box, Pro locks ===== */
;(function(){
var NM={gemini:"Gemini",claude:"Claude",openai:"ChatGPT",deepseek:"DeepSeek",groq:"Groq"};
var PRO_TABS=["h","acc","find","lib"];
function $(i){return document.getElementById(i)}
function blankFile(){return new Promise(function(r){var c=document.createElement("canvas");c.width=c.height=8;var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,8,8);c.toBlob(function(b){r(new File([b],"text.jpg",{type:"image/jpeg"}))},"image/jpeg",.8)})}
function css(){if($("tcProCss"))return;var s=document.createElement("style");s.id="tcProCss";s.textContent=
 ".tcPick{min-height:38px;border-radius:10px;border:1px solid #d6b45b;padding:0 8px;margin-inline-start:8px;width:auto;font:600 13px Inter,sans-serif}"+
 ".tcTxt{margin-top:12px;padding:12px;border:1px dashed #c9a23f;border-radius:12px;background:#fffdf6}.tcTxt textarea{width:100%;min-height:110px;border-radius:10px;border:1px solid #ddd;padding:8px;font:14px/1.6 inherit;box-sizing:border-box}"+
 ".tcTxt .row{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.tcTxt .m{font-size:13px;margin-top:6px}.tcTxt summary{cursor:pointer;font-weight:700;color:#173F86}"+
 ".tcPB{display:none;margin-inline-start:auto;font:700 10px/1 Inter,sans-serif;padding:4px 6px;border-radius:6px;background:#C9A23F;color:#0B2A5B;font-style:normal}html.tcfree .tcPB{display:inline-block}"+
 PRO_TABS.map(function(t){return "html.tcfree #t-"+t+">:not(.tcLock)"}).join(",")+"{display:none!important}.tcLock{display:none}html.tcfree .tcLock{display:block}"+
 ".tcLock{max-width:520px;margin:30px auto;padding:26px;text-align:center;background:#fff;border:2px solid #C9A23F;border-radius:16px;box-shadow:0 8px 28px rgba(11,42,91,.12)}.tcLock h3{color:#0B2A5B;margin:0 0 8px}.tcLock button{margin:6px}"+
 ".tcLockPage{position:fixed;inset:0;z-index:7000;background:rgba(11,27,53,.55);display:none;align-items:center;justify-content:center;padding:16px}html.tcfree .tcLockPage{display:flex}.tcLockPage .tcLock{display:block;margin:0}";
 document.head.appendChild(s)}
function lockBox(back){var d=document.createElement("div");d.className="tcLock";d.innerHTML='<h3>⭐ یہ پرو فیچر ہے</h3><p>AI سے پڑھوانا، ریٹ کارڈ، پیکج بروشر، ہوٹل لسٹ، کلائنٹ حساب اور منافع و نقصان پرو ورژن (سالانہ) میں ہیں۔ کوٹیشن، واؤچر، رسید اور CRM مفت ہیں۔</p><button type="button" class="tcBuy">پرو ورژن لیں</button>'+(back?'<button type="button" class="alt tcBack">واپس</button>':'');
 d.querySelector(".tcBuy").onclick=function(){window.FW_LIC&&window.FW_LIC.buy&&window.FW_LIC.buy()};var b=d.querySelector(".tcBack");if(b)b.onclick=back;return d}
function locks(){
 PRO_TABS.forEach(function(t){var s=$("t-"+t);if(s&&!s.querySelector(":scope>.tcLock"))s.insertBefore(lockBox(),s.firstChild)});
 ["h","acc","find","lib","@rates","@brochure"].forEach(function(k){[].forEach.call(document.querySelectorAll('#zhSide .zi[data-zk="'+k+'"]'),function(z){if(!z.querySelector(".tcPB")){var i=document.createElement("i");i.className="tcPB";i.textContent="PRO";z.appendChild(i)}})});
 if(/\/(rates|brochure)\//.test(location.pathname)&&!document.querySelector(".tcLockPage")){var o=document.createElement("div");o.className="tcLockPage";o.appendChild(lockBox(function(){location.href="../index.html"}));document.body.appendChild(o)}}
/* AI picker */
var BTN=[["readBtn",true],["aiGo",true],["bRead",true]];
function picker(){var X=window.APP_AI&&window.APP_AI.ext;if(!X)return;
 BTN.forEach(function(d){var b=$(d[0]);if(!b)return;var s=$(d[0]+"_pk"),l=X.avail(true);
  if(!s){s=document.createElement("select");s.id=d[0]+"_pk";s.className="tcPick";s.title="کس AI سے پڑھوانا ہے";s.onchange=function(){X.setPick(s.value);picker()};b.insertAdjacentElement("afterend",s)}
  var cur=X.pick(true),h=l.map(function(p){return'<option value="'+p+'"'+(p===cur?" selected":"")+">"+NM[p]+" سے</option>"}).join("");if(s.dataset.h!==h){s.innerHTML=h;s.dataset.h=h}s.hidden=l.length<2})}
/* read-from-text box */
function textBox(){var b=$("readBtn")||$("aiGo");if(!b||$("tcTxt"))return;var rates=!!$("readBtn"),X=window.APP_AI&&window.APP_AI.ext;
 var d=document.createElement("details");d.className="tcTxt";d.id="tcTxt";
 d.innerHTML='<summary>📋 تصویر کی بجائے ٹیکسٹ سے بھریں</summary>'+
  '<p class="m">'+(rates?'ہوٹلوں کے نام، تاریخیں اور ریٹ':'ہوٹل، فلائٹ، تاریخیں، وزن (بیگیج) اور پیکج ریٹ')+' والا پورا ٹیکسٹ (واٹس ایپ میسج وغیرہ) یہاں پیسٹ کریں اور «ٹیکسٹ سے بھریں» دبائیں۔ ایپ خود ہر چیز اپنی جگہ رکھ دے گی۔</p>'+
  '<textarea id="tcTxtIn" dir="auto" placeholder="یہاں ٹیکسٹ پیسٹ کریں…"></textarea>'+
  '<div class="row"><button type="button" id="tcTxtGo">ٹیکسٹ سے بھریں (AI)</button><select id="tcTxtPk" class="tcPick" title="کس AI سے"></select></div>'+
  '<p class="m" id="tcTxtM"></p>'+
  '<details style="margin-top:8px"><summary>AI نہ چلے؟ باہر والے AI سے کروائیں</summary>'+
  '<p class="m">1) «پرامپٹ کاپی کریں» دبائیں۔ 2) ChatGPT، Gemini یا Claude کی ویب سائٹ/ایپ میں پیسٹ کر کے بھیجیں۔ 3) وہ جو جواب دے (JSON) اسے پورا کاپی کر کے نیچے والے خانے میں پیسٹ کریں اور «جواب سے بھریں» دبائیں۔</p>'+
  '<div class="row"><button type="button" class="alt" id="tcTxtCp">پرامپٹ کاپی کریں</button></div>'+
  '<textarea id="tcTxtJs" dir="ltr" placeholder="باہر والے AI کا جواب یہاں پیسٹ کریں…" style="margin-top:8px;min-height:90px"></textarea>'+
  '<div class="row"><button type="button" class="alt" id="tcTxtJsGo">جواب سے بھریں</button></div></details>';
 var host=b.closest(".card,section,fieldset")||b.parentNode;host.appendChild(d);
 var M=function(t,bad){var m=$("tcTxtM");m.textContent=t;m.style.color=bad?"#a33":""};
 function done(){var a=$("aiMsg"),t=a?a.textContent:"",bad=a&&/err|warn/.test(a.className)&&!/✔|بھر دیے/.test(t);M(bad?"❌ "+t:(/^✔/.test(t)?t:"✔ "+(t||"ہو گیا")),bad)}
 function fillPk(){var s=$("tcTxtPk");if(!X)return;var l=X.avail(false),cur=X.pick(false),h=l.map(function(p){return'<option value="'+p+'"'+(p===cur?" selected":"")+">"+NM[p]+" سے</option>"}).join("");if(s.dataset.h!==h){s.innerHTML=h;s.dataset.h=h}s.hidden=l.length<2}
 $("tcTxtPk").onchange=function(){X&&X.setPick(this.value)};fillPk();setInterval(fillPk,1500);
 async function viaPage(set,clear){var fi=$(rates?"file":"aiFile"),dt=new DataTransfer();dt.items.add(await blankFile());
  if(rates&&$("pdfFile"))$("pdfFile").value="";fi.files=dt.files;set();var btn=$(rates?"readBtn":"aiGo"),seen=false,t0=Date.now();btn.click();
  await new Promise(function(res){var iv=setInterval(function(){if(btn.disabled)seen=true;if((seen&&!btn.disabled)||(!seen&&Date.now()-t0>2500)||Date.now()-t0>6e5){clearInterval(iv);res()}},250)});
  clear();try{fi.value=""}catch(x){}}
 $("tcTxtGo").onclick=async function(){var t=$("tcTxtIn").value.trim();if(t.length<10){M("پہلے ٹیکسٹ پیسٹ کریں۔",1);return}
  M("ٹیکسٹ پڑھا جا رہا ہے…");await viaPage(function(){window.__aiText=t},function(){window.__aiText=null});done()};
 $("tcTxtCp").onclick=async function(){var t=$("tcTxtIn").value.trim();if(t.length<10){M("پہلے اوپر والے خانے میں ٹیکسٹ پیسٹ کریں۔",1);return}
  window.__aiCaptured=null;await viaPage(function(){window.__aiCapture=true},function(){window.__aiCapture=false});
  var pr=window.__aiCaptured;if(!pr){M("پرامپٹ نہیں بن سکا۔",1);return}
  var full=pr+TXT2+t+"\nTEXT>>>\n\nReply with ONLY the JSON, nothing else.";
  try{await navigator.clipboard.writeText(full);M("✔ پرامپٹ کاپی ہو گیا۔ اب ChatGPT / Gemini / Claude میں پیسٹ کریں، اور اس کا جواب نیچے والے خانے میں ڈالیں۔")}
  catch(x){$("tcTxtJs").value=full;M("خودکار کاپی نہیں ہو سکی — نیچے والے خانے میں پرامپٹ ڈال دیا ہے، اسے پورا کاپی کر لیں، پھر خانہ خالی کر کے جواب ڈالیں۔",1)}};
 $("tcTxtJsGo").onclick=async function(){var j=$("tcTxtJs").value.trim();if(!/[{[]/.test(j)){M("پہلے باہر والے AI کا جواب (JSON) پیسٹ کریں۔",1);return}
  M("بھر رہا ہے…");await viaPage(function(){window.__aiJSON=j},function(){window.__aiJSON=null});done()};}
var TXT2="\n\nIMPORTANT: there is NO picture. Below is the brochure / voucher as TEXT. Read every detail from it and answer in exactly the JSON format described above.\n<<<TEXT\n";
document.addEventListener("DOMContentLoaded",function(){if(!window.TC_STANDALONE)return;css();locks();picker();textBox();setInterval(function(){picker();locks()},1500)});
})();
