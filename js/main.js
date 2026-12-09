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

  // Thực đơn + lọc + tìm
  var grid = document.querySelector("[data-menu]");
  var filters = document.querySelector("[data-filters]");
  var empty = document.querySelector("[data-empty]");
  var input = document.getElementById("tim-mon");
  var nhom = "banh";
  var cards = MENU.map(function (m) {
    var c = card(m);
    c.dataset.nhom = m.nhom;
    c.dataset.key = boDau(m.ten + " " + m.loai + " " + m.mota);
    grid.appendChild(c);
    return c;
  });
  NHOM.forEach(function (n) {
    var count = n[0] === "tat-ca" ? MENU.length : MENU.filter(function (m) { return m.nhom === n[0]; }).length;
    if (!count) return;
    var btn = el("button", "filter");
    btn.type = "button";
    btn.textContent = n[1] + " ";
    btn.appendChild(el("span", "count", String(count)));
    btn.setAttribute("aria-pressed", n[0] === nhom ? "true" : "false");
    btn.addEventListener("click", function () {
      nhom = n[0];
      filters.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === btn ? "true" : "false"); });
      apply();
    });
    filters.appendChild(btn);
  });
  function apply() {
    var q = boDau(input.value.trim()), shown = 0;
    cards.forEach(function (c) {
      var ok = q ? c.dataset.key.indexOf(q) !== -1 : (nhom === "tat-ca" || c.dataset.nhom === nhom);
      c.hidden = !ok;
      if (ok) shown++;
    });
    empty.hidden = shown > 0;
  }
  input.addEventListener("input", apply);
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

  // Menu bản in
  var gal = document.querySelector("[data-posters]");
  (Q.menuIn || []).forEach(function (p) {
    var a = el("a", "poster");
    a.href = p.anh; a.target = "_blank"; a.rel = "noopener";
    var img = el("img");
    img.src = p.anh; img.alt = "Menu " + p.ten + " của Bánh Xèo Bà Anh"; img.loading = "lazy";
    img.width = p.w; img.height = p.h;
    a.appendChild(img);
    a.appendChild(el("span", null, p.ten));
    gal.appendChild(a);
  });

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
