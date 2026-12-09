/* GIỎ HÀNG – lưu trong trình duyệt của khách, gửi đơn qua Messenger, Zalo hoặc SMS. */
(function () {
  "use strict";
  var Q = window.QUAN || {}, MENU = window.MENU || [];
  var KEY = "bxba-gio-hang";
  var gio = [];
  try { gio = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { gio = []; }

  function $(s) { return document.querySelector(s); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function tien(n) { return n.toLocaleString("vi-VN") + "₫"; }
  function luu() { try { localStorage.setItem(KEY, JSON.stringify(gio)); } catch (e) {} }
  function tim(ten) { return MENU.filter(function (m) { return m.ten === ten; })[0]; }

  /* ---------- Thêm món ---------- */
  function them(m, chon, vi, sl) {
    var gia = chon ? chon.gia : m.giaSo;
    var key = [m.ten, chon ? chon.ten : "", vi || ""].join("|");
    var dong = gio.filter(function (d) { return d.key === key; })[0];
    if (dong) dong.sl += sl;
    else gio.push({ key: key, ten: m.ten, chon: chon ? chon.ten : "", vi: vi || "", gia: gia, sl: sl, toiThieu: m.toiThieu || 1 });
    luu(); ve();
    bao("Đã thêm " + sl + " × " + m.ten + " vào giỏ");
  }

  var dlgMon = $("#dlg-mon"), monHienTai = null;
  function moChonMon(m) {
    monHienTai = m;
    $("#dm-ten").textContent = m.ten;
    $("#dm-mota").textContent = m.mota || "";
    var boxChon = $("#dm-chon"), boxVi = $("#dm-vi");
    boxChon.innerHTML = ""; boxVi.innerHTML = "";
    $("#dm-chon-wrap").hidden = !m.chon;
    $("#dm-vi-wrap").hidden = !m.vi;
    (m.chon || []).forEach(function (c, i) {
      var lb = el("label", "opt");
      var r = el("input"); r.type = "radio"; r.name = "dm-chon"; r.value = i; if (i === 0) r.checked = true;
      lb.appendChild(r); lb.appendChild(el("span", null, c.ten)); lb.appendChild(el("b", null, tien(c.gia)));
      boxChon.appendChild(lb);
    });
    (m.vi || []).forEach(function (v, i) {
      var lb = el("label", "opt");
      var r = el("input"); r.type = "radio"; r.name = "dm-vi"; r.value = v; if (i === 0) r.checked = true;
      lb.appendChild(r); lb.appendChild(el("span", null, v.charAt(0).toUpperCase() + v.slice(1)));
      boxVi.appendChild(lb);
    });
    $("#dm-sl").value = m.toiThieu || 1;
    $("#dm-sl").min = m.toiThieu || 1;
    $("#dm-luuy").textContent = m.toiThieu ? "Quán nhận chiên từ " + m.toiThieu + " xiên trở lên." : "";
    capNhatGiaDlg();
    dlgMon.showModal();
  }
  function capNhatGiaDlg() {
    var m = monHienTai; if (!m) return;
    var c = m.chon ? m.chon[+(document.querySelector('input[name="dm-chon"]:checked') || { value: 0 }).value] : null;
    var sl = Math.max(+$("#dm-sl").value || 1, 1);
    $("#dm-them").textContent = "Thêm vào giỏ · " + tien((c ? c.gia : m.giaSo) * sl);
  }
  dlgMon.addEventListener("change", capNhatGiaDlg);
  $("#dm-sl").addEventListener("input", capNhatGiaDlg);
  $("#dm-tru").addEventListener("click", function () { var i = $("#dm-sl"); i.value = Math.max(+i.min, (+i.value || 1) - 1); capNhatGiaDlg(); });
  $("#dm-cong").addEventListener("click", function () { var i = $("#dm-sl"); i.value = (+i.value || 0) + 1; capNhatGiaDlg(); });
  $("#dm-dong").addEventListener("click", function () { dlgMon.close(); });
  $("#dm-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var m = monHienTai;
    var c = m.chon ? m.chon[+document.querySelector('input[name="dm-chon"]:checked').value] : null;
    var vEl = document.querySelector('input[name="dm-vi"]:checked');
    var sl = Math.max(+$("#dm-sl").value || 1, m.toiThieu || 1);
    them(m, c, vEl ? vEl.value : "", sl);
    dlgMon.close();
  });

  // Bấm nút "Thêm" trên thẻ món
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-them]");
    if (!b) return;
    e.preventDefault();
    var m = tim(b.getAttribute("data-them"));
    if (!m) return;
    if (m.chon || m.vi || m.toiThieu) moChonMon(m);
    else them(m, null, "", 1);
  });

  /* ---------- Giỏ hàng ---------- */
  var dlgGio = $("#dlg-gio");
  function tong() { return gio.reduce(function (s, d) { return s + d.gia * d.sl; }, 0); }
  function soMon() { return gio.reduce(function (s, d) { return s + d.sl; }, 0); }

  function ve() {
    var n = soMon();
    var nut = $("#nut-gio");
    nut.hidden = n === 0;
    $("#nut-gio-sl").textContent = n;
    $("#nut-gio-tong").textContent = tien(tong());
    document.body.classList.toggle("co-gio", n > 0);

    var list = $("#gio-ds"); list.innerHTML = "";
    $("#gio-trong").hidden = n > 0;
    $("#gio-dat").hidden = n === 0;
    gio.forEach(function (d, i) {
      var li = el("li", "gio-dong");
      var info = el("div", "gio-info");
      info.appendChild(el("p", "gio-ten", d.ten));
      var phu = [d.chon, d.vi ? "Vị " + d.vi : ""].filter(Boolean).join(" · ");
      if (phu) info.appendChild(el("p", "gio-phu", phu));
      info.appendChild(el("p", "gio-gia", tien(d.gia)));
      li.appendChild(info);
      var sl = el("div", "sl");
      var tru = el("button", "sl-btn", "−"); tru.type = "button"; tru.setAttribute("aria-label", "Bớt 1 " + d.ten);
      var so = el("span", "sl-so", String(d.sl));
      var cong = el("button", "sl-btn", "+"); cong.type = "button"; cong.setAttribute("aria-label", "Thêm 1 " + d.ten);
      tru.addEventListener("click", function () {
        if (d.sl - 1 < (d.toiThieu || 1)) gio.splice(i, 1); else d.sl--;
        luu(); ve();
      });
      cong.addEventListener("click", function () { d.sl++; luu(); ve(); });
      sl.appendChild(tru); sl.appendChild(so); sl.appendChild(cong);
      li.appendChild(sl);
      li.appendChild(el("p", "gio-thanh", tien(d.gia * d.sl)));
      list.appendChild(li);
    });
    $("#gio-tong").textContent = tien(tong());
  }

  $("#nut-gio").addEventListener("click", function () { dlgGio.showModal(); });
  $("#gio-dong").addEventListener("click", function () { dlgGio.close(); });
  $("#gio-xoa").addEventListener("click", function () { gio = []; luu(); ve(); });

  // Hình thức nhận: ẩn ô địa chỉ khi đến lấy hoặc ăn tại quán
  function capNhatHinhThuc() {
    var giao = document.querySelector('input[name="hinh-thuc"]:checked').value === "Giao tận nơi";
    $("#o-dia-chi").hidden = !giao;
    $("#dia-chi").required = giao;
  }
  document.querySelectorAll('input[name="hinh-thuc"]').forEach(function (r) { r.addEventListener("change", capNhatHinhThuc); });
  capNhatHinhThuc();

  // Nhớ thông tin khách cho lần sau
  ["ten-khach", "sdt", "dia-chi"].forEach(function (id) {
    var i = document.getElementById(id);
    try { i.value = localStorage.getItem("bxba-" + id) || ""; } catch (e) {}
    i.addEventListener("change", function () { try { localStorage.setItem("bxba-" + id, i.value); } catch (e) {} });
  });

  function noiDungDon() {
    var f = $("#gio-dat");
    var ht = document.querySelector('input[name="hinh-thuc"]:checked').value;
    var dong = ["ĐƠN ĐẶT MÓN – Bánh Xèo Bà Anh", ""];
    gio.forEach(function (d) {
      var phu = [d.chon, d.vi ? "vị " + d.vi : ""].filter(Boolean).join(", ");
      dong.push("• " + d.sl + " × " + d.ten + (phu ? " (" + phu + ")" : "") + " = " + tien(d.gia * d.sl));
    });
    dong.push("", "Tạm tính: " + tien(tong()));
    dong.push("", "Khách: " + f["ten-khach"].value.trim(), "SĐT: " + f.sdt.value.trim(), "Hình thức: " + ht);
    if (ht === "Giao tận nơi") dong.push("Địa chỉ: " + f["dia-chi"].value.trim());
    if (f["gio-nhan"].value.trim()) dong.push("Giờ nhận: " + f["gio-nhan"].value.trim());
    if (f["ghi-chu"].value.trim()) dong.push("Ghi chú: " + f["ghi-chu"].value.trim());
    return dong.join("\n");
  }

  function saoChep(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).catch(function () {});
    var t = el("textarea"); t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
    document.body.appendChild(t); t.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(t);
    return Promise.resolve();
  }

  var kenhChon = "messenger";
  document.querySelectorAll("[data-gui]").forEach(function (b) {
    b.addEventListener("click", function () { kenhChon = b.getAttribute("data-gui"); });
  });
  $("#gio-dat").addEventListener("submit", function (e) {
    e.preventDefault();
    var text = noiDungDon();
    var kd = Q.kenhDatMon || {};
    var url;
    if (kenhChon === "sms") url = "sms:" + Q.hotline + "?&body=" + encodeURIComponent(text);
    else if (kenhChon === "zalo") url = kd.zalo;
    else url = kd.messenger + "?text=" + encodeURIComponent(text);
    saoChep(text).then(function () {
      $("#gio-xong").hidden = false;
      $("#gio-xong-kenh").textContent = kenhChon === "zalo" ? "Zalo" : kenhChon === "sms" ? "tin nhắn" : "Messenger";
      window.open(url, kenhChon === "sms" ? "_self" : "_blank", "noopener");
    });
  });
  $("#gio-da-gui").addEventListener("click", function () {
    gio = []; luu(); ve(); $("#gio-xong").hidden = true; dlgGio.close();
    bao("Cảm ơn anh chị! Quán sẽ gọi lại xác nhận đơn.");
  });

  /* ---------- Thông báo nhỏ ---------- */
  var toastT;
  function bao(msg) {
    var t = $("#toast"); t.textContent = msg; t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 2600);
  }

  ve();
})();
