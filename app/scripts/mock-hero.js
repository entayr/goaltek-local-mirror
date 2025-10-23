/* global Swiper */
(function () {
  function init() {
    var el = document.querySelector('#mock-hero');
    if (!el || typeof Swiper === 'undefined') return;

    new Swiper('#mock-hero', {
      loop: true,
      effect: 'fade',
      autoplay: { delay: 4000, disableOnInteraction: false },
      speed: 600,
      pagination: { el: '#mock-hero .swiper-pagination', clickable: true },
      navigation: {
        nextEl: '#mock-hero .swiper-button-next',
        prevEl: '#mock-hero .swiper-button-prev'
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
