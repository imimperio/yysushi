# GUARDRAILS.md — UI Development Checklist

## วิธีใช้งาน

ใช้ตอนตรวจสอบหลังเสร็จ — ค่อยเรียก GUARDRAILS.md
ตรวจสอบหน้า [ชื่อหน้า] ที่เพิ่มสร้าง
โดยใช้ GUARDRAILS.md เป็น Checklist
แล้วรายงานว่าผ่านหรือไม่ผ่านข้อไหนบ้าง

---

## Checklist

- [ ] ห้าม Hardcode hex color ทุกกรณี
- [ ] ห้ามใช้ Font อื่นนอกจาก Sarabun
- [ ] ห้ามใช้ line-height อื่นนอกจาก 1.45
- [ ] ห้ามสร้าง Icon ใหม่นอกจากที่มีใน /assets/icon-set/
- [ ] ห้ามแก้ variables.css โดยไม่อัปเดต SKILL.md ด้วย
- [ ] ห้ามใช้ Component นอก Design System โดยไม่ได้รับอนุมัติ
- [ ] ทุกครั้งที่เพิ่ม Variable ใหม่ต้องเพิ่มใน SKILL.md ด้วยเสมอ
- [ ] SVG Icon ต้องมาจาก /assets/icon-set/ เท่านั้น