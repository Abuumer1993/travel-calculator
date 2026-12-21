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
 ollama:{name:"Ollama",vision:true,def:"qwen3.5:9b",local:true}};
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
function has(p){return p==="gemini"?!!A.key():p==="ollama"?!!(key(p)||g("tc-ollama-model").trim()):(!!key(p)&&okHere(p))}
function b64(f){return new Promise(function(r,j){var n=new FileReader;n.onload=function(){r(String(n.result))};n.onerror=j;n.readAsDataURL(f)})}
function txtOf(t){return typeof t==="string"?t:Array.isArray(t)?t.map(function(x){return x.content}).join("\n\n"):String(t)}
async function call(p,t,e,again){e=e||{};var P=PV[p];if(!okHere(p))throw{code:"exe_only",message:P.name};if(!P.local&&!navigator.onLine)throw{code:"offline"};var k=key(p)||(P.local?"http://localhost:11434":"");if(!k)throw{code:"nokey",message:P.name};
 var imgs=e.images?(e.images instanceof Blob?[e.images]:Array.from(e.images)).slice(0,10):[];
 if(imgs.length&&!P.vision)throw{code:"novision",message:P.name};
 var urls=[];for(var f of imgs)urls.push(await b64(f));
 var ctl=new AbortController,tm=setTimeout(function(){ctl.abort()},P.local?36e4:18e4),o,r,body,url,hd;if(e.signal)e.signal.addEventListener("abort",function(){ctl.abort()});
 /* laptop AI: use Ollama's own API so "thinking" can be switched off (much faster on a laptop) */
 if(P.local){var ub=k.replace(/\/+$/,"")+"/api/chat",msg={role:"user",content:txtOf(t)};if(urls.length)msg.images=urls.map(function(u){return u.split(",")[1]});
  var ob={model:model(p),messages:[msg],stream:false,think:false,options:{num_ctx:8192}},o2,r2;
  try{o2=await fetch(ub,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(ob),signal:ctl.signal});r2=await o2.json().catch(function(){return{}});
   if(!o2.ok&&/think/i.test(String(r2.error||""))){delete ob.think;o2=await fetch(ub,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(ob),signal:ctl.signal});r2=await o2.json().catch(function(){return{}})}}
  catch(x){clearTimeout(tm);throw ctl.signal.aborted?{code:"timeout",message:P.name}:{code:"local_off",message:P.name+": "+String(x&&x.message||x)}}
  clearTimeout(tm);if(!o2.ok)throw{code:"upstream_error",message:P.name+": "+String(r2.error||("HTTP "+o2.status))};
  var tx2=String((r2.message&&r2.message.content)||"").replace(/<think>[\s\S]*?<\/think>/g,"").trim();if(!tx2)throw{code:"empty",message:P.name};return{text:tx2,by:p}}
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
var SOFT={offline:1,ocr_load:1,exe_only:1,payment:1,busy:1,rate_limited:1,badkey:1,upstream_error:1,timeout:1,empty_completion:1,local_off:1,nokey:1,novision:1,invalid_json:1};
var orig=A.sample;
function useDay(){var d=new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function countUse(p){try{var k="tc-use",o=JSON.parse(g(k)||"{}");if(o.d!==useDay())o={d:useDay(),n:{}};o.n[p]=(o.n[p]||0)+1;st(k,JSON.stringify(o))}catch(x){}}
async function one(p,t,e,asJson){if(p==="gemini"){var r0=await orig(t,Object.assign({},e,{only:"gemini"}));countUse(p);return{r:asJson?pj(r0.text):r0,text:r0.text}}
 var r=await call(p,t,e);countUse(p);return{r:asJson?pj(r.text):r,text:r.text}}
async function run(t,e,asJson){e=e||{};
 if(window.__aiJSON!=null){var j=window.__aiJSON;learn(typeof j==="string"?j:JSON.stringify(j));return asJson?pj(j):{text:typeof j==="string"?j:JSON.stringify(j),by:"paste"}}
 if(window.__aiCapture){window.__aiCaptured=txtOf(t);throw{code:"captured"}}
 if(!isPro())throw{code:"pro"};
 var text=window.__aiText;if(text){if(SENS.test(text)&&!window.__aiSensOk&&!confirm(((window.ZH&&ZH.lang&&ZH.lang())||"ur")==="ur"?"اس ٹیکسٹ میں شناختی کارڈ یا پاسپورٹ نمبر لگ رہے ہیں۔ یہ AI کمپنی کو جائیں گے۔ کیا پھر بھی بھیجنا ہے؟":"This text seems to contain CNIC or passport numbers. They will go to the AI company. Send anyway?"))throw{code:"cancelled"};
  t=txtOf(t)+TXT+text+"\nTEXT>>>";e=Object.assign({},e);delete e.images}
 var imgs=e.images?(e.images instanceof Blob?[e.images]:Array.from(e.images)):[],vis=imgs.length>0;
 var broPage=!!document.getElementById("bRead");
 async function offBro(){var tx=await ocr(imgs);var j=readBrochure(tx);if(!goodBro(j))throw{code:"offline_none"};return asJson?j:{text:JSON.stringify(j),by:"offline"}}
 if(window.__aiOffBatch&&e.batch&&vis&&broPage)return offBro();
 var first=e.only&&e.only!=="second"&&e.only!=="gemini"?e.only:pick(vis),list=[first].concat(avail(vis).filter(function(p){return p!==first}));
 if(!has(first)&&first!=="gemini")list=avail(vis);if(!list.length)list=["gemini"];
 if(!navigator.onLine&&!e.only){var loc=list.filter(function(p){return PV[p]&&PV[p].local});list=loc.length?loc:list}
 var useCache=e.cache!==false,last;
 for(var i=0;i<list.length;i++){var p=list[i],ck=null;
  if(useCache){ck=await hashOf(t,imgs,p);var hit=cget(ck);if(hit){try{return asJson?pj(hit):{text:hit,by:"cache"}}catch(x){}}}
  try{var o=await one(p,t,e,asJson);if(ck)cput(ck,o.text);learn(o.text);if(i>0&&window.__aiNote)window.__aiNote(PV[list[0]]?PV[list[0]].name:"Gemini",p==="gemini"?"Gemini":PV[p].name);return o.r}
  catch(x){last=x;if(!x||!SOFT[x.code]||e.only)throw x}}
 if(vis&&broPage&&asJson){try{var ob=await offBro();if(window.__aiNote)window.__aiNote("AI","بغیر AI");return ob}catch(x){}}
 if(vis&&asJson&&document.getElementById("readBtn")){try{var tx3=await ocr(imgs),j3=readRates(tx3);if(goodRates(j3)){if(window.__aiNote)window.__aiNote("AI","بغیر AI");return j3}}catch(x){}}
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
var MONRX=/LAST\s*(10|TEN)\s*DAYS|آخری\s*عشر|العشر\s*الأواخر|ITIKAF|ETIKAF|اعتکاف|RAMAD[AH]?AN|RAMZAN|رمضان|MUHARRAM|محرم|RABI\W*(UL|AL)?\W*AWW?AL|ربیع\s*الاول|ربيع\s*الأول|RAJAB|رجب|SHA'?BAN|SHABAAN|شعبان|DHU\W*L?\W*HIJJ?A|ZIL\W*HAJJ|ذوالحج|ذو\s*الحجة|\bEID\b|عید|عيد/i;
function readBrochure(text){var _r=readBrochure0(text);try{var mm=String(text).match(MONRX);if(_r&&typeof _r==="object")_r.month=mm?mm[0]:""}catch(x){}return _r}
function readBrochure0(text){var T=String(text),U=T.toUpperCase(),lines=T.split(/\r?\n/).map(clean);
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
A.ext={usage:function(){try{var o=JSON.parse(g("tc-use")||"{}");return o.d===useDay()?o.n:{}}catch(x){return{}}},okHere:okHere,isExe:ISEXE,fixKeys:fixKeys,PV:PV,ORDER:ORDER,key:key,has:has,setKey:function(p,v){st("tc-"+p+"-key",v)},model:function(p){return g("tc-"+p+"-model")},setModel:function(p,v){st("tc-"+p+"-model",v)},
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
window.__aiNote=function(a,b){var m=$("tcTxtM")||$("aiMsg");if(!navigator.onLine){if(m)setTimeout(function(){var t=$("aiMsg");if(t&&t.textContent.indexOf("⚪")<0)t.textContent+=" "+T("(⚪ انٹرنیٹ نہیں تھا، "+b+" سے پڑھا گیا)","(⚪ no internet, read with "+b+")","(⚪ دون إنترنت)")},50);return}if(m)setTimeout(function(){var t=$("aiMsg");if(t&&t.textContent.indexOf("("+b)<0)t.textContent+=T(" ("+a+" مصروف تھا، "+b+" سے پڑھا گیا)"," ("+a+" was busy, read with "+b+")"," ("+a+" مشغول، تمت القراءة عبر "+b+")")},50)};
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

/* ================= PLUS (Dec 2026): PIN lock, passport reader, change log, AI use, status-size brochure ================= */
function escP(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function XT(){return window.APP_AI&&window.APP_AI.ext||{}}
function sha(t){try{return crypto.subtle.digest("SHA-256",new TextEncoder().encode("tc-pin|"+t)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,"0")}).join("")})}catch(x){return Promise.resolve("p"+t)}}
function lsG(k){try{return localStorage.getItem(k)||""}catch(x){return""}}
function lsS(k,v){try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch(x){}}
function ssG(k){try{return sessionStorage.getItem(k)||""}catch(x){return""}}
function ssS(k,v){try{sessionStorage.setItem(k,v)}catch(x){}}

/* --- PIN lock: asks for the PIN once each time the app is opened --- */
function pinLock(){if(!lsG("tc-pin")||ssG("tc-unl")==="1"||$("tcPin"))return;css();var o=document.createElement("div");o.id="tcPin";o.className="tcOb";o.style.background="#0B2A5B";o.style.zIndex="99999";o.setAttribute("translate","no");
 o.innerHTML='<div class="bx" style="max-width:340px;text-align:center"><h2>🔒 '+T("ایپ لاک ہے","App is locked","التطبيق مقفل")+'</h2><p>'+T("اپنا PIN لکھیں","Enter your PIN","أدخل الرقم السري")+'</p><input id="tcPinI" type="password" inputmode="numeric" autocomplete="off" maxlength="8" style="font-size:28px;text-align:center;letter-spacing:8px;width:100%;padding:10px;border:2px solid #C9A23F;border-radius:12px;box-sizing:border-box" dir="ltr"><p id="tcPinM" style="color:#c0392b;min-height:1.5em;margin:8px 0"></p><button type="button" id="tcPinB" style="width:100%">'+T("کھولیں","Open","فتح")+'</button><p style="margin-top:14px"><a href="#" id="tcPinF" style="font-size:13px;color:#666">'+T("PIN بھول گئے؟","Forgot PIN?","نسيت الرقم؟")+'</a></p></div>';
 document.body.appendChild(o);var i=$("tcPinI");setTimeout(function(){i.focus()},100);var bad=0;
 function go(){sha(i.value).then(function(h){if(h===lsG("tc-pin")){ssS("tc-unl","1");o.remove();setTimeout(onboard,500)}else{bad++;i.value="";$("tcPinM").style.color="#c0392b";$("tcPinM").textContent=T("غلط PIN","Wrong PIN","رقم خاطئ");if(bad>2){$("tcPinB").disabled=true;setTimeout(function(){$("tcPinB").disabled=false},bad*3000)}}})}
 $("tcPinB").onclick=go;i.onkeydown=function(e){if(e.key==="Enter")go()};
 var arm=0;$("tcPinF").onclick=function(e){e.preventDefault();arm++;if(arm===1){$("tcPinM").style.color="#555";$("tcPinM").textContent=T("PIN ہٹانے کے لیے دوبارہ دبائیں۔ آپ کا ڈیٹا محفوظ رہے گا، صرف PIN ہٹے گا اور یہ تبدیلیوں کے ریکارڈ میں لکھا جائے گا۔","Tap again to remove the PIN. Your data stays; only the PIN is removed, and this is written in the change record.","اضغط مجددًا لإزالة الرقم.");return}
  lsS("tc-pin","");logAdd("PIN","removed (forgot)");ssS("tc-unl","1");o.remove()}}
function pinCard(){var host=$("t-bk");if(!host||$("tcPinCard"))return;var c=document.createElement("div");c.className="card";c.id="tcPinCard";c.style.marginBottom="16px";host.appendChild(c);drawPin()}
function drawPin(){var c=$("tcPinCard");if(!c)return;var on=!!lsG("tc-pin");
 c.innerHTML='<h3>🔒 '+T("ایپ کا PIN لاک","App PIN lock","قفل التطبيق")+'</h3><p class="note" style="margin-top:0">'+T("ایپ کھولنے پر PIN پوچھا جائے گا، تاکہ موبائل کسی اور کے ہاتھ میں ہو تو آپ کے کلائنٹ اور حساب نظر نہ آئیں۔","The app asks for a PIN when it opens, so others cannot see your clients and accounts.","يطلب رقمًا سريًا عند الفتح.")+'</p>'+
 '<div class="f"><div><label for="pinA">'+(on?T("نیا PIN (4 سے 8 ہندسے)","New PIN (4–8 digits)","رقم جديد (4–8)"):T("PIN (4 سے 8 ہندسے)","PIN (4–8 digits)","الرقم (4–8)"))+'</label><input id="pinA" type="password" inputmode="numeric" maxlength="8" dir="ltr"></div><div><label for="pinB2">'+T("دوبارہ لکھیں","Repeat","أعد الكتابة")+'</label><input id="pinB2" type="password" inputmode="numeric" maxlength="8" dir="ltr"></div></div>'+
 '<div class="btns"><button type="button" id="pinSet">'+(on?T("PIN بدلیں","Change PIN","تغيير"):T("PIN لگائیں","Set PIN","حفظ"))+'</button>'+(on?'<button type="button" class="alt" id="pinOff">'+T("PIN ہٹا دیں","Remove PIN","إزالة")+'</button>':'')+'</div><p class="note" id="pinMsg">'+(on?"✅ "+T("PIN لگا ہوا ہے۔","PIN is on.","الرقم مفعّل."):"")+'</p>';
 $("pinSet").onclick=function(){var a=$("pinA").value,b=$("pinB2").value;if(!/^\d{4,8}$/.test(a)){$("pinMsg").textContent=T("PIN صرف 4 سے 8 ہندسوں کا ہو۔","PIN must be 4–8 digits.","4–8 أرقام.");return}if(a!==b){$("pinMsg").textContent=T("دونوں خانے ایک جیسے نہیں۔","The two boxes differ.","غير متطابق.");return}
  sha(a).then(function(h){lsS("tc-pin",h);ssS("tc-unl","1");logAdd("PIN",on?"changed":"set");drawPin();$("pinMsg").textContent="✅ "+T("PIN لگ گیا۔ اگلی بار ایپ کھولنے پر پوچھا جائے گا۔","PIN set. It will be asked the next time the app opens.","تم الحفظ.")})};
 if(on)$("pinOff").onclick=function(){lsS("tc-pin","");logAdd("PIN","removed");drawPin()}}

/* --- change record: which kind of record was changed and when (on this device, last 300) --- */
var LOGN={hhReceipts:["رسیدیں","Receipts","الإيصالات"],hhCRM2:["CRM انکوائری","CRM enquiries","الاستفسارات"],hhCRM:["CRM","CRM","CRM"],hhLedger:["حسابات","Accounts","الحسابات"],hhQuotes:["کوٹیشنیں","Quotations","العروض"],hhRates:["ریٹ کارڈ","Rate Card","الأسعار"],hhLists:["ہوٹل لسٹیں","Hotel lists","قوائم الفنادق"],hhHotelLib:["ہوٹل لائبریری","Hotel library","مكتبة الفنادق"],hhAgents:["ایجنٹ","Agents","الوكلاء"],hhCo:["کمپنی","Company","الشركة"],"hh-brochure-v2":["بروشر","Brochure","البروشور"],hhVault:["والٹ","Vault","الخزنة"],hhOpening:["ابتدائی بیلنس","Opening balance","الرصيد الافتتاحي"],PIN:["PIN لاک","PIN lock","قفل"]};
var rawSet=Storage.prototype.__tcSet||Storage.prototype.setItem;
function logGet(){try{return JSON.parse(lsG("tc-log")||"[]")}catch(x){return[]}}
function logAdd(k,what){var a=logGet(),now=Date.now(),last=a[a.length-1];if(last&&last.k===k&&last.w===(what||"")&&now-last.t<6e4){last.t=now;last.c=(last.c||1)+1}else a.push({t:now,k:k,w:what||"",c:1});if(a.length>300)a=a.slice(-300);try{rawSet.call(localStorage,"tc-log",JSON.stringify(a))}catch(x){}}
(function(){try{if(Storage.prototype.__tcSet)return;var o=Storage.prototype.setItem,r=Storage.prototype.removeItem,gI=Storage.prototype.getItem;Storage.prototype.__tcSet=o;
 Storage.prototype.setItem=function(k,v){var watch=this===window.localStorage&&LOGN[k],old=null;if(watch){try{old=gI.call(this,k)}catch(x){}}o.call(this,k,v);if(watch&&old!==String(v)){try{logAdd(k,old==null?"new":"edit")}catch(x){}}};
 Storage.prototype.removeItem=function(k){r.call(this,k);if(this===window.localStorage&&LOGN[k]){try{logAdd(k,"delete")}catch(x){}}}}catch(x){}})();
function logCard(){var host=$("t-bk");if(!host||$("tcLogCard"))return;var c=document.createElement("div");c.className="card";c.id="tcLogCard";c.style.marginBottom="16px";host.appendChild(c);drawLog()}
function drawLog(){var c=$("tcLogCard");if(!c)return;var a=logGet().slice(-40).reverse(),W={"new":T("نیا","new","جديد"),edit:T("تبدیلی","changed","تعديل"),"delete":T("حذف","deleted","حذف"),set:T("لگایا","set","تفعيل"),changed:T("بدلا","changed","تغيير"),removed:T("ہٹایا","removed","إزالة"),"removed (forgot)":T("ہٹایا (بھول گئے)","removed (forgot)","إزالة")};
 c.innerHTML='<h3>📝 '+T("تبدیلیوں کا ریکارڈ","Change record","سجل التغييرات")+'</h3><p class="note" style="margin-top:0">'+T("اس ڈیوائس پر کب کیا بدلا گیا (آخری 40)۔","What was changed on this device and when (last 40).","آخر 40 تغييرًا.")+'</p>'+
 (a.length?'<div style="max-height:260px;overflow:auto"><table><tbody>'+a.map(function(x){var n=LOGN[x.k]?T(LOGN[x.k][0],LOGN[x.k][1],LOGN[x.k][2]):x.k;return'<tr><td class="n" style="white-space:nowrap" dir="ltr">'+escP(new Date(x.t).toLocaleString())+'</td><td>'+escP(n)+'</td><td>'+escP(W[x.w]||x.w)+(x.c>1?' ×'+x.c:'')+'</td></tr>'}).join("")+'</tbody></table></div>':'<p class="note">'+T("ابھی کوئی تبدیلی نہیں۔","Nothing yet.","لا شيء بعد.")+'</p>')+
 '<div class="btns"><button type="button" class="alt" id="logRf">'+T("تازہ کریں","Refresh","تحديث")+'</button></div>';$("logRf").onclick=drawLog}

/* --- AI use today (backup page) --- */
function useCard(){var host=$("t-bk"),X=XT();if(!host||!X.usage)return;var c=$("tcUseCard");if(!c){c=document.createElement("div");c.className="card";c.id="tcUseCard";c.style.marginBottom="16px";host.appendChild(c)}
 var n=X.usage(),k=Object.keys(n),tot=k.reduce(function(s,p){return s+n[p]},0),sig=JSON.stringify(n)+LG();if(c.dataset.sig===sig)return;c.dataset.sig=sig;
 c.innerHTML='<h3>📊 '+T("آج AI کا استعمال","AI use today","استخدام الذكاء اليوم")+'</h3>'+(tot?'<p>'+k.map(function(p){return'<b>'+escP((X.PV[p]&&X.PV[p].name)||p)+'</b>: '+n[p]}).join(" &nbsp;•&nbsp; ")+'</p><p class="note">'+T("کل ","Total ","المجموع ")+tot+T(" بار۔ مفت چابیوں کی روزانہ حد ہوتی ہے؛ ایک کی حد ختم ہو تو ایپ خود اگلے AI پر چلی جاتی ہے۔"," times. Free keys have a daily limit; when one runs out the app moves to the next AI by itself."," مرة.")+'</p>':'<p class="note">'+T("آج ابھی AI استعمال نہیں ہوا۔","No AI used yet today.","لم يُستخدم اليوم.")+'</p>')}

/* --- passport reader: reads the two machine lines (MRZ) at the bottom of the photo page, offline --- */
function mrzFix(s,num){return num?s.replace(/[OQD]/g,"0").replace(/[IL]/g,"1").replace(/Z/g,"2").replace(/S/g,"5").replace(/B/g,"8").replace(/G/g,"6"):s}
function mrzCk(v){var w=[7,3,1],t=0;for(var i=0;i<v.length;i++){var c=v[i],x=c==="<"?0:/\d/.test(c)?+c:c.charCodeAt(0)-55;t+=x*w[i%3]}return t%10}
function mrzDate(d,future){var y=+d.slice(0,2),m=+d.slice(2,4),dd=+d.slice(4,6);if(!m||m>12||!dd||dd>31)return null;var cy=new Date().getFullYear()%100;var Y=future?2000+y:(y>cy?1900+y:2000+y);return new Date(Y,m-1,dd)}
function readMRZ(text){var L=String(text||"").toUpperCase().replace(/[«‹]/g,"<<").replace(/[ \t]/g,"").split(/\n+/).map(function(x){return x.replace(/[^A-Z0-9<]/g,"")}).filter(function(x){return x.length>=25});
 var r={};
 function line1(l){var m=/^P[A-Z<]([A-Z<]{3})(.+)$/.exec(l);if(!m)return;var p=m[2].split("<<").filter(Boolean);r.sur=(p[0]||"").replace(/</g," ").trim();r.given=(p[1]||"").replace(/</g," ").trim();r.name=(r.given+" "+r.sur).trim();if(!r.nat)r.nat=m[1].replace(/</g,"")}
 for(var i=0;i<L.length;i++){var l=L[i];
  var m=/([A-Z0-9<]{9})([0-9OILZSBGQD<])([A-Z<]{3})([0-9OILZSBGQD]{6})([0-9OILZSBGQD<])([MFX<])([0-9OILZSBGQD]{6})([0-9OILZSBGQD<])/.exec(l);
  if(m&&!r.no&&!/^P[A-Z<][A-Z<]{3}[A-Z]+<</.test(l)){r.no=m[1].replace(/<+$/,"");r.nat=m[3].replace(/</g,"");var db=mrzFix(m[4],1),ex=mrzFix(m[7],1);r.dob=mrzDate(db,0);r.exp=mrzDate(ex,1);r.sex=m[6].replace("<","");
   r.ok=mrzCk(m[1])===+mrzFix(m[2],1)&&mrzCk(db)===+mrzFix(m[5],1)&&mrzCk(ex)===+mrzFix(m[8],1)}
  if(!r.name&&/^P[A-Z<]/.test(l)&&l.indexOf("<<")>0)line1(l)}
 return r.no?r:null}
function fmtD(d){return d?String(d.getDate()).padStart(2,"0")+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+d.getFullYear():"—"}
function ppTxt(){return"🛂 "+T("پاسپورٹ کی تصویر سے نام بھریں","Fill name from passport photo","املأ من صورة الجواز")}
function ppBtn(where){if(!where||where.querySelector(".tcPPb"))return;var b=document.createElement("button");b.type="button";b.className="alt tcPPb";b.style.margin="6px 0";b.textContent=ppTxt();b.dataset.lg=LG();
 var f=document.createElement("input");f.type="file";f.accept="image/*";f.style.display="none";b.onclick=function(){f.click()};f.onchange=function(){if(f.files&&f.files[0])ppRead(f.files[0]);f.value=""};where.appendChild(b);where.appendChild(f)}
function ppRead(file){css();var o=document.createElement("div");o.className="tcOb";o.setAttribute("translate","no");o.innerHTML='<div class="bx"><h2>🛂 '+T("پاسپورٹ پڑھا جا رہا ہے…","Reading passport…","جارٍ قراءة الجواز…")+'</h2><p id="ppP">'+T("یہ اسی موبائل/کمپیوٹر میں پڑھا جاتا ہے، تصویر کہیں نہیں جاتی۔ پہلی بار ذرا دیر لگتی ہے۔","It is read on this device; the photo is not sent anywhere. The first time takes a little longer.","يُقرأ على الجهاز.")+'</p></div>';document.body.appendChild(o);
 var X=XT();if(!X.ocr){ppShow(o,null);return}X.ocr([file],function(st,pg){var p=$("ppP");if(p&&pg)p.textContent=Math.round(pg*100)+"%"}).then(function(t){ppShow(o,readMRZ(t))}).catch(function(e){ppShow(o,null,e)})}
function ppShow(o,r,e){var bx=o.querySelector(".bx");if(!r){bx.innerHTML='<h2>🛂 '+T("پاسپورٹ نہیں پڑھا جا سکا","Could not read the passport","تعذرت القراءة")+'</h2><p>'+T("پاسپورٹ کے تصویر والے صفحے کی صاف تصویر لیں — نیچے کی دو لمبی لائنیں (<<<< والی) پوری اور سیدھی نظر آئیں، روشنی اچھی ہو۔","Take a clear photo of the passport picture page — the two long lines at the bottom (with <<<<) must be fully visible and straight, in good light.","التقط صورة واضحة لصفحة الصورة.")+(e&&e.code==="ocr_load"?'<br>'+T("(پہلی بار پڑھنے کے لیے انٹرنیٹ چاہیے)","(the first time needs internet)","(القراءة الأولى تحتاج إلى الإنترنت)"):"")+'</p><div class="btns"><button type="button" class="alt" id="ppX">'+T("بند کریں","Close","إغلاق")+'</button></div>';$("ppX").onclick=function(){o.remove()};return}
 var now=new Date(),six=new Date(now.getFullYear(),now.getMonth()+6,now.getDate()),warn="";
 if(r.exp&&r.exp<now)warn='<p style="color:#fff;background:#c0392b;padding:8px;border-radius:8px">⛔ '+T("اس پاسپورٹ کی میعاد ختم ہو چکی ہے!","This passport has expired!","انتهت صلاحية الجواز!")+'</p>';
 else if(r.exp&&r.exp<six)warn='<p style="background:#fde7c4;padding:8px;border-radius:8px">⚠️ '+T("میعاد 6 مہینے سے کم رہ گئی ہے — عموماً سفر کے لیے کم از کم 6 مہینے میعاد مانگی جاتی ہے، ویزا لگوانے سے پہلے چیک کر لیں۔","Less than 6 months validity left — travel usually needs at least 6 months; check before applying for the visa.","أقل من 6 أشهر صلاحية.")+'</p>';
 var row=function(a,b){return'<tr><td style="color:#666">'+a+'</td><td dir="ltr"><b>'+escP(b||"—")+'</b></td></tr>'};
 bx.innerHTML='<h2>🛂 '+T("پاسپورٹ کی تفصیل","Passport details","بيانات الجواز")+'</h2>'+warn+(r.ok?'':'<p class="note" style="color:#b9770e">'+T("کچھ ہندسے صاف نہیں پڑھے گئے — اصل پاسپورٹ سے ملا کر چیک کر لیں۔","Some characters were unclear — check against the real passport.","تحقق من الأرقام.")+'</p>')+
  '<table><tbody>'+row(T("نام","Name","الاسم"),r.name)+row(T("پاسپورٹ نمبر","Passport no.","رقم الجواز"),r.no)+row(T("ملک","Nationality","الجنسية"),r.nat)+row(T("تاریخ پیدائش","Date of birth","تاريخ الميلاد"),fmtD(r.dob))+row(T("جنس","Sex","الجنس"),r.sex)+row(T("میعاد ختم","Expiry","انتهاء الصلاحية"),fmtD(r.exp))+'</tbody></table>'+
  '<div class="btns"><button type="button" id="ppAdd">'+T("مسافروں میں شامل کریں","Add to passengers","أضف إلى المسافرين")+'</button><button type="button" class="alt" id="ppCp">'+T("کاپی کریں","Copy","نسخ")+'</button><button type="button" class="alt" id="ppX">'+T("بند کریں","Close","إغلاق")+'</button></div><p class="note" id="ppM"></p>';
 var line=r.name+" - "+r.no;$("ppX").onclick=function(){o.remove()};
 $("ppCp").onclick=function(){var t=r.name+"\nPassport: "+r.no+"\nNationality: "+r.nat+"\nDOB: "+fmtD(r.dob)+"\nExpiry: "+fmtD(r.exp);try{navigator.clipboard.writeText(t).then(function(){$("ppM").textContent="✅ "+T("کاپی ہو گیا","Copied","تم النسخ")})}catch(x){}};
 var px=$("pax");if(!px)$("ppAdd").style.display="none";else $("ppAdd").onclick=function(){var v=px.value.replace(/\s+$/,"");if(r.no&&v.indexOf(r.no)>=0){$("ppM").textContent=T("یہ پاسپورٹ پہلے سے شامل ہے۔","Already added.","موجود مسبقًا.");return}px.value=(v?v+"\n":"")+line;px.dispatchEvent(new Event("input",{bubbles:true}));px.dispatchEvent(new Event("change",{bubbles:true}));$("ppM").textContent="✅ "+T("شامل ہو گیا: ","Added: ","تمت الإضافة: ")+line}}
function ppPlace(){var px=$("pax");if(px&&px.parentNode)ppBtn(px.parentNode);var pl=$("paxList");if(pl&&pl.parentNode)ppBtn(pl.parentNode);[].slice.call(document.querySelectorAll(".tcPPb")).forEach(function(b){if(b.dataset.lg!==LG()){b.textContent=ppTxt();b.dataset.lg=LG()}})}

/* --- brochure: one tap makes a tall copy for WhatsApp status / TikTok / reels (1080×1920) --- */
function storyBtn(){var cv=$("cv"),sj=$("saveJpg");if(!cv||!sj||$("tcStory"))return;var b=document.createElement("button");b.type="button";b.className="ghost";b.id="tcStory";b.textContent="📱 "+T("اسٹیٹس / ٹک ٹاک سائز (لمبی تصویر)","Status / TikTok size (tall picture)","حجم الحالة / تيك توك");sj.parentNode.insertBefore(b,sj.nextSibling);
 b.onclick=function(){b.disabled=true;setTimeout(function(){try{var W=1080,H=1920,k=document.createElement("canvas");k.width=W;k.height=H;var x=k.getContext("2d");
  var s0=Math.max(W/cv.width,H/cv.height);x.fillStyle="#0B2A5B";x.fillRect(0,0,W,H);x.filter="blur(28px) brightness(.55)";x.drawImage(cv,(W-cv.width*s0)/2,(H-cv.height*s0)/2,cv.width*s0,cv.height*s0);x.filter="none";
  var s1=Math.min((W-40)/cv.width,(H-40)/cv.height),w=cv.width*s1,h=cv.height*s1;x.shadowColor="rgba(0,0,0,.45)";x.shadowBlur=30;x.drawImage(cv,(W-w)/2,(H-h)/2,w,h);
  k.toBlob(function(bl){b.disabled=false;if(!bl)return;var d=new Date(),n="Status-"+d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()+"-"+d.getHours()+d.getMinutes()+".jpg";
   if(window.claude&&window.claude.use)window.claude.use("downloads").then(function(dl){if(dl)dl.save({filename:n,data:bl})})},"image/jpeg",0.9)}catch(e){b.disabled=false}},30)}}

/* --- rate lists: compare two lists (what went up / down) and find which list is cheapest for each hotel --- */
function rlAll(){var out=[];try{var cur=JSON.parse(lsG("hhRates")||"null");if(cur&&cur.rows&&cur.rows.length)out.push({id:"__cur__",n:T("ریٹ کارڈ (موجودہ)","Rate Card (current)","بطاقة الأسعار (الحالية)"),d:cur})}catch(x){}
 try{var ls=JSON.parse(lsG("hhLists")||"{}");Object.keys(ls).forEach(function(k){if(ls[k]&&ls[k].rows&&ls[k].rows.length)out.push({id:k,n:k,d:ls[k]})})}catch(x){}return out}
function rlKey(r){return String(r.name||"").toUpperCase().replace(/HOTEL|FUNDUQ|\(.*?\)/g,"").replace(/[^A-Z0-9؀-ۿ]+/g," ").trim()+"|"+(/MAKK|مکہ|مكة/i.test(r.city||"")?"mk":/MAD|مدینہ|المدينة/i.test(r.city||"")?"md":"")}
function rlNum(x){var n=parseFloat(String(x==null?"":x).replace(/,/g,""));return isNaN(n)?null:n}
var RLC=[["sharing",T("شیئرنگ","Sharing","مشاركة")],["quad",T("کواڈ","Quad","رباعي")],["triple",T("ٹرپل","Triple","ثلاثي")],["double",T("ڈبل","Double","ثنائي")]];
function rlMap(d){var m={};(d.rows||[]).forEach(function(r){if(r&&r.name)m[rlKey(r)]=r});return m}
function rlCard(){var host=$("t-lib");if(!host||$("tcRlCard"))return;var c=document.createElement("div");c.className="card";c.id="tcRlCard";c.style.margin="16px 0";host.appendChild(c);drawRl()}
function drawRl(){var c=$("tcRlCard");if(!c)return;var L0=rlAll();RLC=[["sharing",T("شیئرنگ","Sharing","مشاركة")],["quad",T("کواڈ","Quad","رباعي")],["triple",T("ٹرپل","Triple","ثلاثي")],["double",T("ڈبل","Double","ثنائي")]];
 var head='<h3>⚖️ '+T("ریٹ لسٹوں کا موازنہ","Compare rate lists","مقارنة قوائم الأسعار")+'</h3>';
 if(L0.length<2){c.innerHTML=head+'<p class="note">'+T("موازنے کے لیے کم از کم دو ریٹ لسٹیں چاہییں — ریٹ کارڈ میں لسٹ پڑھوا کر نام سے محفوظ کریں، پھر نئی لسٹ پڑھوائیں۔","At least two rate lists are needed — read a list in the Rate Card and save it by name, then read the new one.","تحتاج قائمتين على الأقل.")+'</p>';return}
 var opt=function(sel){return L0.map(function(x,i){return'<option value="'+i+'"'+(i===sel?' selected':'')+'>'+escP(x.n)+'</option>'}).join("")};
 c.innerHTML=head+'<p class="note" style="margin-top:0">'+T("پرانی اور نئی لسٹ چنیں — مہنگا ہوا تو سرخ، سستا ہوا تو سبز۔ یا دیکھیں کہ ہر ہوٹل کس لسٹ میں سب سے سستا ہے۔","Pick the old and new list — red means dearer, green cheaper. Or see which list is cheapest for each hotel.","اختر القائمتين.")+'</p>'+
 '<div class="f"><div><label for="rlA">'+T("پرانی لسٹ","Old list","القائمة القديمة")+'</label><select id="rlA">'+opt(1)+'</select></div><div><label for="rlB">'+T("نئی لسٹ","New list","القائمة الجديدة")+'</label><select id="rlB">'+opt(0)+'</select></div></div>'+
 '<div class="btns"><button type="button" id="rlGo">'+T("موازنہ کریں","Compare","قارن")+'</button><button type="button" class="alt" id="rlCh">'+T("ہر ہوٹل کی سب سے سستی لسٹ","Cheapest list for each hotel","الأرخص لكل فندق")+'</button></div><div id="rlOut" style="overflow:auto"></div>';
 $("rlGo").onclick=function(){var A0=L0[+$("rlA").value],B0=L0[+$("rlB").value];if(A0===B0){$("rlOut").innerHTML='<p class="note">'+T("دو مختلف لسٹیں چنیں۔","Pick two different lists.","اختر قائمتين مختلفتين.")+'</p>';return}
  var a=rlMap(A0.d),b=rlMap(B0.d),keys=Object.keys(b).concat(Object.keys(a).filter(function(k){return!b[k]})),up=0,dn=0,nw=0,gone=0;
  var rows=keys.map(function(k){var o=a[k],n=b[k],nm=escP((n||o).name),cells;
   if(!o){nw++;return'<tr><td><b>'+nm+'</b></td><td colspan="4" style="color:#2f6fd6">'+T("نیا ہوٹل","New hotel","فندق جديد")+'</td></tr>'}
   if(!n){gone++;return'<tr><td><b>'+nm+'</b></td><td colspan="4" style="color:#8a8f9c">'+T("نئی لسٹ میں نہیں","Not in the new list","غير موجود")+'</td></tr>'}
   var any=false;cells=RLC.map(function(cc){var x=rlNum(o[cc[0]]),y=rlNum(n[cc[0]]);if(x==null&&y==null)return'<td>—</td>';if(x==null||y==null||x===y)return'<td class="n">'+(y==null?"—":y)+'</td>';any=true;var d=y-x;if(d>0)up++;else dn++;return'<td class="n" style="color:'+(d>0?'#c0392b':'#1f9d55')+';font-weight:700">'+x+' → '+y+' ('+(d>0?'+':'')+d+')</td>'}).join("");
   return any?'<tr><td><b>'+nm+'</b></td>'+cells+'</tr>':''}).filter(Boolean);
  $("rlOut").innerHTML='<p>'+T("مہنگے: ","Dearer: ","أغلى: ")+'<b style="color:#c0392b">'+up+'</b> • '+T("سستے: ","Cheaper: ","أرخص: ")+'<b style="color:#1f9d55">'+dn+'</b> • '+T("نئے ہوٹل: ","New hotels: ","جديد: ")+'<b>'+nw+'</b> • '+T("نکل گئے: ","Dropped: ","محذوف: ")+'<b>'+gone+'</b></p>'+
   (rows.length?'<table><thead><tr><th>'+T("ہوٹل","Hotel","الفندق")+'</th>'+RLC.map(function(cc){return'<th>'+cc[1]+'</th>'}).join("")+'</tr></thead><tbody>'+rows.join("")+'</tbody></table>':'<p class="note">'+T("کوئی فرق نہیں۔","No differences.","لا فرق.")+'</p>')};
 $("rlCh").onclick=function(){var best={};L0.forEach(function(x){(x.d.rows||[]).forEach(function(r){if(!r||!r.name||r.od)return;var k=rlKey(r),v=rlNum(r.sharing)||rlNum(r.quad)||rlNum(r.triple)||rlNum(r.double);if(v==null)return;var e=best[k]||(best[k]={n:r.name,c:r.city||"",all:[]});e.all.push({l:x.n,v:v})})});
  var rows=Object.keys(best).map(function(k){return best[k]}).filter(function(e){return e.all.length>1}).map(function(e){e.all.sort(function(p,q){return p.v-q.v});var lo=e.all[0],hi=e.all[e.all.length-1];return'<tr><td><b>'+escP(e.n)+'</b></td><td>'+escP(lo.l)+'</td><td class="n" style="color:#1f9d55;font-weight:700">'+lo.v+'</td><td class="n">'+(hi.v-lo.v)+'</td></tr>'});
  $("rlOut").innerHTML=rows.length?'<p class="note">'+T("جو ہوٹل ایک سے زیادہ لسٹوں میں ہیں (شیئرنگ کا ریٹ، یا جو پہلا ریٹ ملا):","Hotels found in more than one list (sharing rate, or the first rate given):","الفنادق في أكثر من قائمة:")+'</p><table><thead><tr><th>'+T("ہوٹل","Hotel","الفندق")+'</th><th>'+T("سب سے سستی لسٹ","Cheapest list","الأرخص")+'</th><th>'+T("ریٹ","Rate","السعر")+'</th><th>'+T("مہنگی سے فرق","Saving vs dearest","الفرق")+'</th></tr></thead><tbody>'+rows.join("")+'</tbody></table>':'<p class="note">'+T("کوئی ہوٹل ایک سے زیادہ لسٹ میں نہیں ملا۔","No hotel appears in more than one list.","لا يوجد.")+'</p>'}}
function bOff(){var b=$("bRead");if(!b)return;var l=$("tcBOff");if(l&&l.dataset.lg===LG())return;if(l)l.remove();l=document.createElement("label");l.id="tcBOff";l.dataset.lg=LG();l.style.cssText="display:flex;gap:6px;align-items:center;font-weight:600;flex-basis:100%";
 l.innerHTML='<input type="checkbox" style="width:auto"'+(window.__aiOffBatch?' checked':'')+'> '+T("بغیر AI پڑھیں (آف لائن — چابی کی ضرورت نہیں، ہر بروشر کے ریٹ لازمی چیک کریں)","Read without AI (offline — no key needed; check every brochure's rates)","القراءة بدون ذكاء اصطناعي");
 l.querySelector("input").onchange=function(){window.__aiOffBatch=this.checked;try{localStorage.setItem("tc-boff",this.checked?"1":"")}catch(x){}};var pk=$("bRead_pk");(pk||b).insertAdjacentElement("afterend",l)}
try{window.__aiOffBatch=localStorage.getItem("tc-boff")==="1"}catch(x){}

/* --- offline: one tap stores everything the app needs, plus an online/offline badge --- */
function appBase(){var s=document.querySelector('script[src*="ai/ai.js"]');try{return new URL("../",s?s.src:location.href).href}catch(x){return location.href}}
var OFF_FILES=["index.html","rates/index.html","brochure/index.html","privacy.html","letterhead.jpg","sky_blank.jpg","fonts/jn.woff","brochure/bg.jpg","brochure/bg2.jpg","brochure/sky_bg.jpg","brochure/sky_bg2.jpg","brochure/card_makkah.png","brochure/card_madina.png","brochure/pdf.min.mjs","brochure/pdf.worker.min.mjs","rates/bg2.jpg","rates/sky_blank.jpg"];
var OFF_CDN=["https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js","https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js","https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js","https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js","https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"];
function fontCss(){var a=[].slice.call(document.querySelectorAll('link[href*="fonts.googleapis.com/css"]')).map(function(l){return l.href});
 ["https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Nastaliq+Urdu:wght@400;600;700&family=Noto+Naskh+Arabic:wght@400;600;700&display=swap",
  "https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;600;700&family=Cinzel:wght@700;800&family=Poppins:wght@400;500;600;700&display=swap",
  "https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&family=Great+Vibes&family=Montserrat:wght@600;700;800&family=Noto+Nastaliq+Urdu:wght@500;700&display=swap"].forEach(function(u){if(a.indexOf(u)<0)a.push(u)});return a}
function offState(){try{return JSON.parse(lsG("tc-offready")||"null")}catch(x){return null}}
function offCard(){var host=$("t-bk");if(!host)return;var c=$("tcOffCard");if(c&&c.dataset.lg===LG())return;if(c)c.remove();c=document.createElement("div");c.className="card";c.id="tcOffCard";c.dataset.lg=LG();c.style.marginBottom="16px";host.insertBefore(c,host.firstChild?host.firstChild.nextSibling:null);
 var st=offState();
 c.innerHTML='<h3>📥 '+T("آف لائن استعمال کے لیے تیار کریں","Get ready for offline use","التجهيز للعمل دون إنترنت")+'</h3><p class="note" style="margin-top:0">'+T("انٹرنیٹ ہو تو ایک بار دبائیں: بروشر کی تصویریں، فونٹ، PDF، بغیر AI پڑھائی کا پروگرام وغیرہ اسی موبائل/کمپیوٹر میں محفوظ ہو جائیں گے، پھر ساری ایپ بغیر انٹرنیٹ چلے گی۔ تقریباً 30 سے 60 MB۔","Tap once while online: brochure pictures, fonts, PDF tools and the offline reader are stored on this device, then the whole app works without internet. About 30–60 MB.","اضغط مرة واحدة مع وجود الإنترنت لحفظ كل ما يلزم للعمل دون إنترنت.")+'</p>'+
 '<div class="btns"><button type="button" id="offGo">'+(st?T("دوبارہ تیار کریں (تازہ کریں)","Prepare again (refresh)","إعادة التجهيز"):T("ابھی تیار کریں","Prepare now","جهّز الآن"))+'</button></div><p class="note" id="offMsg">'+(st?"✅ "+T("تیار ہے — آخری بار: ","Ready — last time: ","جاهز — آخر مرة: ")+new Date(st.t).toLocaleString():"")+'</p>';
 $("offGo").onclick=offPrep}
async function offPrep(){var m=$("offMsg"),b=$("offGo");if(!navigator.onLine){m.textContent=T("ابھی انٹرنیٹ نہیں — انٹرنیٹ چلا کر دوبارہ دبائیں۔","No internet now — connect and tap again.","لا يوجد إنترنت.");return}
 b.disabled=true;var base=appBase(),list=OFF_FILES.map(function(f){return base+f}).concat(OFF_CDN),ok=0,bad=0;
 function say(t){m.textContent=t}
 try{var css=fontCss();for(var i=0;i<css.length;i++){try{var r=await fetch(css[i]);var tx=await r.text();(tx.match(/\/\*\s*(latin|arabic)\s*\*\/[\s\S]*?url\((https:[^)]+)\)/g)||[]).forEach(function(blk){var u=/url\((https:[^)]+)\)/.exec(blk);if(u&&list.indexOf(u[1])<0)list.push(u[1])});ok++}catch(x){bad++}}}catch(x){}
 var n=list.length,idx=0;
 async function one(){while(idx<list.length){var u=list[idx++];try{var r=await fetch(u,{cache:"reload"});if(r.ok||r.type==="opaque"){await r.arrayBuffer();ok++}else bad++}catch(x){bad++}say(T("محفوظ ہو رہا ہے… ","Saving… ","جارٍ الحفظ… ")+(ok+bad)+" / "+(n+3))}}
 await Promise.all([one(),one(),one(),one()]);
 /* run the offline reader once so its language file is stored too */
 say(T("بغیر AI پڑھائی کا پروگرام تیار ہو رہا ہے… (ایک دو منٹ)","Preparing the offline reader… (a minute or two)","تجهيز القارئ…"));
 try{var cv=document.createElement("canvas");cv.width=320;cv.height=80;var x=cv.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,320,80);x.fillStyle="#000";x.font="bold 36px Arial";x.fillText("MAKKAH 2026",10,52);
  var bl=await new Promise(function(r){cv.toBlob(r,"image/png")});var X=XT();if(X.ocr){await X.ocr([bl]);ok++}}catch(x){bad++}
 b.disabled=false;lsS("tc-offready",JSON.stringify({t:Date.now(),ok:ok,bad:bad}));
 say((bad?"⚠️ ":"✅ ")+T("تیار! ","Ready! ","جاهز! ")+ok+T(" چیزیں محفوظ ہوئیں"," items stored"," عنصر")+(bad?T("، "+bad+" نہیں ہو سکیں — بعد میں دوبارہ دبا دیں۔",", "+bad+" failed — tap again later.",""):T("۔ اب ایپ بغیر انٹرنیٹ بھی پوری چلے گی۔",". The app now works fully without internet.",". التطبيق الآن يعمل بالكامل دون إنترنت.")));
 var c=$("tcOffCard");if(c)c.dataset.lg=""}
function netBadge(){var b=$("tcNet");if(!b){css();b=document.createElement("div");b.id="tcNet";b.setAttribute("translate","no");b.style.cssText="position:fixed;top:8px;inset-inline-end:8px;z-index:6400;font:600 11px/1.6 system-ui,sans-serif;padding:2px 9px;border-radius:999px;box-shadow:0 2px 6px rgba(0,0,0,.15);pointer-events:none";document.body.appendChild(b)}
 var on=navigator.onLine,sig=on+LG();if(b.dataset.sig===sig)return;b.dataset.sig=sig;b.style.background=on?"#e8f7ee":"#eceff3";b.style.color=on?"#1f7a45":"#4a5363";b.textContent=on?"🟢 "+T("آن لائن","Online","متصل"):"⚪ "+T("آف لائن","Offline","غير متصل")}
addEventListener("online",function(){netBadge();try{picker()}catch(x){}});addEventListener("offline",function(){netBadge();try{picker()}catch(x){}});

/* --- design: classic (navy & gold) or dark glass; chosen in Backup & Settings, same on every page --- */
function themeOn(){try{return localStorage.getItem("tc-theme")==="dark"}catch(x){return false}}
function themeCss(){if($("tcThemeCss"))return;var s=document.createElement("style");s.id="tcThemeCss";s.textContent=
 "html.tcdark{color-scheme:dark;--bg:#060B19;--card:rgba(15,23,42,.72);--ink:#E5E9F2;--head:#F3F6FC;--mut:#94A3B8;--line:rgba(255,255,255,.08);--soft:rgba(255,255,255,.04);--navy:#2563EB;--mid:#0F172A;--gold:#D4AF37;--gold2:#E6C766;--sh:0 8px 30px rgba(0,0,0,.35)}"+
 "html.tcdark body{background:radial-gradient(1200px 600px at 15% -10%,rgba(37,99,235,.18),transparent 60%),radial-gradient(900px 500px at 110% 10%,rgba(212,175,55,.10),transparent 55%),linear-gradient(180deg,#060B19,#0F172A) fixed!important;color:#E5E9F2}"+
 "html.tcdark .card,html.tcdark fieldset,html.tcdark .kpi,html.tcdark .tile,html.tcdark .pkg,html.tcdark .bitem,html.tcdark details{background:rgba(15,23,42,.72)!important;border-color:rgba(255,255,255,.08)!important;color:#E5E9F2;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:0 8px 30px rgba(0,0,0,.35)!important}"+
 "html.tcdark h1,html.tcdark h2,html.tcdark h3,html.tcdark legend,html.tcdark label,html.tcdark .tile b,html.tcdark .kpi b{color:#F3F6FC!important}"+
 "html.tcdark .note,html.tcdark .hint,html.tcdark small,html.tcdark .kpi span{color:#94A3B8!important}"+
 "html.tcdark input,html.tcdark select,html.tcdark textarea{background:#0B1328!important;color:#E5E9F2!important;border-color:rgba(255,255,255,.12)!important}"+
 "html.tcdark input:focus,html.tcdark select:focus,html.tcdark textarea:focus{outline:2px solid #3B82F6;border-color:#3B82F6!important}"+
 "html.tcdark button:not(.alt):not(.ghost):not(.small):not(.zi):not(.ib):not(.tile):not(.ob):not(.tcCta):not(.pill):not(.tcx):not(.tcTile),html.tcdark .gold{background:linear-gradient(180deg,#3B82F6,#2563EB)!important;color:#fff!important;border-color:#3B82F6!important;box-shadow:0 0 18px rgba(37,99,235,.45)!important}"+
 "html.tcdark button.alt,html.tcdark button.ghost,html.tcdark button.small{background:rgba(255,255,255,.05)!important;color:#E5E9F2!important;border:1px solid rgba(255,255,255,.14)!important}"+
 "html.tcdark table th{background:#0B132B!important;color:#E6C766!important}html.tcdark table td{border-color:rgba(255,255,255,.08)!important;color:#E5E9F2}"+
 "html.tcdark #zhSide{background:rgba(15,23,42,.78)!important;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border-color:rgba(255,255,255,.08)!important}"+
 "html.tcdark #zhSide .zi{background:transparent!important;border-color:transparent!important;color:#CBD5E1!important;border-radius:12px!important}"+
 "html.tcdark #zhSide .zi:hover{background:rgba(255,255,255,.05)!important}"+
 "html.tcdark #zhSide .zi.on{background:linear-gradient(90deg,#2563EB,#3B82F6)!important;color:#fff!important;box-shadow:0 0 20px rgba(37,99,235,.5)!important;position:relative}"+
 "html.tcdark #zhSide .zi.on::before{content:'';position:absolute;inset-inline-start:-8px;top:18%;bottom:18%;width:4px;border-radius:4px;background:#93C5FD;box-shadow:0 0 10px #3B82F6}"+
 "html.tcdark #zhSide .zi.on .ic{background:rgba(255,255,255,.18)!important;color:#fff!important;border-color:transparent!important}html.tcdark #zhSide .zi .tx em{color:#94A3B8!important}html.tcdark #zhSide .zi.on .tx em{color:#DBEAFE!important}"+
 "html.tcdark #zhSide .zg{color:#D4AF37!important}"+"html.tcdark .board{background:radial-gradient(120% 140% at 0% 0%,#1E3A8A 0%,#0F172A 60%,#060B19 100%)!important;border-color:rgba(212,175,55,.45)!important;color:#fff!important}html.tcdark .board *{color:inherit}html.tcdark .board b,html.tcdark .board strong{color:#F3F6FC!important}html.tcdark .board small,html.tcdark .board em{color:#93C5FD!important}"+"html.tcdark .tcOb>div{background:#0F172A!important;color:#E5E9F2!important;border-color:rgba(212,175,55,.5)!important}html.tcdark .tcOb h2{color:#F3F6FC!important}html.tcdark .tcOb p{color:#CBD5E1!important}"+"html.tcdark .tile b,html.tcdark .tile span{color:#E5E9F2}html.tcdark #zhSide .arch b{color:#E6C766!important}"+
 "html.tcdark #zhHead{background:rgba(6,11,25,.72)!important;-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border-color:rgba(255,255,255,.08)!important;color:#E5E9F2}"+
 "html.tcdark #zhHead b,html.tcdark #zhHead span{color:#F3F6FC}html.tcdark #zhHead small{color:#94A3B8}"+
 "html.tcdark img.slip,html.tcdark canvas#cv{box-shadow:0 20px 60px rgba(0,0,0,.55);border-radius:16px}"+
 ".tcCta{display:block;width:100%;margin:8px 0 14px;padding:11px 12px;border-radius:12px;border:0;cursor:pointer;font:700 14px/1.4 Inter,'Noto Naskh Arabic',sans-serif;color:#fff;text-align:center;text-decoration:none;background:linear-gradient(180deg,#3B82F6,#2563EB);box-shadow:0 0 20px rgba(37,99,235,.5)}"+
 "html:not(.tcdark) .tcCta{background:linear-gradient(180deg,#e3c676,#C9A23F);color:#102B50;box-shadow:0 6px 16px rgba(201,162,63,.35)}"+
 ".tcQBar{position:sticky;top:64px;z-index:50;display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px;padding:10px 12px;border-radius:14px;background:var(--card);border:1px solid var(--line);box-shadow:var(--sh)}"+
 "html.tcdark .tcQBar{background:rgba(15,23,42,.78);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}"+
 ".tcQBar .qid{font:800 15px/1.3 Inter,sans-serif;color:var(--head)}.tcQBar .qsub{font-size:12px;color:var(--mut);margin-inline-end:auto}"+
 ".tcQBar .pill{padding:3px 12px;border-radius:999px;font:700 12px/1.6 Inter,sans-serif;cursor:pointer;border:1px solid}.tcQBar .pill.d{background:rgba(234,179,8,.15);color:#a16207;border-color:rgba(234,179,8,.5)}.tcQBar .pill.a{background:rgba(34,197,94,.15);color:#15803d;border-color:rgba(34,197,94,.5)}"+
 "html.tcdark .tcQBar .pill.d{color:#facc15}html.tcdark .tcQBar .pill.a{color:#4ade80}"+
 "html body .tcQBar .ob{padding:6px 12px!important;border-radius:999px!important;font:600 12.5px/1.4 Inter,'Noto Naskh Arabic',sans-serif!important;background:transparent!important;color:var(--head)!important;border:1px solid var(--line)!important;box-shadow:none!important;cursor:pointer}"+
 ".tcQBar .fin{padding:7px 14px;border-radius:999px;border:0;cursor:pointer;font:700 12.5px/1.4 Inter,'Noto Naskh Arabic',sans-serif;color:#fff;background:linear-gradient(180deg,#3B82F6,#2563EB);box-shadow:0 0 16px rgba(37,99,235,.45)}"+
 "@media print{html.tcPrintQ body *{visibility:hidden!important}html.tcPrintQ #qImg{visibility:visible!important;position:fixed;left:0;top:0;width:100%!important;height:auto;box-shadow:none!important;border-radius:0!important}html.tcPrintQ body{background:#fff!important}@page{size:A4;margin:0}}";
 document.head.appendChild(s)}
(function(){try{themeCss();document.documentElement.classList.toggle("tcdark",themeOn())}catch(x){}})();
function themeCard(){var host=$("t-bk");if(!host)return;var c=$("tcThemeCard");if(c&&c.dataset.lg===LG())return;if(c)c.remove();c=document.createElement("div");c.className="card";c.id="tcThemeCard";c.dataset.lg=LG();c.style.marginBottom="16px";host.insertBefore(c,host.firstChild?host.firstChild.nextSibling:null);
 var on=themeOn();c.innerHTML='<h3>🎨 '+T("ایپ کا ڈیزائن","App design","تصميم التطبيق")+'</h3><p class="note" style="margin-top:0">'+T("اپنی پسند کا انداز چنیں — ساری سہولتیں دونوں میں ایک جیسی ہیں۔ کوٹیشن اور بروشر کی تصویریں ہمیشہ سفید ہی بنتی ہیں۔","Pick the look you like — every feature works the same in both. Quotations and brochures are always made white.","اختر الشكل الذي يعجبك — كل الميزات تعمل في الاثنين. العروض والنشرات تُصنع دائمًا بخلفية بيضاء.")+'</p>'+
  '<div class="btns"><button type="button" class="'+(on?"alt":"")+'" data-th="classic">'+T("کلاسک (نیلا سنہرا)","Classic (navy & gold)","كلاسيكي")+'</button><button type="button" class="'+(on?"":"alt")+'" data-th="dark">'+T("ڈارک گلاس (رات کا انداز)","Dark glass","زجاجي داكن")+'</button></div>';
 [].slice.call(c.querySelectorAll("[data-th]")).forEach(function(b){b.onclick=function(){try{localStorage.setItem("tc-theme",b.dataset.th)}catch(x){}document.documentElement.classList.toggle("tcdark",b.dataset.th==="dark");c.dataset.lg=""}})}
/* sidebar: big "new calculation" button at the top */
function ctaBtn(){var sd=$("zhSide");if(!sd)return;var a=sd.querySelector(".tcCta");if(a&&a.dataset.lg===LG())return;if(a)a.remove();var orn=sd.querySelector(".zs");if(!orn)return;
 a=document.createElement("button");a.type="button";a.className="tcCta";a.dataset.lg=LG();a.textContent="+ "+T("نیا عمرہ حساب","New Umrah Calculation","حساب عمرة جديد");
 a.onclick=function(){if($("t-q")&&$("mkQ1")){location.hash="#t-q";try{tab&&tab("q")}catch(x){}setTimeout(function(){var f=document.querySelector("#t-q input");if(f)f.focus();window.scrollTo({top:0,behavior:"smooth"})},150)}else location.href=appBase()+"index.html#t-q"};
 orn.insertAdjacentElement("afterend",a)}
/* quotation: action bar with number, Draft/Approved, and quick actions */
function qStat(no){try{return (JSON.parse(lsG("tc-qstat")||"{}")[no])||"d"}catch(x){return"d"}}
function qBar(){var q=$("t-q"),mk=$("mkQ1");if(!q||!mk)return;var no=(($("qNo")||{}).value||"1").trim(),pre=(lsG("hhCo")||"").indexOf("sky")>=0?"SKY":"HH",id=pre+"-Q-"+String(no).padStart(4,"0"),st=qStat(no);
 var b=$("tcQBar"),sig=id+st+LG();if(b&&b.dataset.sig===sig)return;
 if(!b){b=document.createElement("div");b.id="tcQBar";b.className="tcQBar";var first=q.querySelector("h2,h1");(first&&first.parentNode===q?first:q.firstChild).insertAdjacentElement("afterend",b)}
 b.dataset.sig=sig;
 b.innerHTML='<span class="qid">'+escP(id)+'</span><span class="pill '+st+'" title="'+T("دبا کر بدلیں","Tap to change","اضغط للتغيير")+'">'+(st==="a"?T("منظور شدہ","Approved","معتمد"):T("ڈرافٹ","Draft","مسودة"))+'</span><span class="qsub"></span>'+
  '<button type="button" class="ob" data-q="edit">✏️ '+T("ترمیم","Edit","تعديل")+'</button><button type="button" class="ob" data-q="copy">📋 '+T("کاپی","Copy","نسخ")+'</button><button type="button" class="ob" data-q="pdf">📄 '+T("PDF ڈاؤن لوڈ","Download PDF","تنزيل PDF")+'</button><button type="button" class="ob" data-q="wa">💬 '+T("واٹس ایپ","Send WhatsApp","واتساب")+'</button><button type="button" class="fin" data-q="fin">✔ '+T("مکمل کریں اور بھیجیں","Finalize & Send","اعتماد وإرسال")+'</button>';
 b.querySelector(".pill").onclick=function(){var o={};try{o=JSON.parse(lsG("tc-qstat")||"{}")}catch(x){}o[no]=st==="a"?"d":"a";lsS("tc-qstat",JSON.stringify(o));b.dataset.sig=""};
 [].slice.call(b.querySelectorAll("[data-q]")).forEach(function(x){x.onclick=function(){var k=x.dataset.q;
  if(k==="edit"){var f=q.querySelector("input");if(f){f.scrollIntoView({behavior:"smooth",block:"center"});f.focus()}}
  else if(k==="copy"){var c=$("cpyQ");if(c)c.click()}
  else if(k==="wa"){var w=$("waQ");if(w)w.click()}
  else if(k==="pdf"||k==="fin"){if(typeof qGate==="function"&&!qGate())return;window.__qPass=1;mk.click();setTimeout(function(){if(k==="pdf"){document.documentElement.classList.add("tcPrintQ");var off=function(){document.documentElement.classList.remove("tcPrintQ");removeEventListener("afterprint",off)};addEventListener("afterprint",off);setTimeout(function(){window.print()},300)}
   else{var o={};try{o=JSON.parse(lsG("tc-qstat")||"{}")}catch(e){}o[no]="a";lsS("tc-qstat",JSON.stringify(o));b.dataset.sig="";var w2=$("waQ");if(w2)w2.click()}},1800)}}})}

/* ================= next batch: quote controls, tiles, checks, templates, smart rates, mobile bar ================= */
function plus5Css(){if($("tcP5Css"))return;var s=document.createElement("style");s.id="tcP5Css";s.textContent=
 ".tcQC{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;margin:0 0 16px}"+
 ".tcQC .gc{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 16px;box-shadow:var(--sh)}"+
 "html.tcdark .tcQC .gc{background:rgba(15,23,42,.72);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}"+
 ".tcQC h4{margin:0 0 10px;font:700 14px/1.6 Inter,'Noto Naskh Arabic',sans-serif;color:var(--head);display:flex;align-items:center;gap:8px}"+
 ".tcQC h4 i{font-style:normal;width:26px;height:26px;border-radius:8px;display:inline-grid;place-items:center;background:rgba(37,99,235,.12)}"+
 ".tcQC .rw{display:flex;gap:8px;align-items:center;margin:6px 0}.tcQC .rw label{flex:1;font-size:13px;color:var(--mut);margin:0}.tcQC .rw input[type=number]{width:120px;padding:6px 8px;border-radius:10px}"+
 ".tcQC input[type=range]{width:100%;accent-color:#2563EB}.tcQC .big{font:800 22px/1.3 Inter,sans-serif;color:var(--head);direction:ltr;text-align:center}"+
 ".tcQC .sm2{display:flex;justify-content:center;gap:14px;flex-wrap:wrap;font:600 13px/1.6 Inter,sans-serif;color:var(--mut);direction:ltr}"+
 ".tcQC .ice{background:#F0F7FF;border:1px solid #BFDBFE;border-radius:12px;padding:10px;margin-top:8px}html.tcdark .tcQC .ice{background:rgba(37,99,235,.12);border-color:rgba(59,130,246,.35)}"+
 ".tcTiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}.tcQC .gc:last-child{grid-column:1/-1}"+
 "html body .tcTile{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 6px!important;border-radius:12px!important;border:1.5px solid var(--line)!important;background:transparent!important;color:var(--head)!important;cursor:pointer;font:600 12.5px/1.4 Inter,'Noto Naskh Arabic',sans-serif;box-shadow:none!important}"+
 ".tcTile b{font-size:20px;line-height:1}html body .tcTile.on{border-color:#2563EB!important;background:rgba(37,99,235,.12)!important;box-shadow:0 0 0 3px rgba(37,99,235,.18)!important;color:var(--head)!important}"+
 "html.tcdark body .tcTile{color:#E5E9F2!important;background:rgba(255,255,255,.03)!important}"+
 ".tcRoom{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 6px;border-radius:12px;border:1.5px solid var(--line)}.tcRoom.on{border-color:#2563EB;background:rgba(37,99,235,.10)}"+
 ".tcRoom span{font:600 12.5px/1.4 Inter,'Noto Naskh Arabic',sans-serif;color:var(--head)}"+
 ".tcStep{display:inline-flex;align-items:center;gap:4px;direction:ltr}.tcStep button{width:30px;height:30px;padding:0!important;border-radius:9px!important;border:1px solid var(--line)!important;background:transparent!important;color:var(--head)!important;font:700 17px/1 Inter,sans-serif!important;box-shadow:none!important;cursor:pointer}"+
 ".tcStep b{min-width:26px;text-align:center;font:700 15px/1 Inter,sans-serif;color:var(--head)}"+
 ".tcStepW{display:flex!important;align-items:center;gap:4px;direction:ltr}.tcStepW input{flex:1;min-width:0;text-align:center}"+
 "html body .tcStepW>button{flex:0 0 34px;height:38px;padding:0!important;border-radius:10px!important;border:1px solid var(--line)!important;background:transparent!important;color:var(--head)!important;font:700 18px/1 Inter,sans-serif!important;box-shadow:none!important;cursor:pointer}"+
 ".tcGapBox{margin:10px 0;padding:10px 14px;border-radius:12px;border:1.5px solid #dc2626;background:rgba(220,38,38,.07);color:#b91c1c;font-size:14px}html.tcdark .tcGapBox{color:#fca5a5}"+
 ".tcGapBox ul{margin:6px 0 0;padding-inline-start:20px}"+
 ".tcTip{margin:4px 0 0;padding:7px 10px;border-radius:10px;background:rgba(22,163,74,.08);border:1px dashed rgba(22,163,74,.5);font-size:13px;line-height:1.9}"+
 ".tcTip button{padding:2px 10px!important;font-size:12px!important;border-radius:999px!important;margin-inline-start:6px}.tcTip a{cursor:pointer;color:#2563EB;text-decoration:underline;margin-inline-end:8px}"+
 "#tcBNav{display:none}@media (max-width:900px){#tcBNav{display:flex;position:fixed;left:8px;right:8px;bottom:8px;z-index:900;justify-content:space-around;padding:6px 4px calc(6px + env(safe-area-inset-bottom));border-radius:18px;background:rgba(16,43,80,.96);box-shadow:0 10px 30px rgba(0,0,0,.3);border:1px solid rgba(214,180,91,.45)}"+
 "html.tcdark #tcBNav{background:rgba(15,23,42,.92);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border-color:rgba(59,130,246,.35)}"+
 "html body #tcBNav button{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 2px!important;border:0!important;background:transparent!important;color:#cbd5e1!important;font:600 11px/1.3 Inter,'Noto Naskh Arabic',sans-serif!important;box-shadow:none!important;border-radius:12px!important}"+
 "#tcBNav button b{font-size:19px;line-height:1.1}html body #tcBNav button.on{color:#fff!important;background:rgba(214,180,91,.22)!important}html.tcdark body #tcBNav button.on{background:linear-gradient(180deg,#3B82F6,#2563EB)!important}"+
 "body{padding-bottom:84px!important}.tcHelp{bottom:86px!important}.tcToast{bottom:92px!important}}@media print{#tcBNav{display:none!important}}"+
 ".tcQuick{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:0 0 16px}"+
 "html body .tcQuick button{display:flex;align-items:center;gap:10px;padding:12px 14px!important;border-radius:14px!important;border:1px solid var(--line)!important;background:var(--card)!important;color:var(--head)!important;font:700 13.5px/1.4 Inter,'Noto Naskh Arabic',sans-serif!important;box-shadow:var(--sh)!important;cursor:pointer;text-align:start}"+
 ".tcQuick button b{font-size:20px}html body .tcQuick button:hover{border-color:#2563EB!important}"+
 ".alert.tl{background:var(--card)!important;border:1px solid var(--line)!important;color:var(--ink)!important}.tlh{font-weight:700;margin-bottom:6px;color:var(--head)}.tlr{display:flex;gap:8px;align-items:center;margin:6px 0}.tlk{flex:0 0 58px;font-size:12px;color:var(--mut)}.tlb{flex:1;display:flex;height:26px;border-radius:8px;overflow:hidden;background:var(--soft);border:1px solid var(--line)}.tlb i{display:flex;align-items:center;justify-content:center;font-style:normal;color:#fff;font:600 12px/1 Inter,'Noto Naskh Arabic',sans-serif;white-space:nowrap;overflow:hidden;border-inline-end:2px solid rgba(255,255,255,.9)}.tlb i em{font-style:normal;padding:0 4px}.tlb i.mk{background:#B8892B}.tlb i.md{background:#15803d}.tlb i.fl{background:#2563EB}.tld span{display:inline-block;margin:6px 0 0 14px;font-size:12.5px}.tld small{color:var(--mut)}.alert .why{margin:6px 0 8px;padding-inline-start:20px;line-height:1.9;font-weight:400}.alert .fxb{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}.alert .fxb button{padding:5px 12px!important;font-size:12.5px!important;border-radius:999px!important}"+".tcWa textarea{width:100%;min-height:120px}.tcWa pre{white-space:pre-wrap;background:var(--soft);border:1px solid var(--line);border-radius:10px;padding:10px;font:14px/1.8 'Noto Naskh Arabic',Inter,sans-serif;margin:8px 0;color:var(--ink)}";
 document.head.appendChild(s)}
function fire(el){if(!el)return;el.dispatchEvent(new Event("input",{bubbles:true}));el.dispatchEvent(new Event("change",{bubbles:true}))}
function nVal(id){var e=$(id);return e?(parseFloat(e.value)||0):0}
function usdRate(){try{return +localStorage.getItem("tc-usd")||0}catch(x){return 0}}
function grand(){try{if(typeof calc!=="function"||typeof group!=="function")return null;return group(calc())}catch(x){return null}}
function rs(n){return "Rs "+Math.round(n).toLocaleString("en-US")}
var VEH=[["GMC","🚙","جی ایم سی","جي إم سي"],["HiAce","🚐","ہائی ایس","هايس"],["Coaster","🚌","کوسٹر","كوستر"],["Bus","🚍","بس","حافلة"],["Haramain Train","🚄","حرمین ٹرین","قطار الحرمين"],["Private Car","🚗","پرائیویٹ کار","سيارة خاصة"]];
var STARS=[["Economy","🏷️","اکانومی","Economy","اقتصادي"],["Budget","💼","بجٹ / سستا","Budget","فندق اقتصادي"],["2","2★","2 سٹار","2 Star","نجمتان"],["3","3★","3 سٹار","3 Star","3 نجوم"],["4","4★","4 سٹار","4 Star","4 نجوم"],["5","5★","5 سٹار","5 Star","5 نجوم"]];
var ROOMS=[["S","شیئرنگ","Sharing","مشاركة","👥"],["P","کوئنٹ","Quint","خماسي","🛏️5"],["Q","کواڈ","Quad","رباعي","🛏️4"],["T","ٹرپل","Triple","ثلاثي","🛏️3"],["B","ڈبل","Double","ثنائي","🛏️2"]];
/* quick controls card on the quotation page */
function qCtl(){var q=$("t-q"),bar=$("tcQBar");if(!q||!bar||!$("veh"))return;var c=$("tcQC");
 if(!c||c.dataset.lg!==LG()){if(c)c.remove();c=document.createElement("div");c.id="tcQC";c.className="tcQC";c.dataset.lg=LG();bar.insertAdjacentElement("afterend",c);
  c.innerHTML=
   '<div class="gc"><h4><i>💱</i>'+T("ریٹ اور منافع","Rates & margin","الأسعار والربح")+'</h4>'+
    '<div class="rw"><label>1 SAR = Rs</label><input type="number" step="0.01" data-m="sar"></div>'+
    '<div class="rw"><label>1 USD = Rs</label><input type="number" step="0.01" data-m="usd" placeholder="280"></div>'+
    '<div class="rw"><label>'+T("منافع فی بالغ","Profit per adult","الربح لكل بالغ")+'</label><b data-m="pv" style="direction:ltr;color:var(--head)"></b></div>'+
    '<input type="range" min="0" max="100000" step="500" data-m="pr">'+
   '</div>'+
   '<div class="gc"><h4><i>💰</i>'+T("کل رقم (لائیو)","Grand total (live)","الإجمالي")+'</h4><div class="ice"><div class="big" data-m="gp">—</div><div class="sm2"><span data-m="gs"></span><span data-m="gu"></span></div></div>'+
    '<button type="button" class="fin" data-m="fin" style="width:100%;margin-top:10px;padding:10px;border:0;border-radius:12px;cursor:pointer;color:#fff;font:700 14px/1.4 Inter,\'Noto Naskh Arabic\',sans-serif;background:linear-gradient(180deg,#3B82F6,#2563EB);box-shadow:0 0 16px rgba(37,99,235,.45)">✔ '+T("کوٹیشن مکمل کریں اور بھیجیں","Finalize & Send Quote","اعتماد وإرسال")+'</button></div>'+
   '<div class="gc"><h4><i>🛏️</i>'+T("کمرے","Rooms","الغرف")+'</h4><div class="tcTiles" data-m="rooms">'+ROOMS.map(function(r){return '<div class="tcRoom" data-r="'+r[0]+'"><span>'+T(r[1],r[2],r[3])+'</span><div class="tcStep"><button type="button" data-d="-1">−</button><b>0</b><button type="button" data-d="1">+</button></div></div>'}).join("")+'</div>'+
    '<p class="note" style="margin:8px 0 0;font-size:12px">'+T("شیئرنگ میں افراد، باقی میں کمرے","Sharing = persons, others = rooms","المشاركة = أفراد، والباقي = غرف")+'</p></div>'+
   '<div class="gc"><h4><i>⭐</i>'+T("ہوٹل کیٹیگری","Hotel category","فئة الفندق")+'</h4><div class="tcTiles" data-m="star">'+STARS.map(function(s){return '<button type="button" class="tcTile alt" data-v="'+s[0]+'"><b dir="ltr">'+s[1]+'</b>'+T(s[2],s[3],s[4])+'</button>'}).join("")+'</div>'+
    '<h4 style="margin-top:14px"><i>🚌</i>'+T("گاڑی / ٹرانسپورٹ","Vehicle","المركبة")+'</h4><div class="tcTiles" data-m="veh">'+VEH.map(function(v){return '<button type="button" class="tcTile alt" data-v="'+v[0]+'"><b>'+v[1]+'</b>'+T(v[2],v[0],v[3])+'</button>'}).join("")+'</div>'+
    '<p class="note" style="margin:8px 0 0;font-size:12px">'+T("چنا ہوا کوٹیشن پر «شامل ہے» میں چھپے گا۔ دوبارہ دبائیں تو ہٹ جائے گا۔","The pick prints under «Includes». Tap again to remove.","يُطبع الاختيار تحت «يشمل». اضغط مرة أخرى للإزالة.")+'</p></div>';
  var sar=c.querySelector('[data-m=sar]'),usd=c.querySelector('[data-m=usd]'),pr=c.querySelector('[data-m=pr]');
  sar.oninput=function(){var e=$("sar");e.value=sar.value;fire(e)};
  usd.oninput=function(){lsS("tc-usd",usd.value||"");c.dataset.sig=""};
  pr.oninput=function(){var e=$("profit");e.value=pr.value;fire(e)};
  c.querySelector('[data-m=rooms]').onclick=function(ev){var b=ev.target.closest("[data-d]");if(!b)return;var k=b.closest("[data-r]").dataset.r,e=$("n"+k);if(!e)return;e.value=Math.max(0,(parseFloat(e.value)||0)+(+b.dataset.d));fire(e)};
  ["star","veh"].forEach(function(m){c.querySelector('[data-m='+m+']').onclick=function(ev){var b=ev.target.closest("[data-v]");if(!b)return;var e=$(m==="star"?"qStar":"veh");e.value=e.value===b.dataset.v?"":b.dataset.v;fire(e);c.dataset.sig=""}});
  c.querySelector('[data-m=fin]').onclick=function(){var f=document.querySelector('#tcQBar [data-q=fin]');if(f)f.click()}}
 var sig=[nVal("sar"),nVal("profit"),usdRate(),$("veh").value,$("qStar").value,ROOMS.map(function(r){return nVal("n"+r[0])}).join(","),grand(),($("cur")||{}).value].join("|");
 if(c.dataset.sig===sig)return;c.dataset.sig=sig;
 var a=document.activeElement,sar=c.querySelector('[data-m=sar]'),usd=c.querySelector('[data-m=usd]'),pr=c.querySelector('[data-m=pr]');
 if(a!==sar)sar.value=$("sar").value;if(a!==usd)usd.value=usdRate()||"";var p=nVal("profit");if(+pr.max<p*1.5)pr.max=Math.ceil(p*2/1000)*1000;if(a!==pr)pr.value=p;c.querySelector('[data-m=pv]').textContent=rs(p);
 var g=grand(),R=nVal("sar"),U=usdRate();c.querySelector('[data-m=gp]').textContent=g==null?"—":rs(g);c.querySelector('[data-m=gs]').textContent=g!=null&&R?"≈ SAR "+Math.round(g/R).toLocaleString("en-US"):"";c.querySelector('[data-m=gu]').textContent=g!=null&&U?"≈ USD "+Math.round(g/U).toLocaleString("en-US"):"";
 [].slice.call(c.querySelectorAll(".tcRoom")).forEach(function(r){var n=nVal("n"+r.dataset.r);r.querySelector("b").textContent=n;r.classList.toggle("on",n>0)});
 [["star","qStar"],["veh","veh"]].forEach(function(m){var v=$(m[1]).value;[].slice.call(c.querySelectorAll('[data-m='+m[0]+'] [data-v]')).forEach(function(b){b.classList.toggle("on",b.dataset.v===v)})})}
/* +/- buttons on count boxes */
function steppers(){["nS","nP","nQ","nT","nB","nCB","nC","nI","valid"].forEach(function(id){var e=$(id);if(!e||e.dataset.st)return;e.dataset.st="1";var w=document.createElement("div");w.className="tcStepW";e.parentNode.insertBefore(w,e);
 var m=document.createElement("button"),p=document.createElement("button");m.type=p.type="button";m.textContent="−";p.textContent="+";m.setAttribute("aria-label","-1");p.setAttribute("aria-label","+1");
 w.appendChild(m);w.appendChild(e);w.appendChild(p);[[m,-1],[p,1]].forEach(function(x){x[0].onclick=function(){e.value=Math.max(0,(parseFloat(e.value)||0)+x[1]);fire(e)}})})}
/* quotation check before making it: missing info is listed in red */
function qGaps(){var g=[];try{
 if(!($("cn").value||"").trim())g.push(T("کلائنٹ کا نام نہیں","No client name","لا يوجد اسم العميل"));
 if(!$("tdate").value)g.push(T("روانگی کی تاریخ نہیں","No departure date","لا يوجد تاريخ المغادرة"));
 var H=(window.__tc||{}).H;if(H)H.forEach(function(h,i){var n=(i+1)+". "+(h.c==="mk"?T("مکہ","Makkah","مكة"):T("مدینہ","Madinah","المدينة"));if(!(h.name||"").trim())g.push(n+" — "+T("ہوٹل کا نام نہیں","no hotel name","لا اسم فندق"));if(!(+h.n>0))g.push(n+" — "+T("راتیں نہیں","no nights","لا ليالٍ"))});
 var rooms=ROOMS.reduce(function(a,r){return a+nVal("n"+r[0])},0);if(!rooms)g.push(T("کوئی کمرہ یا شیئرنگ افراد نہیں لکھے","No rooms or sharing persons","لا غرف"));
 else{var o=typeof calc==="function"?calc():null;if(o)ROOMS.forEach(function(r){if(nVal("n"+r[0])&&o[r[0]]==null)g.push(T(r[1]+" کا روم ریٹ خالی ہے",r[2]+" room rate is empty",r[3]+": السعر فارغ"))})}
 if(!nVal("sar"))g.push(T("ریال کا ریٹ نہیں","No SAR rate","لا سعر للريال"));
}catch(x){}return g}
var qArm=0;
function qGate(){var g=qGaps(),box=$("tcQGap");if(!g.length){if(box)box.remove();return true}
 if(Date.now()-qArm<10000){if(box)box.remove();qArm=0;return true}
 qArm=Date.now();if(!box){box=document.createElement("div");box.id="tcQGap";box.className="tcGapBox";var m=$("msgQ");m.parentNode.insertBefore(box,m)}
 box.innerHTML="⛔ <b>"+T("کوٹیشن میں یہ کمی ہے:","This quotation is missing:","ينقص العرض:")+"</b><ul>"+g.map(function(x){return"<li>"+escP(x)+"</li>"}).join("")+"</ul><small>"+T("پہلے یہ بھر دیں۔ پھر بھی بنانی ہو تو 10 سیکنڈ کے اندر دوبارہ دبائیں۔","Fill these first. To make it anyway, press again within 10 seconds.","أكمل هذه أولًا. ولإنشائه رغم ذلك اضغط مرة أخرى خلال 10 ثوانٍ.")+"</small>";
 box.scrollIntoView({behavior:"smooth",block:"center"});return false}
function qGateBind(){var mk=$("mkQ1");if(!mk||mk.dataset.gate)return;mk.dataset.gate="1";mk.addEventListener("click",function(e){if(window.__qPass){window.__qPass=0;return}if(!qGate()){e.stopImmediatePropagation();e.preventDefault()}},true)}
/* WhatsApp message templates */
var WAT=[["q",T("کوٹیشن بھیجنا","Send quotation","إرسال العرض"),"محترم {name} صاحب،\nآپ کے عمرہ پیکج کی کوٹیشن ({qno}) حاضر ہے۔\nکل رقم: {total}\nروانگی: {date}\nکوئی سوال ہو تو اسی نمبر پر رابطہ کریں۔\n{company}"],
 ["f",T("فالو اپ","Follow-up","متابعة"),"محترم {name} صاحب،\nآپ کو بھیجی گئی کوٹیشن ({qno}) کے بارے میں پوچھنا تھا — کیا آپ نے فیصلہ کر لیا؟ سیٹیں اور ہوٹل ریٹ محدود وقت کے لیے ہیں۔\n{company}"],
 ["p",T("ادائیگی کی یاد دہانی","Payment reminder","تذكير بالدفع"),"محترم {name} صاحب،\nیاد دہانی: آپ کی بکنگ ({qno}) کی باقی ادائیگی ابھی واجب ہے۔ برائے مہربانی جلد ادا کر دیں تاکہ ٹکٹ اور ہوٹل کنفرم رہیں۔\n{company}"],
 ["c",T("بکنگ کنفرم","Booking confirmed","تأكيد الحجز"),"مبارک ہو {name} صاحب!\nآپ کی عمرہ بکنگ کنفرم ہو گئی ہے۔\nروانگی: {date}\nواپسی: {return}\nسفر کی تفصیل والا واؤچر جلد بھیج دیا جائے گا۔\n{company}"],
 ["v",T("ویزا آ گیا","Visa received","وصلت التأشيرة"),"محترم {name} صاحب،\nخوشخبری — آپ کا عمرہ ویزا آ گیا ہے۔ سفر کی تیاری شروع کر دیں۔\n{company}"],
 ["d",T("روانگی کی یاد دہانی","Departure reminder","تذكير بالسفر"),"محترم {name} صاحب،\nیاد دہانی: آپ کی روانگی {date} کو ہے۔ پاسپورٹ، ٹکٹ، ویزا کی کاپی اور احرام ساتھ رکھیں۔ فلائٹ سے 4 گھنٹے پہلے ایئرپورٹ پہنچیں۔\n{company}"],
 ["t",T("واپسی پر شکریہ","Thank you after return","شكر بعد العودة"),"محترم {name} صاحب،\nاللہ آپ کا عمرہ قبول فرمائے۔ ہمارے ساتھ سفر کرنے کا شکریہ۔ اپنے عزیزوں کو بھی ہمارا نمبر دیں۔\n{company}"]];
function waFill(t){var g=grand(),r="";try{r=typeof sched==="function"?sched().ret:""}catch(x){}
 var co="HH Travel & Tours",TC=window.__tc||{};try{if(TC.co)co=TC.co()}catch(x){}
 var no=String(($("qNo")||{}).value||"1").padStart(4,"0"),fm=function(d){try{return d?(TC.dU?TC.dU(d):d):"—"}catch(x){return d||"—"}};
 return t.replace(/\{name\}/g,($("cn").value||"").trim()||"—").replace(/\{qno\}/g,((lsG("hhCo")||"").indexOf("sky")>=0?"SKY":"HH")+"-Q-"+no).replace(/\{total\}/g,g==null?"—":(typeof fmtS==="function"?fmtS(g):rs(g))).replace(/\{date\}/g,fm($("tdate").value)).replace(/\{return\}/g,fm(r)).replace(/\{company\}/g,co).replace(/\{phone\}/g,$("cp").value||"")}
function waPhone(){var p=String(($("cp")||{}).value||"").replace(/\D/g,"");if(/^03\d{9}$/.test(p))p="92"+p.slice(1);else if(/^3\d{9}$/.test(p))p="92"+p;else if(/^0092/.test(p))p=p.slice(2);return p}
function waTpl(){var q=$("t-q"),anchor=$("tcQC");if(!q||!anchor)return;var c=$("tcWa");
 if(!c||c.dataset.lg!==LG()){if(c)c.remove();c=document.createElement("details");c.id="tcWa";c.className="card tcWa";c.dataset.lg=LG();c.style.marginBottom="16px";anchor.insertAdjacentElement("afterend",c);
  c.innerHTML='<summary>💬 '+T("واٹس ایپ میسج سانچے (تیار پیغامات)","WhatsApp message templates","قوالب رسائل واتساب")+'</summary><div style="margin-top:10px">'+
   '<select data-w="s">'+WAT.map(function(w){return'<option value="'+w[0]+'">'+escP(w[1])+'</option>'}).join("")+'</select>'+
   '<p class="note" style="margin:8px 0 4px">'+T("سانچہ (اپنی مرضی سے بدل سکتے ہیں — خود محفوظ ہو جاتا ہے)۔ خالی جگہیں: {name} {qno} {total} {date} {return} {company}","Template (edit freely — saves itself). Blanks: {name} {qno} {total} {date} {return} {company}","القالب (عدّله كما تشاء — يُحفظ تلقائيًا). الفراغات: {name} {qno} {total} {date} {return} {company}")+'</p><textarea data-w="t" dir="auto"></textarea>'+
   '<p class="note" style="margin:8px 0 0">'+T("کلائنٹ کو جانے والا پیغام:","Message the client gets:","الرسالة:")+'</p><pre data-w="p" dir="auto"></pre>'+
   '<div class="btns"><button type="button" data-w="c">📋 '+T("کاپی","Copy","نسخ")+'</button><button type="button" class="alt" data-w="o">💬 '+T("واٹس ایپ پر کھولیں","Open in WhatsApp","فتح واتساب")+'</button><button type="button" class="alt" data-w="r">↺ '+T("اصل سانچہ واپس","Restore original","استعادة")+'</button></div><p class="msg" data-w="m"></p></div>';
  var sel=c.querySelector('[data-w=s]'),ta=c.querySelector('[data-w=t]'),pre=c.querySelector('[data-w=p]'),msg=c.querySelector('[data-w=m]');
  var my=function(){try{return JSON.parse(lsG("tc-watpl")||"{}")}catch(x){return{}}},def=function(k){return(WAT.filter(function(w){return w[0]===k})[0]||WAT[0])[2]};
  var load=function(){ta.value=my()[sel.value]||def(sel.value);pre.textContent=waFill(ta.value)};
  sel.onchange=load;ta.oninput=function(){var o=my();o[sel.value]=ta.value;lsS("tc-watpl",JSON.stringify(o));pre.textContent=waFill(ta.value)};
  c.querySelector('[data-w=r]').onclick=function(){var o=my();delete o[sel.value];lsS("tc-watpl",JSON.stringify(o));load()};
  c.querySelector('[data-w=c]').onclick=function(){var t=waFill(ta.value);(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){msg.textContent="✔ "+T("کاپی ہو گیا","Copied","تم النسخ")},function(){msg.textContent=T("کاپی نہیں ہو سکا — اوپر والا پیغام ہاتھ سے کاپی کریں","Could not copy — copy it by hand","تعذّر النسخ — انسخه يدويًا")})};
  c.querySelector('[data-w=o]').onclick=function(){var p=waPhone();window.open("https://wa.me/"+(p||"")+"?text="+encodeURIComponent(waFill(ta.value)),"_blank")};
  c.addEventListener("toggle",function(){if(c.open)load()});load()}
 else if(c.open&&document.activeElement!==c.querySelector('[data-w=t]')){var pre2=c.querySelector('[data-w=p]'),t2=waFill(c.querySelector('[data-w=t]').value);if(pre2.textContent!==t2)pre2.textContent=t2}}
/* smart rates: same hotel cheaper elsewhere, and cheapest hotels of the same city */
function smartRates(){var TC=window.__tc||{},H=TC.H,NM=TC.NM;if(!H||!NM||typeof catalog!=="function")return;var st=null;try{st=sched()}catch(x){}
 H.forEach(function(h,i){var info=$("hinfo-"+i);if(!info)return;var tip=$("tcTip-"+i),ci=st&&st.st[i]?st.st[i].i:"",cat;try{cat=catalog(ci||new Date().toISOString().slice(0,10))}catch(x){return}
  var ok=function(x){return !ci||!x.from||!x.to||(ci>=x.from&&ci<=x.to)};
  var k=NM(h.name),same=k?cat.filter(function(x){return x.c===h.c&&NM(x.name)===k&&+x.Q>0&&ok(x)}).sort(function(a,b){return a.Q-b.Q}):[];
  var cur=+h.Q||0,best=same[0],parts=[];
  if(best&&cur&&Math.round(best.Q)<cur&&h.rinfo&&!(h.rinfo.key===best.key&&h.rinfo.idx===best.idx))parts.push('💡 '+T("یہی ہوٹل «"+escP(best.label)+"» میں کواڈ "+Math.round(best.Q)+" ریال (آپ "+cur+" لگا رہے ہیں)","Same hotel in «"+escP(best.label)+"»: quad SAR "+Math.round(best.Q)+" (you use "+cur+")","")+' <button type="button" class="sm alt" data-ap="'+i+'">'+T("یہ ریٹ لگائیں","Use this rate","استخدم")+'</button>');
  var seen={},alt=cat.filter(function(x){if(x.c!==h.c||!(+x.Q>0)||!ok(x)||NM(x.name)===k)return false;var n=NM(x.name);if(seen[n]&&seen[n]<=x.Q)return false;seen[n]=x.Q;return true}).sort(function(a,b){return a.Q-b.Q});
  var uniq=[],un={};alt.forEach(function(x){var n=NM(x.name);if(!un[n]&&uniq.length<3){un[n]=1;uniq.push(x)}});
  if(uniq.length&&(!cur||uniq[0].Q<cur))parts.push('🏷️ '+T("اسی شہر کے سستے ہوٹل:","Cheapest in this city:","الأرخص:")+' '+uniq.map(function(x){return'<a data-nm="'+i+'" data-v="'+escP(x.name)+'">'+escP(x.name)+' ('+Math.round(x.Q)+')</a>'}).join(""));
  var html=parts.join("<br>"),sig=html;if(!html){if(tip)tip.remove();return}
  if(!tip){tip=document.createElement("p");tip.className="tcTip full";tip.id="tcTip-"+i;info.insertAdjacentElement("afterend",tip)}
  if(tip.dataset.sig!==sig){tip.dataset.sig=sig;tip.innerHTML=html;
   tip.onclick=function(ev){var a=ev.target.closest("[data-ap]"),n=ev.target.closest("[data-nm]");
    if(a&&best){["S","P","Q","T","B"].forEach(function(kk){h[kk]=Math.round(best[kk]||0)});h.auto=false;delete h.bands;if(typeof hotelsUI==="function")hotelsUI();if(typeof render==="function")render();if(typeof save==="function")save()}
    if(n){var el=document.querySelector('[data-h="'+n.dataset.nm+'"][data-k="name"]');if(el){el.value=n.dataset.v;fire(el)}}}}})}
/* phone/tablet: bottom navigation bar */
function bNav(){var sd=$("zhSide");if(!sd)return;var b=$("tcBNav"),items=[["home","🏠",T("ڈیش بورڈ","Home","الرئيسية")],["q","🧮",T("کوٹیشن","Quote","عرض")],["crm","👥","CRM"],["r","🧾",T("رسید","Payments","الدفع")],["@menu","☰",T("مزید","More","المزيد")]];
 if(!b||b.dataset.lg!==LG()){if(b)b.remove();b=document.createElement("nav");b.id="tcBNav";b.dataset.lg=LG();b.setAttribute("aria-label","Quick navigation");
  b.innerHTML=items.map(function(it){return'<button type="button" data-bn="'+it[0]+'"><b>'+it[1]+'</b>'+escP(it[2])+'</button>'}).join("");document.body.appendChild(b);
  b.onclick=function(ev){var x=ev.target.closest("[data-bn]");if(!x)return;var k=x.dataset.bn;if(k==="@menu"){var m=$("zhBurger");if(m)m.click();return}
   var t=sd.querySelector('[data-zk="'+k+'"]');if(t)t.click();else location.href=appBase()+"index.html#t-"+k;window.scrollTo({top:0})}}
 var on=sd.querySelector(".zi.on"),k=on?on.dataset.zk:"";[].slice.call(b.querySelectorAll("[data-bn]")).forEach(function(x){x.classList.toggle("on",x.dataset.bn===k)})}
/* dashboard: quick actions */
function quickAct(){var h=$("t-home");if(!h)return;var c=$("tcQuick");if(c&&c.dataset.lg===LG())return;if(c)c.remove();var first=h.querySelector("h2");if(!first)return;
 c=document.createElement("div");c.id="tcQuick";c.className="tcQuick";c.dataset.lg=LG();
 var A=[["q","🧮",T("نئی کوٹیشن","New quotation","عرض جديد")],["r","🧾",T("رسید بنائیں","Make receipt","إنشاء إيصال")],["crm","👥",T("انکوائریاں (CRM)","Enquiries (CRM)","الاستفسارات")],["v","🎫",T("بکنگ واؤچر","Booking voucher","قسيمة")],["@brochure","🖼️",T("پیکج فلائر","Package flyer","نشرة")],["@rates","🏨",T("ریٹ شیٹ","Rate sheet","جدول الأسعار")]];
 c.innerHTML=A.map(function(a){return'<button type="button" data-qa="'+a[0]+'"><b>'+a[1]+'</b>'+escP(a[2])+'</button>'}).join("");var kp=h.querySelector(".kpi"),an=kp&&kp.parentNode!==h?kp.parentNode:null;if(an)an.insertAdjacentElement("beforebegin",c);else first.insertAdjacentElement("afterend",c);
 c.onclick=function(ev){var b=ev.target.closest("[data-qa]");if(!b)return;var k=b.dataset.qa;if(k==="q"){var n=document.querySelector(".tcCta");if(n){n.click();return}}var t=document.querySelector('#zhSide [data-zk="'+k+'"]');if(t)t.click()}}
/* reminders: a phone/computer notification once a day when follow-ups or dues are waiting */
function remCard(){var host=$("t-bk");if(!host||!("Notification" in window))return;var c=$("tcRemCard");if(c&&c.dataset.lg===LG()&&c.dataset.p===Notification.permission)return;if(c)c.remove();
 c=document.createElement("div");c.className="card";c.id="tcRemCard";c.dataset.lg=LG();c.dataset.p=Notification.permission;c.style.marginBottom="16px";var th=$("tcThemeCard");(th||host.firstChild).insertAdjacentElement("afterend",c);
 var on=Notification.permission==="granted"&&lsG("tc-rem")!=="0";
 c.innerHTML='<h3>🔔 '+T("یاد دہانی نوٹیفکیشن","Reminder notifications","إشعارات التذكير")+'</h3><p class="note" style="margin-top:0">'+T("دن میں ایک بار بتائے گا کہ آج کتنے فالو اپ اور واجب الادا رقمیں باقی ہیں (جب ایپ کھولیں)۔","Once a day it tells you how many follow-ups and dues are waiting (when you open the app).","مرة في اليوم يخبرك بعدد المتابعات والمبالغ المستحقة (عند فتح التطبيق).")+'</p>'+
  (Notification.permission==="denied"?'<p class="note" style="color:var(--red)">'+T("براؤزر میں نوٹیفکیشن بند ہیں — براؤزر کی سیٹنگ سے اس سائٹ کے لیے اجازت دیں۔","Notifications are blocked in the browser — allow them for this site in browser settings.","الإشعارات محظورة في المتصفح — اسمح بها لهذا الموقع من إعدادات المتصفح.")+'</p>':
  '<div class="btns"><button type="button" data-rm="1" class="'+(on?"alt":"")+'">'+(on?"✔ "+T("چالو ہے","On","مفعّل"):T("چالو کریں","Turn on","تفعيل"))+'</button>'+(on?'<button type="button" class="alt" data-rm="0">'+T("بند کریں","Turn off","إيقاف")+'</button>':'')+'</div>');
 c.onclick=function(ev){var b=ev.target.closest("[data-rm]");if(!b)return;if(b.dataset.rm==="0"){lsS("tc-rem","0");c.dataset.p=""}else{lsS("tc-rem","1");Notification.requestPermission().then(function(){c.dataset.p="";lsS("tc-remD","");remind()})}}}
function remind(){try{if(!("Notification" in window)||Notification.permission!=="granted"||lsG("tc-rem")==="0")return;var d=new Date().toISOString().slice(0,10);if(lsG("tc-remD")===d)return;
 var i=document.querySelector("#zhBell i"),n=i?parseInt(i.textContent,10)||0:0;if(!n)return;lsS("tc-remD",d);
 new Notification(T("ٹریول کیلکولیٹر — آج کے کام","Travel Calculator — today's tasks","حاسبة السفر"),{body:T(n+" فالو اپ / واجب الادا رقم باقی ہیں۔ دیکھنے کے لیے ایپ میں گھنٹی دبائیں۔",n+" follow-ups / dues are waiting. Tap the bell in the app.",""),icon:appBase()+"icon-192.png"})}catch(x){}}
var p5Init=0;
function plus5(){plus5Css();bNav();if($("t-q")){qCtl();steppers();qGateBind();waTpl();smartRates()}quickAct();remCard();[].forEach.call(document.querySelectorAll("#tcQBar .ob,#tcQC button:not(.fin),#tcBNav button,#tcQuick button,.tcStepW>button,.tcTip button"),function(b){b.classList.add("tcx","alt")});if(!p5Init){p5Init=1;setTimeout(remind,6000)}}
function plusTick(){pinCard();logCard();useCard();ppPlace();storyBtn();rlCard();bOff();offCard();netBadge();themeCard();ctaBtn();qBar();try{plus5()}catch(x){console.warn(x)}}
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
document.addEventListener("DOMContentLoaded",function(){if(!window.TC_STANDALONE)return;css();pinLock();locks();textBox();picker();helpBtn();plusTick();if(!$("tcPin"))setTimeout(onboard,800);setInterval(function(){css();textBox();picker();locks();plusTick()},1500)});
addEventListener("zh-change",function(){["tcPinCard","tcLogCard","tcStory","tcRlCard","tcOffCard","tcThemeCard","tcQBar","tcQC","tcWa","tcBNav","tcQuick","tcRemCard"].forEach(function(i){var e=$(i);if(e)e.remove()});var u=$("tcUseCard");if(u)u.dataset.sig=""});
})();
