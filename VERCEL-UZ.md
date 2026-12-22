# SAYR • Mavjud GitHub loyihasini yangilash

ZIPni alohida joyga oching. Ichidagi fayllarni mavjud Sayr repozitoriysida package.json turgan papkaga ko‘chiring. .git va .env.local fayllarini saqlang. GitHub’ga ZIPning o‘zini yuklamang.

PowerShell’da loyiha papkasidan bajaring.

    git add app vercel.json VERCEL-UZ.md
    git commit -m "Fix Sayr deployment and database fallback"
    git push

Vercel’da Project → Settings bo‘limida Root Directory ni package.json joylashgan papkaga sozlang. GitHub’da u asosiy papkada. Framework — Next.js, Node.js — 24.x. Output Directory uchun qo‘lda kiritilgan qiymatni o‘chirib, standart sozlamani qoldiring.

Baza ulanmaganida katalog, qidiruv, xarita va mahalliy rejalashtirish ishlaydi. Hisoblar, profil, admin, postlar va serverdagi ma’lumotlar uchun Settings → Environment Variables bo‘limida Production muhitiga kiriting.

- TURSO_DATABASE_URL — Turso bazasining libsql:// bilan boshlanuvchi URL manzili.
- TURSO_AUTH_TOKEN — aynan shu bazaga yozish huquqiga ega token.
- SAYR_ADMIN — yangi kuchli parol.

Mavjud hisoblar uchun avvalgi bazani ishlating. Qiymatlarni qo‘shtirnoqsiz kiriting va Deployments → Redeploy ni tanlang. Preview uchun ham kerak bo‘lsa, alohida sinov bazasini ulang.

Saytning /admin sahifasini oching. Sozlama xabari chiqsa, ko‘rsatilgan qiymatni tekshiring. /api javobidagi offline:true katalog rejimini bildiradi. Maxfiy qiymatlarni GitHub’ga yoki chatga yubormang.
