(function(){
  function fitMenu(){
    try {
      var header = document.querySelector(".whb-general-header .container");
      var navWrap = document.querySelector(".wd-header-main-nav .menu.wd-nav-main");
      if (!header || !navWrap) return;

      navWrap.style.columnGap = "";
      var links = navWrap.querySelectorAll(":scope > li > a.woodmart-nav-link .nav-link-text");
      links.forEach(function(el){ el.style.fontSize = ""; });

      var tries = 0, maxTries = 10;
      var gap = 24;
      var fs  = 14;
      function overflows(){
        var rect = navWrap.getBoundingClientRect();
        var hrect = header.getBoundingClientRect();
        return rect.width > (hrect.width - 280);
      }
      while (overflows() && tries < maxTries) {
        tries++;
        if (gap > 12) gap -= 2;
        else if (fs > 12) fs -= 1;
        else break;
        navWrap.style.columnGap = gap + "px";
        links.forEach(function(el){ el.style.fontSize = fs + "px"; });
      }
    } catch(e){}
  }

  window.addEventListener("load", function(){
    fitMenu();
    setTimeout(fitMenu, 300);
  });
  window.addEventListener("resize", fitMenu);
})();
(function(){
  // fade-up animation mimic for Elementor
  function fadeUp() {
    const els = document.querySelectorAll('[data-animate="fade-up"]');
    const vh = window.innerHeight * 0.9;
    els.forEach(el=>{
      const rect = el.getBoundingClientRect();
      if(rect.top < vh) el.classList.add('fade-up-in');
    });
  }
  window.addEventListener('scroll', fadeUp);
  window.addEventListener('load', fadeUp);
})();
