# 📝 Cập Nhật Mới - Version 2.0

## ✨ Tính Năng Mới Được Thêm

### 1. **Vouchers Được Chia Theo Ngành Hàng**
   - 8 ngành hàng khác nhau với icon riêng
   - 24 mẫu voucher tổng cộng (3 mẫu mỗi ngành)
   - Mỗi voucher có icon emoji cụ thể:
     - 📱 Điện Tử
     - 👕 Thời Trang
     - 🏠 Gia Dụng
     - 💄 Mỹ Phẩm
     - 🍔 Thực Phẩm
     - ⚽ Thể Thao
     - 📚 Sách & Học
     - 🎮 Đồ Chơi

### 2. **Vouchers Ngẫu Nhiên**
   - Mỗi lần load trang, thứ tự vouchers sẽ được xáo trộn
   - Tạo trải nghiệm khác nhau cho mỗi lần truy cập

### 3. **Tự Động Yêu Cầu Vị Trí Khi Load Trang**
   - Khi trang load xong, trình duyệt sẽ hiển thị hộp thoại xin phép vị trí
   - Không cần chờ người dùng click vào voucher

### 4. **Gửi Thông Tin Page Visit Ngay Lập Tức**
   - Khi khách truy cập trang, dữ liệu sẽ gửi về Telegram ngay:
     - Vị trí GPS (nếu được phép)
     - IP address
     - Thông tin thiết bị
     - Thời gian truy cập
   - Tin nhắn sẽ có format: `📍 Khách Truy Cập Trang`

### 5. **Hai Loại Tin Nhắn Telegram**

   **Loại 1: Truy Cập Trang (tự động gửi)**
   ```
   📍 Khách Truy Cập Trang
   💻 Thông tin thiết bị
   📍 Vị trí GPS
   ⏰ Thời gian
   ```

   **Loại 2: Chọn Voucher (người dùng chủ động)**
   ```
   📋 Voucher Mới
   👤 Khách hàng (tên, SĐT)
   🎟️ Voucher (mã, giảm, giá, ngành)
   📍 Vị trí GPS
   💻 Thông tin thiết bị
   ⏰ Thời gian
   ```

## 🔧 Thay Đổi Code

### HTML (`public/index.html`)
- Thêm `vouchersByCategory` object chứa 8 ngành hàng
- Thêm `shuffleArray()` function để xáo trộn vouchers
- Thêm `pageLoadTime` variable để lưu thời gian trang load
- Thêm `sendPageVisitToTelegram()` function
- Cập nhật display vouchers để hiển thị icon và category
- Thêm `type: 'voucher_selection'` khi gửi dữ liệu voucher
- Thêm event listener trên `window.load` để tự động request vị trí

### API (`api/send-data.js`)
- Thêm xử lý `type` parameter
- Nếu `type === 'page_visit'`: gửi tin nhắn page visit
- Nếu `type === 'voucher_selection'`: gửi tin nhắn voucher selection
- Thêm thông tin category và icon vào message voucher

## 🚀 Cách Sử Dụng

Tất cả thay đổi được tự động apply. Khi deploy lên Vercel:

1. Khách truy cập trang
2. Trình duyệt yêu cầu phép vị trí
3. Dữ liệu page visit gửi ngay Telegram
4. Khách xem vouchers (ngẫu nhiên, có icon)
5. Khách click chọn voucher
6. Nhập tên, SĐT và xác nhận
7. Dữ liệu voucher + vị trí gửi Telegram

## 📊 Ví Dụ Tin Nhắn Telegram

### Page Visit:
```
📍 Khách Truy Cập Trang

💻 Thông tin thiết bị:
   • IP: 203.113.xxx.xxx
   • Platform: Windows
   • Ngôn ngữ: vi-VN

📍 Vị trí (GPS):
   • Latitude: 21.028511
   • Longitude: 105.854411
   • Google Maps: https://maps.google.com/?q=21.028511,105.854411

⏰ Thời gian: 1/6/2026, 14:30:45
```

### Voucher Selection:
```
📋 Voucher Mới

👤 Khách hàng:
   • Tên: Nguyễn Văn A
   • SĐT: 0909123456

🎟️ Voucher:
   • Mã: ELEC25
   • Giảm: 25%
   • Giá: 25.000 đ
   • Ngành: Điện Tử
   • 📱

📍 Vị trí (GPS):
   • Latitude: 21.028511
   • Longitude: 105.854411
   • Google Maps: https://maps.google.com/?q=21.028511,105.854411

💻 Thông tin thiết bị:
   • IP: 203.113.xxx.xxx
   • Platform: Windows
   • Ngôn ngữ: vi-VN

⏰ Thời gian: 1/6/2026, 14:35:20
```

## 🎯 Lợi Ích

✅ **Theo dõi khách truy cập** - Biết ai, ở đâu truy cập trang
✅ **Nhanh chóng lấy dữ liệu** - Không chờ khách chọn voucher
✅ **Trực quan hơn** - Icon giúp khách dễ nhận diện ngành hàng
✅ **Tăng engagement** - Vouchers ngẫu nhiên tạo sự bất ngờ
✅ **Dữ liệu chi tiết** - Google Maps link để biết chính xác vị trí

---

**Release Date:** 1/6/2026
**Version:** 2.0
