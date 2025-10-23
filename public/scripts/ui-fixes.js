/* Back-to-top */
(function(){
  var btn = document.getElementById('backToTop');
  if(!btn){
    btn = document.createElement('button');
    btn.id = 'backToTop';
    btn.setAttribute('aria-label','Back to top');
    btn.innerHTML = '↑';
    document.body.appendChild(btn);
  }
  var onScroll = function(){
    if(window.scrollY > 300) btn.classList.add('is-visible'); else btn.classList.remove('is-visible');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', function(){ window.scrollTo({top:0,behavior:'smooth'}); });
})();

/* Hover enlarge for category tiles */
(function(){
  var tiles = document.querySelectorAll('.wd-banner, .category-card, .wd-hover-effect');
  tiles.forEach(function(t){
    t.addEventListener('mouseenter', function(){
      var img = t.querySelector('img'); if(img) img.style.transform = 'scale(1.05)';
      var title = t.querySelector('a, .banner-title, .nav-link-text'); if(title) title.style.color = '#fdd100';
    });
    t.addEventListener('mouseleave', function(){
      var img = t.querySelector('img'); if(img) img.style.transform = '';
      var title = t.querySelector('a, .banner-title, .nav-link-text'); if(title) title.style.color = '';
    });
  });
})();
