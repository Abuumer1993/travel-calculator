/* Travel Calculator — standalone (APK/EXE) bridge.
   Inside Claude the page has window.claude; outside it we provide the same APIs:
   "sample" through APP_AI (own Gemini key, or the admin's AI service after approval),
   and "downloads" through the browser's normal file download. */
(function(){
  if(window.claude&&window.claude.use)return;
  window.TC_STANDALONE=true;
  var DL={save:async function(o){
    o=o||{};var d=o.data,b=d instanceof Blob?d:new Blob([d==null?'':d],{type:typeof d==='string'?'text/plain;charset=utf-8':'application/octet-stream'});
    var u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=o.filename||'file';a.rel='noopener';a.style.display='none';
    document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(u)},60000);return {ok:true};
  }};
  window.claude={use:async function(n){return n==='sample'&&window.APP_AI?window.APP_AI.sample:n==='downloads'?DL:null}};
  /* the Claude-account backup card has no meaning outside Claude: hide it (file backup stays) */
  document.addEventListener('DOMContentLoaded',function(){var b=document.getElementById('cSave');var c=b&&b.closest('.card');if(c)c.style.display='none'});
})();
