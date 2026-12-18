/* ==========================================================================
   admin.js — Trang QUẢN TRỊ (chỉ tài khoản role = admin mới vào được)
   Tabs: Người dùng · Đơn chờ · Đơn đã xử lý · Sản phẩm · Hoạt động · Thống kê
   LƯU Ý: kiểm tra quyền ở phía trình duyệt chỉ để demo (người rành kỹ thuật vẫn có thể
   vượt qua). Muốn bảo mật thật cần backend — xem README.
   ========================================================================== */
(function () {
  'use strict';
  const TW = window.TW;
  const $ = function (id) { return document.getElementById(id); };
  let chart = null;

  document.addEventListener('DOMContentLoaded', function () {
    if (!$('user-table')) return;
    if (!TW.auth.isAdmin()) {            // chặn người không phải admin
      document.body.innerHTML = '<main class="login-main"><div class="login-box" style="text-align:center"><h2>Không có quyền truy cập</h2><p>Trang này chỉ dành cho quản trị viên.</p><p><a class="form-btn" style="display:inline-block;text-decoration:none" href="login.html">Đăng nhập</a></p></div></main>';
      return;
    }
    const me = TW.auth.current();

    /* ---------- Tabs ---------- */
    const tabs = TW.$$('.admin-tab'), panels = TW.$$('.admin-panel');
    const renderers = {
      'users': renderUsers, 'pending-orders': renderPending, 'done-orders': renderDone,
      'products': renderProducts, 'activities': renderActivities, 'stat': renderStats
    };
    function openTab(name) {
      tabs.forEach(function (t) { t.classList.toggle('active', t.dataset.tab === name); });
      panels.forEach(function (p) { p.classList.toggle('active', p.id === 'panel-' + name); });
      if (location.hash !== '#' + name) history.replaceState(null, '', '#' + name);
      (renderers[name] || renderUsers)();
    }
    tabs.forEach(function (t) { t.addEventListener('click', function () { openTab(t.dataset.tab); }); });
    $('logout-admin').addEventListener('click', function () { TW.auth.logout(); });

    /* ---------- Người dùng ---------- */
    function adminCount(users) { return Object.keys(users).filter(function (u) { return users[u].role === 'admin'; }).length; }
    function renderUsers() {
      const users = TW.auth.readAccounts();
      const names = Object.keys(users);
      $('user-table').querySelector('tbody').innerHTML = names.map(function (u) {
        const x = users[u], isMe = u === me.username, admin = x.role === 'admin';
        return '<tr><td data-label="Username">' + TW.esc(u) + (isMe ? ' <em>(bạn)</em>' : '') + '</td>' +
          '<td data-label="Họ tên">' + TW.esc(x.fullname) + '</td>' +
          '<td data-label="Quyền"><span class="role-badge' + (admin ? ' is-admin' : '') + '">' + (admin ? 'Admin' : 'User') + '</span></td>' +
          '<td data-label="Hành động" class="actions">' +
          (isMe ? '<span class="tw-muted">—</span>' :
            '<button type="button" data-act="role" data-u="' + TW.esc(u) + '">' + (admin ? 'Thu hồi admin' : 'Phong admin') + '</button> ' +
            '<button type="button" class="danger" data-act="del-user" data-u="' + TW.esc(u) + '">Xoá</button>') +
          '</td></tr>';
      }).join('') || '<tr><td colspan="4">Chưa có người dùng.</td></tr>';
    }
    $('user-table').addEventListener('click', function (e) {
      const b = e.target.closest('button[data-act]');
      if (!b) return;
      const u = b.dataset.u, users = TW.auth.readAccounts();
      if (!users[u]) return;
      if (b.dataset.act === 'role') {
        if (users[u].role === 'admin' && adminCount(users) <= 1) return TW.toast('Phải còn ít nhất 1 admin!', 'error');
        users[u].role = users[u].role === 'admin' ? 'user' : 'admin';
        TW.auth.writeAccounts(users);
      } else if (b.dataset.act === 'del-user') {
        if (!confirm('Xoá tài khoản "' + u + '" và toàn bộ dữ liệu của họ?')) return;
        TW.auth.deleteAccount(u);
      }
      renderUsers();
    });

    /* ---------- Đơn hàng ---------- */
    function orderRows(list, withActions) {
      if (!list.length) return '<tr><td colspan="' + (withActions ? 6 : 5) + '">Không có đơn hàng.</td></tr>';
      return list.map(function (o) {
        return '<tr><td data-label="Tài khoản">' + TW.esc(o.username) + '</td>' +
          '<td data-label="Sản phẩm">' + TW.esc(o.product) + '</td>' +
          '<td data-label="Số lượng">' + o.qty + '</td>' +
          '<td data-label="Thành tiền">' + TW.formatPrice(o.qty * o.price) + '</td>' +
          '<td data-label="Ngày đặt">' + TW.esc(o.date) + '</td>' +
          (withActions ? '<td data-label="Hành động" class="actions"><button type="button" data-act="deliver" data-u="' + TW.esc(o.username) + '" data-id="' + TW.esc(o.id) + '">Giao hàng</button> ' +
            '<button type="button" class="danger" data-act="cancel" data-u="' + TW.esc(o.username) + '" data-id="' + TW.esc(o.id) + '">Huỷ</button></td>' : '') + '</tr>';
      }).join('');
    }
    function renderPending() { $('pending-orders-table').querySelector('tbody').innerHTML = orderRows(TW.orders.listAll('pending'), true); }
    function renderDone() { $('done-orders-table').querySelector('tbody').innerHTML = orderRows(TW.orders.listAll('done'), false); }
    $('pending-orders-table').addEventListener('click', function (e) {
      const b = e.target.closest('button[data-act]');
      if (!b) return;
      if (b.dataset.act === 'deliver') { TW.orders.deliver(b.dataset.u, b.dataset.id); TW.toast('Đã chuyển sang "đã giao".', 'success'); }
      else if (confirm('Huỷ đơn này? Số lượng sẽ được hoàn lại kho.')) { TW.orders.cancel(b.dataset.u, b.dataset.id); TW.toast('Đã huỷ đơn.', 'success'); }
      renderPending();
    });

    /* ---------- Sản phẩm ---------- */
    function fillCategoryList() {
      const names = TW.shop.read().map(function (c) { return c.category; });
      TW.shop.categories.forEach(function (c) { if (names.indexOf(c) === -1) names.push(c); });
      $('cat-list').innerHTML = names.map(function (n) { return '<option value="' + TW.esc(n) + '">'; }).join('');
    }
    function renderProducts() {
      fillCategoryList();
      const rows = TW.shop.flat();
      $('product-table').querySelector('tbody').innerHTML = rows.map(function (r) {
        const k = r.cat + '-' + r.idx;
        return '<tr data-k="' + k + '"><td data-label="Ảnh"><img class="admin-thumb" src="' + TW.esc(r.item.img) + '" alt=""></td>' +
          '<td data-label="Tên">' + TW.esc(r.item.name) + '</td>' +
          '<td data-label="Danh mục">' + TW.esc(r.category) + '</td>' +
          '<td data-label="Số lượng"><input type="number" min="0" class="inline-num" data-f="stock" value="' + r.item.stock + '" aria-label="Số lượng"></td>' +
          '<td data-label="Giá"><input type="number" min="0" class="inline-num wide" data-f="price" value="' + r.item.price + '" aria-label="Giá"></td>' +
          '<td data-label="Hành động" class="actions"><button type="button" data-act="save">Lưu</button> <button type="button" class="danger" data-act="del">Xoá</button></td></tr>';
      }).join('') || '<tr><td colspan="6">Chưa có sản phẩm.</td></tr>';
    }
    $('product-table').addEventListener('click', function (e) {
      const b = e.target.closest('button[data-act]');
      if (!b) return;
      const tr = b.closest('tr'), k = tr.dataset.k.split('-').map(Number);
      const data = TW.shop.read(), item = data[k[0]] && data[k[0]].items[k[1]];
      if (!item) return;
      if (b.dataset.act === 'save') {
        const stock = Math.floor(Number(tr.querySelector('[data-f=stock]').value)), price = Math.floor(Number(tr.querySelector('[data-f=price]').value));
        if (!(stock >= 0) || !(price >= 0)) return TW.toast('Số lượng / giá không hợp lệ!', 'error');
        item.stock = stock; item.price = price;
        if (TW.shop.write(data)) TW.toast('Đã cập nhật sản phẩm.', 'success');
      } else {
        if (!confirm('Xoá sản phẩm "' + item.name + '"?')) return;
        data[k[0]].items.splice(k[1], 1);
        TW.shop.write(data);
        renderProducts();
      }
    });

    $('add-product-form').addEventListener('submit', function (e) {
      e.preventDefault();
      const name = $('prod-name').value.trim(), cat = $('prod-cat').value.trim();
      const stock = Math.floor(Number($('prod-qty').value)), price = Math.floor(Number($('prod-price').value));
      const file = $('prod-img').files[0];
      if (!name || !cat || !(stock >= 0) || !(price >= 0)) return TW.toast('Vui lòng nhập đủ thông tin hợp lệ!', 'error');
      const done = function (img) {
        const data = TW.shop.read();
        let c = data.find(function (x) { return x.category === cat; });
        if (!c) { c = { category: cat, items: [] }; data.push(c); }
        c.items.push({ name: name, img: img, price: price, stock: stock });
        if (TW.shop.write(data)) {
          TW.toast('Đã thêm sản phẩm!', 'success');
          $('add-product-form').reset();
          renderProducts();
        }
      };
      if (!file) return done(TW.PLACEHOLDER);   // ảnh không bắt buộc nữa
      TW.imageToDataURL(file, 600, 0.8).then(done).catch(function (err) { TW.toast(err.message, 'error'); });
    });

    $('reset-shop').addEventListener('click', function () {
      if (!confirm('Khôi phục toàn bộ sản phẩm về dữ liệu mẫu? Sản phẩm bạn đã thêm/sửa sẽ mất.')) return;
      TW.shop.reset(); renderProducts(); TW.toast('Đã khôi phục dữ liệu mẫu.', 'success');
    });

    /* ---------- Hoạt động ---------- */
    function renderActivities() {
      const logs = TW.store.get('user-activities', []).slice().reverse();
      $('user-activities').innerHTML = logs.length
        ? '<ul class="activity-list">' + logs.map(function (l) { return '<li><span>' + TW.esc(l.time) + '</span> ' + TW.esc(l.msg) + '</li>'; }).join('') + '</ul>'
        : '<p class="tw-muted">Chưa có hoạt động nào.</p>';
    }
    $('clear-activities').addEventListener('click', function () {
      if (confirm('Xoá toàn bộ nhật ký hoạt động?')) { TW.store.remove('user-activities'); renderActivities(); }
    });

    /* ---------- Thống kê: lượt đăng nhập 14 ngày gần nhất ---------- */
    function renderStats() {
      const stats = TW.store.get('login-stats', []);
      const days = [], counts = [];
      for (let i = 13; i >= 0; i--) {
        const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - i);
        const next = d.getTime() + 86400000;
        days.push(d.getDate() + '/' + (d.getMonth() + 1));
        counts.push(stats.filter(function (s) { return s.timestamp >= d.getTime() && s.timestamp < next; }).length);
      }
      $('stat-total').textContent = 'Tổng lượt đăng nhập: ' + stats.length;
      if (typeof Chart === 'undefined') { $('loginChart').replaceWith(document.createTextNode('Không tải được thư viện biểu đồ.')); return; }
      if (chart) chart.destroy();
      chart = new Chart($('loginChart'), {
        type: 'bar',
        data: { labels: days, datasets: [{ label: 'Lượt đăng nhập', data: counts, backgroundColor: '#F28B20' }] },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } }
      });
    }

    const start = location.hash.replace('#', '');
    openTab(renderers[start] ? start : 'users');
  });
})();
