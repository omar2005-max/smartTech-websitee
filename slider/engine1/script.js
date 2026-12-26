/* WowSlider — تهيئة سلايدر معرض أعمالنا في الصفحة الرئيسية
   (نفس دور ملف script.js الذي يولّده برنامج WowSlider) */
jQuery(function ($) {
  $('#wowslider-container1').wowSlider({
    effect: 'slide',
    autoPlay: true,
    delay: 3500,
    duration: 650,
    bullets: true,
    arrows: true
  });
});
