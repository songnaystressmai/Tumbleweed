/* ==========================================================================
   shop-model.js — Dữ liệu CỬA HÀNG và ĐƠN HÀNG (dùng chung cho store / user / admin)
   --------------------------------------------------------------------------
   Đây là NƠI DUY NHẤT đọc/ghi kho hàng. Trước đây store.js và admin.js mỗi nơi
   tự định nghĩa readShopData() khác nhau, nạp cùng trang thì cái sau đè cái trước
   => cửa hàng bị trống. Giờ chỉ có TW.shop.read() / TW.shop.write().

   Cấu trúc kho hàng (localStorage "shopData"):
     [ { category: "Poster phim", items: [ {name, img, price, stock}, ... ] }, ... ]
   Đơn hàng: localStorage "orders-pending-<username>" và "orders-done-<username>"
     { id, fullname, product, qty, price, date, ts }
   Yêu cầu nạp trước: data.js, core.js
   ========================================================================== */
(function () {
  'use strict';
  const TW = window.TW;
  const SHOP_KEY = 'shopData';

  const shop = (TW.shop = {});

  /** Danh mục chuẩn (gợi ý khi admin thêm sản phẩm). */
  shop.categories = ['Poster phim', 'Quần áo, phụ kiện', 'Vé xem phim', 'CD, Bluray', 'Đồ lưu niệm'];

  function defaults() { return JSON.parse(JSON.stringify(TW_DATA.shop)); }

  /** Sửa đường dẫn ảnh cũ đã lưu trong trình duyệt (".jpg_large" đã được đổi thành ".jpg"). */
  function fixImg(p) { return typeof p === 'string' ? p.replace(/\.jpg_large$/, '.jpg') : p; }

  /**
   * Đọc kho hàng. Nếu chưa có / hỏng => trả dữ liệu mẫu (KHÔNG trả mảng rỗng như bản admin.js cũ).
   * Danh mục rỗng vẫn được giữ lại (admin có thể thêm sản phẩm vào sau).
   */
  shop.read = function () {
    const saved = TW.store.get(SHOP_KEY, null);
    if (!Array.isArray(saved)) return defaults();
    return saved
      .filter(function (c) { return c && typeof c.category === 'string' && Array.isArray(c.items); })
      .map(function (c) {
        c.items.forEach(function (it) { it.img = fixImg(it.img); });
        return c;
      });
  };
  shop.write = function (data) { return TW.store.set(SHOP_KEY, data); };
  shop.reset = function () { TW.store.remove(SHOP_KEY); };

  /** Danh sách phẳng kèm vị trí: [{cat, idx, category, item}] — tiện lọc/tìm kiếm. */
  shop.flat = function (data) {
    const out = [];
    (data || shop.read()).forEach(function (c, ci) {
      c.items.forEach(function (it, ii) { out.push({ cat: ci, idx: ii, category: c.category, item: it }); });
    });
    return out;
  };

  /** Tìm sản phẩm theo tên (dùng khi huỷ đơn để hoàn kho). */
  shop.findByName = function (data, name) {
    for (let i = 0; i < data.length; i++) {
      for (let j = 0; j < data[i].items.length; j++) {
        if (data[i].items[j].name === name) return data[i].items[j];
      }
    }
    return null;
  };

  /* ---------------- ĐƠN HÀNG ---------------- */
  const orders = (TW.orders = {});
  function key(kind, user) { return 'orders-' + kind + '-' + user; }   // kind: pending | done

  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  /** Đọc đơn của 1 user; đơn cũ chưa có id sẽ được gán id và lưu lại. */
  orders.list = function (kind, user) {
    const arr = TW.store.get(key(kind, user), []);
    let changed = false;
    arr.forEach(function (o) {
      if (!o.id) { o.id = uid(); changed = true; }
      if (!o.ts) { o.ts = 0; changed = true; }
    });
    if (changed) TW.store.set(key(kind, user), arr);
    return arr;
  };

  /** Mọi đơn của mọi user, kèm trường username. */
  orders.listAll = function (kind) {
    const users = TW.auth.readAccounts();
    let all = [];
    Object.keys(users).forEach(function (u) {
      orders.list(kind, u).forEach(function (o) { all.push(Object.assign({}, o, { username: u })); });
    });
    return all.sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); });
  };

  /** Đặt hàng: trừ kho + tạo đơn. Trả {ok, error}. */
  orders.place = function (user, catIdx, itemIdx, qty) {
    const data = shop.read();
    const item = data[catIdx] && data[catIdx].items[itemIdx];
    if (!item) return { ok: false, error: 'Sản phẩm không còn tồn tại.' };
    if (!(qty > 0)) return { ok: false, error: 'Vui lòng chọn số lượng > 0' };
    if (qty > item.stock) return { ok: false, error: 'Số lượng vượt quá tồn kho (còn ' + item.stock + ').' };
    const arr = orders.list('pending', user.username);
    arr.push({
      id: uid(), ts: Date.now(), fullname: user.fullname || user.username,
      product: item.name, qty: qty, price: item.price,
      date: new Date().toLocaleDateString('vi-VN')
    });
    item.stock -= qty;
    // ghi kho trước; lỗi thì không tạo đơn
    if (!shop.write(data)) return { ok: false, error: 'Không lưu được dữ liệu.' };
    TW.store.set(key('pending', user.username), arr);
    return { ok: true, item: item };
  };

  /** Admin: chuyển đơn từ "chờ xử lý" sang "đã giao". */
  orders.deliver = function (username, id) {
    const pend = orders.list('pending', username);
    const i = pend.findIndex(function (o) { return o.id === id; });
    if (i < 0) return false;
    const o = pend.splice(i, 1)[0];
    const done = orders.list('done', username);
    done.push(o);
    TW.store.set(key('pending', username), pend);
    TW.store.set(key('done', username), done);
    return true;
  };

  /** Huỷ đơn đang chờ và hoàn lại kho. */
  orders.cancel = function (username, id) {
    const pend = orders.list('pending', username);
    const i = pend.findIndex(function (o) { return o.id === id; });
    if (i < 0) return false;
    const o = pend.splice(i, 1)[0];
    const data = shop.read();
    const item = shop.findByName(data, o.product);
    if (item) { item.stock += o.qty; shop.write(data); }
    TW.store.set(key('pending', username), pend);
    return true;
  };
})();
