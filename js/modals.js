/* ============================================================
   SmartTech — النافذتان المنبثقتان بمحتوى يُحمّل بـ Ajax
   1) تفاصيل الخدمة (Frame 4): partials/service-*.html
   2) نجاح الإرسال (Frame 6): partials/success.html
   ملاحظة: Ajax يتطلب خادمًا محليًا أو GitHub Pages،
   ولا يعمل عند فتح الصفحات مباشرة من القرص (file://).
   ============================================================ */
(function ($) {
  'use strict';

  var spinnerHtml =
    '<div class="modal-spinner" role="status" aria-label="جارٍ التحميل">' +
    '<div class="spinner-border"></div>' +
    '<p class="mt-3 mb-0 fw-bold">جارٍ تحميل المحتوى…</p></div>';

  function loadIntoModal(modalId, url) {
    var $modal = $(modalId);
    if (!$modal.length) return;
    var $body = $modal.find('.modal-body-st');
    $body.html(spinnerHtml);
    bootstrap.Modal.getOrCreateInstance($modal[0]).show();

    $.ajax({ url: url, method: 'GET', dataType: 'html', cache: false })
      .done(function (html) {
        $body.html(html);
      })
      .fail(function () {
        $body.html(
          '<div class="text-center py-4">' +
          '<i class="fa-solid fa-triangle-exclamation fa-3x text-danger mb-3"></i>' +
          '<h3 class="p-0">تعذّر تحميل المحتوى</h3>' +
          '<p>تأكد من تشغيل الموقع عبر خادم محلي (Live Server) وليس من القرص مباشرة.</p>' +
          '<button type="button" class="btn-outline-st" data-bs-dismiss="modal">إغلاق</button></div>'
        );
        window.showToast('حدث خطأ أثناء تحميل المحتوى، حاول مرة أخرى.', 'error');
      });
  }

  /* نافذة نجاح الإرسال — تُستدعى من نموذج التواصل وطلب الخدمة */
  window.openSuccessModal = function () {
    loadIntoModal('#successModal', 'partials/success.html');
  };

  $(function () {
    /* أزرار «عرض التفاصيل» في صفحة الخدمات */
    $(document).on('click', '.service-details-btn', function () {
      loadIntoModal('#serviceModal', $(this).data('url'));
    });

    /* زر «اطلب الخدمة» داخل نافذة التفاصيل يفتح نافذة النجاح */
    $(document).on('click', '.order-service-btn', function () {
      var serviceModal = bootstrap.Modal.getInstance($('#serviceModal')[0]);
      if (serviceModal) serviceModal.hide();
      setTimeout(window.openSuccessModal, 350);
    });
  });
})(jQuery);
