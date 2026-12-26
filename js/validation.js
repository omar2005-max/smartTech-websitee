/* SmartTech — التحقق من صحة نماذج تسجيل الدخول وإنشاء الحساب والتواصل */
(function ($) {
  'use strict';

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function fieldError($field) {
    var type = $field.data('validate');
    var value = $.trim($field.val() || '');

    switch (type) {
      case 'name':
        if (!value) return 'هذا الحقل مطلوب.';
        if (value.length < 3) return 'أدخل الاسم الكامل (3 أحرف على الأقل).';
        return '';
      case 'email':
        if (!value) return 'البريد الإلكتروني مطلوب.';
        if (!emailPattern.test(value)) return 'أدخل بريدًا إلكترونيًا صحيحًا، مثال: name@smarttech.com';
        return '';
      case 'password':
        if (!value) return 'كلمة المرور مطلوبة.';
        if (value.length < 8) return 'كلمة المرور يجب ألا تقل عن 8 أحرف.';
        if (!/[A-Za-z]/.test(value) || !/[0-9]/.test(value)) return 'كلمة المرور يجب أن تحتوي على حرف ورقم على الأقل.';
        return '';
      case 'confirm':
        if (!value) return 'أعد إدخال كلمة المرور.';
        var original = $field.closest('form').find('[data-validate="password"]').val();
        if (value !== original) return 'كلمتا المرور غير متطابقتين.';
        return '';
      case 'subject':
        if (!value) return 'موضوع الرسالة مطلوب.';
        if (value.length < 3) return 'أدخل موضوعًا واضحًا للرسالة.';
        return '';
      case 'message':
        if (!value) return 'نص الرسالة مطلوب.';
        if (value.length < 10) return 'اكتب رسالة لا تقل عن 10 أحرف.';
        return '';
      case 'terms':
        if (!$field.is(':checked')) return 'يجب الموافقة على الشروط والأحكام.';
        return '';
      default:
        return '';
    }
  }

  function showResult($field, error) {
    var $feedback = $field.closest('.field-group').find('.invalid-feedback');
    if (!$feedback.length) {
      $feedback = $('<div class="invalid-feedback" role="alert"></div>');
      $field.closest('.field-group').append($feedback);
    }
    if (error) {
      $field.addClass('is-invalid').removeClass('is-valid');
      $feedback.text(error).addClass('show');
    } else {
      $field.removeClass('is-invalid').addClass('is-valid');
      $feedback.text('').removeClass('show');
    }
    return !error;
  }

  function validateField($field) {
    return showResult($field, fieldError($field));
  }

  $(function () {
    /* تحقق فوري أثناء الكتابة وبعد مغادرة الحقل */
    $(document).on('input change blur', '[data-validate]', function () {
      var $field = $(this);
      if ($field.hasClass('is-invalid') || $field.val()) validateField($field);
      /* إعادة فحص التأكيد عند تغيير كلمة المرور الأصلية */
      if ($field.data('validate') === 'password') {
        var $confirm = $field.closest('form').find('[data-validate="confirm"]');
        if ($confirm.length && $confirm.val()) validateField($confirm);
      }
    });

    $('form[data-form]').on('submit', function (e) {
      e.preventDefault();
      var $form = $(this);
      var valid = true;
      $form.find('[data-validate]').each(function () {
        if (!validateField($(this))) valid = false;
      });

      if (!valid) {
        window.showToast('يرجى تصحيح الحقول المميزة بالأحمر.', 'error');
        $form.find('.is-invalid').first().trigger('focus');
        return;
      }

      var kind = $form.data('form');
      /* التقاط بيانات المستخدم قبل إعادة تعيين النموذج */
      var userEmail = $form.find('input[type="email"]').val() || '';
      var userName = $form.find('input[name="name"]').val() || '';
      $form[0].reset();
      $form.find('.is-valid').removeClass('is-valid');

      if (kind === 'contact') {
        /* نافذة نجاح الإرسال (Frame 6) تُحمّل بـ Ajax */
        if (typeof window.openSuccessModal === 'function') {
          window.openSuccessModal();
        } else {
          window.showToast('تم إرسال رسالتك بنجاح!', 'success');
        }
      } else if (kind === 'login' || kind === 'signup') {
        /* حفظ حالة الدخول ثم الانتقال إلى الصفحة الرئيسية */
        try {
          sessionStorage.setItem('smarttechUser', JSON.stringify({
            name: userName,
            email: userEmail
          }));
        } catch (err) { /* التخزين غير متاح في بعض البيئات */ }
        window.showToast(
          kind === 'login'
            ? 'تم تسجيل الدخول بنجاح، مرحبًا بعودتك إلى SmartTech!'
            : 'تم إنشاء حسابك بنجاح، أهلًا بك في SmartTech!',
          'success'
        );
        var $btn = $form.find('button[type="submit"]');
        $btn.prop('disabled', true).text('جارٍ التحويل إلى الرئيسية…');
        setTimeout(function () {
          window.location.href = 'index.html';
        }, 1200);
      }
    });
  });
})(jQuery);
