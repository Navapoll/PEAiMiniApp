# 🤖 PEAi Trader Mini App

Telegram Mini App สำหรับควบคุม PEAi Trader EA

## 📁 ไฟล์ในโฟลเดอร์

```
PEAi_MiniApp/
├── index.html   # หน้าหลัก
├── style.css    # สไตล์ (Dark Theme)
├── app.js       # Logic และ Telegram API
└── README.md    # คู่มือ
```

---

## 🚀 วิธี Deploy ไป GitHub Pages

### ขั้นตอนที่ 1: สร้าง GitHub Repository

1. ไปที่ [github.com](https://github.com) และ Login
2. คลิก **New Repository**
3. ตั้งชื่อ: `peai-miniapp`
4. เลือก **Public**
5. คลิก **Create repository**

### ขั้นตอนที่ 2: อัปโหลดไฟล์

**วิธี A: ลากไฟล์ (ง่าย)**
1. คลิก **uploading an existing file**
2. ลากไฟล์ทั้ง 3 ไฟล์ (index.html, style.css, app.js) ลงไป
3. คลิก **Commit changes**

**วิธี B: ใช้ Git Command**
```bash
cd PEAi_MiniApp
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/peai-miniapp.git
git push -u origin main
```

### ขั้นตอนที่ 3: เปิด GitHub Pages

1. ไปที่ **Settings** ของ Repository
2. เลือก **Pages** (เมนูด้านซ้าย)
3. ตั้ง Source: **Deploy from a branch**
4. เลือก Branch: **main** / **(root)**
5. คลิก **Save**
6. รอ 2-3 นาที จะได้ URL:
   ```
   https://YOUR_USERNAME.github.io/peai-miniapp/
   ```

---

## 📱 วิธีเชื่อมต่อกับ Telegram Bot

### ขั้นตอนที่ 1: ตั้งค่า Web App ใน @BotFather

1. เปิด Telegram ไปที่ **@BotFather**
2. ส่ง `/mybots`
3. เลือก Bot ของคุณ
4. เลือก **Bot Settings** > **Menu Button**
5. เลือก **Configure menu button**
6. ใส่ URL ของ Mini App:
   ```
   https://YOUR_USERNAME.github.io/peai-miniapp/
   ```
7. ตั้งชื่อปุ่ม: `📊 Dashboard`

### ขั้นตอนที่ 2: ทดสอบ

1. เปิด Bot ใน Telegram
2. จะเห็นปุ่ม **📊 Dashboard** ที่ด้านล่าง
3. กดเปิดเพื่อใช้งาน Mini App

---

## ⚡ ฟีเจอร์

| ฟีเจอร์ | คำอธิบาย |
|---------|---------|
| 📊 Dashboard | แสดงข้อมูล Vote, RUN, BaseRange |
| ⚡ Auto Toggle | เปิด/ปิด Auto Trading |
| ❌ Close All | ปิดทุกออเดอร์ |
| 🎨 Dark Theme | ธีมมืดรองรับมือถือ |

---

## 🔧 การปรับแต่ง

### เปลี่ยนสี
แก้ไขใน `style.css` ที่ `:root`:
```css
:root {
  --accent-blue: #5eb5f7;
  --accent-green: #4caf50;
  --accent-red: #f44336;
}
```

### เปลี่ยน Symbol Default
แก้ไขใน `app.js`:
```javascript
let appState = {
  symbol: 'XAUUSD',  // เปลี่ยนที่นี่
  ...
};
```

---

## ⚠️ หมายเหตุ

- Mini App ต้องใช้ HTTPS (GitHub Pages รองรับอัตโนมัติ)
- การอัปเดตข้อมูล Real-time ต้องใช้ Backend (ยังไม่รวมในเวอร์ชันนี้)
- ปัจจุบันแสดง Demo Data สำหรับทดสอบ UI

---

## 📞 คำสั่ง Bot ที่ใช้ได้

| คำสั่ง | ผลลัพธ์ |
|--------|--------|
| `/start` | แสดงรายการคำสั่ง |
| `/status` | ดูสถานะ Auto Trading |
| `/auto_on` | เปิด Auto Trading |
| `/auto_off` | ปิด Auto Trading |
| `/close_all` | ปิดทุกออเดอร์ |
