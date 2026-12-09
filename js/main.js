(function () {
  "use strict";
  var Q = window.QUAN || {}, MENU = window.MENU || [];
  var NHOM = [
    ["tat-ca", "Tất cả"], ["banh", "Bánh & bánh mỳ chảo"], ["my", "Mỳ & mỳ cay"],
    ["pizza", "Pizza"], ["ga", "Món gà & combo"], ["com", "Cơm & kimbap"],
    ["an-vat", "Ăn vặt, chiên & xiên"], ["tron", "Món trộn & salad"],
    ["nuoc", "Đồ uống"], ["kem", "Kem & hoa quả dầm"]
  ];

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function boDau(s) {
    return s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  }

  function card(m, eager) {
    var a = el("article", "card");
    var fig = el("div", "card-img");
    if (m.anh) {
      var img = el("img");
      img.src = m.anh; img.alt = m.ten; img.width = 400; img.height = 300;
      if (!eager) img.loading = "lazy";
      img.decoding = "async";
      fig.appendChild(img);
    } else {
      fig.classList.add("no-img");
      fig.appendChild(el("span", null, m.ten));
    }
    a.appendChild(fig);
    var b = el("div", "card-body");
    b.appendChild(el("p", "card-cat", m.loai));
    b.appendChild(el("h3", null, m.ten));
    if (m.mota) b.appendChild(el("p", "card-desc", m.mota));
    var f = el("div", "card-foot");
    f.appendChild(el("span", "price", m.gia));
    var add = el("button", "order", "+ Thêm");
    add.type = "button";
    add.setAttribute("data-them", m.ten);
    add.setAttribute("aria-label", "Thêm " + m.ten + " vào giỏ");
    f.appendChild(add);
    b.appendChild(f);
    a.appendChild(b);
    return a;
  }

  // Món đặc trưng
  var feat = document.querySelector("[data-featured]");
  (Q.monDacTrung || []).forEach(function (ten) {
    var m = MENU.filter(function (x) { return x.ten === ten; })[0];
    if (m) feat.appendChild(card(m, true));
  });

  // Thực đơn: trang chủ chỉ hiện các nhóm món; bấm vào nhóm mới hiện món chi tiết
  var grid = document.querySelector("[data-menu]");
  var filters = document.querySelector("[data-filters]");
  var tiles = document.querySelector("[data-nhom-tiles]");
  var head = document.querySelector("[data-nhom-head]");
  var headTen = document.querySelector("[data-nhom-ten]");
  var empty = document.querySelector("[data-empty]");
  var input = document.getElementById("tim-mon");
  var nhom = "";
  var ANH_NHOM = Q.anhNhom || {};
  var cards = MENU.map(function (m) {
    var c = card(m);
    c.dataset.nhom = m.nhom;
    c.dataset.key = boDau(m.ten + " " + m.loai + " " + m.mota);
    c.hidden = true;
    grid.appendChild(c);
    return c;
  });
  function demMon(id) { return MENU.filter(function (m) { return m.nhom === id; }).length; }
  function tenNhom(id) { var n = NHOM.filter(function (x) { return x[0] === id; })[0]; return n ? n[1] : ""; }

  NHOM.forEach(function (n) {
    if (n[0] === "tat-ca") return;
    var count = demMon(n[0]);
    if (!count) return;
    // Ô nhóm món ở trang chủ
    var t = el("a", "tile");
    t.href = "#nhom-" + n[0];
    var fig = el("div", "tile-img");
    var anh = ANH_NHOM[n[0]];
    if (anh) { var im = el("img"); im.src = anh; im.alt = ""; im.width = 400; im.height = 300; im.loading = "lazy"; fig.appendChild(im); }
    else fig.classList.add("no-img");
    t.appendChild(fig);
    var b = el("div", "tile-body");
    b.appendChild(el("h3", null, n[1]));
    b.appendChild(el("span", "tile-sl", count + " món"));
    b.appendChild(el("span", "tile-mo", "Xem món →"));
    t.appendChild(b);
    tiles.appendChild(t);
    // Nút chuyển nhanh giữa các nhóm khi đang xem chi tiết
    var btn = el("a", "filter");
    btn.href = "#nhom-" + n[0];
    btn.dataset.nhom = n[0];
    btn.textContent = n[1] + " ";
    btn.appendChild(el("span", "count", String(count)));
    filters.appendChild(btn);
  });

  function apply() {
    var q = boDau(input.value.trim()), shown = 0;
    var xemChiTiet = !!(q || nhom);
    tiles.hidden = xemChiTiet;
    head.hidden = !xemChiTiet;
    filters.hidden = !xemChiTiet;
    headTen.textContent = q ? "Kết quả tìm kiếm" : tenNhom(nhom);
    filters.querySelectorAll("a").forEach(function (a) { a.setAttribute("aria-current", !q && a.dataset.nhom === nhom ? "true" : "false"); });
    cards.forEach(function (c) {
      var ok = q ? c.dataset.key.indexOf(q) !== -1 : (nhom !== "" && c.dataset.nhom === nhom);
      c.hidden = !ok;
      if (ok) shown++;
    });
    empty.hidden = !xemChiTiet || shown > 0;
  }
  function docHash(cuon) {
    var m = location.hash.match(/^#nhom-([\w-]+)$/);
    var moi = m && demMon(m[1]) ? m[1] : "";
    if (moi !== nhom || cuon) {
      nhom = moi;
      if (nhom) input.value = "";
      apply();
      if (nhom || cuon) document.getElementById("thuc-don").scrollIntoView();
    }
  }
  window.addEventListener("hashchange", function () { docHash(location.hash.indexOf("#nhom-") === 0 || location.hash === "#thuc-don"); });
  document.querySelector("[data-nhom-back]").addEventListener("click", function (e) {
    e.preventDefault();
    input.value = "";
    history.pushState(null, "", "#thuc-don");
    nhom = ""; apply();
    document.getElementById("thuc-don").scrollIntoView();
  });
  input.addEventListener("input", apply);
  docHash(false);
  apply();

  // Kênh đặt món & mạng xã hội
  var ch = document.querySelector("[data-channels]");
  var tenKenh = { zalo: "Zalo", messenger: "Messenger", grabfood: "GrabFood", shopeefood: "ShopeeFood" };
  Object.keys(tenKenh).forEach(function (k) {
    var url = (Q.kenhDatMon || {})[k];
    if (!url) return;
    var a = el("a", "chip", tenKenh[k]);
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    ch.appendChild(a);
  });
  var so = document.querySelector("[data-social]");
  [["facebook", "Facebook"], ["tiktok", "TikTok"]].forEach(function (s) {
    var url = (Q.mangXaHoi || {})[s[0]];
    if (!url) return;
    var a = el("a", null, s[1]);
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    so.appendChild(a);
  });

  // Giờ mở cửa
  var gio = Q.gioMoCua;
  if (gio) {
    var thu = ["Chủ nhật", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];
    var dd = document.querySelector("[data-hours]");
    dd.textContent = "";
    var fmt = function (d) { return gio[d] ? gio[d][0] + " – " + gio[d][1] : "Nghỉ"; };
    var same = [1, 2, 3, 4, 5, 6].every(function (d) { return fmt(d) === fmt(0); });
    if (same) dd.appendChild(el("span", "hours-line", "Mỗi ngày: " + fmt(0)));
    else [1, 2, 3, 4, 5, 6, 0].forEach(function (d) { dd.appendChild(el("span", "hours-line", thu[d] + ": " + fmt(d))); });
    // Giờ Việt Nam (UTC+7), dù khách mở trang ở đâu
    var now = new Date(Date.now() + (new Date().getTimezoneOffset() + 420) * 60000);
    var mins = now.getHours() * 60 + now.getMinutes();
    var today = gio[now.getDay()];
    var toMin = function (t) { var p = t.split(":"); return +p[0] * 60 + +p[1]; };
    var st = document.querySelector("[data-status]");
    var txt = document.querySelector("[data-status-text]");
    if (today && mins >= toMin(today[0]) && mins < toMin(today[1])) {
      txt.textContent = "Đang mở cửa · đóng lúc " + today[1];
    } else {
      st.classList.add("closed");
      txt.textContent = today && mins < toMin(today[0]) ? "Đã đóng cửa · mở lúc " + today[0] : "Đã đóng cửa · hẹn gặp lại ngày mai";
    }
    st.hidden = false;
  }

  // Bản đồ: tự hiện khi khách cuộn tới; có nút bấm để hiện ngay
  var map = document.querySelector("[data-map-src]");
  function napBanDo() {
    if (!map || map.querySelector("iframe")) return;
    var f = document.createElement("iframe");
    f.title = "Bản đồ đến Bánh Xèo Bà Anh";
    f.src = map.getAttribute("data-map-src");
    f.loading = "lazy";
    f.referrerPolicy = "no-referrer-when-downgrade";
    map.appendChild(f);
    map.classList.add("co-ban-do");
  }
  if (map) {
    map.querySelector("[data-map-load]").addEventListener("click", napBanDo);
    var thatSu = /(^|\.)banhxeobaanh\.com$|github\.io$|^localhost$/.test(location.hostname);
    if (thatSu && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { napBanDo(); io.disconnect(); }
      }, { rootMargin: "300px" });
      io.observe(map);
    }
  }

  document.querySelector("[data-year]").textContent = new Date().getFullYear();
})();
