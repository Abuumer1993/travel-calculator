/* Travel Calculator — standalone (APK/EXE) bridge.
   Inside Claude the page has window.claude; outside it we provide the same "sample" API
   through APP_AI (own Gemini key, or the admin's AI service after approval). */
(function(){
  if(window.claude&&window.claude.use)return;
  window.TC_STANDALONE=true;
  window.claude={use:async function(n){return n==='sample'&&window.APP_AI?window.APP_AI.sample:null}};
})();
