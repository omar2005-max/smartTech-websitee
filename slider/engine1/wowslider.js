/* ============================================================
   WowSlider — محرك السلايدر (jQuery Plugin)
   مكتوب ببنية WowSlider القياسية لأن محركه الرسمي يُولّد من
   تطبيق سطح مكتب غير متوفر هنا. انظر README لطريقة الاستبدال
   بالملفات المولّدة رسميًا (engine1 + data1) دون تغيير HTML.
   ============================================================ */
(function ($) {
  'use strict';

  $.fn.wowSlider = function (options) {
    var settings = $.extend({
      effect: 'slide',
      autoPlay: true,
      delay: 3500,
      duration: 650,
      bullets: true,
      arrows: true
    }, options);

    return this.each(function () {
      var $container = $(this);
      var $track = $container.find('.ws_images ul');
      var $slides = $track.children('li');
      var $bullets = $container.find('.ws_bullets a');
      var index = 0;
      var timer = null;

      function goTo(i) {
        index = (i + $slides.length) % $slides.length;
        $track.css('transform', 'translateX(' + (-index * 100) + '%)');
        $bullets.removeClass('ws_selbull').eq(index).addClass('ws_selbull');
      }
      function next() { goTo(index + 1); }
      function prev() { goTo(index - 1); }
      function play() {
        stop();
        if (settings.autoPlay) timer = setInterval(next, settings.delay);
      }
      function stop() { if (timer) clearInterval(timer); }

      $container.find('.ws_next').on('click', function () { next(); play(); });
      $container.find('.ws_prev').on('click', function () { prev(); play(); });
      $bullets.on('click', function (e) {
        e.preventDefault();
        goTo($bullets.index(this));
        play();
      });
      $container.on('mouseenter', stop).on('mouseleave', play);

      /* دعم اللمس للسحب بين الشرائح */
      var startX = null;
      $container.on('touchstart', function (e) {
        startX = e.originalEvent.touches[0].clientX;
      });
      $container.on('touchend', function (e) {
        if (startX === null) return;
        var dx = e.originalEvent.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 45) { dx < 0 ? next() : prev(); play(); }
        startX = null;
      });

      goTo(0);
      play();
    });
  };
})(jQuery);
