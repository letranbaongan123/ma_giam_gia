# 🔒 Hướng Dẫn Bảo Mật - Security Guide

## ⚠️ Tính Năng Bảo Mật Được Thêm

Để bảo vệ Bot Token và Chat ID của bạn, tôi đã thêm các lớp bảo mật sau:

### 1. **CORS Origin Validation** ✅
- **Vấn đề:** Ai cũng có thể gọi API của bạn
- **Giải pháp:** Chỉ cho phép request từ domain website của bạn
- **Cách hoạt động:**
  ```
  ❌ Request từ attacker.com → Từ chối
  ✅ Request từ your-domain.vercel.app → Chấp nhận
  ```

### 2. **Input Validation** ✅
- **Vấn đề:** Dữ liệu không hợp lệ hoặc độc hại có thể gây lỗi
- **Giải pháp:** Kiểm tra tất cả dữ liệu đầu vào
- **Bảo vệ:**
  - Tên khách: max 100 ký tự, không ký tự đặc biệt
  - Số điện thoại: 10-11 chữ số, bắt đầu với 0
  - Request type: chỉ `page_visit` hoặc `voucher_selection`

### 3. **Rate Limiting** ✅
- **Vấn đề:** Ai cũng có thể spam request → tốn tiền, lỗi service
- **Giải pháp:** Giới hạn 5 request mỗi phút per IP
- **Cách hoạt động:**
  ```
  Request 1-5 từ IP 192.168.1.1 → ✅ OK
  Request 6 từ IP 192.168.1.1 → ❌ 429 Too Many Requests
  ```

### 4. **Secure Error Handling** ✅
- **Vấn đề:** Error messages tiết lộ thông tin (token, cấu hình)
- **Giải pháp:** Ẩn chi tiết error với người dùng
- **Log an toàn:**
  ```javascript
  ❌ console.error('Error:', error.message) // Có thể log token
  ✅ console.error('Unhandled error in send-data API') // Safe
  ```

### 5. **Security Headers** ✅
- `X-Content-Type-Options: nosniff` - Chặn MIME type sniffing
- `X-Frame-Options: DENY` - Chặn clickjacking

### 6. **Timeout Protection** ✅
- API request tới Telegram có timeout 5 giây
- Ngăn chặn hanging requests

---

## 🔐 Cách Setup An Toàn

### Bước 1: Tạo Telegram Bot (Đã Làm)
✅ Token được lưu trên Vercel (không commit lên Git)
✅ Chat ID được lưu trên Vercel (không commit lên Git)

### Bước 2: Config ALLOWED_ORIGIN

**Trên Vercel Dashboard:**

1. **Vào Settings → Environment Variables**
2. **Thêm 3 biến:**
   ```
   TELEGRAM_BOT_TOKEN = (Token của bạn từ @BotFather)
   TELEGRAM_CHAT_ID = (Chat ID của bạn)
   ALLOWED_ORIGIN = https://voucher-delivery-xyz.vercel.app
   ```
   ⚠️ Thay `xyz` bằng project name thực của bạn

3. **Redeploy**

### Bước 3: Xác Nhận Bảo Mật

**Test từ command line:**

```bash
# ✅ Nên thành công (từ domain được phép)
curl -X POST https://voucher-delivery-xyz.vercel.app/api/send-data \
  -H "Content-Type: application/json" \
  -H "Origin: https://voucher-delivery-xyz.vercel.app" \
  -d '{"type":"page_visit","device":{"ip":"test"},"timestamp":"2026-06-01"}'

# ❌ Nên bị từ chối (từ domain khác)
curl -X POST https://voucher-delivery-xyz.vercel.app/api/send-data \
  -H "Content-Type: application/json" \
  -H "Origin: https://attacker.com" \
  -d '{"type":"page_visit","device":{"ip":"test"},"timestamp":"2026-06-01"}'
```

---

## 🛡️ Bảo Vệ Credentials

### ❌ Những Gì KHÔNG Được Làm:

```javascript
// ❌ Đừng hardcode token trong code
const token = "123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11";
fetch('/api/send-data', { body: JSON.stringify({ token }) });

// ❌ Đừng commit .env lên Git
git add .env  // ❌ KHÔNG!

// ❌ Đừng log token
console.log('Token:', TELEGRAM_BOT_TOKEN); // ❌ KHÔNG!

// ❌ Đừng chia sẻ URL Vercel cùng environment variables
// "Deploy lên Vercel, token là: 123456:ABC..."  // ❌ KHÔNG!
```

### ✅ Những Gì NÊN Làm:

```javascript
// ✅ Lưu trong environment variables
const token = process.env.TELEGRAM_BOT_TOKEN; // ✅ OK

// ✅ Gitignore .env
echo ".env" >> .gitignore  // ✅ OK

// ✅ Log an toàn
console.log('Message sent successfully'); // ✅ OK (không tiết lộ token)

// ✅ Chia sẻ hướng dẫn
// "Setup: Vào Vercel Settings, thêm TELEGRAM_BOT_TOKEN"  // ✅ OK
```

---

## 📊 Các Kiểm Tra Bảo Mật

### Rate Limiting Check

```
Timeline:
- 14:00:00 - Request 1 ✅ (count: 1)
- 14:00:05 - Request 2 ✅ (count: 2)
- 14:00:10 - Request 3 ✅ (count: 3)
- 14:00:15 - Request 4 ✅ (count: 4)
- 14:00:20 - Request 5 ✅ (count: 5)
- 14:00:25 - Request 6 ❌ 429 (Too Many Requests)
- 14:01:01 - Request 7 ✅ (Window reset, count: 1)
```

### Input Validation Examples

```
✅ Hợp lệ:
- Name: "Nguyễn Văn A" (có tiếng Việt)
- Phone: "0909123456" (11 chữ số)
- Type: "voucher_selection"

❌ Không hợp lệ:
- Name: "<script>alert('xss')</script>" (JS code)
- Phone: "123456789" (không bắt đầu 0)
- Phone: "0909123456789" (quá 11 chữ số)
- Type: "admin_delete" (type không tồn tại)
```

---

## 🔍 Monitoring & Logging

Vercel logs không tiết lộ token, chỉ log:
- IP address của client
- Kết quả (success/error)
- Timestamp

**Xem logs:**
1. Vercel Dashboard → Project → Deployments
2. Click deployment mới nhất
3. Tab "Logs"

**An toàn:**
```
✅ "Message delivered successfully from 192.168.1.1"
❌ "Telegram token: 123456:ABC-DEF..."
```

---

## 🚨 Nếu Token Bị Lộ

**Nhanh chóng:**
1. Mở Telegram, tìm @BotFather
2. Gửi `/revoke` → chọn bot bị lộ
3. Tạo bot mới bằng `/newbot`
4. Copy token mới
5. Update TELEGRAM_BOT_TOKEN trên Vercel
6. Redeploy

Token cũ sẽ không hoạt động nữa.

---

## ✅ Checklist Deploy An Toàn

- [ ] Tạo bot trên @BotFather
- [ ] Lấy Bot Token và Chat ID
- [ ] Git ignore .env file
- [ ] Push code lên GitHub (không có .env)
- [ ] Deploy lên Vercel
- [ ] Thêm TELEGRAM_BOT_TOKEN vào Vercel Environment Variables
- [ ] Thêm TELEGRAM_CHAT_ID vào Vercel Environment Variables
- [ ] Thêm ALLOWED_ORIGIN vào Vercel Environment Variables
- [ ] Redeploy lại project
- [ ] Test website hoạt động
- [ ] Kiểm tra tin Telegram nhận được
- [ ] Không share Bot Token với ai
- [ ] Không commit .env lên Git
- [ ] Monitor Vercel logs thường xuyên

---

## 📞 FAQ Bảo Mật

**Q: Token có bị lộ ở Vercel logs không?**
A: Không! API được thiết kế để KHÔNG log token. Nó chỉ log status.

**Q: Ai có thể gọi API của tôi?**
A: Chỉ các request từ domain `ALLOWED_ORIGIN` có thể gọi. Tất cả request khác bị từ chối.

**Q: Rate limiting hoạt động như thế nào?**
A: Mỗi IP được tối đa 5 requests/phút. Nếu vượt quá, phải chờ đến phút tiếp theo.

**Q: Dữ liệu khách hàng có an toàn không?**
A: Dữ liệu được gửi trực tiếp đến Telegram của bạn qua HTTPS. Không lưu trữ ở đâu khác.

**Q: Nên giới hạn rate limit bao nhiêu?**
A: Hiện là 5 requests/phút. Nếu khách hàng thật thường xuyên, có thể tăng lên. Chỉnh trong `api/send-data.js`:
```javascript
const RATE_LIMIT = 10; // Thay từ 5 thành 10
```

---

**Bạn đã có một hệ thống voucher hoàn toàn an toàn! 🔐**
