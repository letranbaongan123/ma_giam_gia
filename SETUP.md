# 📚 Hướng Dẫn Chi Tiết - Deploy Lên Vercel

## 🎯 Mục tiêu
Sau khi hoàn thành, bạn sẽ có một website voucher hoạt động trên Vercel với đầy đủ tính năng.

---

## 📖 Bước 1: Chuẩn Bị Telegram Bot

### 1.1 Tạo Telegram Bot

1. **Mở Telegram** → Tìm `@BotFather`
2. **Nhắn tin `/newbot`**
3. **Làm theo hướng dẫn:**
   - Đặt tên bot: VD: "Voucher Delivery Bot"
   - Chọn username: VD: "my_voucher_bot" (phải unique)
4. **Lưu lại Bot Token** (cái dài dạo như này):
   ```
   1234567890:ABCdefGHIJKlmnoPQRstuvWXYZabcdef123
   ```
   ⚠️ **GIỮ KÝ MẬT! Không share cho ai**

### 1.2 Lấy Chat ID

1. **Mở Telegram** → Nhắn tin với bot vừa tạo → `/start`
2. **Truy cập link này:**
   ```
   https://api.telegram.org/bot<BOT_TOKEN>/getUpdates
   ```
   Thay `<BOT_TOKEN>` bằng token của bạn
   
3. **Tìm phần này trong response:**
   ```json
   "chat": {
     "id": 123456789,
     "first_name": "Your Name",
     ...
   }
   ```
   
4. **Sao chép số `id`** → Đó chính là **Chat ID** của bạn

---

## 🚀 Bước 2: Push Code Lên GitHub

### 2.1 Tạo GitHub Repository

1. **Đến [github.com](https://github.com)** → Login
2. **Click "New repository"**
3. **Đặt tên:** `voucher-delivery`
4. **Chọn "Public"** (để Vercel có thể access)
5. **Click "Create repository"**

### 2.2 Push Code

**Mở Terminal/PowerShell trong thư mục project:**

```bash
cd d:\giamgia

# Khởi tạo git
git init

# Thêm GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/voucher-delivery.git

# (Lần đầu tiên)
git config user.name "Your Name"
git config user.email "your.email@example.com"

# Add files
git add .

# Commit
git commit -m "Initial commit - Voucher delivery system"

# Đặt branch mặc định là main
git branch -M main

# Push lên GitHub
git push -u origin main
```

✅ Code của bạn giờ đã trên GitHub!

---

## 🌐 Bước 3: Deploy Lên Vercel

### 3.1 Connect Vercel với GitHub

1. **Đến [vercel.com](https://vercel.com)** → **Signup/Login** (dùng GitHub)
2. **Dashboard** → Click **"Add New..."** → **"Project"**
3. **Chọn repository:** `voucher-delivery`
4. **Framework Preset:** Chọn **"Other"** hoặc **"Next.js"** (không quan trọng)
5. **Click "Deploy"** ⏳ (chờ ~1-2 phút)

### 3.2 Thêm Environment Variables

**Sau khi deploy xong:**

1. **Vào Project Settings:**
   - URL project của bạn (VD: `https://voucher-delivery-xyz.vercel.app`)
   - Click **"Settings"** (tab trên cùng)
   - Click **"Environment Variables"** (sidebar trái)

2. **Thêm 3 biến:**
   
   **Variable 1:**
   - Name: `TELEGRAM_BOT_TOKEN`
   - Value: `1234567890:ABCdefGHIJKlmnoPQRstuvWXYZabcdef123` (token của bạn)
   - Click "Save"

   **Variable 2:**
   - Name: `TELEGRAM_CHAT_ID`
   - Value: `123456789` (chat ID của bạn)
   - Click "Save"

   **Variable 3 (Bảo Mật - ⚠️ Quan Trọng):**
   - Name: `ALLOWED_ORIGIN`
   - Value: `https://voucher-delivery-xyz.vercel.app` (URL của project Vercel của bạn)
   - Click "Save"
   - ⚠️ Thay `xyz` bằng project name thực của bạn!

3. **Redeploy:**
   - Vào **"Deployments"** tab
   - Click dấu "..." trên deployment mới nhất
   - Click **"Redeploy"** ⏳ (chờ ~1 phút)

### 3.3 Test Website

1. **Truy cập:** `https://voucher-delivery-xyz.vercel.app`
   (thay `xyz` bằng project name của bạn)

2. **Thử chọn 1 voucher:**
   - Nhập tên và SĐT
   - Nhấn "OK" khi trình duyệt hỏi vị trí
   - Nhấn "Xác Nhận"

3. **Kiểm tra Telegram:**
   - Bạn sẽ nhận được tin nhắn với toàn bộ thông tin
   - Thông tin bao gồm: tên, SĐT, voucher, vị trí GPS, IP, v.v.

✅ **Thành công!**

---

## 🔧 Troubleshooting

### ❌ Người dùng không nhận được tin Telegram

**Kiểm tra:**
1. Bot Token có đúng không?
   ```
   https://api.telegram.org/bot<YOUR_TOKEN>/getMe
   ```
   Nếu lỗi → Token sai

2. Chat ID có đúng không?
   - Đảm bảo bạn đã nhắn tin `/start` cho bot
   - Chat ID phải là một số (VD: 123456789)

3. Kiểm tra Vercel logs:
   - Dashboard → Project → "Deployments" tab
   - Click deployment mới nhất
   - Tab "Logs"
   - Tìm lỗi nếu có

### ❌ Website chỉ thấy text, không có CSS/hình ảnh

**Giải pháp:**
- Này chỉ là lỗi cache
- Refresh lại trang: `Ctrl + Shift + R` (Windows/Linux)
- Hoặc mở incognito: `Ctrl + Shift + P` rồi truy cập lại

### ❌ Vị trí GPS không hoạt động

**Nguyên nhân:**
1. Website không dùng HTTPS (Vercel dùng mặc định, nên OK)
2. Trình duyệt từ chối GPS permission
   - Click icon lock bên URL
   - Cho phép Location
3. Trình duyệt không hỗ trợ (rất hiếm)

### ❌ API error 500

**Kiểm tra Vercel logs:**
- Xem lỗi gì trong "Deployments" → "Logs"
- Thường là:
  - Bot Token sai
  - Chat ID sai
  - Network error

---

## 📝 Tùy Chỉnh

### Thay đổi Vouchers

**File:** `public/index.html`

**Tìm phần (dòng ~108):**
```javascript
const vouchers = [
    { id: 1, discount: '10%', price: '10.000 đ', code: 'SHIP10' },
    ...
];
```

**Chỉnh sửa theo ý:**
```javascript
{ id: 1, discount: '20%', price: '20.000 đ', code: 'MYCODE' }
```

**Sau đó push lên GitHub:**
```bash
git add .
git commit -m "Update vouchers"
git push
```

Vercel sẽ tự động deploy!

### Thay đổi Màu Sắc

**File:** `public/index.html`

**Tìm CSS colors:**
- `#ff6b35` → Đỏ cam chính
- `#ff8c42` → Đỏ cam nhạt
- `#d63031` → Đỏ đậm

**Thay bằng:**
- Các màu khác (VD: `#3498db` xanh dương)
- Hoặc dùng [color picker](https://htmlcolorcodes.com)

### Thay đổi Tiêu Đề

**File:** `public/index.html`

**Dòng ~35:**
```html
<h1 class="text-5xl font-bold mb-2">🎉 Voucher Giảm Giá Vận Chuyển</h1>
```

Thay text bằng ý của bạn!

---

## 🔒 Bảo Mật - Quan Trọng!

### Không Được Làm:

1. **❌ Đừng commit `.env` lên Git:**
   ```bash
   # Đã có sẵn trong .gitignore, nhưng đôi khi cần kiểm tra
   cat .gitignore | grep ".env"  # Nên thấy ".env" trong danh sách
   ```

2. **❌ Đừng share Bot Token công khai:**
   - Không post lên forum, GitHub public, Discord, v.v.
   - Nếu share, hacker có thể sử dụng bot của bạn

3. **❌ Đừng log Token trong code:**
   - API đã được thiết kế để KHÔNG log token
   - Chỉ log IP address và status

### Được Làm:

1. **✅ Lưu Token ở Vercel Environment Variables:**
   - Token không bao giờ xuất hiện trong code
   - Chỉ access từ server-side (API)
   - An toàn 100%

2. **✅ Thêm ALLOWED_ORIGIN:**
   - Chỉ domain website của bạn có thể gọi API
   - Ngăn chặn attacker gọi từ domain khác

3. **✅ Rate Limiting:**
   - Tối đa 5 requests/phút per IP
   - Ngăn chặn spam

### Kiểm Tra Bảo Mật:

```bash
# Kiểm tra .env có bị commit lên không
git log --full-history -- .env  # Nên thấy "No such path"

# Kiểm tra không có token hardcoded
grep -r "TELEGRAM_BOT_TOKEN=" . | grep -v ".env.example"  # Nên trả về rỗng
```

**Xem chi tiết:** Mở `SECURITY.md` trong project

---

## 💡 Tips

✅ **Backup thường xuyên:** Commit code lên GitHub thường xuyên
✅ **Test trước khi deploy:** Thử chọn voucher xem có lỗi không
✅ **Chia sẻ link:** Gửi link Vercel cho khách hàng để họ chọn voucher
✅ **Theo dõi tin Telegram:** Mỗi lần khách chọn, bạn sẽ nhận tin

---

## 🎉 Hoàn Thành!

Website của bạn giờ đã sẵn sàng! 

**Share link này cho khách hàng:**
```
https://voucher-delivery-xyz.vercel.app
```

**Mỗi lần họ chọn voucher, bạn sẽ nhận Telegram message với đầy đủ thông tin để giao hàng!**

Chúc bạn thành công! 🚀
