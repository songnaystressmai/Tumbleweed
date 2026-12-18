/* ==========================================================================
   tintuc.js — Trang TIN TỨC: lọc theo danh mục, tìm kiếm, phân trang
   Dữ liệu ở data.js (TW_DATA.news).
   Lỗi cũ đã sửa: tintuc.html có 2 phần tử id="nfeed-list" (thiếu #nfeed-pagination) => crash.
   ========================================================================== */
(function () {
  'use strict';
  const TW = window.TW;
  const NEWS = TW_DATA.news;
  const PER_PAGE = 10;
  const LABELS = { tinmoi: 'Tin mới', tinhot: 'Tin hot', tg: 'Thế giới', celeb: 'Người nổi tiếng', vietnam: 'Việt nam', phimanh: 'Phim ảnh' };
  const state = { cat: 'all', page: 1, query: '' };

  const elList = document.getElementById('nfeed-list');
  const elPag = document.getElementById('nfeed-pagination');
  const elSearch = document.getElementById('nfeed-search');
  const elBtn = document.getElementById('nfeed-search-btn');
  if (!elList || !elPag) return;

  /** "5 phút trước", "3 giờ trước", hoặc ngày đầy đủ */
  function timeAgo(iso) {
    const d = new Date(iso), diff = Math.floor((Date.now() - d) / 60000);
    if (diff < 1) return 'Vừa xong';
    if (diff < 60) return diff + ' phút trước';
    if (diff < 1440) return Math.floor(diff / 60) + ' giờ trước';
    return d.toLocaleDateString('vi-VN');
  }

  function render() {
    const q = state.query.toLowerCase();
    const list = NEWS.filter(function (n) {
      return (state.cat === 'all' || n.categories.indexOf(state.cat) !== -1) &&
        (n.title + ' ' + n.author).toLowerCase().indexOf(q) !== -1;
    });
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    state.page = Math.min(Math.max(1, state.page), pages);
    const slice = list.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);

    elList.innerHTML = slice.length ? slice.map(function (n) {
      return '<article class="nfeed-item">' +
        '<img class="nfeed-img" src="' + TW.esc(n.img) + '" alt="' + TW.esc(n.title) + '" loading="lazy">' +
        '<div class="nfeed-info">' +
        '<h3 class="nfeed-title">' + TW.esc(n.title) + '</h3>' +
        '<div class="nfeed-meta">' + TW.esc(n.author) + ' · ' + timeAgo(n.time) +
        '<span class="nfeed-labels">' + n.categories.map(function (c) { return '<span class="nfeed-cat-label">' + TW.esc(LABELS[c] || c) + '</span>'; }).join('') + '</span></div>' +
        '<p class="nfeed-preview">' + TW.esc(n.preview) + '</p>' +
        '</div></article>';
    }).join('') : '<p class="nfeed-empty">Không có tin nào.</p>';
    elPag.innerHTML = TW.paginationHTML(state.page, pages, 'nfeed-page-btn');
  }

  TW.$$('.nfeed-cat-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      TW.$$('.nfeed-cat-btn').forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
      state.cat = b.dataset.cat; state.page = 1; render();
    });
  });
  elPag.addEventListener('click', function (e) {
    const b = e.target.closest('[data-page]');
    if (!b) return;
    state.page = Number(b.dataset.page); render();
    elList.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  function search() { state.query = elSearch.value.trim(); state.page = 1; render(); }
  elBtn.addEventListener('click', search);
  elSearch.addEventListener('keydown', function (e) { if (e.key === 'Enter') search(); });
  elSearch.addEventListener('input', TW.debounce(search, 250));

  document.addEventListener('DOMContentLoaded', render);
})();
