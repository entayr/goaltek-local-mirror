(function(){
  if(typeof window==='undefined')return;
  function tryInit(){
    if(window.RS_MODULES?.modules?.woodmartslider){
      try{window.RS_MODULES.modules.woodmartslider.init();console.log("[RevSlider] initialized");}catch(e){console.warn(e);}
      return true;
    }
    return false;
  }
  let tries=0;const t=setInterval(()=>{if(tryInit()||++tries>60)clearInterval(t);},250);
  window.addEventListener("load",()=>setTimeout(tryInit,500));
})();
