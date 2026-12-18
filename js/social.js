/* ==========================================================================
   social.js — Like / Tim / Watchlist / Bình luận cho PHIM và TV SHOWS
   --------------------------------------------------------------------------
   Trước đây phim.js và shows.js mỗi file tự viết lại toàn bộ logic này (gần giống nhau).
   Giờ dùng chung, chỉ khác "type": 'movie' hoặc 'show'.
   Tên key localStorage được GIỮ NGUYÊN so với bản cũ nên dữ liệu đã lưu vẫn hiển thị.

     type   | watchlist/liked/hearted của user     | đếm like / tim theo item          | bình luận
     movie  | watchlist-<u> liked-<u> hearted-<u>  | likeCount-<id> heartCount-<id>    | comments-<u> (lọc theo movieId)
     show   | tvs-watchlist-<u> tvs-liked-<u> ...  | tvs-likecount-<id> tvs-heartcount-<id> | tvs-comments-<id> (+ comments-<u>)

   Yêu cầu nạp trước: data.js, core.js
   ========================================================================== */
(function () {
  'use strict';
  const TW = window.TW;

  const KEYS = {
    movie: {
      list: function (name, u) { return name + '-' + u; },                 // watchlist | liked | hearted
      count: function (name, id) { return (name === 'liked' ? 'likeCount-' : 'heartCount-') + id; }
    },
    show: {
      list: function (name, u) { return 'tvs-' + name + '-' + u; },
      count: function (name, id) { return (name === 'liked' ? 'tvs-likecount-' : 'tvs-heartcount-') + id; }
    }
  };

  function nameOf(type, id) {
    const src = type === 'movie' ? TW_DATA.movies : TW_DATA.shows;
    const f = src.find(function (x) { return x.id === id; });
    return f ? (f.title || f.name) : id;
  }
  function label(type) { return type === 'movie' ? 'phim' : 'show'; }

  const social = (TW.social = {});

  /** Mảng id user đã đặt trong 1 danh sách (watchlist | liked | hearted). */
  social.getList = function (type, name) {
    const u = TW.auth.username();
    if (!u) return [];
    return TW.store.get(KEYS[type].list(name, u), []);
  };

  /** Số lượt like / tim của 1 item (đếm số user). */
  social.count = function (type, name, id) {
    return TW.store.get(KEYS[type].count(name, id), []).length;
  };

  /**
   * Bật/tắt một mục trong danh sách. name: 'watchlist' | 'liked' | 'hearted'.
   * Trả true nếu thao tác thành công (đã đăng nhập).
   */
  social.toggle = function (type, name, id) {
    if (!TW.requireLogin('Cần đăng nhập!')) return false;
    const user = TW.auth.current();
    const key = KEYS[type].list(name, user.username);
    const list = TW.store.get(key, []);
    const i = list.indexOf(id);
    if (i === -1) list.push(id); else list.splice(i, 1);
    TW.store.set(key, list);

    if (name === 'liked' || name === 'hearted') {
      const ck = KEYS[type].count(name, id);
      let voters = TW.store.get(ck, []).filter(function (x) { return x !== user.username; });
      if (i === -1) voters.push(user.username);
      TW.store.set(ck, voters);
    }
    if (i === -1) {
      const verb = { watchlist: 'thêm vào Watchlist', liked: 'like', hearted: 'thả tim' }[name];
      TW.logActivity(user.fullname + ' đã ' + verb + ' ' + label(type) + ' ' + nameOf(type, id));
    }
    return true;
  };

  /* ---------------- BÌNH LUẬN ---------------- */
  /** Lấy mọi bình luận của 1 item: [{user, content, time, timestamp, owner}] mới nhất trước. */
  social.comments = function (type, id) {
    let out = [];
    if (type === 'show') {
      out = TW.store.get('tvs-comments-' + id, []).map(function (c) {
        return { user: c.user, content: c.text, time: c.time, timestamp: c.timestamp, owner: c.user };
      });
    } else {
      Object.keys(TW.auth.readAccounts()).forEach(function (u) {
        TW.store.get('comments-' + u, []).forEach(function (c) {
          if (c.movieId === id) out.push({ user: c.user, content: c.content, time: c.time, timestamp: c.timestamp, owner: u });
        });
      });
    }
    return out.sort(function (a, b) { return (b.timestamp || 0) - (a.timestamp || 0); });
  };

  social.addComment = function (type, id, text) {
    if (!TW.requireLogin('Bạn cần đăng nhập để bình luận!')) return false;
    text = String(text || '').trim().slice(0, 200);
    if (!text) return false;
    const user = TW.auth.current();
    const now = Date.now();
    const time = new Date(now).toLocaleString('vi-VN');
    if (type === 'show') {
      const arr = TW.store.get('tvs-comments-' + id, []);
      arr.push({ user: user.username, text: text, time: time, timestamp: now });
      TW.store.set('tvs-comments-' + id, arr);
    }
    // Bản sao theo user (trang "Tài khoản" + admin đọc từ đây)
    const mine = TW.store.get('comments-' + user.username, []);
    const rec = { content: text, time: time, user: type === 'movie' ? user.fullname : user.username, timestamp: now };
    rec[type === 'movie' ? 'movieId' : 'showId'] = id;
    mine.push(rec);
    TW.store.set('comments-' + user.username, mine);
    TW.logActivity(user.fullname + ' đã bình luận ở ' + label(type) + ' ' + nameOf(type, id));
    return true;
  };

  social.deleteComment = function (type, id, timestamp) {
    const user = TW.auth.current();
    if (!user) return false;
    const idField = type === 'movie' ? 'movieId' : 'showId';
    TW.store.set('comments-' + user.username, TW.store.get('comments-' + user.username, []).filter(function (c) {
      return !(c[idField] === id && c.timestamp === timestamp);
    }));
    if (type === 'show') {
      TW.store.set('tvs-comments-' + id, TW.store.get('tvs-comments-' + id, []).filter(function (c) {
        return !(c.user === user.username && c.timestamp === timestamp);
      }));
    }
    return true;
  };

  /* ---------------- POPOVER BÌNH LUẬN ---------------- */
  function closePopover() {
    TW.$$('.tw-popover').forEach(function (p) { p.remove(); });
    TW.$$('[data-comment-open="1"]').forEach(function (b) { b.dataset.commentOpen = '0'; });
    document.removeEventListener('mousedown', outsideClick, true);
    document.removeEventListener('keydown', escClose);
  }
  function outsideClick(e) {
    const pop = TW.$('.tw-popover');
    if (pop && !pop.contains(e.target) && !e.target.closest('[data-comment-open]')) closePopover();
  }
  function escClose(e) { if (e.key === 'Escape') closePopover(); }

  /**
   * Mở hộp bình luận gần nút btn. onChange() được gọi sau khi thêm/xoá để trang vẽ lại số bình luận.
   * Trên điện thoại hộp hiện dạng "bottom sheet" (xem CSS .tw-popover).
   */
  social.openComments = function (btn, type, id, onChange) {
    const wasOpen = btn.dataset.commentOpen === '1';
    closePopover();
    if (wasOpen) return;
    btn.dataset.commentOpen = '1';

    const me = TW.auth.current();
    const list = social.comments(type, id);
    const pop = document.createElement('div');
    pop.className = 'tw-popover';
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', 'Bình luận');
    pop.innerHTML =
      '<button type="button" class="tw-popover__close" aria-label="Đóng">&times;</button>' +
      '<div class="tw-popover__title">Bình luận (' + list.length + ')</div>' +
      '<div class="tw-popover__list">' +
      (list.length ? list.map(function (c) {
        const mine = me && c.owner === me.username;
        return '<div class="tw-comment">' +
          '<span class="tw-comment__user' + (mine ? ' is-mine' : '') + '">' + TW.esc(c.user) + '</span>: ' +
          '<span class="tw-comment__text">' + TW.esc(c.content) + '</span> ' +
          '<span class="tw-comment__time">' + TW.esc(c.time) + '</span>' +
          (mine ? '<button type="button" class="tw-comment__del" data-ts="' + c.timestamp + '" title="Xoá bình luận" aria-label="Xoá bình luận">&times;</button>' : '') +
          '</div>';
      }).join('') : '<i class="tw-muted">Chưa có bình luận.</i>') +
      '</div>' +
      '<form class="tw-popover__form"><input type="text" maxlength="200" required placeholder="Viết bình luận…" autocomplete="off" aria-label="Viết bình luận"><button type="submit">Gửi</button></form>';
    document.body.appendChild(pop);

    // Vị trí (desktop): ngay dưới nút, không tràn khỏi màn hình
    const r = btn.getBoundingClientRect();
    const w = Math.min(320, window.innerWidth - 16);
    let left = r.left + window.scrollX + r.width / 2 - w / 2;
    left = Math.max(8 + window.scrollX, Math.min(left, window.scrollX + window.innerWidth - w - 8));
    pop.style.width = w + 'px';
    pop.style.left = left + 'px';
    pop.style.top = (r.bottom + window.scrollY + 8) + 'px';

    pop.querySelector('.tw-popover__close').onclick = closePopover;
    pop.querySelector('form').onsubmit = function (e) {
      e.preventDefault();
      const input = this.querySelector('input');
      if (social.addComment(type, id, input.value)) {
        closePopover();
        if (onChange) onChange();
        const again = document.querySelector('[data-comment-id="' + CSS.escape(id) + '"]');
        if (again) social.openComments(again, type, id, onChange);
      }
    };
    TW.$$('.tw-comment__del', pop).forEach(function (b) {
      b.onclick = function () {
        social.deleteComment(type, id, Number(b.dataset.ts));
        closePopover();
        if (onChange) onChange();
        const again = document.querySelector('[data-comment-id="' + CSS.escape(id) + '"]');
        if (again) social.openComments(again, type, id, onChange);
      };
    });
    setTimeout(function () {
      document.addEventListener('mousedown', outsideClick, true);
      document.addEventListener('keydown', escClose);
      const inp = pop.querySelector('input'); if (inp && window.innerWidth > 700) inp.focus();
    }, 0);
  };
  social.closeComments = closePopover;
})();
