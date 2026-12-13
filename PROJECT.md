# Status Proyek — Ellenova Makeup

## Identitas dan scope
- **Nama usaha:** Ellenova Makeup (MUA: Ellenova R.A.)
- **Slug & folder:** `ClientFromMaps/ellenova-makeup/`
- **Kategori:** Jasa Makeup Artist — rias pengantin adat (Solo Putri, Sunda Siger), modern/hijab, White Series, lamaran, prewedding, wisuda, pesta. Maps: "Salon Kecantikan".
- **Target:** calon pengantin & klien acara di Kediri, Nganjuk, Surabaya, Malang.
- **Scope:** single page bilingual `/id` (default, `/` → `/id`) dan `/en`. Section: Hero, Proof, Marquee gaya, Pemilih Gaya Riasan (4 foto), Layanan (kartu foto), Spesialis Kulit (foto + chips), Portofolio mosaik, Rias + Busana (Zada Bride), Cara Booking, Area, FAQ, Lokasi/Footer, WA melayang (mobile).
- **CTA primer:** "Cek Tanggal & Pricelist" → `https://wa.me/6281235953379?text=...` (pesan kontekstual per gaya/layanan).

## Materi dan fakta
- Sumber (diakses 12 Des 2026): Google Maps `https://maps.app.goo.gl/8RCceKyj4RdiM28C6` (dibuka via headless Chrome), screenshot profil Instagram `@ellenova_makeup`, brief teks klien.
- Terverifikasi Maps: alamat Jl. Perumahan Mojoroto Indah No.7 Blok N, Mojoroto, Kota Kediri 64112; telepon 0812-3595-3379; plus code 52V2+92; rating 5,0; buka Min 08.00; koordinat -7.8065272, 112.0001209.
- Dari Instagram: 1.186 post, 18,8K pengikut, area "Kediri, Nganjuk, SBY, MLG", highlight Engagement/Prewedding/White Series/Jerawat tekstur/Solo Putri/Sunda Siger/Resepsi, attire @zadabride_official, linktr.ee/ellenova.makeup.
- Dari brief: nomor WA = 0812-3595-3379, jam Senin–Minggu 08.00–19.00, 6 ulasan Google.
- Belum diketahui: harga (tidak ditampilkan), logo (pakai wordmark tipografis), foto portofolio asli, teks ulasan.

## Persetujuan build
- 12 Des 2026, setelah ringkasan intake. Balasan user: *"oke git init dan run loca dev . dan beritau saya localhost port berapa"*.
- Git: user meminta init repo, isi file, branch `develop` dahulu; remote `git@github.com:adhityaalba/Ellenova-Makeup.git`; `main` untuk deploy Vercel. Izin Git tidak berlaku otomatis untuk sesi baru.

## Desain dan implementasi
- **Konsep "Panggung Pelaminan":** beludru maroon pelaminan, gading White Series, emas paes/siger. Bingkai foto hero berbentuk ogee (pucuk gunungan) dengan tirai yang tersingkap (CSS animation, jalan tanpa JS). Motif garis paes Solo Putri (penitis–pengapit–gajahan) sebagai pemisah yang digambar saat scroll.
- **Pembeda:** (1) Pemilih Gaya Riasan dengan transisi tirai & WA terisi konsep, (2) slider before/after kulit berjerawat, (3) motif paes SVG.
- **Palet:** maroon `#3d0d17/#5a1420/#74202d`, ivory `#f6f0e6/#fbf8f2`, gold `#b08d57/#c9a874`, ink `#1b1214`. Token di `src/app/[lang]/globals.css`.
- **Font:** Cormorant Garamond (display) + Manrope (body), self-hosted via Fontsource. Skala: hero `clamp(2.6rem…5.25rem)`, H2 `clamp(2rem…3.25rem)`, H3 `clamp(1.4rem…1.85rem)`, body 1rem.
- **Motion (`src/components/motion/MotionLayer.tsx`):** Lenis + GSAP ScrollTrigger; hero mask-rise + zoom foto + gambar outline ogee; reveal/stagger; garis proses tumbuh dengan scroll; parallax halus foto kulit & busana; marquee CSS; hover zoom kartu/mosaik. `prefers-reduced-motion` mematikan semua.
- **i18n:** `src/content/dictionaries/{id,en}.ts` (tipe `Dict`), route `src/app/[lang]`, hreflang alternates.
- **Data usaha:** `src/content/business.ts` (termasuk slot foto `src: null` → placeholder berlabel). WA helper `src/lib/whatsapp.ts`.
- **Stack:** Next.js 16.5.1 (Turbopack, cacheComponents), React 19.3.1, TypeScript, Tailwind 4.3.3, gsap 3.15, lenis 1.3, npm.

## Referensi inspirasi
- Superdesign library (https://superdesign.dev/library?category=style, 12 Des 2026): daftar & thumbnail "Deep Red Style", "Red Noir Style", kit editorial krem — diambil: bidang merah tua + serif besar, ritme section terang. Detail halaman style tidak terbaca.
- Motionsites & Pinterest: tidak dapat diperiksa (render headless macet / blokir fetch).

## Aset dan kredit
- 12 Des 2026: user meminta tanpa label placeholder, teks lebih sedikit, lebih banyak gambar/komponen, generate pakai mcp-image. 15 ilustrasi AI (2K) dibuat via mcp-image (Gemini) → `public/images/`, sumber penuh di `assets/source/` (di-.gitignore), manifest `docs/asset-manifest.json`. Sumber Downloads sudah dihapus.
- **Blocker publikasi:** gambar AI bukan hasil riasan asli; ganti dengan foto portofolio Ellenova sebelum go-live publik. Section before/after dihapus (tidak boleh before/after rekaan).
- `docs/higgsfield-ledger.json` — spent 0, reserved 0, sisa cap 15.

## Verifikasi dan preview
- `npm run build` lulus (/id, /en statis), `npm run lint` bersih. Dev: `npm run dev -- -p 3005` → http://localhost:3005 (/ → 307 /id; /id & /en 200).

## Handoff
- Status: review.
- Berikut: ganti ilustrasi AI dengan foto asli klien (`src/content/business.ts` → `images`); domain nyata untuk canonical/sitemap/OG; merge `develop` → `main` untuk deploy Vercel setelah review user.
