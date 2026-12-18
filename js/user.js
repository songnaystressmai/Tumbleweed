/* ==========================================================================
   user.js — Trang TÀI KHOẢN: thông tin cá nhân, đổi mật khẩu, watchlist, like, tim, bình luận, đơn hàng
   Bản cũ nhét cả danh sách 27 phim + 22 show vào file này (trùng với phim.js / shows.js).
   Giờ lấy từ data.js nên file ngắn gọn hơn nhiều.
   ========================================================================== */
(function () {
  'use strict';
  const TW = window.TW;

  document.addEventListener('DOMContentLoaded', function () {
    if (!document.getElementById('user-info-form')) return;
    const me = TW.auth.current();
    if (!me) { location.replace('login.html'); return; } // trang này yêu cầu đăng nhập

    /* ---------- Tabs (nhớ tab theo #hash) ---------- */
    const tabs = TW.$$('.user-tab'), panels = TW.$$('.user-panel');
    function openTab(name) {
      tabs.forEach(function (t) { t.classList.toggle('active', t.dataset.tab === name); });
      panels.forEach(function (p) { p.classList.toggle('active', p.id === 'panel-' + name); });
      if (location.hash !== '#' + name) history.replaceState(null, '', '#' + name);
      renderLists();
    }
    tabs.forEach(function (t) { t.addEventListener('click', function () { openTab(t.dataset.tab); }); });

    /* ---------- Thông tin tài khoản ---------- */
    const $ = function (id) { return document.getElementById(id); };
    const accs = TW.auth.readAccounts();
    const acc = accs[me.username] || {};
    $('info-username').value = me.username;
    $('info-fullname').value = acc.fullname || '';
    $('info-birthday').value = acc.birthday || '';
    $('info-gender').value = acc.gender || '';
    $('info-hometown').value = acc.hometown || '';
    $('info-role').value = acc.role === 'admin' ? 'Admin' : 'User';
    $('user-avatar').src = acc.avatar && acc.avatar.indexOf('data:') === 0 ? acc.avatar : TW.AVATAR;

    $('user-avatar-upload').addEventListener('change', function () {
      const f = this.files[0];
      if (!f) return;
      TW.imageToDataURL(f, 256, 0.85).then(function (url) {   // nén 256px => nhẹ
        const all = TW.auth.readAccounts();
        all[me.username].avatar = url;
        if (TW.auth.writeAccounts(all)) {
          $('user-avatar').src = url;
          TW.toast('Đã cập nhật ảnh đại diện', 'success');
        }
      }).catch(function (err) { TW.toast(err.message, 'error'); });
    });

    $('user-info-form').addEventListener('submit', function (e) {
      e.preventDefault();
      const all = TW.auth.readAccounts();
      Object.assign(all[me.username], {
        fullname: $('info-fullname').value, birthday: $('info-birthday').value,
        gender: $('info-gender').value, hometown: $('info-hometown').value
      });
      if (TW.auth.writeAccounts(all)) {
        TW.store.set('currentUser', { username: me.username, fullname: $('info-fullname').value.trim(), role: all[me.username].role });
        TW.toast('Đã lưu thông tin!', 'success');
      }
    });

    $('change-pass-form').addEventListener('submit', function (e) {
      e.preventDefault();
      const msg = $('pass-msg');
      function say(t, ok) { msg.textContent = t; msg.className = 'form-message ' + (ok ? 'is-ok' : 'is-error'); }
      if ($('new-pass').value !== $('confirm-pass').value) return say('Mật khẩu mới nhập lại không khớp!', false);
      const r = TW.auth.changePassword(me.username, $('old-pass').value, $('new-pass').value);
      if (!r.ok) return say(r.error, false);
      say('Đổi mật khẩu thành công!', true);
      this.reset();
    });

    /* ---------- Danh sách Watchlist / Like / Tim ---------- */
    function lookup(type, id) {
      const src = type === 'movie' ? TW_DATA.movies : TW_DATA.shows;
      const x = src.find(function (i) { return i.id === id; });
      return x ? { title: x.title || x.name, img: x.img } : null;
    }
    function listHTML(name) {
      const items = [];
      ['movie', 'show'].forEach(function (type) {
        TW.social.getList(type, name).forEach(function (id) {
          const it = lookup(type, id);
          if (it) items.push({ type: type, id: id, it: it });
        });
      });
      if (!items.length) return '<p class="tw-muted">Chưa có mục nào.</p>';
      return items.map(function (x) {
        return '<div class="movie-card-sm">' +
          '<img src="' + TW.esc(x.it.img) + '" alt="' + TW.esc(x.it.title) + '" loading="lazy">' +
          '<div class="movie-card-sm__title">' + TW.esc(x.it.title) + '</div>' +
          '<button type="button" class="remove-btn" data-list="' + name + '" data-type="' + x.type + '" data-id="' + TW.esc(x.id) + '">Xoá</button></div>';
      }).join('');
    }

    function commentsHTML() {
      const list = TW.store.get('comments-' + me.username, []).slice().sort(function (a, b) { return (b.timestamp || 0) - (a.timestamp || 0); });
      if (!list.length) return '<li class="tw-muted">Bạn chưa bình luận gì.</li>';
      return list.map(function (c) {
        const type = c.showId ? 'show' : 'movie', id = c.showId || c.movieId;
        const it = lookup(type, id);
        return '<li><b>' + TW.esc(it ? it.title : id) + '</b>: ' + TW.esc(c.content) +
          ' <span class="tw-comment__time">' + TW.esc(c.time) + '</span> ' +
          '<button type="button" class="remove-btn" data-cdel="' + c.timestamp + '" data-type="' + type + '" data-id="' + TW.esc(id) + '">Xoá</button></li>';
      }).join('');
    }

    function ordersHTML() {
      const pend = TW.orders.list('pending', me.username), done = TW.orders.list('done', me.username);
      function row(o, cancel) {
        return '<li><b>' + TW.esc(o.product) + '</b> × ' + o.qty + ' — ' + TW.formatPrice(o.qty * o.price) +
          ' <span class="tw-comment__time">(' + TW.esc(o.date) + ')</span>' +
          (cancel ? ' <button type="button" class="remove-btn" data-cancel="' + TW.esc(o.id) + '">Huỷ đơn</button>' : '') + '</li>';
      }
      return (pend.length ? pend.map(function (o) { return row(o, true); }).join('') : '<li class="tw-muted">Không có đơn chờ xử lý.</li>') +
        '<li class="orders-divider">Đơn đã giao</li>' +
        (done.length ? done.map(function (o) { return row(o, false); }).join('') : '<li class="tw-muted">Chưa có đơn nào được giao.</li>');
    }

    function renderLists() {
      $('watchlist-list').innerHTML = listHTML('watchlist');
      $('liked-list').innerHTML = listHTML('liked');
      $('hearted-list').innerHTML = listHTML('hearted');
      $('comment-list').innerHTML = commentsHTML();
      $('order-list').innerHTML = ordersHTML();
    }

    // Một listener cho mọi nút "Xoá" / "Huỷ đơn" (event delegation)
    document.querySelector('.user-container').addEventListener('click', function (e) {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.list) {            // bỏ khỏi watchlist / like / tim
        TW.social.toggle(b.dataset.type, b.dataset.list, b.dataset.id);
        renderLists();
      } else if (b.dataset.cdel) {     // xoá bình luận
        TW.social.deleteComment(b.dataset.type, b.dataset.id, Number(b.dataset.cdel));
        renderLists();
      } else if (b.dataset.cancel) {   // huỷ đơn (hoàn kho)
        if (!confirm('Huỷ đơn hàng này?')) return;
        TW.orders.cancel(me.username, b.dataset.cancel);
        TW.toast('Đã huỷ đơn.', 'success');
        renderLists();
      }
    });

    const start = location.hash.replace('#', '');
    openTab(tabs.some(function (t) { return t.dataset.tab === start; }) ? start : 'account');
  });
})();
