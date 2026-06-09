# Create Choice App (ระบบสร้างข้อสอบ)

แอปพลิเคชันสำหรับสร้างและจัดการชุดข้อสอบ พัฒนาด้วย **Angular (Standalone Components)** และตกแต่งหน้าตาด้วย **Tailwind CSS** มีการแยกโครงสร้าง Component อย่างเป็นระบบ 

## ฟีเจอร์หลัก (Key Features)

* **สร้างคำถามและตัวเลือกแบบ Dynamic**: สามารถเพิ่มหรือลบตัวเลือก (Choices) ได้อย่างอิสระ (ระบบล็อกขั้นต่ำไว้ที่ 2 ตัวเลือกอัตโนมัติ)
* **ระบบเลือกคำตอบที่ถูกต้อง**: เลือกข้อที่ถูกต้องผ่าน Radio Button ได้ 1 ข้อต่อ 1 คำถาม
* **ระบบป้องกันความผิดพลาด (State Management)**: 
    * เมื่อลบตัวเลือกที่ถูกติ๊กเป็น "คำตอบที่ถูก" ไว้ ระบบจะทำการรีเซ็ตสเตตัสเพื่อป้องกัน Data Error
    * ระบบ Focus ช่องกรอกข้อมูลพิมพ์ได้อย่างต่อเนื่องไม่มีสะดุด
* **Component-Driven Architecture**: แยกหน้าที่การทำงานออกเป็น Form Component, List Component และ Model ชัดเจน
* **Clean & Responsive UI**: ดีไซน์สไตล์มินิมัล สบายตาด้วยสี Slate, Indigo และ Emerald รองรับการแสดงผลทั้งหน้าจอคอมพิวเตอร์และมือถือ

---

## เทคโนโลยีที่ใช้ (Tech Stack)

* **Frontend Framework:** Angular (v17+) ด้วยรูปแบบ Standalone Component
* **Styling:** Tailwind CSS
* **Testing:** Jasmine & Angular TestBed

---

## 📂 โครงสร้างโฟลเดอร์ (Project Structure)

```text
src/app/
├── components/
│   ├── question-form/         # ฟอร์มกรอกคำถามและตัวเลือก
│   ├── question-list/         # รายการแสดงข้อสอบที่สร้างแล้ว
├── models/
│   └── question.model.ts      # โครงสร้างข้อมูล (Interface) ของข้อสอบ
├── app.component.ts           # Parent Component ควบคุม State หลัก
└── app.config.ts              # ตั้งค่าแอปพลิเคชัน
```

## เริ่มต้นใช้งานโปรเจกต์ (Getting Started)
1. ติดตั้ง Dependencies
เปิด Terminal ในโฟลเดอร์โปรเจกต์แล้วรันคำสั่ง:

```text
Bash
npm install
```

2. รันโปรเจกต์ (Development Server)
รันคำสั่งด้านล่างนี้เพื่อเปิดใช้งานเซิร์ฟเวอร์จำลอง:

```text
Bash
ng serve
```
จากนั้นเปิดเบราว์เซอร์ไปที่ http://localhost:4200/

## การทดสอบระบบ (Unit Testing)
โปรเจกต์นี้มาพร้อมกับการเขียน Unit Test ครอบคลุมการทำงานหลักทั้งหมด เช่น การแสดงข้อมูลที่ถูกต้อง, การเพิ่ม/ลบตัวเลือก และ การป้องกัน Form Validation

รันการทดสอบทั้งหมดผ่านคำสั่ง:

```text
Bash
ng test
```
