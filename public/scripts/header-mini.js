(function(){
  function ready(fn){ if(document.readyState!=="loading"){fn()} else {document.addEventListener("DOMContentLoaded",fn)} }

  ready(function(){
    // 1) Без переноса в главном меню + авто-ужатие промежутков
    var nav = document.querySelector(".wd-header-main-nav .wd-nav-main");
    if(nav){
      nav.style.whiteSpace = "nowrap";
      nav.style.flexWrap = "nowrap";
      var items = nav.querySelectorAll(":scope > li > a.woodmart-nav-link .nav-link-text, :scope > li > a.woodmart-nav-link");
      function adjustGaps(){
        var w = nav.getBoundingClientRect().width;
        // Базовые зазоры темы + понижаем их, если не влезает
        var gap = 28; // px
        if(w < 980) gap = 18;
        if(w < 860) gap = 12;
        if(w < 780) gap = 8;
        nav.style.columnGap = gap+"px";
      }
      window.addEventListener("resize", adjustGaps, {passive:true});
      adjustGaps();
    }

    // 2) Простая логика дропдауна: hover на десктопе и tap на тач-устройствах
    var roots = document.querySelectorAll(".wd-header-main-nav .menu > li.menu-item-has-children");
    roots.forEach(function(li){
      var link = li.querySelector(":scope > a.woodmart-nav-link");
      if(!link) return;

      // hover (desktop)
      li.addEventListener("mouseenter", function(){ li.classList.add("wd-open"); });
      li.addEventListener("mouseleave", function(){ li.classList.remove("wd-open"); });

      // tap (touch)
      link.addEventListener("touchend", function(e){
        if(!li.classList.contains("wd-open")){
          e.preventDefault();
          li.classList.add("wd-open");
          // закрыть остальные
          roots.forEach(function(other){ if(other!==li) other.classList.remove("wd-open"); });
        }
      });
    });

    // 3) Фикс высоты шапки (как у woodmart): добавим отступ для контента
    var header = document.querySelector("header.whb-header");
    var pageMain = document.querySelector("main#page") || document.querySelector("main");
    function fixOffset(){
      if(header && pageMain){
        var h = header.getBoundingClientRect().height;
        pageMain.style.marginTop = h ? (0)+"px" : "0px"; // шапка не фиксируется сверху, смещение = 0
      }
    }
    window.addEventListener("resize", fixOffset, {passive:true});
    fixOffset();
  });
})();
