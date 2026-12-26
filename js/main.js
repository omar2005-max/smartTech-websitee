/* SmartTech — وظائف عامة: Toast، الهيدر الثابت، الرابط النشط، قائمة الجوال */
(function ($) {
  'use strict';

  /* إشعارات Toast Notification عبر مكتبة Toastify */
  window.showToast = function (message, type) {
    var colors = {
      success: 'linear-gradient(135deg,#16a34a,#22c55e)',
      error:   'linear-gradient(135deg,#dc2626,#ef4444)',
      info:    'linear-gradient(135deg,#2563eb,#0b8aff)'
    };
    if (typeof Toastify === 'function') {
      Toastify({
        text: message,
        duration: 3500,
        gravity: 'top',
        position: 'left',
        close: true,
        style: { background: colors[type] || colors.info }
      }).showToast();
    } else {
      alert(message);
    }
  };

  $(function () {
    /* ظل الهيدر عند التمرير */
    var $header = $('.site-header');
    $(window).on('scroll', function () {
      $header.toggleClass('scrolled', $(window).scrollTop() > 10);
    });

    /* تمييز رابط الصفحة الحالية في التنقل */
    var page = window.location.pathname.split('/').pop() || 'index.html';
    $('.main-nav a').each(function () {
      if ($(this).attr('href') === page) {
        $(this).addClass('active').attr('aria-current', 'page');
      }
    });

    /* قائمة الجوال */
    $('.nav-toggle').on('click', function () {
      var $nav = $('.main-nav');
      var open = $nav.toggleClass('open').hasClass('open');
      $(this).attr('aria-expanded', open);
      $(this).find('i').toggleClass('fa-bars', !open).toggleClass('fa-xmark', open);
    });
    $('.main-nav a').on('click', function () { $('.main-nav').removeClass('open'); });

    /* روابط التبديل بين تسجيل الدخول وإنشاء الحساب */
    $('[data-auth-target]').on('click', function (e) {
      e.preventDefault();
      var $target = $('#' + $(this).data('auth-target'));
      if ($target.length) {
        $('html, body').animate({ scrollTop: $target.offset().top - 30 }, 450);
        $target.find('input').first().trigger('focus');
      }
    });
  });
})(jQuery);
