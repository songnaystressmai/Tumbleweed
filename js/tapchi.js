/* ==========================================================================
   tapchi.js — Trang TẠP CHÍ: băng bìa "coverflow" (bìa giữa to, hai bên nghiêng dần)
   --------------------------------------------------------------------------
   Giữ nguyên hiệu ứng gốc: mỗi lần hiện N bìa liên tiếp (vòng tròn), gán class
     pos0..posN  +  active-main (giữa) / active-sub (kế bên) / active-side (xa hơn)
   Phần kiểu dáng của các class này nằm ở css/style.css (mục 9b).
   Thêm mới so với bản cũ:
     - Màn hình hẹp chỉ hiện 5 bìa (8 bìa trên điện thoại sẽ quá nhỏ), tự cập nhật khi đổi kích thước
     - Vuốt trái/phải trên cảm ứng, phím ← → khi đang focus vào băng bìa
   ========================================================================== */
(function () {
  'use strict';
  const TW = window.TW;

  /** Số bìa hiển thị theo độ rộng màn hình. */
  function visibleCount() { return window.matchMedia('(max-width: 700px)').matches ? 5 : 8; }

  function initSlider(slider) {
    const box = slider.querySelector('.slider-images');
    const images = TW.$$('img', box);
    const prev = slider.querySelector('.prev-btn');
    const next = slider.querySelector('.next-btn');
    if (!images.length || !prev || !next) return;
    let idx = 0;               // chỉ số bìa đầu tiên đang hiển thị
    let count = visibleCount();

    function show() {
      const n = images.length;
      const show = Math.min(count, n);
      const center = Math.ceil(show / 2) - 1;           // 8 bìa -> vị trí 3; 5 bìa -> vị trí 2
      images.forEach(function (img) {
        img.className = '';
        img.style.display = 'none';
        img.draggable = false;
      });
      for (let k = 0; k < show; k++) {
        const img = images[(idx + k) % n];
        img.style.display = '';
        img.classList.add('pos' + k);
        if (k === center) img.classList.add('active-main');
        else if (k === center - 1 || k === center + 1) img.classList.add('active-sub');
        else if (k === center - 2 || k === center + 2) img.classList.add('active-side');
      }
    }
    function go(d) { idx = (idx + d + images.length) % images.length; show(); }

    prev.addEventListener('click', function () { go(-1); });
    next.addEventListener('click', function () { go(1); });

    // Click vào một bìa bên cạnh => đưa nó vào giữa
    images.forEach(function (img) {
      img.addEventListener('click', function () {
        const pos = Number((img.className.match(/pos(\d+)/) || [])[1]);
        const center = Math.ceil(Math.min(count, images.length) / 2) - 1;
        if (!isNaN(pos) && pos !== center) go(pos - center);
      });
    });

    // Vuốt ngang trên cảm ứng
    let x0 = null;
    box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      x0 = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    });

    // Phím mũi tên khi băng bìa đang được focus
    slider.tabIndex = 0;
    slider.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); }
      if (e.key === 'ArrowRight') { go(1); e.preventDefault(); }
    });

    // Đổi kích thước (xoay màn hình...) => tính lại số bìa hiển thị
    window.addEventListener('resize', TW.debounce(function () {
      const c = visibleCount();
      if (c !== count) { count = c; show(); }
    }, 150));

    show();
  }

  document.addEventListener('DOMContentLoaded', function () {
    TW.$$('.magazine-slider').forEach(initSlider);
  });
})();
