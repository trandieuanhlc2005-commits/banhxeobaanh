/* THÔNG TIN QUÁN – sửa ở đây, không cần đụng vào code khác. */
window.QUAN = {
  hotline: "0966422422",

  /* Giờ mở cửa theo từng ngày (0 = Chủ nhật, 1 = Thứ 2 … 6 = Thứ 7).
     Ví dụ: { 0: ["09:00", "22:00"], 1: ["09:00", "22:00"], ... }
     Để null nếu chưa có: trang sẽ ẩn nhãn "Đang mở cửa". */
  gioMoCua: null, // CHỜ ANH TÂN

  /* Kênh đặt món: để trống "" thì nút đó tự ẩn. */
  kenhDatMon: {
    zalo: "",        // ví dụ: "https://zalo.me/0966422422"  (CHỜ ANH TÂN xác nhận)
    messenger: "",   // ví dụ: "https://m.me/tenfanpage"
    grabfood: "",    // link quán trên GrabFood
    shopeefood: ""   // link quán trên ShopeeFood
  },

  /* Mạng xã hội: để trống thì ẩn. */
  mangXaHoi: {
    facebook: "",
    tiktok: ""
  },

  /* Tên các món hiện ở mục "Món đặc trưng" (đúng tên trong menu-data.js). */
  monDacTrung: ["Bánh Xèo Thịt Lợn", "Bánh Tôm", "Nem Nướng", "Phở Cuốn"]
};
