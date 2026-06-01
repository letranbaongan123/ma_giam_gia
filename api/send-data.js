import axios from 'axios';

// Simple rate limiting - store request count per IP
const requestCounts = new Map();
const RATE_LIMIT = 5; // 5 requests
const RATE_LIMIT_WINDOW = 60 * 1000; // per 1 minute

// Clean up old entries every 5 minutes
setInterval(() => {
    const now = Date.now();
    for (const [key, data] of requestCounts.entries()) {
        if (now - data.firstRequest > RATE_LIMIT_WINDOW * 5) {
            requestCounts.delete(key);
        }
    }
}, 5 * 60 * 1000);

// Input validation
function validateInput(data) {
    const { type, customer, voucher, device } = data;
    
    // Validate type
    if (!type || !['page_visit', 'voucher_selection'].includes(type)) {
        return { valid: false, error: 'Invalid request type' };
    }
    
    // Validate voucher selection data
    if (type === 'voucher_selection') {
        if (!customer || !customer.name || !customer.phone) {
            return { valid: false, error: 'Invalid customer data' };
        }
        // Validate name (max 100 chars, no special chars)
        if (customer.name.length > 100 || !/^[a-zA-Z0-9\s\u0100-\u017F]+$/.test(customer.name)) {
            return { valid: false, error: 'Invalid customer name' };
        }
        // Validate phone (10-11 digits)
        if (!/^0\d{9,10}$/.test(customer.phone.replace(/\s/g, ''))) {
            return { valid: false, error: 'Invalid phone number' };
        }
        if (!voucher || !voucher.code || !voucher.discount) {
            return { valid: false, error: 'Invalid voucher data' };
        }
    }
    
    // Validate device
    if (!device || !device.ip) {
        return { valid: false, error: 'Invalid device data' };
    }
    
    return { valid: true };
}

// Check rate limit
function checkRateLimit(ip) {
    const now = Date.now();
    const key = ip;
    
    if (!requestCounts.has(key)) {
        requestCounts.set(key, { count: 1, firstRequest: now });
        return { allowed: true };
    }
    
    const data = requestCounts.get(key);
    
    // Reset if window has passed
    if (now - data.firstRequest > RATE_LIMIT_WINDOW) {
        requestCounts.set(key, { count: 1, firstRequest: now });
        return { allowed: true };
    }
    
    // Check if limit exceeded
    if (data.count >= RATE_LIMIT) {
        return { allowed: false, retryAfter: Math.ceil((RATE_LIMIT_WINDOW - (now - data.firstRequest)) / 1000) };
    }
    
    data.count++;
    return { allowed: true };
}

export default async function handler(req, res) {
    try {
        // Get client IP
        const clientIP = req.headers['x-forwarded-for']?.split(',')[0] || req.socket.remoteAddress || 'unknown';
        
        // Set secure CORS headers - only allow your domain
        const origin = req.headers.origin;
        const allowedOrigins = [
            process.env.ALLOWED_ORIGIN || 'https://voucher-delivery.vercel.app',
            'http://localhost:3000',
            'http://localhost:5000'
        ];
        
        if (origin && allowedOrigins.includes(origin)) {
            res.setHeader('Access-Control-Allow-Origin', origin);
        }
        
        res.setHeader('Access-Control-Allow-Credentials', 'true');
        res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.setHeader('X-Frame-Options', 'DENY');

        if (req.method === 'OPTIONS') {
            res.status(200).end();
            return;
        }

        if (req.method !== 'POST') {
            return res.status(405).json({ error: 'Method not allowed' });
        }
        
        // Check rate limit
        const rateLimitCheck = checkRateLimit(clientIP);
        if (!rateLimitCheck.allowed) {
            res.setHeader('Retry-After', rateLimitCheck.retryAfter);
            return res.status(429).json({ error: 'Too many requests' });
        }
        
        // Validate input
        const validation = validateInput(req.body);
        if (!validation.valid) {
            console.warn(`Invalid input from ${clientIP}`);
            return res.status(400).json({ error: 'Invalid request data' });
        }

        const { type, voucher, customer, location, device, timestamp } = req.body;

        // Get environment variables
        const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
        const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

        if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
            console.error('Missing Telegram configuration');
            // Don't expose this error to client
            return res.status(500).json({ error: 'Server error' });
        }

        let message = '';

        // Handle different types of data
        if (type === 'page_visit') {
            // Page visit notification
            message = `
📍 <b>Khách Truy Cập Trang</b>

💻 <b>Thông tin thiết bị:</b>
   • IP: ${device.ip}
   • Platform: ${device.platform}
   • Ngôn ngữ: ${device.language}

📍 <b>Vị trí (GPS):</b>
   • Latitude: ${location ? location.latitude.toFixed(6) : 'Không xác định'}
   • Longitude: ${location ? location.longitude.toFixed(6) : 'Không xác định'}
   • Google Maps: ${location ? `https://maps.google.com/?q=${location.latitude},${location.longitude}` : 'N/A'}

⏰ <b>Thời gian:</b> ${new Date(timestamp).toLocaleString('vi-VN')}
            `.trim();
        } else if (type === 'voucher_selection') {
            // Voucher selection
            message = `
📋 <b>Voucher Mới</b>

👤 <b>Khách hàng:</b>
   • Tên: ${customer.name}
   • SĐT: ${customer.phone}

🎟️ <b>Voucher:</b>
   • Mã: ${voucher.code}
   • Giảm: ${voucher.discount}
   • Giá: ${voucher.price}
   • Ngành: ${voucher.category}
   • ${voucher.icon}

📍 <b>Vị trí (GPS):</b>
   • Latitude: ${location ? location.latitude.toFixed(6) : 'Không xác định'}
   • Longitude: ${location ? location.longitude.toFixed(6) : 'Không xác định'}
   • Google Maps: ${location ? `https://maps.google.com/?q=${location.latitude},${location.longitude}` : 'N/A'}

💻 <b>Thông tin thiết bị:</b>
   • IP: ${device.ip}
   • Platform: ${device.platform}
   • Ngôn ngữ: ${device.language}

⏰ <b>Thời gian:</b> ${new Date(timestamp).toLocaleString('vi-VN')}
            `.trim();
        }

        // Send to Telegram
        const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
        
        try {
            await axios.post(telegramUrl, {
                chat_id: TELEGRAM_CHAT_ID,
                text: message,
                parse_mode: 'HTML'
            }, {
                timeout: 5000 // 5 second timeout
            });
            
            // Don't log success with token
            console.log(`Message delivered successfully from ${clientIP}`);
            return res.status(200).json({ success: true });
        } catch (telegramError) {
            console.error(`Failed to send Telegram message from ${clientIP}`);
            // Don't expose Telegram errors to client
            return res.status(500).json({ error: 'Failed to process request' });
        }

    } catch (error) {
        console.error('Unhandled error in send-data API');
        // Never expose internal errors to client
        return res.status(500).json({ error: 'Server error' });
    }
}
