/* ===== Swift Technoplast: main.js ===== */
document.addEventListener('DOMContentLoaded', function () {

  /* Footer year */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* ===== Product slider (auto-scroll) ===== */
  var track = document.querySelector('.product-track');
  if (track) {
    var slider = track.closest('.product-slider');
    var prev = slider.querySelector('.slider-btn.prev');
    var next = slider.querySelector('.slider-btn.next');
    var DELAY = 3000;               // ms between slides: change to speed up / slow down
    var timer = null;

    function step() {
      var card = track.querySelector('.product-card');
      var cs = getComputedStyle(track);
      var gap = parseFloat(cs.columnGap || cs.gap) || 0;
      return card.getBoundingClientRect().width + gap;
    }
    function atEnd() { return track.scrollLeft + track.clientWidth >= track.scrollWidth - 5; }
    function go(left) { track.scrollTo({ left: left, behavior: 'smooth' }); }

    function slideNext() { atEnd() ? go(0) : go(track.scrollLeft + step()); }
    function slidePrev() { track.scrollLeft <= 5 ? go(track.scrollWidth) : go(track.scrollLeft - step()); }

    function stop()  { clearInterval(timer); timer = null; }
    function start() { stop(); timer = setInterval(slideNext, DELAY); }

    if (next) next.addEventListener('click', function () { slideNext(); start(); });
    if (prev) prev.addEventListener('click', function () { slidePrev(); start(); });

    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    track.addEventListener('touchstart', stop, { passive: true });
    track.addEventListener('touchend', function () { setTimeout(start, 2000); }, { passive: true });
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });

    start();
  }

  /* ===== Pre-select capacity in the enquiry form ===== */
  document.querySelectorAll('.product-card .btn[data-capacity]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var field = document.querySelector('#enquiry [name="capacity"]');
      if (field) field.value = btn.getAttribute('data-capacity');
    });
  });
});


<script>
  (function () {
    var grid = document.querySelector('.applications .application-grid');
    if (!grid || window.matchMedia('(hover: none)').matches) return;
    var cards = grid.querySelectorAll('.application-card');

    grid.addEventListener('pointermove', function (e) {
      cards.forEach(function (card) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  })();
</script>


<script>
  (function () {
    var box = document.querySelector('.cta .cta-box');
    if (!box || window.matchMedia('(hover: none)').matches) return;
    box.addEventListener('pointermove', function (e) {
      var r = box.getBoundingClientRect();
      box.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      box.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  })();
</script>