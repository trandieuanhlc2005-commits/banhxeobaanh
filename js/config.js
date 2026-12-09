/* THÔNG TIN QUÁN – sửa ở đây, không cần đụng vào code khác. */
window.QUAN = {
  hotline: "0966422422",

  /* Giờ mở cửa theo từng ngày (0 = Chủ nhật, 1 = Thứ 2 … 6 = Thứ 7).
     Ví dụ: { 0: ["09:00", "22:00"], 1: ["09:00", "22:00"], ... }
     Để null nếu chưa có: trang sẽ ẩn nhãn "Đang mở cửa". */
  gioMoCua: { 0: ["08:00", "21:00"], 1: ["08:00", "21:00"], 2: ["08:00", "21:00"], 3: ["08:00", "21:00"], 4: ["08:00", "21:00"], 5: ["08:00", "21:00"], 6: ["08:00", "21:00"] },

  /* Kênh đặt món: để trống "" thì nút đó tự ẩn. */
  kenhDatMon: {
    zalo: "https://zalo.me/0966422422",
    messenger: "https://m.me/giaohanglaocai",
    grabfood: "",    // quán KHÔNG nhận đơn qua GrabFood
    shopeefood: ""   // quán KHÔNG nhận đơn qua ShopeeFood
  },

  /* Mạng xã hội: để trống thì ẩn. */
  mangXaHoi: {
    facebook: "https://www.facebook.com/giaohanglaocai",
    tiktok: ""
  },

  /* Tên các món hiện ở mục "Món đặc trưng" (đúng tên trong menu-data.js). */
  /* Ảnh đại diện cho từng nhóm món ở trang chủ. */
  anhNhom: {
    banh: "images/mon/banh-xeo-thit-lon.webp",
    my: "images/mon/my-cay-kim-chi-hai-san.webp",
    pizza: "images/mon/pizza-xuc-xich-y.webp",
    ga: "images/mon/canh-ga-chien.webp",
    com: "images/mon/com-rang-hai-san.webp",
    "an-vat": "images/mon/tokboki-thuong.webp",
    tron: "images/mon/nom-bo-kho.webp",
    nuoc: "images/mon/sinh-to-bo-mang-cau.webp",
    kem: "images/mon/salad-hoa-qua.webp"
  },

  monDacTrung: ["Bánh Xèo Thịt Lợn", "Bánh Tôm", "Nem Nướng", "Phở Cuốn"]
};
