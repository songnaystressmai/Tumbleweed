/* ==========================================================================
   home.js — Trang CHỦ
   Gộp: script.js + list.js (cũ). Các phần:
     1. Slider đầu trang (trái + lớn) — tự chạy, có nút ‹ ›
     2. Các băng cuộn ngang (celeb, đề xuất, top 10, ...) — dùng chung TW.carousel
     3. Tin tức theo tab
     4. "Từ Watchlist của bạn"
     5. Coming soon: nút play / like
     6. "Vừa mới xem"
   Dữ liệu ảnh slider & tin tức ở data.js.
   ========================================================================== */
(function () {
  'use strict';
  const TW = window.TW;

  /* ---------- 1. Slider đầu trang ---------- */
  function initSlider(el, images) {
    if (!el || !images.length) return;
    const nav = TW.$$('.nav-btns-abs', el);          // giữ lại 2 nút điều hướng có sẵn
    el.querySelectorAll('.slide-img').forEach(function (i) { i.remove(); });
    const slides = images.map(function (src, i) {
      const img = document.createElement('img');
      img.className = 'slide-img' + (i === 0 ? ' active' : '');
      img.src = src; img.alt = 'Ảnh nổi bật ' + (i + 1);
      if (i > 0) img.loading = 'lazy';
      el.insertBefore(img, el.firstChild);
      return img;
    });
    let cur = 0, timer = null;
    function go(n) {
      slides[cur].classList.remove('active');
      cur = (n + slides.length) % slides.length;
      slides[cur].classList.add('active');
    }
    function auto() { clearInterval(timer); timer = setInterval(function () { go(cur + 1); }, 5000); }
    const btns = TW.$$('button', el);
    if (btns[0]) btns[0].addEventListener('click', function () { go(cur - 1); auto(); });
    if (btns[1]) btns[1].addEventListener('click', function () { go(cur + 1); auto(); });
    el.addEventListener('mouseenter', function () { clearInterval(timer); });
    el.addEventListener('mouseleave', auto);
    auto();
  }

  /* ---------- 2. Carousel cuộn ngang ---------- */
  // [section, phần tử cuộn, nút trước, nút sau]
  const CAROUSELS = [
    ['.celeb-slider', '.celeb-track', '.nav-btns-abs.left', '.nav-btns-abs.right'],
    ['.featured-section', '.featured-wrapper', '.featured-nav.left', '.featured-nav.right'],
    ['.top10-section', '.top10-list-wrapper', '.top10-nav.left', '.top10-nav.right'],
    ['.fan-voted', '.fan-list-wrapper', '.fan-nav.left', '.fan-nav.right'],
    ['.pi-slider-wrapper', '.pi-scroll-container', '.pi-left', '.pi-right'],
    ['.editor-choice-section', '.editor-choice-wrapper', '.editor-choice-nav.left', '.editor-choice-nav.right'],
    ['.upcoming-movies-section', '.upcoming-movie-row', '.upcoming-arrow-left', '.upcoming-arrow-right'],
    ['.carousel-nav', '.news-carousel', '.carousel-prev', '.carousel-next'],
    ['.watchlist-carousel-wrap', '.watchlist-carousel', '.carousel-btn.left', '.carousel-btn.right']
  ];
  function initCarousels() {
    CAROUSELS.forEach(function (c) {
      const sec = document.querySelector(c[0]);
      if (!sec) return;
      TW.carousel(sec.querySelector(c[1]), sec.querySelector(c[2]), sec.querySelector(c[3]));
    });
  }

  /* ---------- 3. Tin tức theo tab ---------- */
  function renderNews(cat) {
    const box = document.querySelector('.news-carousel');
    if (!box) return;
    box.innerHTML = (TW_DATA.homeNews[cat] || []).map(function (n) {
      // title/meta là dữ liệu do chính bạn viết trong data.js (meta có thể chứa thẻ <span>)
      return '<div class="news-card"><img src="' + TW.esc(n.img) + '" alt="" class="news-img" loading="lazy">' +
        '<div class="news-info"><div class="news-title">' + TW.esc(n.title) + '</div><div class="news-meta">' + n.meta + '</div></div></div>';
    }).join('');
    box.scrollLeft = 0;
    box.dispatchEvent(new Event('scroll'));
  }
  function initNews() {
    renderNews('top');
    TW.$$('.category-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        TW.$$('.category-btn').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        renderNews(b.dataset.category);
      });
    });
  }

  /* ---------- 4. Watchlist trên trang chủ ---------- */
  function initWatchlist() {
    const box = document.getElementById('watchlist-list');
    if (!box) return;
    const wrap = box.closest('.watchlist-carousel-wrap');
    if (!TW.auth.isLoggedIn()) {
      wrap.classList.add('is-empty');
      box.innerHTML = '<div class="watchlist-empty"><i class="fa-solid fa-bookmark watchlist-empty__icon" aria-hidden="true"></i>' +
        '<h3>Sign in to access your Watchlist</h3><p>Save shows and movies to keep track of what you want to watch.</p>' +
        '<a class="signin-btn" href="login.html">Sign in to TumbleWeed</a></div>';
      return;
    }
    const items = [];
    TW.social.getList('movie', 'watchlist').forEach(function (id) {
      const m = TW_DATA.movies.find(function (x) { return x.id === id; });
      if (m) items.push({ title: m.title, img: m.img, meta: m.year + ' • ' + m.duration.trim(), state: m.state });
    });
    TW.social.getList('show', 'watchlist').forEach(function (id) {
      const s = TW_DATA.shows.find(function (x) { return x.id === id; });
      if (s) items.push({ title: s.name, img: s.img, meta: s.start + (s.end ? '-' + s.end : '-nay') + ' • ' + s.duration, state: s.state });
    });
    if (!items.length) {
      wrap.classList.add('is-empty');
      box.innerHTML = '<div class="watchlist-empty"><i class="fa-solid fa-bookmark watchlist-empty__icon" aria-hidden="true"></i>' +
        '<h3>Watchlist đang trống</h3><p>Nhấn biểu tượng dấu trang trên phim hoặc show để thêm vào đây.</p>' +
        '<a class="signin-btn" href="phim.html">Khám phá phim</a></div>';
      return;
    }
    box.innerHTML = items.map(function (x) {
      return '<div class="wl-card"><img src="' + TW.esc(x.img) + '" alt="' + TW.esc(x.title) + '" loading="lazy">' +
        '<div class="wl-card__body"><div class="wl-card__title">' + TW.esc(x.title) + '</div><div class="wl-card__meta">' + TW.esc(x.meta) + '</div><div class="wl-card__state">' + TW.esc(x.state) + '</div></div></div>';
    }).join('');
  }

  /* ---------- 5. Coming soon + nút demo ---------- */
  function initUpcoming() {
    TW.$$('.top10-buttons button, .fan-buttons button').forEach(function (b) {
      b.addEventListener('click', function () { TW.toast('Tính năng demo — hãy thêm phim vào Watchlist ở trang Phim.'); });
    });
    TW.$$('.upcoming-play-btn').forEach(function (b) {
      b.addEventListener('click', function () { TW.toast('Trailer sẽ sớm được cập nhật (demo).'); });
    });
    TW.$$('.upcoming-like, .upcoming-love').forEach(function (el) {
      el.addEventListener('click', function () {
        el.classList.add('pop');
        setTimeout(function () { el.classList.remove('pop'); }, 160);
      });
    });
  }

  /* ---------- 6. Vừa mới xem (lưu đường dẫn tương đối, không lưu URL tuyệt đối) ---------- */
  const RV_KEY = 'tw_recent', RV_MAX = 5;
  function renderRV() {
    const list = document.getElementById('rv-list'), clear = document.getElementById('rv-clear');
    if (!list || !clear) return;
    const items = TW.store.get(RV_KEY, []).slice(0, RV_MAX);
    list.innerHTML = items.length
      ? items.map(function (s) { return '<li class="rv-img-item"><img src="' + TW.esc(s) + '" alt="Đã xem" loading="lazy"></li>'; }).join('')
      : '<li class="rv-empty">Bạn chưa xem gì.</li>';
    clear.hidden = !items.length;
  }
  function initRV() {
    TW.store.remove('recently_viewed_imgs'); // khoá cũ lưu URL tuyệt đối, đã hỏng sau khi đổi tên thư mục
    document.addEventListener('click', function (e) {
      const img = e.target.closest('main img, .highlight-wrapper img');
      if (!img || img.closest('.recently-viewed-section') || img.closest('.site-header')) return;
      const src = img.getAttribute('src');
      if (!src || src.indexOf('data:') === 0 || src === TW.PLACEHOLDER) return;
      TW.store.set(RV_KEY, [src].concat(TW.store.get(RV_KEY, []).filter(function (i) { return i !== src; })).slice(0, RV_MAX));
      renderRV();
    });
    const clear = document.getElementById('rv-clear');
    if (clear) clear.addEventListener('click', function () { TW.store.remove(RV_KEY); renderRV(); });
    renderRV();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initSlider(document.querySelector('.left-slider'), TW_DATA.slidesLeft);
    initSlider(document.querySelector('.main-slide-container'), TW_DATA.slidesMain);
    initNews();
    initWatchlist();
    initCarousels();
    initUpcoming();
    initRV();
  });
})();
