# Portfolio Website — Next.js

Portfolio website built with Next.js 15, TypeScript, and Tailwind CSS. Ready to deploy on Vercel.

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx          # Home (/)
│   ├── about/page.tsx    # About Me (/about)
│   ├── me/
│   │   ├── skills/       # Skills (/me/skills)
│   │   ├── projects/     # Projects (/me/projects)
│   │   └── gallery/      # Gallery (/me/gallery)
│   └── contact/page.tsx  # Contact (/contact)
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   └── SkillCard.tsx
└── data/
    └── portfolio.ts      # ← แก้ข้อมูลของคุณที่นี่
```

## ✏️ การแก้ไขข้อมูล

แก้ไขไฟล์ `src/data/portfolio.ts`:
- `personalInfo` — ชื่อ, อีเมล, เบอร์โทร, GitHub
- `skills` — ทักษะที่มี
- `projects` — ผลงาน (อย่างน้อย 3 โครงการ)
- `galleryImages` — รูปภาพ gallery

## 🖼️ รูปภาพ

วางรูปไว้ในโฟลเดอร์ `public/images/`:
- `profile.jpg` — รูปโปรไฟล์
- `project1.jpg`, `project2.jpg`, `project3.jpg` — รูปโปรเจกต์
- `gallery1.jpg` — `gallery6.jpg` — รูป gallery
- `resume.pdf` — ไฟล์ Resume วางใน `public/`

## 🌐 Deploy บน Vercel

1. Push โค้ดขึ้น GitHub
2. ไปที่ [vercel.com](https://vercel.com) → New Project
3. Import repo
4. Deploy ได้เลย!

## 🎨 เปลี่ยน Theme

แก้ไข CSS variables ใน `src/app/globals.css`:
```css
:root {
  --accent: #6c63ff;    /* สีหลัก */
  --accent2: #ff6584;   /* สีรอง */
  --bg: #0a0a0f;        /* พื้นหลัง */
}
```
