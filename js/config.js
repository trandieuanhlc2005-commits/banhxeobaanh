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
  /* Ảnh menu in (mục "Menu bản in"). */
  menuIn: [{"anh": "images/menu/mon-banh.webp", "ten": "Món bánh", "w": 900, "h": 1350}, {"anh": "images/menu/banh-my-chao.webp", "ten": "Bánh mỳ chảo", "w": 900, "h": 1274}, {"anh": "images/menu/mon-my.webp", "ten": "Món mỳ", "w": 900, "h": 1350}, {"anh": "images/menu/my-cay.webp", "ten": "Mỳ cay", "w": 900, "h": 1274}, {"anh": "images/menu/pizza.webp", "ten": "Pizza", "w": 900, "h": 1200}, {"anh": "images/menu/mon-ga.webp", "ten": "Món gà", "w": 900, "h": 1200}, {"anh": "images/menu/ga-sot.webp", "ten": "Gà sốt các vị & combo", "w": 900, "h": 1274}, {"anh": "images/menu/com-ga.webp", "ten": "Cơm gà & kimbap", "w": 900, "h": 1350}, {"anh": "images/menu/com-ga-mandu.webp", "ten": "Cơm gà & mandu", "w": 900, "h": 1274}, {"anh": "images/menu/an-vat.webp", "ten": "Ăn vặt", "w": 900, "h": 1274}, {"anh": "images/menu/mon-chien.webp", "ten": "Món chiên", "w": 900, "h": 1272}, {"anh": "images/menu/xien.webp", "ten": "Xiên chiên tê cay", "w": 900, "h": 1274}, {"anh": "images/menu/mon-tron.webp", "ten": "Món trộn", "w": 900, "h": 1274}, {"anh": "images/menu/salad.webp", "ten": "Salad", "w": 900, "h": 1274}, {"anh": "images/menu/tra-sua.webp", "ten": "Trà sữa & đá xay", "w": 900, "h": 1274}, {"anh": "images/menu/machiato.webp", "ten": "Trà kem machiato", "w": 900, "h": 1274}, {"anh": "images/menu/matcha.webp", "ten": "Matcha latte", "w": 900, "h": 1274}, {"anh": "images/menu/cafe.webp", "ten": "Cà phê", "w": 900, "h": 1274}, {"anh": "images/menu/tra-trai-cay.webp", "ten": "Trà trái cây", "w": 900, "h": 1274}, {"anh": "images/menu/sinh-to.webp", "ten": "Sinh tố & nước ép", "w": 900, "h": 1350}, {"anh": "images/menu/do-uong-nong.webp", "ten": "Đồ uống nóng", "w": 900, "h": 1200}, {"anh": "images/menu/hoa-qua-dam.webp", "ten": "Hoa quả dầm & soda", "w": 900, "h": 1274}, {"anh": "images/menu/kem-hoa-qua.webp", "ten": "Kem hoa quả", "w": 900, "h": 1200}, {"anh": "images/menu/kem-sua-chua.webp", "ten": "Kem & sữa chua", "w": 900, "h": 1200}],

  monDacTrung: ["Bánh Xèo Thịt Lợn", "Bánh Tôm", "Nem Nướng", "Phở Cuốn"]
};
