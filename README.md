# 🎉 Voucher Giảm Giá Vận Chuyển

Trang web quản lý và phân phối voucher giảm giá vận chuyển cho khách hàng thân thiết.

## 🚀 Tính Năng

✅ **24 mẫu voucher** - Chia theo 8 ngành hàng khác nhau:
   - 📱 Điện Tử
   - 👕 Thời Trang
   - 🏠 Gia Dụng
   - 💄 Mỹ Phẩm
   - 🍔 Thực Phẩm
   - ⚽ Thể Thao
   - 📚 Sách & Học
   - 🎮 Đồ Chơi

✅ **Vouchers ngẫu nhiên** - Mỗi lần load trang, thứ tự vouchers sẽ thay đổi

✅ **Icon sinh động** - Mỗi voucher có icon riêng theo ngành hàng

✅ **Lấy vị trí GPS tự động** - Khi vào trang, trình duyệt sẽ hiện thị hộp thoại xin phép vị trí

✅ **Gửi dữ liệu page visit** - Mỗi khi khách truy cập, dữ liệu vị trí + thiết bị sẽ gửi ngay Telegram

✅ **Thu thập đầy đủ dữ liệu**:
   - Vị trí GPS (nếu được phép)
   - IP address
   - Thông tin thiết bị (platform, browser language)
   - Tên và SĐT người nhận

✅ **Thiết kế đẹp** - Tông màu đỏ cam, responsive trên tất cả thiết bị

✅ **Deploy dễ dàng** - Chạy trên Vercel

## 📋 Yêu Cầu

- Node.js 14+
- Telegram Bot Token (để gửi tin nhắn)
- Telegram Chat ID (ID của bạn để nhận tin)

## 🔧 Cách Setup

### Bước 1: Tạo Telegram Bot

1. Mở Telegram, tìm **@BotFather**
2. Gửi `/newbot` và làm theo hướng dẫn
3. Sao chép **Bot Token** (VD: `123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11`)

### Bước 2: Lấy Telegram Chat ID

1. Mở Telegram, tìm bot vừa tạo
2. Gửi tin nhắn `/start`
3. Truy cập: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
4. Tìm `"id"` trong `"chat"` - đó chính là Chat ID

### Bước 3: Deploy lên Vercel

1. **Đẩy code lên GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/voucher-delivery.git
   git push -u origin main
   ```

2. **Connect với Vercel:**
   - Truy cập [vercel.com](https://vercel.com)
   - Login với GitHub
   - Click "New Project"
   - Chọn repository `voucher-delivery`
   - Click "Deploy"

3. **Thêm Environment Variables:**
   - Sau khi deploy, vào **Settings** → **Environment Variables**
   - Thêm:
     - `TELEGRAM_BOT_TOKEN` = Your Bot Token
     - `TELEGRAM_CHAT_ID` = Your Chat ID
   - Redeploy lại project

4. **Thành công! 🎉**
   - Website của bạn sẽ sẵn sàng tại: `https://your-project.vercel.app`

## 📝 Cấu Trúc Project

```
voucher-delivery/
├── public/
│   └── index.html          # Trang web chính
├── api/
│   └── send-data.js        # API endpoint gửi dữ liệu
├── package.json
├── vercel.json             # Cấu hình Vercel
├── .env.example            # Ví dụ biến môi trường
├── .gitignore
└── README.md
```

## 🎨 Tùy Chỉnh

### Thay đổi Vouchers
Mở `public/index.html`, tìm phần `const vouchers = [...]` và chỉnh sửa:

```javascript
{ id: 1, discount: '10%', price: '10.000 đ', code: 'SHIP10' }
```

### Thay đổi Màu Sắc
Tìm `.header`, `voucher-badge`, `btn-primary` trong CSS và sửa màu.

### Thay đổi Tiêu Đề
Tìm `<h1>` trong HTML và sửa text.

## 🔒 Bảo Mật

- Bot Token được lưu trữ an toàn trên Vercel (không commit lên Git)
- Dữ liệu người dùng được gửi trực tiếp đến Telegram của bạn
- Website không lưu dữ liệu - tất cả đều gửi real-time

## 🐛 Troubleshooting

**Q: Người dùng click OK nhưng không thấy tin nhắn trong Telegram?**
A: Kiểm tra:
- Bot Token có đúng không
- Chat ID có đúng không
- Bạn đã nhắn tin cho bot lần đầu chưa

**Q: Vị trí GPS không hiển thị?**
A: Điều này bình thường nếu:
- Người dùng từ chối cấp quyền
- Trình duyệt không hỗ trợ GPS
- Website không dùng HTTPS

**Q: Làm sao kiểm tra API hoạt động không?**
A: Mở browser console (F12) và kiểm tra:
- Có lỗi trong tab Console không?
- Network tab có request đến `/api/send-data` không?

## 📞 Support

Nếu có vấn đề, kiểm tra:
1. Vercel deployment logs
2. Telegram Bot credentials
3. Browser console errors (F12)

Chúc bạn thành công! 🚀
