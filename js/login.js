/* ==========================================================================
   login.js — Trang ĐĂNG NHẬP / ĐĂNG KÝ
   Logic tài khoản nằm ở TW.auth (core.js). File này chỉ lo giao diện form.
   Thay đổi so với bản cũ: không còn ô chọn "Admin" khi đăng ký (ai cũng tự thành admin được!),
   mật khẩu được hash thay vì base64.
   ========================================================================== */
(function () {
  'use strict';
  const TW = window.TW;
  document.addEventListener('DOMContentLoaded', function () {
    const loginForm = document.getElementById('login-form');
    const regForm = document.getElementById('register-form');
    if (!loginForm || !regForm) return;
    if (TW.auth.isLoggedIn()) { location.replace('index.html'); return; } // đã đăng nhập rồi

    const tabLogin = document.getElementById('tab-login');
    const tabReg = document.getElementById('tab-register');
    function showTab(reg) {
      tabLogin.classList.toggle('active', !reg);
      tabReg.classList.toggle('active', reg);
      loginForm.classList.toggle('active', !reg);
      regForm.classList.toggle('active', reg);
      document.getElementById('login-message').textContent = '';
      document.getElementById('register-message').textContent = '';
    }
    tabLogin.addEventListener('click', function () { showTab(false); });
    tabReg.addEventListener('click', function () { showTab(true); });
    if (location.hash === '#register') showTab(true);

    function say(id, text, ok) {
      const el = document.getElementById(id);
      el.textContent = text;
      el.className = 'form-message ' + (ok ? 'is-ok' : 'is-error');
    }
    const val = function (id) { return document.getElementById(id).value; };

    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const res = TW.auth.login(val('login-username').trim(), val('login-password'));
      if (!res.ok) return say('login-message', res.error, false);
      say('login-message', 'Đăng nhập thành công!', true);
      setTimeout(function () { location.href = res.role === 'admin' ? 'admin.html' : 'index.html'; }, 500);
    });

    regForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (val('register-password') !== val('register-password2')) return say('register-message', 'Mật khẩu nhập lại không khớp!', false);
      const res = TW.auth.register({
        fullname: val('register-fullname'), username: val('register-username'), password: val('register-password'),
        hometown: val('register-hometown'), birthday: val('register-birthday'), gender: val('register-gender')
      });
      if (!res.ok) return say('register-message', res.error, false);
      say('register-message', 'Đăng ký thành công! Hãy đăng nhập.', true);
      regForm.reset();
      setTimeout(function () { showTab(false); document.getElementById('login-username').focus(); }, 900);
    });
  });
})();
