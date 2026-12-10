(function(){const x="tc-ai-key",T="tc-ai-model",g=(t,e)=>{try{return localStorage.getItem(t)||e}catch{return e}},w=(t,e)=>{try{e?localStorage.setItem(t,e):localStorage.removeItem(t)}catch{}},k=()=>g(x,""),A=()=>{const t=g(T,"");return!t||t==="gemini-flash-latest"||/gemini-2\.5|gemini-3\.8-flash$/.test(t)?"gemini-3.5-flash-lite":t},J=t=>new Promise((e,a)=>{const n=new FileReader;n.onload=()=>e(String(n.result).split(",")[1]||""),n.onerror=a,n.readAsDataURL(t)});function j(t){return typeof t=="string"?t:Array.isArray(t)?t.map(e=>(e.role==="assistant"?"Assistant: ":"")+e.content).join(`

`):String(t)}const b={groq:{base:"https://api.groq.com/openai/v1",model:"openai/gpt-oss-120b",name:"Groq"},openai:{base:"https://api.openai.com/v1",model:"gpt-5-mini",name:"ChatGPT"},deepseek:{base:"https://api.deepseek.com/v1",model:"deepseek-chat",name:"DeepSeek"},openrouter:{base:"https://openrouter.ai/api/v1",model:"openrouter/free",name:"OpenRouter"}},S=()=>g("tc-ai2-key",""),u=()=>g("tc-ai2-kind",""),C=()=>g("tc-ai2-model","")||(b[u()]||{}).model||"",O=()=>g("tc-ai-mode","gemini"),h=()=>!!(b[u()]&&S()),_=()=>!!(window.FW_AISVC&&window.FW_AISVC.ok()),P=()=>!!(k()||_());async function E(t,e={}){if(!navigator.onLine)throw{code:"offline"};const a=b[u()];if(!a||!S())throw{code:"nokey"};const n={model:C(),messages:[{role:"user",content:j(t)}]};e.json&&u()!=="openrouter"&&(n.response_format={type:"json_object"});const i=new AbortController;let m=!1;const c=setTimeout(()=>{m=!0,i.abort()},15e4);e.signal&&(e.signal.aborted?i.abort():e.signal.addEventListener("abort",()=>i.abort()));let o,l;try{o=await fetch(a.base+"/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+S()},body:JSON.stringify(n),signal:i.signal}),l=await o.json().catch(()=>({}))}catch(d){throw clearTimeout(c),m?{code:"timeout"}:e.signal&&e.signal.aborted?d:{code:navigator.onLine?"upstream_error":"offline",message:String(d&&d.message||d)}}if(clearTimeout(c),!o.ok){const d=l.error&&(l.error.message||l.error)||"HTTP "+o.status;throw o.status===429?{code:"rate_limited",message:String(d)}:o.status===400||o.status===401||o.status===403||o.status===404?{code:"badkey",message:String(d)}:{code:"upstream_error",message:String(d)}}const p=(((l.choices||[])[0]||{}).message||{}).content||"";if(!String(p).trim())throw{code:"empty_completion"};return{text:String(p).trim(),urls:[],by:a.name}}async function L(t,e={}){const a=!!e.images,n=e.only||"",i=n==="second"?["2"]:n==="gemini"?["1"]:O()==="second"&&h()&&!a&&!e.search?["2","1"]:["1","2"];let m;for(const c of i)if(!(c==="2"&&(!h()||a))&&!(c==="1"&&!P()&&i.length>1&&h()))try{return c==="1"?await I(t,e):await E(t,e)}catch(o){if(m=o,o&&(o.code==="offline"||e.signal&&e.signal.aborted)||o&&o.code==="nokey"&&c==="1"&&!h())throw o}throw m||{code:"nokey"}}async function I(t,e={}){if(!navigator.onLine)throw{code:"offline"};const a=e.__svc?"":k(),n=!a&&_();if(!a&&!n)throw{code:"nokey"};let i="";if(n&&(i=await window.FW_AISVC.url(),!i))throw{code:"svc_off",message:"AI \u0633\u0631\u0648\u0633 \u06A9\u0627 \u0633\u0631\u0648\u0631 \u0627\u0628\u06BE\u06CC \u0627\u06CC\u0688\u0645\u0646 \u0646\u06D2 \u062F\u0631\u062C \u0646\u06C1\u06CC\u06BA \u06A9\u06CC\u0627"};const m=[{text:j(t)}];if(e.images){const s=e.images instanceof Blob?[e.images]:[...e.images];for(const f of s.slice(0,10))m.push({inline_data:{mime_type:f.type||"image/jpeg",data:await J(f)}})}const c={contents:[{role:"user",parts:m}]};e.search?c.tools=[{google_search:{}}]:e.json&&(c.generationConfig={responseMimeType:"application/json"});const TH=M=>{const G=c.generationConfig||(c.generationConfig={});G.thinkingConfig=/gemini-2\.5/.test(M)?{thinkingBudget:/pro/.test(M)?128:0}:{thinkingLevel:"low"}};let md=A();TH(md);let o;const l=new AbortController;let p=!1;const d=setTimeout(()=>{p=!0,l.abort()},e.search?18e4:18e4);e.signal&&(e.signal.aborted?l.abort():e.signal.addEventListener("abort",()=>l.abort()));let r;const R=async()=>n?await fetch(i+"/?m="+encodeURIComponent(md),{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+await window.FW_AISVC.tok()},body:JSON.stringify(c),signal:l.signal}):await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(md)}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":a},body:JSON.stringify(c),signal:l.signal});try{o=await R();if((o.status===400||o.status===502)&&c.generationConfig&&c.generationConfig.thinkingConfig){const q=await o.clone().text().catch(()=>"");/thinking/i.test(q)&&(delete c.generationConfig.thinkingConfig,o=await R())}const CH=[md,...["gemini-3.5-flash-lite","gemini-flash-lite-latest","gemini-3.8-flash","gemini-3.5-flash","gemini-flash-latest"].filter(x=>x!==md)];for(let s=1;s<CH.length&&[404,429,500,503].includes(o.status);s++){const q=await o.clone().text().catch(()=>"");if(/svc_/.test(q))break;md=CH[s];TH(md);await new Promise(f=>setTimeout(f,800));o=await R()}if(n){const s=o.headers.get("X-Left");if(s!==null){window.FW_AISVC.left=+s;const f=+(window.FW_AISVC.lim()||0);if(f&&+s<=f*.2&&!window.__fwWarn){window.__fwWarn=1;try{window.dispatchEvent(new CustomEvent("tc-ailow",{detail:{left:+s,lim:f}}))}catch{}}}}r=await o.json().catch(()=>({}))}catch(s){throw clearTimeout(d),p?{code:"timeout"}:e.signal&&e.signal.aborted?s:{code:navigator.onLine?"upstream_error":"offline",message:String(s&&s.message||s)}}if(clearTimeout(d),!o.ok&&n&&r.error&&/^svc_/.test(r.error.code||""))throw{code:r.error.code,message:r.error.message};if(a&&(o.status===400||o.status===403)&&/API key not valid|API_KEY_INVALID|API key expired|PERMISSION_DENIED/i.test(JSON.stringify(r))&&_()){window.APP_AI.badKey=!0;try{window.dispatchEvent(new CustomEvent("tc-badkey"))}catch{}return I(t,Object.assign({},e,{__svc:!0}))}if(o.status===503||o.status===429&&/high demand|overloaded|UNAVAILABLE/i.test(JSON.stringify(r)))throw{code:"busy",message:r.error&&r.error.message||""};if(!o.ok){const s=r.error&&r.error.message||"HTTP "+o.status;throw o.status===429?{code:"rate_limited",message:s}:o.status===400||o.status===401||o.status===403||o.status===404?{code:"badkey",message:s}:{code:"upstream_error",message:s}}const y=(r.candidates||[])[0]||{},F=(y.content&&y.content.parts||[]).map(s=>s.text||"").join("").trim();if(!F)throw{code:y.finishReason==="SAFETY"?"refused":"empty_completion",message:"finishReason: "+(y.finishReason||r.promptFeedback&&r.promptFeedback.blockReason||"none")};const M=((y.groundingMetadata||{}).groundingChunks||[]).map(s=>s.web).filter(Boolean);return{text:F,urls:M,by:"Gemini"}}function N(t){t=String(t).trim();try{return JSON.parse(t)}catch{}const e=t.match(/```(?:json)?\s*([\s\S]*?)```/);if(e)try{return JSON.parse(e[1])}catch{}const a=Math.min(...["{","["].map(i=>{const m=t.indexOf(i);return m<0?1e9:m})),n=Math.max(t.lastIndexOf("}"),t.lastIndexOf("]"));if(a<1e9&&n>a)return JSON.parse(t.slice(a,n+1));throw{code:"invalid_json",text:t}}const v=async(t,e={})=>{const a=await L(t,e);if(e.onText)try{e.onText({text:a.text,delta:a.text})}catch{}return{text:a.text,truncated:!1,by:a.by}};v.json=async(t,e={})=>N((await L(t,Object.assign({},e,{json:!0}))).text),v.limits=async()=>({maxPromptBytes:9e5,images:{maxCount:10,maxInputBytes:2e7,mediaTypes:["image/jpeg","image/png","image/webp"]}}),window.APP_AI={key:k,ready:P,svc:_,model:A,setKey:t=>w(x,t),setModel:t=>w(T,t),sample:v,parse:N,search:async t=>I(t,{search:!0}),PRE:b,has2:h,second:{kind:u,key:S,model:C,set:(t,e,a)=>{w("tc-ai2-kind",t),w("tc-ai2-key",e),w("tc-ai2-model",a)}},mode:O,setMode:t=>w("tc-ai-mode",t),test2:()=>E("Reply with the single word: OK")}})();

/* ===== Travel Calculator add-on: many AI keys + rotation + cache, offline text reading (lexicon), OCR, Pro gate ===== */
;(function(){var A=window.APP_AI;if(!A||A.ext)return;
function g(k){try{return localStorage.getItem(k)||""}catch(x){return""}}
function st(k,v){try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(x){}}
var PV={
 claude:{name:"Claude",vision:true,def:"claude-sonnet-5-5"},
 openai:{name:"ChatGPT",vision:true,def:"gpt-5-mini",url:"https://api.openai.com/v1/chat/completions"},
 openrouter:{name:"OpenRouter",vision:true,def:"openrouter/free",max:8000,url:"https://openrouter.ai/api/v1/chat/completions"},
 mistral:{name:"Mistral",vision:false,def:"mistral-small-latest",pref:["mistral-small-latest","open-mistral","mistral-small","ministral"],url:"https://api.mistral.ai/v1/chat/completions"},
 groq:{name:"Groq",vision:false,def:"openai/gpt-oss-120b",pref:["openai/gpt-oss-120b","llama-3.3-70b","llama-4","qwen","gpt-oss","llama"],url:"https://api.groq.com/openai/v1/chat/completions"},
 cerebras:{name:"Cerebras",vision:false,def:"llama-3.3-70b",pref:["gpt-oss-120b","llama-3.3-70b","qwen","llama"],url:"https://api.cerebras.ai/v1/chat/completions"},
 github:{nob:1,name:"ChatGPT (GitHub)",vision:true,def:"openai/gpt-4.1-mini",url:"https://models.github.ai/inference/chat/completions"},
 sambanova:{nob:1,name:"SambaNova",vision:false,def:"Meta-Llama-3.3-70B-Instruct",pref:["Llama-3.3-70B","Llama-4","gpt-oss","DeepSeek-V3","Qwen","Llama"],url:"https://api.sambanova.ai/v1/chat/completions"},
 cohere:{name:"Cohere",vision:false,def:"command-a-03-2025",pref:["command-a","command-r-plus","command-r","command"],url:"https://api.cohere.ai/compatibility/v1/chat/completions"},
 deepseek:{name:"DeepSeek",vision:false,def:"deepseek-chat",url:"https://api.deepseek.com/chat/completions"},
 ollama:{name:"Ollama",vision:true,def:"qwen2.5vl:7b",local:true}};
var ORDER=["gemini","claude","openai","github","groq","openrouter","mistral","cerebras","sambanova","cohere","deepseek","ollama"];
function key(p){return g("tc-"+p+"-key").trim()}
var OLD={openrouter:/^openrouter\/auto$/,groq:/^llama-3\.3-70b-versatile$/};
function model(p){var m=g("tc-"+p+"-model").trim();if(m&&OLD[p]&&OLD[p].test(m)){st("tc-"+p+"-model","");m=""}return m||g("tc-"+p+"-automodel")||PV[p].def}
/* keys pasted into the wrong box are moved to the right AI by how they start */
var KS=[[/^(ghp_|github_pat_)/,"github"],[/^gsk_/,"groq"],[/^sk-or-/,"openrouter"],[/^sk-ant-/,"claude"],[/^csk-/,"cerebras"]];
function fixKeys(){Object.keys(OLD).forEach(function(p){if(OLD[p].test(g("tc-"+p+"-model").trim()))st("tc-"+p+"-model","")});ORDER.forEach(function(p){if(p==="gemini"||p==="ollama")return;var k=g("tc-"+p+"-key").trim();if(!k)return;for(var i=0;i<KS.length;i++){var r=KS[i];if(r[0].test(k)&&r[1]!==p){if(!g("tc-"+r[1]+"-key").trim())st("tc-"+r[1]+"-key",k);st("tc-"+p+"-key","");return}}
 if(p==="claude"&&!/^sk-ant-/.test(k)){st("tc-claude-key","")}})}

/* GitHub and SambaNova refuse calls from a web page; only the Windows app (EXE) lets them through */
var ISEXE=/Electron/i.test(navigator.userAgent);function okHere(p){return !(PV[p]&&PV[p].nob)||ISEXE}
function has(p){return p==="gemini"?!!A.key():(!!key(p)&&okHere(p))}
function b64(f){return new Promise(function(r,j){var n=new FileReader;n.onload=function(){r(String(n.result))};n.onerror=j;n.readAsDataURL(f)})}
function txtOf(t){return typeof t==="string"?t:Array.isArray(t)?t.map(function(x){return x.content}).join("\n\n"):String(t)}
async function call(p,t,e,again){e=e||{};var P=PV[p];if(!okHere(p))throw{code:"exe_only",message:P.name};if(!P.local&&!navigator.onLine)throw{code:"offline"};var k=key(p);if(!k)throw{code:"nokey",message:P.name};
 var imgs=e.images?(e.images instanceof Blob?[e.images]:Array.from(e.images)).slice(0,10):[];
 if(imgs.length&&!P.vision)throw{code:"novision",message:P.name};
 var urls=[];for(var f of imgs)urls.push(await b64(f));
 var ctl=new AbortController,tm=setTimeout(function(){ctl.abort()},P.local?36e4:18e4),o,r,body,url,hd;if(e.signal)e.signal.addEventListener("abort",function(){ctl.abort()});
 if(p==="claude"){url="https://api.anthropic.com/v1/messages";hd={"content-type":"application/json","x-api-key":k,"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"};
  var c=urls.map(function(u){return{type:"image",source:{type:"base64",media_type:(u.match(/^data:([^;]+)/)||[])[1]||"image/jpeg",data:u.split(",")[1]}}});c.push({type:"text",text:txtOf(t)});
  body={model:model(p),max_tokens:16000,messages:[{role:"user",content:c}]}}
 else{url=P.local?k.replace(/\/+$/,"")+"/v1/chat/completions":P.url;hd={"content-type":"application/json"};if(!P.local)hd.Authorization="Bearer "+k;
  if(p==="openrouter"){hd["HTTP-Referer"]=location.origin;hd["X-Title"]="Travel Calculator"}
  var c2=urls.length?[{type:"text",text:txtOf(t)}].concat(urls.map(function(u){return{type:"image_url",image_url:{url:u}}})):txtOf(t);
  body={model:model(p),messages:[{role:"user",content:c2}]};if(P.max)body.max_tokens=P.max}
 try{o=await fetch(url,{method:"POST",headers:hd,body:JSON.stringify(body),signal:ctl.signal});r=await o.json().catch(function(){return{}})}
 catch(x){clearTimeout(tm);throw ctl.signal.aborted?{code:"timeout",message:P.name}:{code:P.local?"local_off":"upstream_error",message:P.name+": "+String(x&&x.message||x)}}
 clearTimeout(tm);
 if(!o.ok){var m=(r.error&&(r.error.message||r.error))||r.message||r.detail||("HTTP "+o.status);m=P.name+": "+(typeof m==="string"?m:JSON.stringify(m));
  if(!again&&P.url&&!P.local&&(o.status===404||/model.{0,80}(does not exist|not found|not exist|decommission|deprecated|no longer|not supported|invalid|unknown)|no such model|model_not_found/i.test(m))){var nm=await autoModel(p,k,body.model);if(nm&&nm!==body.model){st("tc-"+p+"-automodel",nm);return call(p,t,e,!0)}}
  if(o.status===402)throw{code:"payment",message:m};throw o.status===401||o.status===403?{code:"badkey",message:m}:(o.status===429||o.status===529||o.status===503)?{code:"busy",message:m}:{code:"upstream_error",message:m}}
 var out=p==="claude"?(r.content||[]).filter(function(x){return x.type==="text"}).map(function(x){return x.text}).join(""):((((r.choices||[])[0]||{}).message||{}).content||"");
 if(Array.isArray(out))out=out.map(function(x){return x.text||""}).join("");
 out=String(out||"").trim();if(!out)throw{code:"empty_completion",message:P.name};
 return{text:out,truncated:p==="claude"?r.stop_reason==="max_tokens":(((r.choices||[])[0]||{}).finish_reason==="length"),by:P.name}}
/* when a model is removed, ask the AI for its current list and pick a good one */
async function autoModel(p,k,bad){var P=PV[p];try{var u=P.url.replace(/chat\/completions$/,"models"),o=await fetch(u,{headers:{Authorization:"Bearer "+k}}),j=await o.json();var ids=(j.data||j.models||[]).map(function(x){return x.id||x.name}).filter(function(x){return x&&x!==bad&&!/whisper|tts|embed|guard|rerank|audio|image|vision-only|moderation|ocr|transcri|speech|prompt-guard/i.test(x)});
 var pf=P.pref||[];for(var i=0;i<pf.length;i++){var lc=pf[i].toLowerCase();var f=ids.filter(function(x){return x.toLowerCase().indexOf(lc)>=0})[0];if(f)return f}return ids[0]||""}catch(x){return""}}
function pj(t){t=String(t).trim();try{return JSON.parse(t)}catch(x){}var m=t.match(/```(?:json)?\s*([\s\S]*?)```/);if(m)try{return JSON.parse(m[1])}catch(x){}
 var a=Math.min.apply(null,["{","["].map(function(c){var i=t.indexOf(c);return i<0?1e9:i})),b=Math.max(t.lastIndexOf("}"),t.lastIndexOf("]"));if(a<1e9&&b>a)try{return JSON.parse(t.slice(a,b+1))}catch(x){}throw{code:"invalid_json",message:"JSON"}}
function avail(vision){return ORDER.filter(function(p){return has(p)&&(!vision||p==="gemini"||PV[p].vision)})}
function pick(vision){var l=avail(vision),w=g("tc-ai-pick")||"gemini";return l.indexOf(w)>=0?w:(l[0]||"gemini")}
function isPro(){return !window.TC_STANDALONE||window.TC_PRO===true}
/* --- small result cache: the same picture/text is not sent to AI twice --- */
async function hashOf(t,imgs,p){var parts=[p,txtOf(t)];for(var f of imgs){try{var b=new Uint8Array(await f.arrayBuffer());var h=2166136261;for(var i=0;i<b.length;i+=7)h=Math.imul(h^b[i],16777619);parts.push(b.length+":"+(h>>>0))}catch(x){parts.push("?")}}
 var s=parts.join("|"),h2=2166136261,h3=5381;for(var j=0;j<s.length;j++){h2=Math.imul(h2^s.charCodeAt(j),16777619);h3=((h3<<5)+h3+s.charCodeAt(j))|0}return(h2>>>0).toString(36)+(h3>>>0).toString(36)}
function cget(k){try{var c=JSON.parse(g("tc-aicache")||"{}");return c[k]&&c[k].t}catch(x){return null}}
function cput(k,t){if(!t||t.length>60000)return;try{var c=JSON.parse(g("tc-aicache")||"{}");c[k]={t:t,ts:Date.now()};var ks=Object.keys(c).sort(function(a,b){return c[b].ts-c[a].ts});ks.slice(30).forEach(function(x){delete c[x]});st("tc-aicache",JSON.stringify(c))}catch(x){}}
/* --- personal data warning before text goes to an AI --- */
var SENS=/\b\d{5}-?\d{7}-?\d\b|\b[A-Z]{2}\d{7}\b|passport\s*(no|number|#)/i;
var TXT="\n\nIMPORTANT: there is NO picture this time. The user pasted the brochure / voucher as TEXT below. Read every detail from this text instead of an image and answer in exactly the same JSON format as asked above.\n<<<TEXT\n";
var SOFT={exe_only:1,payment:1,busy:1,rate_limited:1,badkey:1,upstream_error:1,timeout:1,empty_completion:1,local_off:1,nokey:1,novision:1,invalid_json:1};
var orig=A.sample;
async function one(p,t,e,asJson){if(p==="gemini"){var r0=await orig(t,Object.assign({},e,{only:"gemini"}));return{r:asJson?pj(r0.text):r0,text:r0.text}}
 var r=await call(p,t,e);return{r:asJson?pj(r.text):r,text:r.text}}
async function run(t,e,asJson){e=e||{};
 if(window.__aiJSON!=null){var j=window.__aiJSON;learn(typeof j==="string"?j:JSON.stringify(j));return asJson?pj(j):{text:typeof j==="string"?j:JSON.stringify(j),by:"paste"}}
 if(window.__aiCapture){window.__aiCaptured=txtOf(t);throw{code:"captured"}}
 if(!isPro())throw{code:"pro"};
 var text=window.__aiText;if(text){if(SENS.test(text)&&!window.__aiSensOk&&!confirm(((window.ZH&&ZH.lang&&ZH.lang())||"ur")==="ur"?"اس ٹیکسٹ میں شناختی کارڈ یا پاسپورٹ نمبر لگ رہے ہیں۔ یہ AI کمپنی کو جائیں گے۔ کیا پھر بھی بھیجنا ہے؟":"This text seems to contain CNIC or passport numbers. They will go to the AI company. Send anyway?"))throw{code:"cancelled"};
  t=txtOf(t)+TXT+text+"\nTEXT>>>";e=Object.assign({},e);delete e.images}
 var imgs=e.images?(e.images instanceof Blob?[e.images]:Array.from(e.images)):[],vis=imgs.length>0;
 var first=e.only&&e.only!=="second"&&e.only!=="gemini"?e.only:pick(vis),list=[first].concat(avail(vis).filter(function(p){return p!==first}));
 if(!has(first)&&first!=="gemini")list=avail(vis);if(!list.length)list=["gemini"];
 var useCache=e.cache!==false,last;
 for(var i=0;i<list.length;i++){var p=list[i],ck=null;
  if(useCache){ck=await hashOf(t,imgs,p);var hit=cget(ck);if(hit){try{return asJson?pj(hit):{text:hit,by:"cache"}}catch(x){}}}
  try{var o=await one(p,t,e,asJson);if(ck)cput(ck,o.text);learn(o.text);if(i>0&&window.__aiNote)window.__aiNote(PV[list[0]]?PV[list[0]].name:"Gemini",p==="gemini"?"Gemini":PV[p].name);return o.r}
  catch(x){last=x;if(!x||!SOFT[x.code]||e.only)throw x}}
 throw last||{code:"nokey"}}
var w=function(t,e){return run(t,e,false)};Object.keys(orig).forEach(function(k){w[k]=orig[k]});w.json=function(t,e){return run(t,e,true)};
A.sample=w;

/* ===== lexicon (offline knowledge of hotels / airlines / cities) ===== */
var BUILT={MAKKAH:["SWISSOTEL MAKKAH","SWISSOTEL AL MAQAM","PULLMAN ZAMZAM MAKKAH","FAIRMONT MAKKAH CLOCK ROYAL TOWER","RAFFLES MAKKAH PALACE","HILTON SUITES MAKKAH","HILTON MAKKAH CONVENTION","HYATT REGENCY MAKKAH","CONRAD MAKKAH","JABAL OMAR MARRIOTT","LE MERIDIEN TOWERS MAKKAH","ANJUM HOTEL","DAR AL EIMAN ROYAL","DAR AL EIMAN GRAND","DAR AL GHUFRAN","AL SAFWAH ROYALE ORCHID","MAKKAH TOWERS","AL MARWA RAYHAAN","MOVENPICK HAJAR TOWER","ELAF KINDA","ELAF AJYAD","DAR AL TAWHID INTERCONTINENTAL","AL KISWAH TOWERS","LE MERIDIEN MAKKAH","EMAAR GRAND","EMAAR ELITE","EMAAR ROYAL","AL SHOHADA","SAJA MAKKAH","VOCO MAKKAH","ROTANA MAKKAH","ARAFAT ZAHBI","KHALIL AL SAFA","BIR BALILA","NADA AL AJYAD","LULUAT AL KHALIL","AL GHAZALI","SNOOD AJYAD","FUNDUQ BILAL","MAKAREM AJYAD","AJYAD MAKAREM","AL EIMAN ROYAL","RAYHAAN BY ROTANA","JOHARAT AL FATEH","WAHA DEYAFA","ZAMZAM TOWER","SAFWAT AL MAQAM","DIYAFA AL BAIT"],
 MADINA:["HALA TAIBAH","PULLMAN ZAMZAM MADINAH","ANWAR AL MADINAH MOVENPICK","DAR AL TAQWA","OBEROI MADINAH","THE OBEROI","LE MERIDIEN MADINAH","DAR AL IMAN INTERCONTINENTAL","SHAZA AL MADINAH","CROWNE PLAZA MADINAH","AL AQEEQ MADINAH","SAJA AL MADINAH","MILLENNIUM AL AQEEQ","TAIBA FRONT","ELAF TAIBA","DALLAH TAIBAH","AL HARAM HOTEL","GOLDEN TULIP AL ZAHABI","RUA AL HIJRAH","FRONTEL AL HARITHIA","LEADER AL MUNA KAREEM","ZOWAR INTERNATIONAL","MANAZIL AL MARJAN","DAR AJYAL","RAGHAT","SAFA TOWER","ABDULLAH FOUZAN","KARAM AL DAHABIYA","DIYAR SAFA","NOZAL FALAH AWALI","ALKARAM ALJADID","ELAF QUBA"]};
var AIRL=[["SAUDIA","SV"],["PIA","PK"],["AIRBLUE","PA"],["AIR BLUE","PA"],["SERENE","ER"],["SERENEAIR","ER"],["AIRSIAL","PF"],["AIR SIAL","PF"],["FLY JINNAH","9P"],["FLYJINNAH","9P"],["FLYNAS","XY"],["FLYADEAL","F3"],["EMIRATES","EK"],["QATAR","QR"],["ETIHAD","EY"],["GULF AIR","GF"],["OMAN AIR","WY"],["SALAMAIR","OV"],["KUWAIT","KU"],["JAZEERA","J9"],["AIR ARABIA","G9"],["FLYDUBAI","FZ"]];
var AIRPORTS={LHE:"LAHORE",KHI:"KARACHI",ISB:"ISLAMABAD",MUX:"MULTAN",LYP:"FAISALABAD",PEW:"PESHAWAR",SKT:"SIALKOT",UET:"QUETTA",JED:"JEDDAH",MED:"MADINAH",DMM:"DAMMAM",RUH:"RIYADH",TIF:"TAIF"};
function nrm(s){return String(s||"").toUpperCase().replace(/\bHOTEL\b|\bFUNDUQ\b/g," ").replace(/\bAL[\s\-]+/g,"AL").replace(/[^A-Z0-9]+/g,"")}
function userLex(){try{return JSON.parse(g("tc-lex")||"[]")}catch(x){return[]}}
function lexAll(){var L=[];Object.keys(BUILT).forEach(function(c){BUILT[c].forEach(function(n){L.push({n:n,c:c})})});
 userLex().forEach(function(x){if(x&&x.n)L.push({n:String(x.n).toUpperCase(),c:x.c||""})});
 try{var R=JSON.parse(g("hhRates")||"null");if(R&&R.rows)R.rows.forEach(function(r){if(r&&r.name)L.push({n:String(r.name).toUpperCase(),c:r.city||""})})}catch(x){}
 return L}
function cityOf(name){var k=nrm(name);if(k.length<3)return"";var L=lexAll(),best="";for(var i=0;i<L.length;i++){var m=nrm(L[i].n);if(m.length<4)continue;if(k===m||k.indexOf(m)>=0||m.indexOf(k)>=0){best=L[i].c;if(k===m)break}}return best}
function learn(t){try{var d=typeof t==="string"?pj(t):t,add=[];
 if(d&&Array.isArray(d.hotels))d.hotels.forEach(function(h){if(h&&h.name&&(h.city==="MAKKAH"||h.city==="MADINA"))add.push({n:String(h.name).toUpperCase().trim(),c:h.city})});
 if(d&&Array.isArray(d.packages))d.packages.forEach(function(p){if(p&&p.makkahHotel)add.push({n:String(p.makkahHotel).toUpperCase().trim(),c:"MAKKAH"});if(p&&p.madinahHotel)add.push({n:String(p.madinahHotel).toUpperCase().trim(),c:"MADINA"})});
 if(!add.length)return;var U=userLex(),seen={};U.forEach(function(x){seen[nrm(x.n)]=1});lexAll().forEach(function(x){seen[nrm(x.n)]=1});
 add.forEach(function(x){var k=nrm(x.n);if(k.length>=4&&!seen[k]){U.push(x);seen[k]=1}});st("tc-lex",JSON.stringify(U.slice(-1500)))}catch(x){}}

/* ===== offline text readers (no AI) ===== */
var MON={JAN:"JAN",FEB:"FEB",MAR:"MAR",APR:"APR",MAY:"MAY",JUN:"JUN",JUL:"JUL",AUG:"AUG",SEP:"SEP",SEPT:"SEP",OCT:"OCT",NOV:"NOV",DEC:"DEC",JANUARY:"JAN",FEBRUARY:"FEB",MARCH:"MAR",APRIL:"APR",JUNE:"JUN",JULY:"JUL",AUGUST:"AUG",SEPTEMBER:"SEP",OCTOBER:"OCT",NOVEMBER:"NOV",DECEMBER:"DEC"};
var MNUM=["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
var DPART="(\\d{1,2})(?:st|nd|rd|th)?[\\s\\-\\/\\.]*(JANUARY|FEBRUARY|MARCH|APRIL|JUNE|JULY|AUGUST|SEPTEMBER|OCTOBER|NOVEMBER|DECEMBER|JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEPT|SEP|OCT|NOV|DEC|\\d{1,2})(?:[\\s\\-\\/\\.,']*(20\\d\\d|\\d\\d)(?!\\d))?";
var RANGE=new RegExp(DPART+"\\s*(?:TO|TILL|UNTIL|UPTO|UP TO|SE|-|–|—|~|>)\\s*"+DPART,"i");
function dfmt(d,m,y){d=+d;if(!d||d>31)return"";var mm=/^\d+$/.test(m)?MNUM[+m-1]:MON[String(m).toUpperCase()];if(!mm)return"";var s=(d<10?"0":"")+d+" "+mm;if(y){y=String(y);if(y.length===2)y="20"+y;s+=" "+y}return s}
function ranges(t){var out=[],re=new RegExp(RANGE.source,"ig"),m;while((m=re.exec(t))){var a=dfmt(m[1],m[2],m[3]),b=dfmt(m[4],m[5],m[6]);if(a&&b){if(!m[3]&&m[6]&&a.length===6)a+=" "+(m[6].length===2?"20"+m[6]:m[6]);out.push([a,b])}}return out}
function clean(l){return String(l).replace(/(?<!\d)\*/g," ").replace(/[_~`•●▪►✅✔☑️⭐🌟🕋🕌✈️🏨📞📌🔥🎉💥➡️]/g," ").replace(/ /g," ").replace(/[ \t]+/g," ").trim()}
function money(s){s=String(s).replace(/,/g,"").trim();var m=s.match(/^(\d+(?:\.\d+)?)\s*(K|K\b|THOUSAND)?$/i);if(!m)return null;var n=parseFloat(m[1]);if(m[2])n*=1000;return Math.round(n)}
var COL=[["sharing",/^(SHARING|SHARE|SHR|SH|SHRG|5\s*BED|6\s*BED|5BED|6BED|QUINT)$/],["quad",/^(QUAD|QUARD|QD|Q|4\s*BED|4BED|4\s*BEDS)$/],["triple",/^(TRIPLE|TRIPPLE|TPL|TRP|TRPL|T|3\s*BED|3BED|3\s*BEDS)$/],["double",/^(DOUBLE|DBL|DBLE|D|2\s*BED|2BED|2\s*BEDS)$/],["room",/^(ROOM|FULL ROOM|ROOM RATE|RM)$/]];
var LAB=/(SHARING|SHARE|SHRG|SHR|SH|5\s*BEDS?|6\s*BEDS?|QUINT|QUARD|QUAD|QD|4\s*BEDS?|TRIPPLE|TRIPLE|TRPL|TPL|TRP|3\s*BEDS?|DOUBLE|DBLE|DBL|2\s*BEDS?|FULL ROOM|ROOM RATE|ROOM|RM|Q|T|D)\s*[:=\-–@]?\s*(?:RS\.?|PKR|SAR)?\s*(\d[\d,]*(?:\.\d+)?\s*K?)\b/gi;
function colOf(w){w=String(w).toUpperCase().replace(/\s+/g," ").trim();for(var i=0;i<COL.length;i++)if(COL[i][1].test(w))return COL[i][0];return""}
function labeled(line){var r={},m,re=new RegExp(LAB.source,"gi"),hit=0;while((m=re.exec(line))){var c=colOf(m[1]),v=money(m[2]);if(c&&v!==null&&!(c in r)){r[c]=String(v);hit++}}return hit?r:null}
function isCity(l,re){var t=l.toUpperCase().replace(/[^A-Z؀-ۿ ]/g," ").replace(/\s+/g," ").trim();return re.test(t)&&t.split(" ").length<=4}
var MK=/(MAKK?AH|MECCA|MAKKA|MAKKAH MUKARRAMAH|مکہ|مكة)/,MD=/(MADIN+AH?|MEDINA|MADINAH|MADINA MUNAWWARAH|مدینہ|المدينة)/;
function distOf(l){var m=l.match(/(\d[\d.,]*\s*(?:-\s*\d[\d.,]*\s*)?(?:M|MTR|MTRS|METER|METERS|METRE|KM)\b)/i);if(m)return m[1].toUpperCase().replace(/\s+/g,"");if(/SHUTTLE|SHUTL/i.test(l))return"SHUTTLE SERVICE";return""}
function catOf(l){var m=l.match(/([3-5])\s*-?\s*(?:\*|STAR|STARS)/i);if(m)return m[1]+" STAR";var s=(l.match(/★/g)||[]).length;if(s>=3&&s<=5)return s+" STAR";if(/ECONOMY|\bECO\b/i.test(l))return"ECONOMY";return""}
function stripTokens(l){return l.replace(new RegExp(RANGE.source,"ig")," ").replace(/(\d[\d.,]*\s*(?:-\s*\d[\d.,]*\s*)?(?:M|MTR|MTRS|METER|METERS|METRE|KM)\b)/ig," ").replace(/[3-5]\s*(?:\*|STARS?)/ig," ").replace(/★/g," ")}
function nameOf(l){var s=stripTokens(l).replace(/\(.*?\)/g," ").replace(/\b(SHUTTLE(\s*SERVICE)?|ON\s*D[EI]M[AE]ND|ON\s*REQUEST|RATE\s*CHANGED|NEW\s*ADDITION)\b/ig," ");var cut=s.search(/(\b(SHARING|SHARE|SHR|SH|QUAD|QD|TRIPLE|TPL|DOUBLE|DBL|ROOM|RATE|RATES|SAR|PKR|RS)\b|\d{2,}|\d\s*[,.]?\s*\d|\d\s*(M|MTR|KM)\b)/i);if(cut>=0)s=s.slice(0,cut);
 s=s.replace(/^(HOTEL|NAME|MAKK?AH|MADIN+AH?|MEDINA)\s*[:\-]\s*/i,"").replace(/[|:;,\-–=\/]+/g," ").replace(/\s+/g," ").trim();
 if(!/[A-Za-z]{3}/.test(s))return"";if(/^(SHUTTLE|SERVICE|DISTANCE|VALID|VALIDITY|RATES?|NOTE|TERMS|CHECK|CHECKIN|CHECKOUT|HOTELS?|MAKKAH HOTELS?|MADINA HOTELS?|SAR|PKR|PER|NIGHT|NIGHTS|ROOM|ROOMS|CATEGORY|ON DEMAND|TRANSPORT|VISA|ZIYARAT)\b/i.test(s))return"";
 if(s.length>48)return"";return s.toUpperCase()}
var LOCS=["IBRAHIM KHALIL","IBRAHIM KHALEEL","TASHEER STREET","TAISEER STREET","NEAR TUNNEL","TUNNEL","SALAM GATE","BAB AS SALAM","BAB SALAM","TOP TEN","BAQI GATE","BAQEE GATE","BAQI","AJYAD","AJYAD STREET","MISFALAH","MISFALA","AZIZIYA","AZIZIA","JABAL OMAR","KUDAI","KUDAY","MARKAZIA","MARKAZIYA","CENTRAL AREA","KING FAHD GATE","KING ABDULAZIZ GATE","BABUL MALIK","BAB MALIK FAHAD","QURBAN ROAD","QURBAN","QUBA ROAD","QUBA","BILAL MASJID","MASJID BILAL","SULTANA","SULTANA ROAD","SHAHRA","SHUHADA","HARAM","HARAM VIEW","CLOCK TOWER","OPPOSITE ALBAIK","ABRAJ AL BAIT","JIYAD","SHIB AMIR","NUZHA","AWALI","RUSAIFA","OMAR BIN KHATTAB","ANBARIYA","ANBARIYAH"];
var SDATE=new RegExp("(\\d{1,2})(?:ST|ND|RD|TH)?[\\s\\-\\/\\.]*(JANUARY|FEBRUARY|MARCH|APRIL|JUNE|JULY|AUGUST|SEPTEMBER|OCTOBER|NOVEMBER|DECEMBER|JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEPT|SEP|OCT|NOV|DEC)(?:[\\s\\-\\/\\.,']*(20\\d\\d|\\d\\d)(?!\\d))?","ig");
var NUMDATE=/\b(\d{1,2})[\/\-.](\d{1,2})[\/\-.](20\d\d|\d\d)\b/g;
var NOISE=/(W\s*\.?\s*E\s*\.?\s*F\b|RATES?\s+IN\s+(SAR|PKR)|BOOK\s*NOW|BEST\s+LOCATION|COMFORTABLE|EASY\s+ACCESS|AFFORDABLE|TRAVEL\s+GROUP|TOURS?\s+NETWORK|NETWORK\s+IN|HOTEL\s*NAME|\bDURATION\b|\bDIST\b|TERMS|CONDITION|CONTACT|WHATSAPP|PHONE|MOBILE|EMAIL|E-MAIL|WWW\.|HTTP|@|LARGEST)/i;
function datesIn(U){var out=[],m,re=new RegExp(SDATE.source,"ig");while((m=re.exec(U))){var d=dfmt(m[1],m[2],m[3]);if(d)out.push(d)}re=new RegExp(NUMDATE.source,"g");while((m=re.exec(U))){var d2=dfmt(m[1],m[2],m[3]);if(d2)out.push(d2)}return out}
function noDates(U){return U.replace(new RegExp(SDATE.source,"ig")," ").replace(new RegExp(NUMDATE.source,"g")," ")}
function locOf(U){var best="";LOCS.forEach(function(l){if(l.length>best.length&&new RegExp("\\b"+l.replace(/ /g,"\\s+")+"\\b").test(U))best=l});return best}
function readRates(text){var lines=String(text).split(/\r?\n/).map(clean).filter(Boolean),city="",order=null,out=[],cin="",cout="",season="",orphans=[],barrier=false;
 var all=ranges(String(text).toUpperCase());if(all.length){cin=all[0][0];cout=all[0][1]}
 var wef=String(text).toUpperCase().match(/W\s*\.?\s*E\s*\.?\s*F\.?\s*(.{0,30}?)\s*(?:\||,|AND)?\s*(?:CHECK\s*-?\s*OUT\s*(?:TILL|UNTIL|UPTO)?|TILL|UNTIL|TO)\s*(.{0,20})/);
 if(wef){var a=datesIn(wef[1]),b=datesIn(wef[2]);if(a[0])cin=a[0];if(b[0])cout=b[0]}
 var ss=String(text).match(/(\d)\s*(?:ST|ND|RD|TH)?\s*ASHRA|LAST\s*10\s*DAYS|HAJJ\s*SEASON/i);if(ss)season=ss[0].toUpperCase();
 function last(){return out[out.length-1]}
 function mk(base,o){return Object.assign({city:"",checkin:"",checkout:"",name:"",location:"",category:"",distance:"",sharing:"",quad:"",triple:"",double:"",room:"",onDemand:false,periods:[]},base||{},o||{})}
 lines.forEach(function(l){var U=l.toUpperCase();
  var hasRate=/\d{2,}/.test(noDates(U).replace(/\d[\d.,]*\s*(M|MTR|MTRS|METER|METERS|METRE|KM)\b/ig,""));
  function setCity(c){city=c;var L=last();if(L&&!(L.sharing||L.quad||L.triple||L.double||L.room||L.onDemand))out.pop();orphans=[];barrier=true}
  if(/(MAKK?AH|MECCA|MAKKA)\b/.test(U)&&!/(MADIN|MEDINA)/.test(U)&&(/HOTEL/.test(U)||isCity(l,MK))&&!hasRate){setCity("MAKKAH");return}
  if(/(MADIN+AH?|MEDINA)\b/.test(U)&&!/(MAKK?AH|MECCA)/.test(U)&&(/HOTEL/.test(U)||isCity(l,MD))&&!hasRate){setCity("MADINA");return}
  if(isCity(l,MK)){setCity("MAKKAH");return}if(isCity(l,MD)){setCity("MADINA");return}
  var words=U.split(/[\s|,\/\-]+/),cols=[];words.forEach(function(w,i){var c=colOf(w)||(i+1<words.length?colOf(w+" "+words[i+1]):"");if(c&&cols.indexOf(c)<0)cols.push(c)});
  if(cols.length>=2&&!hasRate){order=cols;return}
  var ds=datesIn(U),od=/ON\s*D[EI]M[AE]ND|ON\s*REQUEST|ON\s*BOOKING/i.test(U);
  if(NOISE.test(U)&&!(hasRate&&!/W\s*\.?\s*E\s*\.?\s*F/.test(U)))return;
  /* a line with only one date (second line of a two-line date cell) */
  var rest=noDates(U).replace(/[^A-Z0-9]/g,"");
  if(ds.length===1&&!rest){var L=last();if(L&&L.checkin&&!L.checkout)L.checkout=ds[0];else if(L&&!L.checkin)L.checkin=ds[0];return}
  var loc=locOf(U),body=noDates(U);
  if(loc){var nl=nrm(loc),full=nrm(body);if(lexAll().some(function(e){var k=nrm(e.n);return k.length>nl.length&&k.indexOf(nl)>=0&&full.indexOf(k)>=0}))loc=""}
  if(loc)body=body.replace(new RegExp("\\b"+loc.replace(/ /g,"\\s+")+"\\b"),"  ");
  body=body.replace(/^\s*\d{1,2}\s*[.)\-:]?\s+(?=\D)/,"").replace(/\bON\s*BOOKING(\s*ONLY)?\b|\bON\s*D[EI]M[AE]ND\b|\bON\s*REQUEST\b/g," ");
  var dist=distOf(body),cat=catOf(body.replace(/([3-5])\s*-\s*STAR/,"$1 STAR"));
  var cl=stripTokens(body.replace(/([3-5])\s*-\s*STARS?/g," ")).replace(/\bSHUTTLE(\s*SERVICE)?\b/g," ");
  var lab=labeled(cl),r={};
  if(lab)r=lab;else{var toks=(cl.match(/\bN\s*\/?\s*A\b|\d[\d,]*(?:\.\d+)?\s*K?\b/g)||[]).map(function(t){return/N/.test(t)?"N/A":money(t)}).filter(function(v){return v==="N/A"||(v!==null&&v>=10&&!(v>=2000&&v<=2099))});
   if(toks.length&&toks.some(function(v){return v!=="N/A"})){var o=order||(toks.length>=5?["sharing","quad","triple","double","room"]:toks.length===4?["sharing","quad","triple","double"]:toks.length===3?["quad","triple","double"]:toks.length===2?["triple","double"]:["sharing"]);
    if(toks.length<o.length&&od)o=o.slice(0,toks.length);toks.slice(0,o.length).forEach(function(v,i){r[o[i]]=String(v)})}}
  var nm=nameOf(cl.replace(/\bN\s*\/?\s*A\b/g," "));if(nm&&/^(MAKK?AH|MADIN+AH?|MEDINA|HOTELS?)$/.test(nm))nm="";
  var any=Object.keys(r).length>0;
  var per={checkin:ds[0]||"",checkout:ds[1]||""};
  if(nm&&!any&&!loc&&!od&&!dist&&(orphans.length||barrier)){var c0=city||cityOf(nm);
   if(orphans.length){orphans.forEach(function(o){o.name=nm;o.city=c0});var Lx=last();if(ds[0]&&Lx&&!Lx.checkout)Lx.checkout=ds[0];orphans=[];barrier=false;return}
   if(barrier&&last()&&last()._nameless){var b2=out.filter(function(o){return o._nameless});b2.forEach(function(o){o.name=nm;o.city=c0;delete o._nameless});var Ly=last();if(ds[0]&&Ly&&!Ly.checkout)Ly.checkout=ds[0];barrier=false;return}}
  if(nm){var c=city||cityOf(nm);var L0=last();barrier=false;
   if(L0&&L0.name===nm&&(any||ds.length)){out.push(mk(L0,Object.assign({sharing:"",quad:"",triple:"",double:"",room:"",onDemand:od&&!any},per,r)));return}
   var h=mk({city:c,name:nm,location:loc?loc:"",category:cat,distance:dist,onDemand:od&&!any},Object.assign(per,r));
   /* rows above without a name that share this hotel's location belong to it (merged name cell) */
   if(orphans.length){var mine=orphans.filter(function(o){return o.location&&o.location===h.location});mine.forEach(function(o){var k=out.indexOf(o);if(k>=0)out.splice(k,1);o.name=h.name;o.city=h.city;if(!o.category)o.category=h.category;if(!o.distance)o.distance=h.distance});out=out.concat(mine)}
   orphans=[];out.push(h);return}
  var L=last();
  if(barrier&&(any||od)){var nr=mk({city:city,_nameless:true,location:loc,distance:dist,category:cat,onDemand:od&&!any},Object.assign(per,r));out.push(nr);return}
  if(!L)return;
  if(any||ds.length){
   if(!any&&!L.checkout&&ds.length===1){L.checkout=ds[0];return}
   var pr=mk(L,Object.assign({sharing:"",quad:"",triple:"",double:"",room:"",onDemand:od&&!any,location:loc||L.location,distance:dist||L.distance,category:cat||L.category},per,r));
   if(!(L.sharing||L.quad||L.triple||L.double||L.room||L.onDemand)&&!L.checkin){Object.keys(r).forEach(function(k){L[k]=r[k]});if(per.checkin){L.checkin=per.checkin;L.checkout=per.checkout}if(loc&&!L.location)L.location=loc;return}
   if((loc&&L.location&&loc!==L.location)||(dist&&L.distance&&dist!==L.distance)||L._nameless){pr.name=L._nameless?"":pr.name;if(L._nameless)pr._nameless=true;orphans.push(pr)}else if(orphans.length&&orphans.indexOf(L)>=0)orphans.push(pr);out.push(pr);return}
  if(od)L.onDemand=true;if(!L.distance)L.distance=dist;if(!L.category)L.category=cat;if(loc&&!L.location)L.location=loc});
 out=out.filter(function(h){return h.name&&(h.onDemand||h.sharing||h.quad||h.triple||h.double||h.room)});out.forEach(function(h){delete h._nameless});
 out.forEach(function(h){if(h.onDemand&&!(h.sharing||h.quad||h.triple||h.double||h.room)){h.sharing=h.quad=h.triple=h.double=h.room=""}if(!h.city)h.city=cityOf(h.name)||"";["sharing","quad","triple","double","room"].forEach(function(k){if(h[k]==="N/A"&&!h.onDemand)h[k]="N/A"})});
 return{wholesaler:"",season:season,checkin:cin,checkout:cout,currency:/\b(PKR|RS\.?|RUPEES?)\b/i.test(text)&&!/RATES?\s+IN\s+SAR/i.test(text)?"PKR":"SAR",hotels:out}}
function readBrochure(text){var T=String(text),U=T.toUpperCase(),lines=T.split(/\r?\n/).map(clean);
 var d={days:"",airport:"",airline:"",dates:[],route:"",nights:"",baggage:[],packages:[],infant:null,childWithoutBed:null,childWithBed:"",ziyaratMakkah:false,ziyaratMadinah:false};
 var m=U.match(/(\d{1,2})\s*DAYS?\b/);if(m)d.days=m[1]+" DAYS";
 var rt=U.match(/\b([A-Z]{3})\s*[-–—\/>]+\s*([A-Z]{3})(?:\s*[-–—\/>]+\s*([A-Z]{3}))?/);if(rt&&(AIRPORTS[rt[1]]||AIRPORTS[rt[2]])){d.route=[rt[1],rt[2],rt[3]].filter(Boolean).join(" - ");if(AIRPORTS[rt[1]]&&!/JED|MED/.test(rt[1]))d.airport=AIRPORTS[rt[1]]}
 if(!d.airport)["LAHORE","KARACHI","ISLAMABAD","MULTAN","FAISALABAD","PESHAWAR","SIALKOT","QUETTA"].some(function(c){if(U.indexOf(c)>=0){d.airport=c;return true}});
 AIRL.some(function(a){if(new RegExp("\\b"+a[0]+"\\b").test(U)||new RegExp("\\b"+a[1]+"\\s?\\d{2,4}\\b").test(U)){d.airline=a[0];return true}});
 d.dates=ranges(U).map(function(r){return r[0].slice(0,6)+" - "+r[1].slice(0,6)}).filter(function(x,i,a){return a.indexOf(x)===i});
 var nn=U.match(/(\d{1,2}\s*\+\s*\d{1,2}(?:\s*\+\s*\d{1,2})?)\s*N(?:IGHTS?|TS)?\b/);if(nn)d.nights=nn[1].replace(/\s+/g,"")+" NIGHTS";
 else{var a=U.match(/MAKK?AH[^\n\d]{0,30}(\d{1,2})\s*N/),b=U.match(/MADIN+AH?[^\n\d]{0,30}(\d{1,2})\s*N/);if(a&&b)d.nights=a[1]+"+"+b[1]+" NIGHTS";else{var t=U.match(/(\d{1,2})\s*NIGHTS?/);if(t)d.nights=t[1]+" NIGHTS"}}
 var bg=U.match(/(\d{2})\s*KG\s*[+\/&,]\s*(\d{1,2})\s*KG/)||U.match(/(\d{2})\s*\+\s*(\d{1,2})\s*KG/);if(bg)d.baggage=[bg[1]+"KG / "+bg[2]+"KG"];else{var b1=U.match(/(\d{2})\s*KG/);if(b1)d.baggage=[b1[1]+"KG"]}
 function amt(re){var x=U.match(re);return x?money(x[1]):null}
 d.infant=amt(/INFANT[^\d\n]{0,25}(\d[\d,]*\s*K?)/);d.childWithoutBed=amt(/(?:CHILD|CHD)[^\n\d]{0,12}(?:W\/?O|WITHOUT|NO)\s*BED[^\d\n]{0,15}(\d[\d,]*\s*K?)/);
 var cb=U.match(/(?:CHILD|CHD)[^\n\d]{0,12}(?:WITH|W\/)\s*BED[^\n]{0,20}?(SAME AS ADULT|\d[\d,]*\s*K?)/);if(cb)d.childWithBed=/SAME/.test(cb[1])?"SAME AS ADULT":String(money(cb[1])||"");
 d.ziyaratMakkah=/ZIA?YARAT[^\n]{0,30}MAKK?AH|MAKK?AH[^\n]{0,30}ZIA?YARAT/.test(U);d.ziyaratMadinah=/ZIA?YARAT[^\n]{0,30}MADIN|MADIN[^\n]{0,30}ZIA?YARAT/.test(U);
 if(/ZIA?YARAT/.test(U)&&!d.ziyaratMakkah&&!d.ziyaratMadinah&&!/NO\s*ZIA?YARAT|WITHOUT\s*ZIA?YARAT/.test(U)){d.ziyaratMakkah=d.ziyaratMadinah=true}
 /* packages: blocks split by "PACKAGE n" / "OPTION n" or blank lines */
 var blocks=[],cur=[];lines.forEach(function(l){if(/^(PACKAGE|PKG|OPTION|PLAN)\s*#?\s*\d+/i.test(l)||(!l&&cur.length)){if(cur.length)blocks.push(cur);cur=l?[l]:[];return}if(l)cur.push(l)});if(cur.length)blocks.push(cur);
 function hotelIn(bl,re){for(var i=0;i<bl.length;i++){var l=bl[i],u=l.toUpperCase();if(re.test(u)){var after=l.replace(/^.*?(MAKK?AH|MECCA|MADIN+AH?|MEDINA)\s*(HOTEL)?\s*[:\-–=]*\s*/i,"");var nm=nameOf(after.replace(/\(.*?\)/g," "))||(bl[i+1]&&!/(MAKK?AH|MADIN)/i.test(bl[i+1])?nameOf(bl[i+1]):"");if(nm)return{n:nm,d:distOf(l)||distOf(bl[i+1]||"")||distOf(bl[i+2]||"")||(i>0?distOf(bl[i-1]):""),src:i}}}
  return null}
 function byLex(bl,c){for(var i=0;i<bl.length;i++){var nm=nameOf(bl[i]);if(nm&&cityOf(nm)===c)return{n:nm,d:distOf(bl[i])}}return null}
 function ratesIn(bl){var r={},any=0;bl.forEach(function(l){var x=labeled(l.toUpperCase());if(x)Object.keys(x).forEach(function(k){if(!r[k]&&+x[k]>=1000){r[k]=x[k];any++}})});
  if(!any){bl.forEach(function(l){var u=l.toUpperCase();if(/PER\s*PERSON|PP\b|PACKAGE\s*PRICE|PRICE|RATE/.test(u)){var n=(u.match(/\d[\d,]{3,}\s*K?|\d{2,3}\s*K\b/g)||[]).map(money).filter(function(v){return v>=10000});if(n[0]&&!r.sharing){r.sharing=String(n[0]);any++}}})}
  return any?r:null}
 blocks.forEach(function(bl){var mk=hotelIn(bl,/MAKK?AH|MECCA/)||byLex(bl,"MAKKAH"),md=hotelIn(bl,/MADIN+AH?|MEDINA/)||byLex(bl,"MADINA"),r=ratesIn(bl);
  if(!mk&&!md&&!r)return;
  var p={makkahHotel:mk?mk.n:"",makkahDistance:mk&&mk.d?"("+mk.d+")":"",madinahHotel:md?md.n:"",madinahDistance:md&&md.d?"("+md.d+")":"",rates:{sharing:null,quad:null,triple:null,double:null},nights:"",dates:[],ziyarat:null};
  if(r)["sharing","quad","triple","double"].forEach(function(k){if(r[k])p.rates[k]=+r[k]});
  var pd=ranges(bl.join("\n").toUpperCase()).map(function(x){return x[0].slice(0,6)+" - "+x[1].slice(0,6)});if(pd.length&&blocks.length>1&&pd.join()!==d.dates.join())p.dates=pd;
  if(!r&&d.packages.length){var lp=d.packages[d.packages.length-1];if(!lp.madinahHotel&&p.madinahHotel){lp.madinahHotel=p.madinahHotel;lp.madinahDistance=p.madinahDistance;return}}
  if(r&&d.packages.length){var lq=d.packages[d.packages.length-1];if(!p.makkahHotel&&!p.madinahHotel&&lq.rates.sharing==null&&lq.rates.quad==null&&lq.rates.triple==null&&lq.rates.double==null){lq.rates=p.rates;return}}
  d.packages.push(p)});
 d.packages=d.packages.filter(function(p){return p.makkahHotel||p.madinahHotel||p.rates.sharing||p.rates.quad||p.rates.triple||p.rates.double});
 return d}
function goodRates(j){return j&&j.hotels&&j.hotels.length>0}
function goodBro(j){return j&&j.packages&&j.packages.some(function(p){return(p.makkahHotel||p.madinahHotel)&&(p.rates.sharing||p.rates.quad||p.rates.triple||p.rates.double)})}

/* ===== OCR (picture -> text) without AI: Tesseract, loaded once, then kept for offline use ===== */
var TS="https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js",tw=null;
function loadTs(){return window.Tesseract?Promise.resolve():new Promise(function(r,j){var s=document.createElement("script");s.src=TS;s.onload=r;s.onerror=function(){j({code:"ocr_load"})};document.head.appendChild(s)})}
function bigger(b){return new Promise(function(res){try{var u=URL.createObjectURL(b),im=new Image;im.onload=function(){var w=im.naturalWidth,h=im.naturalHeight,k=w<2200?Math.min(2.5,2200/w):1;if(k<=1.05){URL.revokeObjectURL(u);res(b);return}var c=document.createElement("canvas");c.width=Math.round(w*k);c.height=Math.round(h*k);var x=c.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(function(o){res(o||b)},"image/png")};im.onerror=function(){res(b)};im.src=u}catch(e){res(b)}})}
async function ocr(blobs,onp){await loadTs();if(!tw){tw=await window.Tesseract.createWorker("eng",1,{logger:function(m){if(onp&&m&&m.status)onp(m.status,m.progress)}});try{await tw.setParameters({tessedit_pageseg_mode:"6",preserve_interword_spaces:"1"})}catch(x){}}
 var out=[];for(var b of blobs){var r=await tw.recognize(await bigger(b));out.push(r.data.text||"")}return out.join("\n\n")}

fixKeys();
A.ext={okHere:okHere,isExe:ISEXE,fixKeys:fixKeys,PV:PV,ORDER:ORDER,key:key,has:has,setKey:function(p,v){st("tc-"+p+"-key",v)},model:function(p){return g("tc-"+p+"-model")},setModel:function(p,v){st("tc-"+p+"-model",v)},
 test:function(p){return p==="gemini"?orig("Reply with the single word: OK",{only:"gemini"}):call(p,"Reply with the single word: OK")},avail:avail,pick:pick,setPick:function(v){st("tc-ai-pick",v)},isPro:isPro,
 readRates:readRates,readBrochure:readBrochure,goodRates:goodRates,goodBro:goodBro,ocr:ocr,lex:{user:userLex,set:function(a){st("tc-lex",JSON.stringify(a||[]))},all:lexAll,cityOf:cityOf,learn:learn},
 clearCache:function(){st("tc-aicache","")}};
A.svc=function(){return false};
})();

/* ===== page helpers: AI picker, "read from text / picture without AI" box, Pro locks ===== */
;(function(){
var PRO_TABS=["h","acc","find","lib"];
function LG(){var l="";try{l=localStorage.getItem("hh-ui-lang")||""}catch(x){}if(!/^(ur|en|ar)$/.test(l)){try{l=(window.ZH&&ZH.lang&&ZH.lang())||"ur"}catch(x){l="ur"}}return l}
function T(u,e,a){var l=LG();return l==="en"?e:l==="ar"?(a||e):u}
function NM(p){var X=window.APP_AI&&window.APP_AI.ext;return p==="gemini"?"Gemini":p==="ollama"?T("میرا اپنا AI (لیپ ٹاپ)","My own AI (laptop)","ذكائي المحلي"):(X&&X.PV[p]?X.PV[p].name:p)}
function $(i){return document.getElementById(i)}
function blankFile(){return new Promise(function(r){var c=document.createElement("canvas");c.width=c.height=8;var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,8,8);c.toBlob(function(b){r(new File([b],"text.jpg",{type:"image/jpeg"}))},"image/jpeg",.8)})}
function css(){if($("tcProCss"))return;var s=document.createElement("style");s.id="tcProCss";s.textContent=
 ".tcPick{min-height:38px;border-radius:10px;border:1px solid #d6b45b;padding:0 8px;margin-inline-start:8px;width:auto;font:600 13px Inter,sans-serif}"+
 ".tcTxt{margin-top:12px;padding:12px;border:1px dashed #c9a23f;border-radius:12px;background:#fffdf6}.tcTxt textarea{width:100%;min-height:110px;border-radius:10px;border:1px solid #ddd;padding:8px;font:14px/1.6 inherit;box-sizing:border-box}"+
 ".tcTxt .row{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;align-items:center}.tcTxt .m{font-size:13px;margin-top:6px}.tcTxt summary{cursor:pointer;font-weight:700;color:#173F86}"+
 ".tcPB{display:none;margin-inline-start:auto;font:700 10px/1 Inter,sans-serif;padding:4px 6px;border-radius:6px;background:#C9A23F;color:#0B2A5B;font-style:normal}html.tcfree .tcPB{display:inline-block}"+
 PRO_TABS.map(function(t){return "html.tcfree #t-"+t+">:not(.tcLock)"}).join(",")+"{display:none!important}.tcLock{display:none}html.tcfree .tcLock{display:block}"+
 ".tcLock{max-width:520px;margin:30px auto;padding:26px;text-align:center;background:#fff;border:2px solid #C9A23F;border-radius:16px;box-shadow:0 8px 28px rgba(11,42,91,.12)}.tcLock h3{color:#0B2A5B;margin:0 0 8px}.tcLock button{margin:6px}"+
 ".tcToast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:9000;background:#0B2A5B;color:#fff;border:2px solid #C9A23F;border-radius:14px;padding:12px 16px;display:flex;gap:12px;align-items:center;box-shadow:0 10px 30px rgba(0,0,0,.25);font:600 14px/1.6 inherit;max-width:92vw}.tcToast button{background:#C9A23F;color:#0B2A5B;border:0;border-radius:10px;padding:8px 14px;font-weight:700;cursor:pointer}.tcToast .x{background:transparent;color:#fff;padding:4px 8px}"+".tcHelp{position:fixed;bottom:18px;inset-inline-start:18px;z-index:6500;width:52px;height:52px;border-radius:50%;background:#25D366;color:#fff;border:3px solid #fff;box-shadow:0 6px 18px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;cursor:pointer;text-decoration:none}.tcHelp svg{width:28px;height:28px;fill:#fff}@media print{.tcHelp,.tcToast{display:none!important}}"+".tcOb{position:fixed;inset:0;z-index:8000;background:rgba(11,27,53,.6);display:flex;align-items:center;justify-content:center;padding:16px}.tcOb .bx{background:#fff;border-radius:18px;max-width:520px;width:100%;padding:24px;border:2px solid #C9A23F;box-shadow:0 20px 50px rgba(0,0,0,.3)}.tcOb h2{color:#0B2A5B;margin:0 0 10px}.tcOb p,.tcOb li{line-height:1.9}.tcOb .dots{display:flex;gap:6px;justify-content:center;margin:12px 0}.tcOb .dots i{width:9px;height:9px;border-radius:50%;background:#ddd}.tcOb .dots i.on{background:#C9A23F}.tcOb .nav{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}"+".tcLockPage{position:fixed;inset:0;z-index:7000;background:rgba(11,27,53,.55);display:none;align-items:center;justify-content:center;padding:16px}html.tcfree .tcLockPage{display:flex}.tcLockPage .tcLock{display:block;margin:0}";
 document.head.appendChild(s)}
function lockBox(back){var d=document.createElement("div");d.className="tcLock";d.setAttribute("translate","no");
 d.innerHTML='<h3>'+T('⭐ یہ پرو فیچر ہے','⭐ This is a Pro feature','⭐ هذه ميزة احترافية')+'</h3><p>'+T('AI اور آف لائن پڑھائی، ریٹ کارڈ، پیکج بروشر، ہوٹل لسٹ، کلائنٹ حساب اور منافع و نقصان پرو ورژن (سالانہ) میں ہیں۔ کوٹیشن، واؤچر، رسید اور CRM مفت ہیں۔','AI and offline reading, Rate Card, Package Brochure, hotel list, client accounts and Profit & Loss are in the yearly Pro version. Quotations, vouchers, receipts and CRM are free.','القراءة بالذكاء الاصطناعي، بطاقة الأسعار، بروشور الباقات، قائمة الفنادق، حسابات العملاء والأرباح ضمن النسخة الاحترافية السنوية. عروض الأسعار والقسائم والإيصالات وCRM مجانية.')+'</p><button type="button" class="tcBuy">'+T('پرو ورژن لیں','Get Pro','احصل على النسخة الاحترافية')+'</button>'+(window.TC_TRIAL&&!TC_TRIAL.used()?'<button type="button" class="alt tcTry">'+T('⭐ 7 دن مفت آزمائیں','⭐ Try free for 7 days','⭐ جرّب مجانًا 7 أيام')+'</button>':'')+(back?'<button type="button" class="alt tcBack">'+T('واپس','Back','رجوع')+'</button>':'');
 d.querySelector(".tcBuy").onclick=function(){window.FW_LIC&&window.FW_LIC.buy&&window.FW_LIC.buy()};var tr=d.querySelector(".tcTry");if(tr)tr.onclick=function(){window.TC_TRIAL&&TC_TRIAL.start()};var b=d.querySelector(".tcBack");if(b)b.onclick=back;return d}
function locks(){
 PRO_TABS.forEach(function(t){var s=$("t-"+t);if(!s)return;var o=s.querySelector(":scope>.tcLock");var sig=LG()+(window.TC_TRIAL&&TC_TRIAL.used()?1:0);if(o&&o.dataset.lg!==sig){o.remove();o=null}if(!o){var lb=lockBox();lb.dataset.lg=sig;s.insertBefore(lb,s.firstChild)}});
 ["h","acc","find","lib","@rates","@brochure"].forEach(function(k){[].forEach.call(document.querySelectorAll('#zhSide .zi[data-zk="'+k+'"]'),function(z){if(!z.querySelector(".tcPB")){var i=document.createElement("i");i.className="tcPB";i.textContent="PRO";z.appendChild(i)}})});
 if(/\/(rates|brochure)\//.test(location.pathname)&&!document.querySelector(".tcLockPage")){var o=document.createElement("div");o.className="tcLockPage";o.appendChild(lockBox(function(){location.href="../index.html"}));document.body.appendChild(o)}}
var BTN=["readBtn","aiGo","bRead"];
function fillSel(s,vision){var X=window.APP_AI&&window.APP_AI.ext;if(!X||!s)return;var l=X.avail(vision),cur=X.pick(vision),h=l.map(function(p){return'<option value="'+p+'"'+(p===cur?" selected":"")+">"+T(NM(p)+" سے","with "+NM(p),"عبر "+NM(p))+"</option>"}).join("");if(s.dataset.h!==h){s.innerHTML=h;s.dataset.h=h}s.hidden=l.length<2}
function picker(){var X=window.APP_AI&&window.APP_AI.ext;if(!X)return;
 BTN.forEach(function(id){var b=$(id);if(!b)return;var s=$(id+"_pk");
  if(!s){s=document.createElement("select");s.id=id+"_pk";s.className="tcPick";s.title=T("کس AI سے پڑھوانا ہے","Which AI should read","أي ذكاء اصطناعي يقرأ");s.onchange=function(){X.setPick(s.value);picker()};b.insertAdjacentElement("afterend",s)}
  fillSel(s,true)});fillSel($("tcTxtPk"),false)}
window.__aiNote=function(a,b){var m=$("tcTxtM")||$("aiMsg");if(m)setTimeout(function(){var t=$("aiMsg");if(t&&t.textContent.indexOf("("+b)<0)t.textContent+=T(" ("+a+" مصروف تھا، "+b+" سے پڑھا گیا)"," ("+a+" was busy, read with "+b+")"," ("+a+" مشغول، تمت القراءة عبر "+b+")")},50)};
/* answers copied from ChatGPT/Gemini web often carry markdown escapes, line-end backslashes and HTML entities — clean them */
function cleanJS(t){t=String(t||"");var d=document.createElement("textarea");t=t.replace(/&(#x?[0-9a-f]+|nbsp|quot|amp|lt|gt|apos);/gi,function(m){d.innerHTML=m;return d.value});
 t=t.replace(/ /g," ").replace(/```(?:json)?/gi,"").replace(/\\[ \t]*(\r?\n)/g,"$1").replace(/\\[ \t]*$/,"").replace(/\\([^"\\\/bfnrtu])/g,"$1");
 var a=t.search(/[{[]/),b=Math.max(t.lastIndexOf("}"),t.lastIndexOf("]"));return a>=0&&b>a?t.slice(a,b+1).trim():t.trim()}
var TXT2="\n\nIMPORTANT: there is NO picture. Below is the brochure / voucher as TEXT. Read every detail from it and answer in exactly the JSON format described above.\n<<<TEXT\n";
function textBox(){var b=$("readBtn")||$("aiGo");if(!b)return;var ex=$("tcTxt");if(ex){if(ex.dataset.lg===LG())return;var keepT=($("tcTxtIn")||{}).value||"",keepJ=($("tcTxtJs")||{}).value||"",wasOpen=ex.open;ex.remove();textBox();if($("tcTxtIn"))$("tcTxtIn").value=keepT;if($("tcTxtJs"))$("tcTxtJs").value=keepJ;if($("tcTxt"))$("tcTxt").open=wasOpen;return}var rates=!!$("readBtn"),X=window.APP_AI&&window.APP_AI.ext;if(!X)return;
 var d=document.createElement("details");d.className="tcTxt";d.id="tcTxt";d.setAttribute("translate","no");d.dataset.lg=LG();
 var RT=rates?T('ہوٹلوں کے نام، تاریخیں اور ریٹ','hotel names, dates and rates','أسماء الفنادق والتواريخ والأسعار'):T('ہوٹل، فلائٹ، تاریخیں، وزن (بیگیج) اور پیکج ریٹ','hotels, flight, dates, baggage and package rates','الفنادق والرحلة والتواريخ والأمتعة وأسعار الباقات');
 d.innerHTML='<summary>📋 '+T('ٹیکسٹ سے بھریں / بغیر AI پڑھیں','Fill from text / read without AI','التعبئة من النص / القراءة بدون ذكاء اصطناعي')+'</summary>'+
  '<p class="m">'+T('میں والا پورا ٹیکسٹ (واٹس ایپ میسج وغیرہ) یہاں پیسٹ کریں۔ «بغیر AI بھریں» انٹرنیٹ اور چابی کے بغیر چلتا ہے؛ کچھ رہ جائے تو «AI سے بھریں» دبائیں۔'.replace('میں والا',RT+' والا'),'Paste the full text with '+RT+' (WhatsApp message etc.) here. «Fill without AI» works with no internet and no key; if something is missed press «Fill with AI».','الصق هنا النص الكامل ('+RT+'). «تعبئة بدون ذكاء» يعمل بلا إنترنت ولا مفتاح؛ وإن نقص شيء فاضغط «تعبئة بالذكاء».')+'</p>'+
  '<textarea id="tcTxtIn" dir="auto" placeholder="'+T('یہاں ٹیکسٹ پیسٹ کریں…','Paste the text here…','الصق النص هنا…')+'"></textarea>'+
  '<div class="row"><button type="button" id="tcTxtOff">'+T('بغیر AI بھریں','Fill without AI','تعبئة بدون ذكاء')+'</button><button type="button" class="alt" id="tcOcr" title="'+T('اوپر چنی ہوئی تصویر سے لکھائی نکالے (انٹرنیٹ صرف پہلی بار)','Takes the text out of the picture chosen above (internet needed only the first time)','يستخرج النص من الصورة المختارة أعلاه')+'">'+T('تصویر سے لکھائی نکالیں (بغیر AI)','Get text from picture (no AI)','استخراج النص من الصورة (بدون ذكاء)')+'</button></div>'+
  '<div class="row"><button type="button" class="alt" id="tcTxtGo">'+T('AI سے بھریں','Fill with AI','تعبئة بالذكاء')+'</button><select id="tcTxtPk" class="tcPick" title="'+T('کس AI سے','Which AI','أي ذكاء')+'"></select></div>'+
  '<p class="m" id="tcTxtM"></p>'+
  '<details style="margin-top:8px"><summary>'+T('AI نہ چلے؟ باہر والے AI سے کروائیں','AI not working? Use an outside AI','الذكاء لا يعمل؟ استخدم ذكاءً خارجيًا')+'</summary>'+
  '<p class="m">'+T('1) اوپر ٹیکسٹ پیسٹ کر کے «پرامپٹ کاپی کریں» دبائیں۔ 2) ChatGPT، Gemini یا Claude کی ویب سائٹ/ایپ میں پیسٹ کر کے بھیجیں۔ 3) جو جواب آئے اسے اس کے Copy بٹن سے کاپی کر کے نیچے والے خانے میں پیسٹ کریں اور «جواب سے بھریں» دبائیں۔','1) Paste the text above and press «Copy prompt». 2) Paste it in the ChatGPT, Gemini or Claude website/app and send. 3) Copy its answer with its Copy button, paste it in the box below and press «Fill from answer».','1) الصق النص أعلاه واضغط «نسخ الطلب». 2) الصقه في موقع ChatGPT أو Gemini أو Claude وأرسله. 3) انسخ الجواب بزر النسخ والصقه في المربع أدناه ثم اضغط «التعبئة من الجواب».')+'</p>'+
  '<div class="row"><button type="button" class="alt" id="tcTxtCp">'+T('پرامپٹ کاپی کریں','Copy prompt','نسخ الطلب')+'</button></div>'+
  '<textarea id="tcTxtJs" dir="ltr" placeholder="'+T('باہر والے AI کا جواب یہاں پیسٹ کریں…','Paste the outside AI\'s answer here…','الصق جواب الذكاء الخارجي هنا…')+'" style="margin-top:8px;min-height:90px"></textarea>'+
  '<div class="row"><button type="button" class="alt" id="tcTxtJsGo">'+T('جواب سے بھریں','Fill from answer','التعبئة من الجواب')+'</button></div></details>';
 var host=b.closest(".card,section,fieldset")||b.parentNode;host.appendChild(d);
 var M=function(t,bad){var m=$("tcTxtM");m.textContent=t;m.style.color=bad?"#a33":""};
 function done(prefix){var a=$("aiMsg"),t=a?a.textContent:"",bad=a&&/err|warn/.test(a.className)&&!/✔|بھر دیے|پڑھ لیے|filled|read/i.test(t);M(bad?"❌ "+t:(prefix||"")+(/^✔/.test(t)?t:"✔ "+(t||T("ہو گیا","Done","تم"))),bad)}
 $("tcTxtPk").onchange=function(){X.setPick(this.value)};
 async function viaPage(set,clear){var fi=$(rates?"file":"aiFile"),keep=fi.files&&fi.files.length?Array.from(fi.files):[],dt=new DataTransfer();dt.items.add(await blankFile());
  fi.files=dt.files;set();var btn=$(rates?"readBtn":"aiGo"),seen=false,t0=Date.now();btn.click();
  await new Promise(function(res){var iv=setInterval(function(){if(btn.disabled)seen=true;if((seen&&!btn.disabled)||(!seen&&Date.now()-t0>2500)||Date.now()-t0>6e5){clearInterval(iv);res()}},250)});
  clear();try{var d2=new DataTransfer();keep.forEach(function(f){d2.items.add(f)});fi.files=d2.files}catch(x){try{fi.value=""}catch(y){}}}
 function offFill(t){var j=rates?X.readRates(t):X.readBrochure(t),ok=rates?X.goodRates(j):X.goodBro(j);return{j:j,ok:ok,n:rates?j.hotels.length:j.packages.length}}
 async function runOff(t){var r=offFill(t);if(!r.ok){M((rates?T("بغیر AI کوئی ہوٹل اور ریٹ نہیں پہچانا جا سکا۔","No hotel and rate could be recognised without AI.","لم يُتعرّف على فندق وسعر بدون ذكاء."):T("بغیر AI کوئی پیکج (ہوٹل اور ریٹ) نہیں پہچانا جا سکا۔","No package (hotel and rate) could be recognised without AI.","لم يُتعرّف على باقة بدون ذكاء."))+T(" «AI سے بھریں» دبائیں یا باہر والا طریقہ استعمال کریں۔"," Press «Fill with AI» or use the outside-AI way."," اضغط «تعبئة بالذكاء» أو استخدم الطريقة الخارجية."),1);return false}
  await viaPage(function(){window.__aiJSON=JSON.stringify(r.j)},function(){window.__aiJSON=null});done(T("بغیر AI: ","Without AI: ","بدون ذكاء: "));return true}
 $("tcTxtOff").onclick=async function(){var t=$("tcTxtIn").value.trim();if(t.length<10){M(T("پہلے ٹیکسٹ پیسٹ کریں۔","Paste the text first.","الصق النص أولاً."),1);return}await runOff(t)};
 $("tcOcr").onclick=async function(){var fi=$(rates?"file":"aiFile"),f=fi&&fi.files&&fi.files[0];if(rates&&!f&&typeof pasted!=="undefined"&&pasted&&pasted.length)f=pasted[0];
  if(!f||!/^image\//.test(f.type||"")){M(T("پہلے اوپر سے بروشر/واؤچر کی تصویر چنیں (PDF کے لیے AI والا بٹن استعمال کریں)۔","First choose the brochure/voucher picture above (for a PDF use the AI button).","اختر صورة البروشور أولاً."),1);return}
  M(T("تصویر سے لکھائی نکالی جا رہی ہے… پہلی بار چند MB ڈاؤن لوڈ ہوں گے، پھر انٹرنیٹ کے بغیر چلے گا۔","Getting text from the picture… the first time a few MB download, then it works offline.","جارٍ استخراج النص… في المرة الأولى يتم تنزيل بضعة ميغابايت."));
  try{var blob=window.ZH&&ZH.img?await ZH.img(f,2000):f;var t=await X.ocr([blob],function(s,p){M(T("لکھائی نکالی جا رہی ہے… ","Getting text… ","جارٍ الاستخراج… ")+(p?Math.round(p*100)+"%":""))});
   $("tcTxtIn").value=t;if(!t.trim()){M(T("تصویر سے کوئی لکھائی نہیں ملی۔","No text found in the picture.","لم يوجد نص في الصورة."),1);return}await runOff(t)}
  catch(e){M(e&&e.code==="ocr_load"?T("لکھائی نکالنے والا پروگرام لوڈ نہیں ہو سکا — پہلی بار انٹرنیٹ چاہیے۔","The text reader could not load — internet is needed the first time.","تعذّر تحميل قارئ النص — يلزم الإنترنت أول مرة."):T("لکھائی نہیں نکل سکی: ","Could not get text: ","تعذّر الاستخراج: ")+(e&&(e.message||e.code)||e),1)}};
 $("tcTxtGo").onclick=async function(){var t=$("tcTxtIn").value.trim();if(t.length<10){M(T("پہلے ٹیکسٹ پیسٹ کریں۔","Paste the text first.","الصق النص أولاً."),1);return}
  M(T("ٹیکسٹ AI سے پڑھا جا رہا ہے…","AI is reading the text…","يقرأ الذكاء النص…"));await viaPage(function(){window.__aiText=t},function(){window.__aiText=null});done()};
 $("tcTxtCp").onclick=async function(){var t=$("tcTxtIn").value.trim();if(t.length<10){M(T("پہلے اوپر والے خانے میں ٹیکسٹ پیسٹ کریں۔","Paste the text in the box above first.","الصق النص في المربع أعلاه أولاً."),1);return}
  window.__aiCaptured=null;await viaPage(function(){window.__aiCapture=true},function(){window.__aiCapture=false});
  var pr=window.__aiCaptured;if(!pr){M(T("پرامپٹ نہیں بن سکا۔","Could not make the prompt.","تعذّر إنشاء الطلب."),1);return}
  var full=pr+TXT2+t+"\nTEXT>>>\n\nReply with ONLY the JSON, nothing else.";
  try{await navigator.clipboard.writeText(full);M(T("✔ پرامپٹ کاپی ہو گیا۔ اب ChatGPT / Gemini / Claude میں پیسٹ کریں، اور اس کا جواب نیچے والے خانے میں ڈالیں۔","✔ Prompt copied. Paste it in ChatGPT / Gemini / Claude and put its answer in the box below.","✔ تم نسخ الطلب. الصقه في ChatGPT / Gemini / Claude وضع الجواب في المربع أدناه."))}
  catch(x){$("tcTxtJs").value=full;M(T("خودکار کاپی نہیں ہو سکی — نیچے والے خانے میں پرامپٹ ڈال دیا ہے، اسے پورا کاپی کر لیں، پھر خانہ خالی کر کے جواب ڈالیں۔","Automatic copy failed — the prompt is in the box below; copy all of it, then empty the box and paste the answer.","تعذّر النسخ التلقائي — الطلب في المربع أدناه."),1)}};
 $("tcTxtJsGo").onclick=async function(){var j=cleanJS($("tcTxtJs").value);if(!/[{[]/.test(j)){M(T("پہلے باہر والے AI کا جواب (JSON) پیسٹ کریں۔","Paste the outside AI's answer (JSON) first.","الصق جواب الذكاء الخارجي أولاً."),1);return}
  M(T("بھر رہا ہے…","Filling…","جارٍ التعبئة…"));await viaPage(function(){window.__aiJSON=j},function(){window.__aiJSON=null});done()};
 picker()}
/* new version installed -> small message with a refresh button */
window.TC_UPDATED=function(){if($("tcUpd"))return;css();var d=document.createElement("div");d.className="tcToast";d.id="tcUpd";d.innerHTML='<span>'+T("✨ ایپ کا نیا ورژن آ گیا ہے","✨ A new version of the app is ready","✨ نسخة جديدة جاهزة")+'</span><button type="button">'+T("تازہ کریں","Refresh","تحديث")+'</button><button type="button" class="x">✕</button>';
 d.querySelector("button").onclick=function(){location.reload()};d.querySelector(".x").onclick=function(){d.remove()};document.body.appendChild(d)};
/* WhatsApp help button */
var HELP_NO="923236264593";
function helpBtn(){if($("tcHelp")||document.querySelector(".tcLockPage:not([hidden])")&&false)return;if(window.matchMedia&&matchMedia("print").matches)return;var a=document.createElement("a");a.id="tcHelp";a.className="tcHelp";a.target="_blank";a.rel="noopener";
 a.href="https://wa.me/"+HELP_NO+"?text="+encodeURIComponent(T("مجھے ٹریول کیلکولیٹر ایپ میں مدد چاہیے:","Hello, I need help with the Travel Calculator app:","مرحبًا، أحتاج مساعدة في تطبيق حاسبة السفر:"));
 a.title=T("مدد چاہیے؟ واٹس ایپ کریں","Need help? WhatsApp us","تحتاج مساعدة؟ واتساب");a.setAttribute("aria-label",a.title);
 a.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.4 8.6 3.4 15.5c0 2.4.7 4.7 1.9 6.6L3 29l7.1-2.2c1.8 1 3.8 1.5 5.9 1.5 7 0 12.6-5.6 12.6-12.6S23 3 16 3zm0 22.9c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.2 1.3 1.4-4.1-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.4 9.8 10.1 5.2 16 5.2s10.6 4.7 10.6 10.4S21.8 25.9 16 25.9zm5.8-7.8c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.6 8.6 0 0 1-4.3-3.7c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.5 1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.9-.8 2.2-1.5s.3-1.3.2-1.5c-.1-.1-.3-.2-.6-.3z"/></svg>';document.body.appendChild(a)}
/* first-run guide (main page only) */
function onboard(){if(!$("t-bk"))return;var seen="";try{seen=localStorage.getItem("tc-onboard")||""}catch(x){}if(seen)return;css();
 var S=[[T("ٹریول کیلکولیٹر میں خوش آمدید","Welcome to Travel Calculator","مرحبًا بك في حاسبة السفر"),T("عمرہ پیکج کی کوٹیشن، ٹریول واؤچر، وصولی رسید اور کلائنٹ (CRM) — سب ایک جگہ، موبائل اور کمپیوٹر دونوں پر۔ اوپر سے زبان بدل سکتے ہیں: اردو، English، عربی۔","Umrah quotations, travel vouchers, payment receipts and clients (CRM) — all in one place, on phone and computer. Change the language at the top: Urdu, English, Arabic.","عروض العمرة والقسائم والإيصالات والعملاء — في مكان واحد. غيّر اللغة من الأعلى.")],
  [T("کوٹیشن کیسے بنائیں","How to make a quotation","كيف تنشئ عرض سعر"),T("بائیں مینیو سے «عمرہ پیکج کوٹیشن» کھولیں، کلائنٹ کا نام، تاریخیں، ہوٹل اور کمرے بھریں — کل رقم خود بن جائے گی۔ پھر تصویر یا PDF بنا کر واٹس ایپ پر بھیج دیں۔ رقم ملنے پر «وصولی رسید» بنائیں۔","Open «Umrah package quotation» from the menu, fill the client, dates, hotels and rooms — the total is worked out for you. Then share it as a picture or PDF on WhatsApp. When paid, make a «Payment receipt».","افتح «عرض سعر العمرة»، املأ البيانات وسيُحسب المجموع تلقائيًا، ثم شاركه.")],
  [T("مفت اور پرو","Free and Pro","المجاني والاحترافي"),T("مفت: کوٹیشن، واؤچر، رسید، CRM اور بیک اپ۔ پرو (سالانہ): AI اور آف لائن پڑھائی، ریٹ کارڈ، پیکج بروشر، ہوٹل لسٹ، کلائنٹ حساب، منافع و نقصان اور Google Drive بیک اپ۔ پرو 7 دن مفت آزما سکتے ہیں۔","Free: quotation, voucher, receipt, CRM and backup. Pro (yearly): AI and offline reading, Rate Card, Package Brochure, hotel list, client accounts, Profit & Loss and Google Drive backup. You can try Pro free for 7 days.","المجاني: العروض والقسائم والإيصالات وCRM. الاحترافي: الذكاء الاصطناعي والبروشورات والحسابات. جرّبه مجانًا 7 أيام.")],
  [T("اپنا ڈیٹا محفوظ رکھیں","Keep your data safe","احفظ بياناتك"),T("آپ کا سارا ڈیٹا اسی موبائل/کمپیوٹر میں رہتا ہے۔ «بیک اپ اور حفاظت» سے ہفتے میں ایک بار بیک اپ فائل بنا کر واٹس ایپ یا Drive پر رکھ لیں۔ کوئی مشکل ہو تو نیچے سبز واٹس ایپ بٹن دبائیں۔","All your data stays on this phone/computer. From «Backup & security» make a backup file once a week and keep it on WhatsApp or Drive. Any problem — press the green WhatsApp button at the bottom.","بياناتك على هذا الجهاز فقط. اعمل نسخة احتياطية أسبوعيًا. لأي مشكلة اضغط زر واتساب الأخضر.")]];
 var i=0,o=document.createElement("div");o.className="tcOb";o.setAttribute("translate","no");
 function close(){try{localStorage.setItem("tc-onboard","1")}catch(x){}o.remove()}
 function draw(){o.innerHTML='<div class="bx"><h2>'+S[i][0]+'</h2><p>'+S[i][1]+'</p><div class="dots">'+S.map(function(_,k){return'<i class="'+(k===i?"on":"")+'"></i>'}).join("")+'</div><div class="nav"><button type="button" class="alt" data-a="skip">'+T("چھوڑیں","Skip","تخطي")+'</button><span>'+(i>0?'<button type="button" class="alt" data-a="back">'+T("پیچھے","Back","السابق")+'</button> ':"")+'<button type="button" data-a="next">'+(i<S.length-1?T("آگے","Next","التالي"):T("شروع کریں","Start","ابدأ"))+'</button></span></div></div>';
  o.querySelectorAll("button").forEach(function(b){b.onclick=function(){var a=b.dataset.a;if(a==="skip")close();else if(a==="back"){i--;draw()}else if(i<S.length-1){i++;draw()}else close()}})}
 draw();document.body.appendChild(o)}
document.addEventListener("DOMContentLoaded",function(){if(!window.TC_STANDALONE)return;css();locks();textBox();picker();helpBtn();setTimeout(onboard,800);setInterval(function(){css();textBox();picker();locks()},1500)});
})();
