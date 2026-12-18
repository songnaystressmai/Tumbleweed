/* ==========================================================================
   shows.js — Trang TV SHOWS: danh mục, tìm kiếm, phân trang, like / tim / watchlist / bình luận
   Dữ liệu ở data.js (TW_DATA.shows). Logic tương tác dùng chung ở social.js.
   Lỗi cũ đã sửa: shows.html có 2 phần tử id="tvs-list" (thiếu #tvs-pagination) làm trang crash;
   like/watchlist không cần đăng nhập => dữ liệu lưu vào key rỗng "tvs-liked-".
   ========================================================================== */
(function () {
  'use strict';
  const TW = window.TW;
  const SHOWS = TW_DATA.shows;
  const PER_PAGE = 8;

  const state = { cat: 'all', page: 1, query: '' };
  const elList = document.getElementById('tvs-list');
  const elPag = document.getElementById('tvs-pagination');
  const elCats = document.getElementById('tvs-categories');
  const elSearch = document.getElementById('tvs-search');
  const elSearchBtn = document.getElementById('tvs-search-btn');
  if (!elList || !elPag) return;

  function renderCategories() {
    const all = [{ id: 'all', name: 'Tất cả' }].concat(TW_DATA.showCategories);
    elCats.innerHTML = all.map(function (c) {
      return '<button type="button" class="tvs-cat-btn' + (c.id === state.cat ? ' active' : '') + '" data-cat="' + c.id + '">' + TW.esc(c.name) + '</button>';
    }).join('');
  }

  function renderShows() {
    const q = state.query.toLowerCase();
    const list = SHOWS.filter(function (s) {
      return (state.cat === 'all' || s.category.indexOf(state.cat) !== -1) && s.name.toLowerCase().indexOf(q) !== -1;
    });
    if (!list.length) {
      elList.innerHTML = '<div class="tvs-empty">Không có show nào.</div>';
      elPag.innerHTML = '';
      return;
    }
    const pages = Math.ceil(list.length / PER_PAGE);
    state.page = Math.min(Math.max(1, state.page), pages);
    const slice = list.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);

    const watch = TW.social.getList('show', 'watchlist');
    const liked = TW.social.getList('show', 'liked');
    const hearted = TW.social.getList('show', 'hearted');

    elList.innerHTML = slice.map(function (s) {
      const cmt = TW.social.comments('show', s.id).length;
      return '' +
        '<article class="tvs-show-card" data-id="' + s.id + '">' +
        (s.editor ? '<span class="tvs-show-card-badge editor">Biên tập viên</span>' : '') +
        '<button type="button" class="tvs-show-card-save' + (watch.indexOf(s.id) !== -1 ? ' saved' : '') + '" data-act="watchlist" title="Thêm vào Watchlist" aria-label="Thêm vào Watchlist"><i class="fa fa-bookmark"></i></button>' +
        '<img class="tvs-show-img" src="' + TW.esc(s.img) + '" alt="' + TW.esc(s.name) + '" loading="lazy">' +
        '<div class="tvs-show-card-body">' +
        '<h3 class="tvs-show-card-title">' + TW.esc(s.name) + '</h3>' +
        '<div class="tvs-show-card-meta">' + s.start + ' - ' + (s.end ? s.end : 'nay') + ' · ' + TW.esc(s.duration) + '</div>' +
        '<div class="tvs-show-card-state">' + TW.esc(s.state) + '</div>' +
        '<div class="tvs-show-card-episodes">Số tập: <b>' + s.episodes + '</b></div>' +
        '<div class="tvs-show-card-actions">' +
        '<button type="button" class="' + (liked.indexOf(s.id) !== -1 ? 'liked' : '') + '" data-act="liked" title="Like"><i class="fa fa-thumbs-up"></i> <span>' + TW.social.count('show', 'liked', s.id) + '</span></button>' +
        '<button type="button" class="' + (hearted.indexOf(s.id) !== -1 ? 'loved' : '') + '" data-act="hearted" title="Thả tim"><i class="fa fa-heart"></i> <span>' + TW.social.count('show', 'hearted', s.id) + '</span></button>' +
        '<button type="button" data-act="comment" data-comment-id="' + s.id + '" title="Bình luận"><i class="fa fa-comment"></i> <span>' + cmt + '</span></button>' +
        '</div></div></article>';
    }).join('');
    elPag.innerHTML = TW.paginationHTML(state.page, pages, 'tvs-page-btn');
  }

  function rerender() { TW.social.closeComments(); renderShows(); }

  elCats.addEventListener('click', function (e) {
    const b = e.target.closest('.tvs-cat-btn');
    if (!b) return;
    state.cat = b.dataset.cat; state.page = 1;
    renderCategories(); rerender();
  });
  elList.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const id = btn.closest('.tvs-show-card').dataset.id;
    if (btn.dataset.act === 'comment') { TW.social.openComments(btn, 'show', id, renderShows); return; }
    if (TW.social.toggle('show', btn.dataset.act, id)) rerender();
  });
  elPag.addEventListener('click', function (e) {
    const b = e.target.closest('[data-page]');
    if (!b) return;
    state.page = Number(b.dataset.page); rerender();
    elList.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  function doSearch() { state.query = elSearch.value.trim(); state.page = 1; rerender(); }
  elSearchBtn.addEventListener('click', doSearch);
  elSearch.addEventListener('keydown', function (e) { if (e.key === 'Enter') doSearch(); });
  elSearch.addEventListener('input', TW.debounce(doSearch, 250));

  document.addEventListener('DOMContentLoaded', function () { renderCategories(); renderShows(); });
})();
