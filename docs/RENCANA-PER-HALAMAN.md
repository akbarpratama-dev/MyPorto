# Rencana build dan review portofolio Akbar V2

**Status awal — rancangan untuk dibaca.** Acuan utama adalah [PRD Portofolio V2](PRD-PORTOFOLIO-V2.md), khususnya §2 untuk isi, §3–4 untuk tampilan dan interaksi, serta §8 untuk kriteria penerimaan. Rencana ini memecah tahap pengerjaan §7 menjadi preview kecil yang bisa direvisi satu per satu.

## Peta halaman

| Urutan | URL | Peran |
|---|---|---|
| 1 | `/` | Home berisi Hero → About → Selected Projects → Skill Arena → Surat → Contact dan footer. |
| 2 | `/projects/laporwarga` | Studi kasus pertama dan acuan layout untuk dua proyek berikutnya. |
| 3 | `/projects/lektura` | Studi kasus chatbot akademik. |
| 4 | `/projects/timerly` | Studi kasus pengelolaan sesi fokus. |

Usulan navigasi mengikuti alur PRD. Home membawa pengunjung ke atas. About, Projects, Skills, dan Contact menuju bagian di Home melalui `/#about`, `/#projects`, `/#skills`, dan `/#contact`. Dari detail proyek, menu yang sama kembali ke bagian tujuan. Sapuan oranye dipakai saat berganti halaman. Perpindahan dalam Home cukup dengan scroll.

## Cara review

Setiap baris tahap di bawah menghasilkan satu preview yang bisa dibuka di browser. Aku sertakan URL lokal, screenshot desktop dan mobile, daftar aksi yang bisa kamu coba, hasil pemeriksaanku, dan batasan tahap tersebut. Kamu bisa meminta revisi dengan menyebut tahap, perangkat, dan apa yang terasa kurang pas. Setelah revisi, preview yang sama diuji ulang. Tahap berikutnya dimulai setelah kamu setujui hasilnya.

Gunakan lebar 1.200 px dan 390 px sebagai acuan bersama. Bedakan hasil simulasi sentuhan browser dan hasil dari HP fisik. Catat revisi di bagian paling bawah. Selama pengembangan, tampilkan tautan hanya ketika tujuannya sudah tersedia.

## Persiapan

| Kapan | Yang disiapkan | Status |
|---|---|---|
| Sebelum 1A | Copy Inggris persis dari PRD §2.1, foto profil `portfolio-source/src/assets/Group 14.png`, GitHub, LinkedIn, dan email dari komponen sumber. | Tersedia. |
| Awal 1A | Proyek Next.js + TypeScript, Tailwind dan CSS, font Geist, Geist Mono, Architects Daughter, palet krem/gelap/oranye, kerangka navigasi, dan mode reduced motion. | Disiapkan saat build. |
| Sebelum 1B | Sepuluh screenshot asli di folder `laporwarga`, `lektura`, `TIMERly`. Pilih satu gambar utama per proyek, cek data sensitif, lalu buat salinan optimal untuk web. | File asli tersedia. |
| Review 1B | Satu atau dua kontribusi pribadi per proyek. Bedakan pekerjaan Akbar dari hasil tim. | Perlu konfirmasi sebelum tayang. Sementara gunakan deskripsi fungsi produk. |
| Sebelum 1C | Delapan belas nama skill dari PRD §5, copy surat, dan tujuan kontak. | Daftar skill dan kontak tersedia. Teks surat masih draf. |
| Sebelum publikasi | Konfirmasi angka pengalaman, status ketersediaan, CV, tautan proyek dan domain. | PDF CV belum ada. Statistik dan tombol CV bisa disembunyikan sampai siap. |

**Catatan data terbaru untuk PRD §5.** [Repo Timerly](https://github.com/akbarpratama-dev/Timerly) dan [alamat demo](https://timerly-chi.vercel.app/) sudah ditemukan setelah PRD dibuat. Cek tujuan dan fungsi demo sebelum mengaktifkan tombol. Jangan gunakan nilai lama `#` atau profil GitHub sebagai pengganti repo proyek.

## Halaman 1 — Home

### 1A — Review pertama, navbar, Hero, dan Intro

Tujuan preview pertama adalah menilai apakah perekrut bisa mengenali Akbar, perannya, dan peluang yang dicari dalam sepuluh detik. Semua informasi utama langsung terlihat tanpa menunggu animasi.

| Posisi | Desktop | Mobile |
|---|---|---|
| Navbar | Navbar mengambang di tengah. Akbar Pratama di kiri, Get in touch dan Menu di kanan. Panel terbuka di bawah bar. | Nama dan Menu tetap terlihat. CTA bisa masuk panel jika ruang sempit. |
| Hero | Baris identitas dan ketersediaan, lalu headline besar, ringkasan proyek, dan CTA. | Susun satu kolom. Sesuaikan pemenggalan headline dengan lebar layar. |
| Intro | Polaroid potret berselotip oranye di kiri, sapaan tulisan tangan dan dua paragraf About di kanan. | Foto dan teks bertumpuk dengan jarak yang cukup agar hubungan keduanya jelas. |

**Headline** — “I build web apps for real workflows.” Gunakan seluruh copy pendamping PRD §2.1. Mulai dari ukuran hero 149 px desktop dan 58 px mobile. Sesuaikan jika kalimat terpotong atau tombol sulit ditemukan. Isi 16 px. Hero langsung bersambung dengan Intro, tanpa adegan studio.

Untuk menguji navigasi sejak 1A, sediakan tujuan sementara berisi judul Selected Projects dan ringkasan LaporWarga, serta kontak aktif. Skills menyusul saat bagian itu tersedia. Interaksi tambahan masuk setelah komposisi dasar disetujui.

- [ ] Buka halaman dan periksa apakah nama, peran, ketersediaan, serta CTA mudah ditemukan.
- [ ] Klik View projects. Judul dan ringkasan LaporWarga terlihat utuh di bawah navbar. Klik GitHub dan cek profil tujuan.
- [ ] Buka Menu dengan keyboard dan tutup dengan Escape. Fokus kembali ke pemicu. Pilih About dan cek posisi foto serta teks.
- [ ] Scroll dari Hero ke Intro pada kedua ukuran. Tidak ada ruang kosong besar, teks terpotong, atau scroll horizontal.

### 1B — Showcase proyek dan parallax

Urutan tetap LaporWarga → Lektura → Timerly. Desktop memakai gambar besar berdampingan dengan hasil, kontribusi terkonfirmasi, dan tautan. Mobile menampilkan judul → hasil → gambar → kontribusi → tautan. Aktifkan Lenis dan GSAP ScrollTrigger dalam satu loop. Terapkan parallax hanya di dalam bingkai screenshot.

- [ ] Dari Hero, View projects menuju proyek pertama. Hasil bisa dibaca tanpa hover atau membuka detail.
- [ ] Scroll turun dan naik. Gambar bergerak tanpa menggeser teks atau memperlihatkan tepi kosong. Reduced motion menampilkan gambar diam.
- [ ] Periksa akurasi isi dan kontribusi tiap proyek. Tombol Case study muncul bertahap saat halaman 2–4 tersedia.

### 1C — Skill Arena, surat, dan kontak

Gunakan Matter.js untuk keping skill. Simulasi berhenti di luar layar. Surat mengarah ke kontak dengan isi yang tetap bisa dibaca saat gerak dimatikan. Footer memuat email, LinkedIn, dan GitHub.

- [ ] Seret dan lempar keping dengan mouse dan sentuhan. Pastikan halaman tetap bisa digulir di luar arena dan daftar statis memuat semua 18 skill.
- [ ] Gulir surat maju dan mundur. Pastikan teks terbaca dan ketiga tautan kontak menuju tujuan yang benar.

### 1D — Interaksi Home

Tinjau burung origami, stiker, dan kartu bertali secara terpisah. Kartu bertali bersifat opsional menurut PRD. Usulan awal menunda panel pesan dan suara sampai mekanik utama disetujui.

- [ ] Kartu kembali berayun saat dilepas, stiker menetap dekat titik lepas, dan burung bereaksi terhadap pointer serta makanan.
- [ ] Klik CTA dan menu tidak memicu permainan. Saat reduced motion aktif, semua konten dan kontrol utama tetap bisa dipakai.

## Halaman 2–4 — Satu studi kasus per review

Susunan bersama: kembali ke proyek → judul dan hasil → What I built → demo dan kode yang tersedia → gambar utama → masalah, keputusan, dan galeri → stack → kembali ke Home. Hasil dan kontribusi terlihat sebelum galeri. Informasi teknis bersumber dari proyek dan konfirmasi pemilik.

| Tahap | Fokus rancangan | Uji sebelum lanjut |
|---|---|---|
| 2 — LaporWarga | Jelaskan alur laporan warga sampai pelacakan status. Pakai 3 screenshot. Terapkan transisi sapuan oranye dengan judul tujuan untuk pertama kali. | Buka dari Home dan URL langsung, refresh, lalu Back. Cek posisi kembali ke showcase, ketiga gambar, tautan demo dan repo. Setujui layout detail sebelum menggunakannya lagi. |
| 3 — Lektura | Tunjukkan pertanyaan dari dokumen akademik, contoh antarmuka chat, dan konteks RAG. Pakai 3 screenshot. | Periksa keterbacaan chat di mobile, kecocokan deskripsi dengan gambar, dan navigasi kembali ke kartu Lektura. |
| 4 — Timerly | Tunjukkan konfigurasi, sesi berjalan, dan hasil lewat 4 screenshot. | Periksa urutan gambar, demo, repo, tombol Back, dan URL langsung. |

## Review akhir

Tambahkan loader singkat setelah semua halaman bisa dinavigasi. Cek urutan reload → Hero → Intro → proyek → detail → Back → kontak. Ulangi dengan keyboard, sentuhan, dan reduced motion. Pastikan loader tidak mengunci akses saat konten siap. Tinjau seluruh kriteria PRD §8 dan catat hal yang masih menunggu data sebelum publikasi.

## Catatan revisi

| Tahap | Status | Masukan | Hasil uji ulang |
|---|---|---|---|
| Rancangan | Siap dibaca | — | — |
| 1A | Preview lokal siap ditinjau | Menunggu review Akbar | Build lulus. Chrome 1200, 390, 320 px tanpa overflow horizontal. Enter/Escape dan View projects dicoba. |

| 1A revisi 2 | Menunggu review | Navbar 920 × 72, Hero tiga baris, foto gantung, intro baru | Preview Chrome 320, 390, 768, 1200, 1440 px. Burung dan titik masih statis. |
| 1A revisi 3 | Menunggu review | About memakai selotip oranye, polaroid gantung khusus proyek. | Rasio potret 0,81. |
| 1B | Preview lokal siap ditinjau | Polaroid gantung, drag horizontal dan parallax pada tiga screenshot. Kontribusi pribadi menunggu konfirmasi. | Chrome 320, 390, 768, 1200 px tanpa overflow saat drag. Reduced motion 360 px. Demo LaporWarga HTTP 530, tautan disembunyikan. |
| 1B revisi | Disetujui | Tombol Full image dihapus dari semua kartu. | Tidak muncul di desktop maupun mobile. |
| 1C | Menunggu review | 18 skill, surat dengan draf dari DESIGN, kontak dan nama interaktif. | Chrome 320, 390, 768 dan 1200 px. Drag mouse, simulasi sentuhan, scroll ruang kosong, daftar statis, reduced motion dan surat dua arah. Tautan sesuai Contact.jsx. |
| 1C | Disetujui | Lanjutkan interaksi Home dengan lima tambahan baru. | Uji foto, stiker, timeline, accordion, proses dan kalender di layar kecil dan desktop. |
| 1D | Preview lokal | Stiker, foto 3D, Journey, accordion, proses, kalender kontribusi dan burung satu frame. | Data publik GitHub aktif, gerak mouse dan simulasi sentuh di Chrome. Foto lomba serta sertifikat menyusul. |
| Revisi 1D | Preview lokal | Jalur pesawat, sertifikat, proses horizontal, hover, surat lipat, stiker dan kepakan burung. | Cek posisi akhir pesawat, scroll dua arah, reduced motion dan navigasi sentuh. |
| Revisi Home | Preview lokal | Hero tanpa paragraf tambahan, How I Work disembunyikan, label teknologi per kemampuan. | Periksa hover, fokus, tap, dan reduced motion. |
| What I Can Do | Revisi | Lima baris tanpa accordion, tag tambahan dan oranye aksen. | Cek teks dan tag di desktop dan mobile. |
| Unvibe | Preview lokal | Proyek pertama di Home dan halaman `/projects/unvibe` dengan video berulang 16:9. Timerly pindah ke halaman Projects. | Sumber video ada di `~/Projects/unvibe-loop-video`. |
| Parkir, Bang! | Preview lokal | Proyek ketiga di Home (Home kini menampilkan empat proyek) dan halaman `/projects/parkir-bang`. | Menunggu review Akbar. |
