/* ==========================================================================
   phim.js — Trang PHIM: danh mục, tìm kiếm, phân trang, like / tim / watchlist / bình luận
   Dữ liệu phim nằm ở data.js (TW_DATA.movies). Logic tương tác nằm ở social.js.
   ========================================================================== */
(function () {
  'use strict';
  const TW = window.TW;
  const CATS = TW_DATA.movieCategories;
  const MOVIES = TW_DATA.movies;
  const PER_PAGE = 12; // số phim mỗi trang (lưới tự co theo màn hình nên không cố định số cột)

  const state = { cat: CATS[0].id, page: 1, query: '' };

  const elCats = document.getElementById('movieapp-categories');
  const elList = document.getElementById('movieapp-list');
  const elSearch = document.getElementById('movieapp-search');
  const elSearchBtn = document.getElementById('movieapp-search-btn');
  if (!elCats || !elList) return;

  /* ---- Danh mục ---- */
  function renderCategories() {
    elCats.innerHTML = CATS.map(function (c) {
      return '<button type="button" class="movieapp-catbtn' + (c.id === state.cat ? ' active' : '') + '" data-id="' + c.id + '">' + TW.esc(c.name) + '</button>';
    }).join('');
  }

  /* ---- Danh sách phim (theo danh mục + từ khoá + trang) ---- */
  function filtered() {
    const q = state.query.toLowerCase();
    return MOVIES.filter(function (m) {
      return (state.cat === CATS[0].id || m.categories.indexOf(state.cat) !== -1) &&
        m.title.toLowerCase().indexOf(q) !== -1;
    });
  }

  function renderMovies() {
    const list = filtered();
    if (!list.length) { elList.innerHTML = '<div class="movieapp-empty-msg">Không có phim nào.</div>'; return; }

    const pages = Math.ceil(list.length / PER_PAGE);
    state.page = Math.min(Math.max(1, state.page), pages);
    const slice = list.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);

    const watch = TW.social.getList('movie', 'watchlist');
    const liked = TW.social.getList('movie', 'liked');
    const hearted = TW.social.getList('movie', 'hearted');

    const cards = slice.map(function (m) {
      const cmt = TW.social.comments('movie', m.id).length;
      return '' +
        '<article class="movieapp-card" data-id="' + m.id + '">' +
        '<div class="movieapp-card-badges">' +
        (m.editor ? '<span class="movieapp-card-badge editor">Biên tập viên</span>' : '') +
        (m.trending ? '<span class="movieapp-card-badge trending">Top 1</span>' : '') +
        '</div>' +
        '<button type="button" class="movieapp-card-save' + (watch.indexOf(m.id) !== -1 ? ' saved' : '') + '" data-act="watchlist" title="Thêm vào Watchlist" aria-label="Thêm vào Watchlist"><i class="fa fa-bookmark"></i></button>' +
        '<img src="' + TW.esc(m.img) + '" alt="' + TW.esc(m.title) + '" class="movieapp-card-img" loading="lazy">' +
        '<div class="movieapp-card-content">' +
        '<h3 class="movieapp-card-title">' + TW.esc(m.title) + '</h3>' +
        '<div class="movieapp-card-meta">' + m.year + ' • ' + TW.esc(m.duration.trim()) + '</div>' +
        '<div class="movieapp-card-state">' + TW.esc(m.state) + '</div>' +
        '<div class="movieapp-card-actions">' +
        '<button type="button" class="movieapp-action-btn' + (liked.indexOf(m.id) !== -1 ? ' liked' : '') + '" data-act="liked" title="Like"><i class="fa fa-thumbs-up"></i> <span class="count">' + TW.social.count('movie', 'liked', m.id) + '</span></button>' +
        '<button type="button" class="movieapp-action-btn' + (hearted.indexOf(m.id) !== -1 ? ' loved' : '') + '" data-act="hearted" title="Thả tim"><i class="fa fa-heart"></i> <span class="count">' + TW.social.count('movie', 'hearted', m.id) + '</span></button>' +
        '<button type="button" class="movieapp-action-btn commented" data-act="comment" data-comment-id="' + m.id + '" title="Bình luận"><i class="fa fa-comment"></i> <span class="count">' + cmt + '</span></button>' +
        '</div></div></article>';
    }).join('');

    elList.innerHTML = '<div class="movieapp-list-grid">' + cards + '</div>' +
      (pages > 1 ? '<div class="movieapp-pagination">' + TW.paginationHTML(state.page, pages, 'page-btn') + '</div>' : '');
  }

  function rerender() { TW.social.closeComments(); renderMovies(); }

  /* ---- Sự kiện (event delegation: 1 listener cho cả danh sách) ---- */
  elCats.addEventListener('click', function (e) {
    const b = e.target.closest('.movieapp-catbtn');
    if (!b) return;
    state.cat = b.dataset.id; state.page = 1;
    renderCategories(); rerender();
  });

  elList.addEventListener('click', function (e) {
    const pg = e.target.closest('.page-btn');
    if (pg) { state.page = Number(pg.dataset.page); rerender(); elList.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }

    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const id = btn.closest('.movieapp-card').dataset.id;
    if (btn.dataset.act === 'comment') {
      TW.social.openComments(btn, 'movie', id, renderMovies);
      return;
    }
    if (TW.social.toggle('movie', btn.dataset.act, id)) rerender();
  });

  function doSearch() { state.query = elSearch.value.trim(); state.page = 1; rerender(); }
  elSearchBtn.addEventListener('click', doSearch);
  elSearch.addEventListener('keydown', function (e) { if (e.key === 'Enter') doSearch(); });
  elSearch.addEventListener('input', TW.debounce(doSearch, 250)); // tìm ngay khi gõ

  document.addEventListener('DOMContentLoaded', function () {
    // Từ khoá từ ô tìm kiếm trên header (?q=...)
    const q = new URLSearchParams(location.search).get('q');
    if (q) { elSearch.value = q; state.query = q.trim(); }
    renderCategories();
    renderMovies();
  });
})();
