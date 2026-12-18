/* ==========================================================================
   store.js — Trang CỬA HÀNG
   --------------------------------------------------------------------------
   Nguyên nhân lỗi "store không hiện" trước đây: admin.js (nạp ở mọi trang) định nghĩa lại
   readShopData() trả về [] => không có gì để vẽ. Giờ kho hàng chỉ đọc qua TW.shop.read()
   (shop-model.js) nên không còn xung đột.
   Tính năng: lọc theo danh mục, tìm kiếm, chọn số lượng, đặt mua (trừ kho), xuất hoá đơn.
   ========================================================================== */
(function () {
  'use strict';
  const TW = window.TW;
  const root = document.getElementById('shop-root');
  if (!root) return;

  const state = { cat: 'all', query: '' };
  const qty = {}; // số lượng đang chọn, key = "catIdx-itemIdx" (giữ lại khi vẽ lại)

  const ICON_PREV = '<svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#fff" stroke="#F28B20" stroke-width="2"/><path d="M18 10L12 16L18 22" fill="none" stroke="#F28B20" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const ICON_NEXT = '<svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="#fff" stroke="#F28B20" stroke-width="2"/><path d="M14 10L20 16L14 22" fill="none" stroke="#F28B20" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---- Thanh lọc danh mục ---- */
  function renderChips(data) {
    const el = document.getElementById('shop-cats');
    if (!el) return;
    const cats = [{ id: 'all', name: 'Tất cả' }].concat(data.map(function (c, i) { return { id: String(i), name: c.category }; }));
    el.innerHTML = cats.map(function (c) {
      return '<button type="button" class="shop-chip' + (c.id === state.cat ? ' active' : '') + '" data-cat="' + c.id + '">' + TW.esc(c.name) + '</button>';
    }).join('');
  }

  /* ---- Vẽ sản phẩm ---- */
  function render() {
    const data = TW.shop.read();
    renderChips(data);
    const q = state.query.toLowerCase();
    const filtering = state.cat !== 'all' || q !== '';
    let html = '';

    data.forEach(function (cat, ci) {
      if (state.cat !== 'all' && state.cat !== String(ci)) return;
      const items = cat.items
        .map(function (it, ii) { return { it: it, ii: ii }; })
        .filter(function (x) { return x.it.name.toLowerCase().indexOf(q) !== -1; });
      if (!items.length) return; // bỏ qua danh mục rỗng / không khớp

      html += '<section class="shop-category"><h2>' + TW.esc(cat.category) + '</h2>' +
        '<div class="shop-carousel-wrapper">' +
        '<button type="button" class="shop-btn-prev" aria-label="Trước">' + ICON_PREV + '</button>' +
        '<div class="shop-carousel' + (filtering ? ' is-grid' : '') + '">' +
        items.map(function (x) {
          const k = ci + '-' + x.ii, it = x.it, out = it.stock <= 0;
          return '<article class="shop-item" data-cat="' + ci + '" data-idx="' + x.ii + '">' +
            '<img src="' + TW.esc(it.img) + '" alt="' + TW.esc(it.name) + '" loading="lazy">' +
            '<h3>' + TW.esc(it.name) + '</h3>' +
            '<div class="price">' + TW.formatPrice(it.price) + '</div>' +
            '<div class="stock' + (out ? ' is-out' : '') + '">' + (out ? 'Hết hàng' : 'Còn lại: <span>' + it.stock + '</span>') + '</div>' +
            '<div class="qty-row">' +
            '<button type="button" class="qty-btn-shop" data-d="-1" aria-label="Giảm"' + (out ? ' disabled' : '') + '>-</button>' +
            '<span class="qty-num" aria-live="polite">' + Math.min(qty[k] || 0, it.stock) + '</span>' +
            '<button type="button" class="qty-btn-shop" data-d="1" aria-label="Tăng"' + (out ? ' disabled' : '') + '>+</button>' +
            '</div>' +
            '<button type="button" class="order-btn-shop"' + (out ? ' disabled' : '') + '>' + (out ? 'Hết hàng' : 'Đặt mua') + '</button>' +
            '</article>';
        }).join('') +
        '</div>' +
        '<button type="button" class="shop-btn-next" aria-label="Sau">' + ICON_NEXT + '</button>' +
        '</div></section>';
    });

    root.innerHTML = html || '<p class="shop-empty">Không tìm thấy sản phẩm nào.</p>';
    TW.$$('.shop-carousel-wrapper', root).forEach(function (w) {
      TW.carousel(w.querySelector('.shop-carousel'), w.querySelector('.shop-btn-prev'), w.querySelector('.shop-btn-next'));
    });
    updateLoginHint();
  }

  function updateLoginHint() {
    const hint = document.getElementById('shop-login-hint');
    const invoiceBtn = document.getElementById('download-invoice');
    const logged = TW.auth.isLoggedIn();
    if (hint) hint.hidden = logged;
    if (invoiceBtn) invoiceBtn.disabled = !logged;
  }

  /* ---- Sự kiện ---- */
  root.addEventListener('click', function (e) {
    const card = e.target.closest('.shop-item');
    if (!card) return;
    const ci = Number(card.dataset.cat), ii = Number(card.dataset.idx), k = ci + '-' + ii;

    const q = e.target.closest('.qty-btn-shop');
    if (q) {
      const item = TW.shop.read()[ci].items[ii];
      qty[k] = Math.max(0, Math.min(item.stock, (qty[k] || 0) + Number(q.dataset.d)));
      card.querySelector('.qty-num').textContent = qty[k];
      return;
    }
    if (e.target.closest('.order-btn-shop')) {
      if (!TW.requireLogin('Bạn cần đăng nhập để đặt mua sản phẩm!')) return;
      const n = qty[k] || 0;
      const res = TW.orders.place(TW.auth.current(), ci, ii, n);
      if (!res.ok) { TW.toast(res.error, 'error'); return; }
      qty[k] = 0;
      TW.toast('Đã gửi đơn đặt hàng, chờ xử lý!', 'success');
      render();
    }
  });

  document.addEventListener('click', function (e) {
    const chip = e.target.closest('.shop-chip');
    if (chip) { state.cat = chip.dataset.cat; render(); }
  });

  const search = document.getElementById('shop-search');
  if (search) search.addEventListener('input', TW.debounce(function () { state.query = search.value.trim(); render(); }, 200));

  /* ---- Xuất hoá đơn (các đơn của HÔM NAY: đang chờ + đã giao) ---- */
  const invoiceBtn = document.getElementById('download-invoice');
  if (invoiceBtn) invoiceBtn.addEventListener('click', function () {
    const user = TW.auth.current();
    if (!user) { TW.toast('Bạn cần đăng nhập để xuất hóa đơn!', 'error'); return; }
    const today = new Date().toLocaleDateString('vi-VN');
    const list = TW.orders.list('pending', user.username).concat(TW.orders.list('done', user.username))
      .filter(function (o) { return o.date === today; });
    if (!list.length) { TW.toast('Bạn chưa đặt mua sản phẩm nào hôm nay!', 'error'); return; }

    let total = 0;
    let text = 'HÓA ĐƠN MUA HÀNG\nKhách hàng: ' + user.fullname + ' (' + user.username + ')\nNgày: ' + today + '\n------------------\n';
    list.forEach(function (o, i) {
      total += o.qty * o.price;
      text += (i + 1) + '. ' + o.product + ' | SL: ' + o.qty + ' | Đơn giá: ' + o.price.toLocaleString('vi-VN') + ' VND | Thành tiền: ' + (o.qty * o.price).toLocaleString('vi-VN') + ' VND\n';
    });
    text += '------------------\nTỔNG CỘNG: ' + total.toLocaleString('vi-VN') + ' VND\n';
    // "\uFEFF" (BOM) để Notepad hiển thị đúng tiếng Việt
    const blob = new Blob(['\uFEFF' + text], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'hoadon-' + today.replace(/\//g, '-') + '.txt';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });

  document.addEventListener('DOMContentLoaded', render);
})();
