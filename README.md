# SAYR • Next.js / Vercel

## Windows va VS Code

ZIPni alohida papkaga chiqaring. package.json turgan papkani VS Code orqali oching. Node.js 22 yoki 24 bilan PowerShell’da bajaring.

```powershell
npm ci
Copy-Item .env.example .env.local
notepad .env.local
```

SAYR_ADMIN qatoridagi tenglikdan keyin uzun, noyob parol kiriting. Lokal sinov uchun qolgan ikki qator bo‘sh qolsa, ma’lumotlar sayr.db fayliga yoziladi.

```powershell
npm run dev
```

http://localhost:3000 va http://localhost:3000/admin

Ishlab chiqarish rejimini tekshirish uchun dev serverni to‘xtating, npm run build va npm start buyruqlarini ketma-ket bajaring.

## GitHub va Vercel

1. GitHub’da bo‘sh repo oching. .env.local, sayr.db, node_modules va .next fayllarini yuklamang. .gitignore ularni chetga chiqaradi.
2. ZIP ochilgan papkada quyidagi buyruqlarni bajaring. URL o‘rniga yangi repo manzilini yozing.

```powershell
git init
git add .
git commit -m "Sayr"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

3. https://turso.tech da yangi bazani yarating. Database URL va yozish huquqiga ega tokenni oling.
4. Vercel → Add New → Project orqali GitHub reposini import qiling. Framework Next.js, Root Directory ./, Node.js 22 yoki 24. Build va Output parametrlarini standart holatda qoldiring.
5. Environment Variables bo‘limiga SAYR_ADMIN (admin paroli), TURSO_DATABASE_URL (libsql:// bilan boshlanadigan manzil), TURSO_AUTH_TOKEN (baza tokeni) kiriting. Maxfiy qiymatlarni NEXT_PUBLIC_ bilan boshlamang.
6. Deploy tugmasini bosing. O‘zgaruvchilarni keyinroq o‘zgartirsangiz, qayta deploy qiling. Jadvallar birinchi API chaqiruvida yaratiladi.

## Kirish va saqlash

Sayt menyusida admin havolasi yo‘q. /admin sahifasida alohida parol so‘raladi. Sessiya bir soat, 5 xato urinishdan keyin 15 daqiqa cheklov bor. Oddiy foydalanuvchilar email va parol orqali yangi hisob yaratadi. Email tasdiqlash va parolni email orqali tiklash ulanmagan.

Katalog va rasmlar paket ichida. Eski ChatGPT Sites akkauntlari, foydalanuvchi postlari va maxfiy sozlamalar ko‘chirilmagan. Yangi media Turso bazasiga saqlanadi. Bir fayl 4 MB gacha. Ko‘p media yig‘ilsa, baza limitlarini kuzating. Ob-havo, xaritalar va videolar tashqi internet xizmatlariga bog‘liq. Nashrdan oldin manbalardagi suratlarni ommaviy tarqatish huquqlarini tekshiring.
