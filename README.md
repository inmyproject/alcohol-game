# Alcohol IUPAC Adventure V3

เว็บเกมมือถือแนวตั้งสำหรับฝึกเรียกชื่อ alcohol ตามระบบ IUPAC ผ่านเรื่องราวผจญภัย 5 arc ใช้ระบบแชต event การต่อสู้แบบ trait/phase ร้านค้าจำกัดสต็อก ไอเทม และอุปกรณ์สองระดับ

โปรเจกต์นี้อยู่ใน `chem project2` และเป็นเกมใหม่ที่ไม่ใช้โค้ดหรือเนื้อหาจากเกม carboxylic acid เดิม

## วิธีเปิดเล่น

เกมใช้ ES modules จึงควรเปิดผ่าน local server:

```bash
python3 -m http.server 4173
```

จากนั้นเปิด `http://localhost:4173`

## เนื้อหา V3

- 5 arc: Hydroxyl Academy, Aeralis Windtown, Jadecrest Harbor, Amethyst Tide Isles และ Embercrown Caldera
- เนื้อเรื่อง 55 ฉาก, story event 10 ครั้ง และทางเลือกกวนที่เปิดบอสลับ
- แบบฝึกบทเรียนใช้ `identifyAlcohol`, `parentLength`, `numberingDirection`, `ohLocant` และ `substituentSet`
- การต่อสู้ทุกครั้งถามชื่อ IUPAC เต็ม พร้อม question deck แบบไม่ซ้ำ โดยใช้สูตรเส้นพันธะเป็นหลักและสลับสูตรโครงสร้างแบบย่อประมาณ 1 ใน 5 ข้อ
- ศัตรู 18 ตัวไม่ซ้ำ มี HP, shield, trait, boss phase, combo และ timer ต่างกัน
- ผู้เล่นมี 5 HP และ game over ย้อนกลับ checkpoint ต้น arc พร้อมคืนสถานะ
- ร้านค้าจำกัดสต็อกต่อครั้ง ไอเทมใช้แล้วหมดไป อาวุธและเกราะอัปเกรดได้สองระดับ
- มีร้านฉุกเฉินก่อน Veyron และ tutorial ระบบหัวใจ/เงิน/ไอเทมก่อนพบ Archive Inkwing
- บอสทุกตัวมี encounter modal และ Raika มี Tempest Trial 5 วินาทีใน phase สุดท้าย
- Shield มีหลอดแยกและรับดาเมจเท่ากับพลังโจมตีจริง
- ฉาก AI แบบ composite 33 ภาพ โดยรวมตัวละครหรือศัตรูไว้ในฉากเดียวกัน
- คลัง alcohol 60 รายการและตัวอย่าง non-alcohol 6 รายการ
- โครงสร้างจาก PubChem แบบครอปขอบและขยายเป็น 900x520 พร้อม Structure Viewer
- modal วิธีเล่น คลัง PubChem เครดิต คลังไอเทม ตั้งชื่อ และ tutorial

## การตรวจสอบ

```bash
npm test
npm run check
```

ข้อมูลสารแสดง IUPAC name, molecular formula, condensed formula, PubChem CID, ลิงก์ต้นทาง และวันที่ตรวจในคลัง PubChem ภายในเกม ข้อมูลชุดปัจจุบันตรวจผ่าน PubChem API เมื่อ 23 กรกฎาคม 2026 และควรตรวจซ้ำกับหน้า PubChem รายตัวหรือตำรา สสวท. ก่อนส่งรายงานตามกฎ Double Fact-Checking
