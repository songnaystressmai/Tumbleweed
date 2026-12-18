/* ==========================================================================
   core.js — Mã dùng chung cho MỌI trang (nạp sau data.js, trước script riêng của trang)
   --------------------------------------------------------------------------
   Gồm:
     1. Tiện ích      : TW.esc, TW.store, TW.formatPrice, TW.toast, ...
     2. Tài khoản     : TW.auth (đăng ký / đăng nhập / phân quyền / hash mật khẩu)
     3. Giao diện     : header + footer dùng chung, menu mobile, dark mode, nút "Trở Lại"
     4. Carousel      : TW.carousel — một hàm dùng chung thay cho 8 carousel viết tay cũ
   Mọi thứ nằm trong một biến toàn cục duy nhất `TW` để không đè lên nhau như trước
   (lỗi cũ: admin.js ghi đè readShopData() của store.js => cửa hàng trống).
   ========================================================================== */
(function () {
  'use strict';
  const TW = (window.TW = window.TW || {});

  /* ======================================================================
     1. TIỆN ÍCH
     ====================================================================== */

  /** Escape HTML — BẮT BUỘC dùng khi chèn dữ liệu người dùng vào innerHTML (chống XSS). */
  TW.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  TW.$ = function (sel, root) { return (root || document).querySelector(sel); };
  TW.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /** Bọc localStorage: không bao giờ ném lỗi (JSON hỏng, hết dung lượng, chế độ riêng tư). */
  TW.store = {
    get: function (key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        if (raw === null) return fallback;
        return JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set: function (key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); return true; }
      catch (e) { TW.toast('Bộ nhớ trình duyệt đã đầy hoặc bị chặn!', 'error'); return false; }
    },
    getRaw: function (key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    setRaw: function (key, value) {
      try { localStorage.setItem(key, value); return true; }
      catch (e) { TW.toast('Bộ nhớ trình duyệt đã đầy hoặc bị chặn!', 'error'); return false; }
    },
    remove: function (key) { try { localStorage.removeItem(key); } catch (e) { /* bỏ qua */ } }
  };

  TW.formatPrice = function (n) { return Number(n || 0).toLocaleString('vi-VN') + ' VND'; };

  TW.debounce = function (fn, ms) {
    let t;
    return function () {
      const args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, args); }, ms || 200);
    };
  };

  /** Thông báo nổi (thay alert()). type: info | success | error */
  TW.toast = function (msg, type, ms) {
    let box = document.getElementById('tw-toasts');
    if (!box) {
      box = document.createElement('div');
      box.id = 'tw-toasts';
      box.setAttribute('role', 'status');
      box.setAttribute('aria-live', 'polite');
      document.body.appendChild(box);
    }
    const el = document.createElement('div');
    el.className = 'tw-toast tw-toast--' + (type || 'info');
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(function () { el.classList.add('is-out'); }, ms || 2800);
    setTimeout(function () { el.remove(); }, (ms || 2800) + 400);
  };

  /** Nén ảnh người dùng chọn thành dataURL nhỏ (tiết kiệm localStorage ~5MB). */
  TW.imageToDataURL = function (file, maxSize, quality) {
    return new Promise(function (resolve, reject) {
      if (!file || !/^image\//.test(file.type)) return reject(new Error('Vui lòng chọn file ảnh!'));
      const reader = new FileReader();
      reader.onerror = function () { reject(new Error('Không đọc được file.')); };
      reader.onload = function () {
        const img = new Image();
        img.onerror = function () { reject(new Error('Ảnh không hợp lệ.')); };
        img.onload = function () {
          const max = maxSize || 600;
          const ratio = Math.min(1, max / Math.max(img.width, img.height));
          const c = document.createElement('canvas');
          c.width = Math.round(img.width * ratio);
          c.height = Math.round(img.height * ratio);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/jpeg', quality || 0.8));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  };

  TW.PLACEHOLDER = 'images/placeholder.svg';
  TW.AVATAR = 'images/default-avatar.svg';

  /** Ảnh lỗi (404 / hỏng) => tự thay bằng ảnh placeholder, không còn icon vỡ. */
  document.addEventListener('error', function (e) {
    const t = e.target;
    if (t && t.tagName === 'IMG' && !t.dataset.fallback) {
      t.dataset.fallback = '1';
      t.src = TW.PLACEHOLDER;
    }
  }, true);

  /** Tên trang hiện tại, vd "store.html" (dùng để tô sáng menu). */
  TW.page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  /* ======================================================================
     2. TÀI KHOẢN
     Dữ liệu lưu trong localStorage('tk.txt'), mỗi dòng:
       họ tên | username | mật khẩu(đã hash) | role | quê quán | ngày sinh | giới tính | avatar
     (giữ nguyên định dạng cũ để tài khoản đã đăng ký vẫn dùng được)
     ====================================================================== */

  // --- SHA-256 thuần JS (chạy cả khi mở bằng file:// — crypto.subtle thì không) ---
  const K256 = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ]);
  function sha256(msg) {
    const bytes = new TextEncoder().encode(msg);
    const l = bytes.length;
    const padLen = ((l + 9 + 63) >> 6) << 6;
    const buf = new Uint8Array(padLen);
    buf.set(bytes); buf[l] = 0x80;
    const dv = new DataView(buf.buffer);
    dv.setUint32(padLen - 8, Math.floor((l * 8) / 0x100000000));
    dv.setUint32(padLen - 4, (l * 8) >>> 0);
    let h = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const w = new Uint32Array(64);
    for (let i = 0; i < padLen; i += 64) {
      for (let t = 0; t < 16; t++) w[t] = dv.getUint32(i + t * 4);
      for (let t = 16; t < 64; t++) {
        const a = w[t - 15], b = w[t - 2];
        const s0 = ((a >>> 7) | (a << 25)) ^ ((a >>> 18) | (a << 14)) ^ (a >>> 3);
        const s1 = ((b >>> 17) | (b << 15)) ^ ((b >>> 19) | (b << 13)) ^ (b >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
      }
      let a = h[0], b = h[1], c = h[2], d = h[3], e = h[4], f = h[5], g = h[6], hh = h[7];
      for (let t = 0; t < 64; t++) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const ch = (e & f) ^ (~e & g);
        const t1 = (hh + S1 + ch + K256[t] + w[t]) >>> 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const mj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + mj) >>> 0;
        hh = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      h = [(h[0] + a) >>> 0, (h[1] + b) >>> 0, (h[2] + c) >>> 0, (h[3] + d) >>> 0,
        (h[4] + e) >>> 0, (h[5] + f) >>> 0, (h[6] + g) >>> 0, (h[7] + hh) >>> 0];
    }
    return h.map(function (x) { return x.toString(16).padStart(8, '0'); }).join('');
  }
  TW._sha256 = sha256; // để kiểm thử

  function legacyHash(str) { return btoa(unescape(encodeURIComponent(str))); } // kiểu cũ (base64)
  function randomSalt() {
    const a = new Uint8Array(8);
    (window.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach(function (_, i) { a[i] = Math.random() * 256; });
    return Array.prototype.map.call(a, function (x) { return x.toString(16).padStart(2, '0'); }).join('');
  }
  /** Tạo chuỗi mật khẩu để lưu: sha256:<salt>:<hex> */
  function makePassword(plain) {
    const salt = randomSalt();
    return 'sha256:' + salt + ':' + sha256(salt + plain);
  }
  /** Kiểm tra mật khẩu, hỗ trợ cả tài khoản cũ (base64). */
  function checkPassword(plain, stored) {
    if (!stored) return false;
    if (stored.indexOf('sha256:') === 0) {
      const p = stored.split(':');
      return sha256(p[1] + plain) === p[2];
    }
    return stored === legacyHash(plain);
  }

  const ACC_KEY = 'tk.txt';
  function clean(v) { return String(v == null ? '' : v).replace(/[|\r\n]/g, ' ').trim(); } // '|' và xuống dòng làm hỏng định dạng

  const auth = (TW.auth = {});

  auth.readAccounts = function () {
    const users = {};
    (TW.store.getRaw(ACC_KEY) || '').split('\n').forEach(function (line) {
      if (!line.trim()) return;
      const f = line.split('|');
      if (f[1]) users[f[1]] = { fullname: f[0], pass: f[2], role: f[3] || 'user', hometown: f[4], birthday: f[5], gender: f[6], avatar: f[7] };
    });
    return users;
  };
  auth.writeAccounts = function (users) {
    const lines = Object.keys(users).map(function (u) {
      const x = users[u];
      // Ghi đủ 8 trường (bản cũ ở login.js chỉ ghi 7 => mất avatar)
      return [clean(x.fullname), clean(u), x.pass, x.role || 'user', clean(x.hometown), clean(x.birthday), clean(x.gender), x.avatar || ''].join('|');
    });
    return TW.store.setRaw(ACC_KEY, lines.join('\n'));
  };

  /** Lần đầu chạy: nếu chưa có admin nào thì tạo admin / admin123 (hãy đổi mật khẩu!). */
  auth.seedAdmin = function () {
    const users = auth.readAccounts();
    const hasAdmin = Object.keys(users).some(function (u) { return users[u].role === 'admin'; });
    if (hasAdmin) return;
    users.admin = { fullname: 'Quản trị viên', pass: makePassword('admin123'), role: 'admin', hometown: '', birthday: '', gender: '', avatar: '' };
    auth.writeAccounts(users);
  };

  auth.current = function () {
    const u = TW.store.get('currentUser', null);
    if (!u || !u.username) return null;
    const acc = auth.readAccounts()[u.username];
    if (!acc) { TW.store.remove('currentUser'); return null; } // tài khoản đã bị xoá
    // role luôn lấy từ danh sách tài khoản (không tin bản sao trong currentUser)
    return { username: u.username, fullname: acc.fullname || u.username, role: acc.role || 'user', avatar: acc.avatar || '' };
  };
  auth.isLoggedIn = function () { return !!auth.current(); };
  auth.isAdmin = function () { const u = auth.current(); return !!u && u.role === 'admin'; };
  auth.username = function () { const u = auth.current(); return u ? u.username : ''; };

  auth.register = function (info) {
    const username = clean(info.username);
    if (!/^[A-Za-z0-9_.-]{3,20}$/.test(username)) return { ok: false, error: 'Tên tài khoản 3-20 ký tự: chữ, số, _ . -' };
    if (!info.password || info.password.length < 4) return { ok: false, error: 'Mật khẩu phải từ 4 ký tự!' };
    const users = auth.readAccounts();
    if (users[username]) return { ok: false, error: 'Tên tài khoản đã tồn tại!' };
    users[username] = {
      fullname: clean(info.fullname), pass: makePassword(info.password),
      role: 'user', // luôn là user — không cho tự chọn admin nữa
      hometown: clean(info.hometown), birthday: info.birthday, gender: info.gender, avatar: ''
    };
    return auth.writeAccounts(users) ? { ok: true } : { ok: false, error: 'Không lưu được tài khoản.' };
  };

  auth.login = function (username, password) {
    const users = auth.readAccounts();
    const acc = users[username];
    if (!acc || !checkPassword(password, acc.pass)) return { ok: false, error: 'Sai tên đăng nhập hoặc mật khẩu!' };
    if (acc.pass.indexOf('sha256:') !== 0) { // nâng cấp mật khẩu cũ lên hash mới
      acc.pass = makePassword(password);
      auth.writeAccounts(users);
    }
    TW.store.set('currentUser', { username: username, fullname: acc.fullname, role: acc.role });
    const stats = TW.store.get('login-stats', []);
    stats.push({ username: username, timestamp: Date.now() });
    TW.store.set('login-stats', stats);
    return { ok: true, role: acc.role };
  };

  auth.changePassword = function (username, oldPass, newPass) {
    const users = auth.readAccounts();
    if (!users[username] || !checkPassword(oldPass, users[username].pass)) return { ok: false, error: 'Mật khẩu cũ không đúng!' };
    if (newPass.length < 4) return { ok: false, error: 'Mật khẩu mới phải từ 4 ký tự!' };
    users[username].pass = makePassword(newPass);
    auth.writeAccounts(users);
    return { ok: true };
  };

  auth.logout = function () { TW.store.remove('currentUser'); location.href = 'index.html'; };

  /** Xoá tài khoản và toàn bộ dữ liệu cá nhân của họ. */
  auth.deleteAccount = function (username) {
    const users = auth.readAccounts();
    delete users[username];
    auth.writeAccounts(users);
    ['watchlist', 'liked', 'hearted', 'comments', 'orders-pending', 'orders-done',
      'tvs-watchlist', 'tvs-liked', 'tvs-hearted'].forEach(function (p) { TW.store.remove(p + '-' + username); });
  };

  /** Cần đăng nhập: chưa đăng nhập thì báo + trả false. */
  TW.requireLogin = function (msg) {
    if (auth.isLoggedIn()) return true;
    TW.toast(msg || 'Bạn cần đăng nhập để thực hiện thao tác này!', 'error');
    return false;
  };

  /** Ghi nhật ký hoạt động (admin xem ở tab "Hoạt động người dùng"). */
  TW.logActivity = function (msg) {
    const d = new Date();
    const logs = TW.store.get('user-activities', []);
    logs.push({ msg: msg, time: d.toLocaleString('vi-VN') });
    TW.store.set('user-activities', logs.slice(-300)); // giữ 300 dòng gần nhất
  };

  auth.seedAdmin();

  /* ======================================================================
     3. GIAO DIỆN CHUNG: header, footer, dark mode, nút "Trở Lại"
     ====================================================================== */

  // Dark mode: class "darkmode" trên <html> (head mỗi trang đã bật sớm để không bị nháy sáng)
  function applyDarkMode(on) {
    document.documentElement.classList.toggle('darkmode', on);
    const icon = document.querySelector('#dark-mode-toggle .darkmode-icon');
    if (icon) icon.textContent = on ? '☀️' : '🌙';
    const btn = document.getElementById('dark-mode-toggle');
    if (btn) { btn.classList.toggle('active', on); btn.setAttribute('aria-pressed', String(on)); }
  }

  const NAV = [
    { href: 'phim.html', label: 'Phim' },
    { href: 'shows.html', label: 'TV SHOWS' },
    { href: 'store.html', label: 'CỬA HÀNG', badge: 'NEW' },
    { href: 'tintuc.html', label: 'Tin Tức' },
    { href: 'tapchi.html', label: 'Tạp Chí' }
  ];
  const SOCIAL = [
    ['https://www.facebook.com/qa.13.03/', 'facebook'], ['#', 'x'], ['#', 'instagram'],
    ['#', 'tiktok'], ['#', 'youtube'], ['#', 'threads']
  ];

  function headerHTML() {
    const nav = NAV.map(function (n) {
      const cur = TW.page === n.href ? ' aria-current="page"' : '';
      return '<a href="' + n.href + '"' + cur + '>' + n.label + (n.badge ? ' <span class="menu-new">' + n.badge + '</span>' : '') + '</a>';
    }).join('');
    const soc = SOCIAL.map(function (s) {
      return '<a href="' + s[0] + '" aria-label="' + s[1] + '"' + (s[0] !== '#' ? ' target="_blank" rel="noopener"' : '') + '><img src="icons/' + s[1] + '.svg" alt="" width="16" height="16"></a>';
    }).join('');
    // Cấu trúc giống thiết kế gốc: MỘT khung đen bo góc chứa [logo | tìm kiếm | (About Us, dark mode, đăng nhập) + menu] và thanh "Đang thịnh hành"
    return '' +
      '<header class="site-header"><div class="hdr-card container">' +
      '<div class="hdr-main">' +
      '<a class="site-logo" href="index.html" aria-label="Tumbleweed - trang chủ"><img src="images/logo1.svg" alt="Tumbleweed" width="110" height="110"></a>' +
      '<form class="header-search" role="search" id="header-search-form">' +
      '<input type="search" id="header-search-input" placeholder="Tìm Kiếm" aria-label="Tìm kiếm phim" autocomplete="off">' +
      '</form>' +
      '<div class="hdr-right">' +
      '<div class="header-actions">' +
      '<a class="about-link" href="#site-footer">About Us<sup>©</sup></a>' +
      '<button id="dark-mode-toggle" class="darkmode-btn" type="button" title="Chuyển Dark mode" aria-pressed="false"><span class="darkmode-icon">🌙</span></button>' +
      '<span id="user-menu-area"></span>' +
      '<button class="nav-toggle" type="button" aria-label="Mở menu" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span></button>' +
      '</div>' +
      '<nav class="site-nav" id="site-nav" aria-label="Menu chính">' + nav + '</nav>' +
      '</div>' +
      '</div>' +
      '<div class="trending-bar">' +
      '<span class="trending-title">ĐANG THỊNH HÀNH</span>' +
      '<div class="trending-links">' +
      '<a href="tintuc.html">Mặt Trời: Địa Đạo Trong Bóng Tối First Look</a>' +
      '<a href="phim.html">Những Phim Hay Nhất Mọi Thời Đại</a>' +
      '<a href="tintuc.html">Ký Ức Điện Ảnh Việt</a>' +
      '</div>' +
      '<div class="trending-icons">' + soc + '</div>' +
      '</div>' +
      '</div></header>';
  }

  function footerHTML() {
    return '' +
      '<footer class="site-footer container" id="site-footer"><div class="footer">' +
      '<div class="footer-boxes">' +
      '<div class="footer-box"><h3>Tham gia cộng đồng TumbleWeed ngay nha</h3>' +
      '<div class="social-icons">' +
      '<a href="#" aria-label="TikTok"><i class="fab fa-tiktok"></i></a>' +
      '<a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>' +
      '<a href="#" aria-label="X"><i class="fab fa-x-twitter"></i></a>' +
      '<a href="#" aria-label="YouTube"><i class="fab fa-youtube"></i></a>' +
      '<a href="https://www.facebook.com/qa.13.03/" target="_blank" rel="noopener" aria-label="Facebook"><i class="fab fa-facebook"></i></a>' +
      '</div></div>' +
      '<div class="footer-box footer-box--donate"><div class="footer-box-text"><h3>Donate cho mình ít coffee</h3><h4>Nguyễn Quang Anh</h4></div>' +
      '<div class="qr-code"><img src="images/qr.jpg" alt="Mã QR donate" width="100" height="100" loading="lazy"></div></div>' +
      '</div>' +
      '<div class="footer-links">' +
      '<div class="footer-links-row"><a href="#">Giúp đỡ</a><a href="#">Chính sách</a><a href="#">Điều khoản</a><a href="#">Cookies</a><a href="#">Quảng cáo</a></div>' +
      '<div class="footer-links-row"><a href="index.html">Trang chủ</a><a href="#">Về chúng tôi</a><a href="#">Liên hệ</a><a href="#">Việc làm</a><a href="#">Thông cáo</a><a href="#">Nhà đầu tư</a></div>' +
      '</div>' +
      '<p class="footer-note">Copyrights by Lao 3 Khổ 4 from 2025-2026 · © 2025 Tumbleweed,Inc.</p>' +
      '</div></footer>';
  }

  function renderUserMenu() {
    const area = document.getElementById('user-menu-area');
    if (!area) return;
    const user = auth.current();
    if (!user) { area.innerHTML = '<a class="login-link" href="login.html">Đăng Nhập/Đăng Ký</a>'; return; }
    area.innerHTML =
      '<div class="user-menu">' +
      '<button id="user-menu-btn" type="button" aria-haspopup="true" aria-expanded="false">' +
      '<img class="user-menu__avatar" src="' + TW.esc(user.avatar && user.avatar.indexOf('data:') === 0 ? user.avatar : TW.AVATAR) + '" alt="" width="26" height="26">' +
      '<span class="user-menu__name">' + TW.esc(user.fullname) + '</span> <i class="fa fa-caret-down" aria-hidden="true"></i></button>' +
      '<div id="user-menu-dropdown" hidden>' +
      '<a href="user.html">Tài khoản</a>' +
      (user.role === 'admin' ? '<a href="admin.html" class="is-admin">Quản lý</a>' : '') +
      '<a href="#" id="logout-btn" class="is-danger">Đăng xuất</a>' +
      '</div></div>';
    const btn = document.getElementById('user-menu-btn');
    const dd = document.getElementById('user-menu-dropdown');
    function close() { dd.hidden = true; btn.setAttribute('aria-expanded', 'false'); }
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      dd.hidden = !dd.hidden;
      btn.setAttribute('aria-expanded', String(!dd.hidden));
    });
    document.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    document.getElementById('logout-btn').addEventListener('click', function (e) { e.preventDefault(); auth.logout(); });
  }

  function initHeader() {
    const slot = document.getElementById('site-header');
    if (slot) slot.outerHTML = headerHTML();
    const fslot = document.getElementById('site-footer');
    if (fslot) fslot.outerHTML = footerHTML();

    // Menu mobile (hamburger)
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('site-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        const open = nav.classList.toggle('is-open');
        toggle.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
      });
    }

    // Ô tìm kiếm trên header => chuyển sang trang Phim kèm từ khoá (?q=...)
    const form = document.getElementById('header-search-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const q = document.getElementById('header-search-input').value.trim();
        location.href = 'phim.html' + (q ? '?q=' + encodeURIComponent(q) : '');
      });
      const q0 = new URLSearchParams(location.search).get('q');
      if (q0 && TW.page === 'phim.html') document.getElementById('header-search-input').value = q0;
    }

    renderUserMenu();

    // Dark mode
    const dm = document.getElementById('dark-mode-toggle');
    applyDarkMode(!!TW.store.getRaw('darkmode'));
    if (dm) dm.addEventListener('click', function () {
      const on = !document.documentElement.classList.contains('darkmode');
      if (on) TW.store.setRaw('darkmode', '1'); else TW.store.remove('darkmode');
      applyDarkMode(on);
    });

    // Nút "Trở Lại" (back to top)
    const top = document.createElement('button');
    top.id = 'backToTopBtn';
    top.type = 'button';
    top.title = 'Lên đầu trang';
    top.innerHTML = '<span aria-hidden="true">⟲</span> Trở Lại';
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    document.body.appendChild(top);
    let ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        top.classList.toggle('is-visible', window.scrollY > 300);
        ticking = false;
      });
    }, { passive: true });
  }

  /* ======================================================================
     4. CAROUSEL DÙNG CHUNG
     Cuộn ngang bằng CSS (overflow-x:auto + scroll-snap) => vuốt tay trên điện thoại,
     nút ‹ › chỉ gọi scrollBy. Nút tự ẩn khi đã tới đầu / cuối.
     Dùng:  TW.carousel(scrollerEl, prevBtn, nextBtn)
     ====================================================================== */
  TW.carousel = function (scroller, prev, next) {
    if (!scroller) return;
    function update() {
      const max = scroller.scrollWidth - scroller.clientWidth;
      const atStart = scroller.scrollLeft <= 4;
      const atEnd = scroller.scrollLeft >= max - 4;
      const noScroll = max <= 4;
      if (prev) { prev.classList.toggle('is-hidden', atStart || noScroll); prev.disabled = atStart; }
      if (next) { next.classList.toggle('is-hidden', atEnd || noScroll); next.disabled = atEnd; }
    }
    function go(dir) {
      scroller.scrollBy({ left: dir * Math.max(120, scroller.clientWidth * 0.85), behavior: 'smooth' });
    }
    if (prev) prev.addEventListener('click', function (e) { e.preventDefault(); go(-1); });
    if (next) next.addEventListener('click', function (e) { e.preventDefault(); go(1); });
    scroller.addEventListener('scroll', TW.debounce(update, 40), { passive: true });
    window.addEventListener('resize', TW.debounce(update, 100));
    window.addEventListener('load', update);
    // Ảnh tải xong làm thay đổi chiều rộng => cập nhật lại
    TW.$$('img', scroller).forEach(function (im) { if (!im.complete) im.addEventListener('load', update, { once: true }); });
    update();
    return update;
  };

  /** Phân trang dùng chung: trả HTML các nút trang. cb là tên hàm toàn cục không cần — dùng data-page. */
  TW.paginationHTML = function (current, total, btnClass) {
    if (total <= 1) return '';
    let h = '';
    for (let i = 1; i <= total; i++) {
      h += '<button type="button" class="' + btnClass + (i === current ? ' active' : '') + '" data-page="' + i + '" aria-label="Trang ' + i + '"' + (i === current ? ' aria-current="page"' : '') + '>' + i + '</button>';
    }
    return h;
  };

  // Khởi tạo khi DOM sẵn sàng (script nằm cuối <body> nên thường đã sẵn sàng)
  function boot() {
    initHeader();
    document.dispatchEvent(new CustomEvent('tw:ready'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
