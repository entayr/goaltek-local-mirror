(function(){
  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }

  function init(){
    var snap = document.querySelector('[data-hero-snapshot], .snapshot-hero, .rs-snapshot, .rev_slider_wrapper');
    if(!snap) return;
    if(snap.querySelector('.swiper') || snap.classList.contains('swiper')) return;
    var images = Array.from(snap.querySelectorAll('img'));
    if(!images.length) return;

    var wrapper = document.createElement('div');
    wrapper.className = 'swiper';
    var track = document.createElement('div');
    track.className = 'swiper-wrapper';
    wrapper.appendChild(track);

    images.forEach(function(img){
      var slide = document.createElement('div');
      slide.className = 'swiper-slide';
      var clone = img.cloneNode(true);
      clone.removeAttribute('width');
      clone.removeAttribute('height');
      clone.style.maxWidth = '100%';
      clone.style.height = 'auto';
      slide.appendChild(clone);
      track.appendChild(slide);
    });

    snap.innerHTML = '';
    snap.appendChild(wrapper);

    var pagination = document.createElement('div');
    pagination.className = 'swiper-pagination';
    var next = document.createElement('div');
    next.className = 'swiper-button-next';
    var prev = document.createElement('div');
    prev.className = 'swiper-button-prev';
    wrapper.appendChild(pagination);
    wrapper.appendChild(next);
    wrapper.appendChild(prev);

    if(window.Swiper){
      new Swiper(wrapper, {
        loop: true,
        speed: 700,
        autoplay: { delay: 3500, disableOnInteraction: false },
        pagination: { el: pagination, clickable: true },
        navigation: { nextEl: next, prevEl: prev },
        effect: 'fade',
        fadeEffect: { crossFade: true }
      });
    }
  }
})();
