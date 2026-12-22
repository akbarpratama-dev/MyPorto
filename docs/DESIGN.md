# Akbar Pratama — Panduan desain portofolio V2

**Versi 0.1 · Untuk review sebelum build**  
[PRD](PRD-PORTOFOLIO-V2.md) menetapkan isi dan lingkup. [Rencana per halaman](RENCANA-PER-HALAMAN.md) menetapkan urutan review. Dokumen ini menjelaskan tampilan dan perilaku yang akan diuji pada setiap tahap.

**Sudah disepakati** — bahasa Inggris, identitas Akbar Pratama, aksen oranye, Hero langsung ke Intro, tiga proyek dengan parallax pada screenshot, Skill Arena, surat, dan burung origami milik Akbar. Adegan studio, blog, layanan, FAQ, dan testimoni di luar lingkup awal.

**Untuk dicoba saat preview** — angka warna, jarak, ukuran, durasi, lintasan, dan bentuk akhir loader di bawah adalah nilai awal. Referensi visual berasal dari [Heyyali](https://heyyali.com/), pengukuran browser, laporan desain dan rekaman pengguna. Bila laporan dan hasil inspeksi berbeda, gunakan hasil inspeksi untuk menjelaskan referensi dan PRD untuk keputusan produk.

## 1. Kesan pertama

Dalam sepuluh detik, perekrut harus bisa menemukan nama, posisi yang dicari, contoh hasil kerja, dan jalan menuju proyek. Buat halaman terasa seperti lembar kerja pribadi Akbar. Latar menyerupai kertas, tipografi besar membawa pesan, dan lipatan pada burung memberi bentuk pada aksen oranye. Sisakan ruang kosong di sekitar teks dan gambar agar pengunjung bisa memilih urutan bacanya sendiri.

| Jejak dari rekaman | Penerapan untuk Akbar |
|---|---|
| 00:21 · Foto cetak dan intro dua kolom | Foto asli di kiri dan perkenalan di kanan langsung setelah Hero. |
| 00:41 dan 01:21 · Sapuan lengkung | Oranye disusul kertas krem. Judul berubah sesuai proyek tujuan. |
| 01:41 · Menu di bawah navbar | Panel selebar navbar saat desktop. Konten di belakang tetap terlihat. |
| 02:21 · Huruf dari titik | Nama Akbar Pratama di footer, dengan titik yang merespons pointer. |
| 02:41 · Pin dan foto gantung | Setiap proyek mendapat satu gambar besar dengan ringkasan di sampingnya. Pin dan benang menghubungkan tiga showcase secara visual. |

## 2. Warna dan bahan

| Token | Nilai | Pemakaian |
|---|---|---|
| `paper` | `#EDE5D4` | Latar seluruh halaman dan sela antarbab |
| `sheet` | `#FAF7F2` | Navbar, panel, polaroid, surat dan bidang arena |
| `ink` | `#2A2723` | Judul, isi, garis tali, ikon |
| `ink-soft` | `#60594F` | Keterangan gambar dan informasi pendukung |
| `orange` | `#F97316` | CTA utama, pin, keping tertentu, gelombang dan titik dekoratif |
| `orange-ink` | `#A43B00` | Tautan, catatan tangan, fokus dan garis aktif di atas kertas |
| `on-orange` | `#1A1A1A` | Teks dan ikon pada oranye terang |
| `hairline` | `rgba(42,39,35,.20)` | Garis pembatas dekoratif |

Kontras warna polos yang dihitung untuk rancangan ini adalah 11,86:1 untuk ink di atas paper, 5,51:1 untuk ink-soft di atas paper, 5,23:1 untuk orange-ink di atas paper, dan 6,21:1 untuk on-orange di atas orange. Pada hover CTA, gunakan sheet di atas orange-ink (6,13:1). Uji kembali jika ada transparansi atau gambar di belakang teks.

- Grid kertas 32 px dengan garis ink 1 px pada opasitas 4%. Hilangkan grid pada panel teks dan di dalam screenshot.
- Sudut tombol 4 px, kertas 2 px, arena 16 px. Bentuk kapsul dikhususkan untuk keping yang dapat dilempar.
- Bayangan kertas awal `0 6px 18px rgba(42,39,35,.10)`. Polaroid memiliki bingkai sheet 12 px dan tepi bawah 36 px untuk tulisan tangan. Foto profil miring −2°. Gambar UI proyek tetap tegak saat dibaca.
- Pakai warna asli foto, screenshot, dan burung. Pertahankan paruh merah dan bayangan lipatan ungu muda pada sprite.

## 3. Tipografi dan ruang

| Fungsi | Font dan bobot | Desktop 1.200 px | Mobile 390 px | Tinggi baris |
|---|---|---:|---:|---:|
| Headline Hero | Geist 550 | 120–149 px | 48–58 px | 1,00 |
| Judul bagian | Geist 550 | 64–77 px | 36–40 px | 1,06 |
| Nama proyek | Geist 550 | 48–60 px | 32–36 px | 1,10 |
| Menu terbuka | Geist 500 | 60 px | 34 px | 1,12 |
| Intro | Geist 450 | 28–36 px | 21–24 px | 1,28 |
| Isi | Geist 400 | 16–18 px | 16 px | 1,55 |
| Tombol dan metadata | Geist Mono 500 | 14 px | 13–14 px | 1,4 |
| Catatan | Architects Daughter 400 | 26 px | 18 px | 1,25 |

Nilai batas atas Hero dan judul bagian mengikuti skala desktop referensi. Uji dengan kalimat Inggris yang sesungguhnya. Gunakan ukuran cair, tracking −0,05em pada Hero dan −0,035em pada judul bagian. Batasi paragraf sekitar 60 karakter per baris. Jangan memotong kata atau mengunci tinggi Hero ke satu layar. Gunakan font lokal WOFF2 dengan fallback sistem dan sisakan ruang saat font dimuat.

| Lebar | Grid dan margin | Jarak antarbagian |
|---|---|---|
| ≥ 1.024 px | 12 kolom, gutter 24 px, margin 5vw, konten maksimum 1.320 px | 112–160 px |
| 768–1.023 px | 8 kolom, gutter 20 px, margin 32 px | 88–112 px |
| < 768 px | 4 kolom, gutter 12 px, margin 20 px atau 16 px pada lebar ≤ 360 px | 64–88 px |

Ritme internal memakai kelipatan 4 px. Jarak label ke judul 12 px, judul ke isi 20–24 px, isi ke CTA 24–32 px. Sisakan ruang untuk navbar mengambang saat membuka anchor. Orientasi landscape pendek memakai alur dokumen biasa.

## 4. Home · Tahap 1A

### Navbar dan panel

Posisi awal di tengah, 20 px dari atas, lebar maksimum 720 px, tinggi sekitar 64 px. Bidang sheet dengan garis bawah halus. Nama Akbar Pratama di kiri, Get in touch dan Menu di kanan. Tanda lipatan oranye kecil mendampingi nama. Pada mobile, margin 16 px dan tinggi sekitar 56 px. Pindahkan CTA ke panel jika ruang sempit.

Menu terbuka dari bawah bilah. Ikon tiga garis menjadi silang dan label menjadi Close. Baris Home, About, Projects, Skills, Contact dipisahkan garis halus. Hover atau fokus mengubah teks menjadi orange-ink dan menampilkan panah. Menu mobile boleh mengisi tinggi layar yang tersedia dan bisa digulir. Escape, klik di luar, atau pemilihan tujuan menutup panel. Kembalikan fokus ke pemicu saat batal dan ke judul tujuan saat navigasi. Dari halaman detail, tautan menuju anchor Home yang sesuai.

### Hero

Pusatkan komposisi, sisakan ruang di sisi kanan atas untuk kartu bertali pada tahap 1D. Pastikan headline dominan dan kartu tidak memotong kalimat. Susunan teks mengikuti PRD §2.1.

| Urutan | Isi |
|---|---|
| Identitas | Fullstack Developer |
| Ketersediaan | Open to internships and junior developer roles |
| H1 | I build web apps for real workflows. |
| Aksi | **View projects** menuju `/#projects`, lalu **GitHub** menuju profil Akbar |

Untuk desktop, coba pecah baris setelah “web apps”. Pada mobile biarkan judul membungkus alami. Jadikan View projects tombol oranye utama dan GitHub tautan bergaris bawah. Nama, status, dan kedua aksi bisa digunakan ketika konten siap. Saat kartu tersedia, gunakan satu sumber teks status dan satu versi yang dibaca pembaca layar.

### Intro · `/#about`

Desktop memakai foto di kolom 2–5 dan teks di kolom 6–11. Sapaan “Hey, nice to meet you.” memakai tulisan tangan. Gunakan dua paragraf persis dari PRD §2.1. Di mobile tampilkan foto selebar sekitar 70% kontainer dengan teks di bawahnya. Pertahankan rasio potret dan periksa posisi wajah di semua ukuran. Polaroid About memakai rasio foto 0,81, selotip oranye transparan di tengah atas dan tulisan tangan “That’s me!” di bawah. Polaroid gantung dengan pin dan tali khusus untuk proyek. Tunda statistik sampai dikonfirmasi.

**Review 1A** — buka di 390 dan 1.200 px, uji keterbacaan, pemenggalan H1, posisi foto, menu, fokus, CTA dan jarak Hero ke Intro. Untuk preview awal, anchor proyek menuju ringkasan LaporWarga. Tampilkan hanya tujuan yang sudah berfungsi.

## 5. Proyek · Tahap 1B dan halaman 2–4

Judul “Selected projects” di tengah. Di desktop sediakan 7 kolom untuk screenshot dan 5 untuk teks. Gunakan urutan tetap untuk memudahkan pemindaian. Pin oranye dan benang 80–120 px menjadi detail visual pada bingkai. Area gambar dapat membuka studi kasus. Tombol demo dan repo memiliki sasaran terpisah. Gerak ayun interaktif diprioritaskan pada kartu ketersediaan agar klik proyek tetap mudah.

| Urutan dan rute | Hasil untuk kartu Home, draf Inggris | Urutan gambar dari `portfolio-source/src/assets/` |
|---|---|---|
| [LaporWarga](portfolio-source/src/assets/laporwarga/main.png) · `/projects/laporwarga` | Residents can report local issues and track their status. | `laporwarga/main.png`, `laporwarga/laporwarga.png`, `laporwarga/Laporwarga3.png` |
| [Lektura](portfolio-source/src/assets/lektura/main.png) · `/projects/lektura` | Students can ask questions and find answers in academic documents. | `lektura/main.png`, `lektura/chat.png`, `lektura/data.png` |
| [Timerly](portfolio-source/src/assets/TIMERly/MAIN.png) · `/projects/timerly` | Timerly helps students practice answering questions with a timer so they can manage their time per question during exams. | `TIMERly/MAIN.png`, `TIMERly/config.png`, `TIMERly/timer.png`, `TIMERly/result.png` |

**Kartu Home.** Nama → hasil → What I built → stack ringkas → Case study, Live demo dan GitHub jika tersedia. Isi What I built dengan satu atau dua tindakan Akbar setelah dikonfirmasi. Pada mobile letakkan gambar sesudah hasil. Kontribusi dan tautan selalu terbaca tanpa hover.

**Halaman detail.** Back to projects → nama, hasil dan kontribusi → demo dan kode → screenshot utama → masalah, keputusan teknis, bukti gambar → stack → kembali ke showcase terkait. Gunakan galeri vertikal dengan gambar utuh, keterangan singkat, dan pilihan memperbesar. Escape menutup gambar besar dan mengembalikan fokus. Simpan posisi scroll saat Back. Uji akses URL langsung, refresh dan tombol Back di setiap rute.

**Parallax.** Frame luar menjaga rasio dan memotong luapan. Lapisan dalam bergerak dari −4% ke +4% tinggi gambar dengan skala awal 1,10 dan scrub 0,4 detik. Pada mobile coba ±2% dan skala 1,05. Periksa tepi serta informasi UI yang terpotong. Jika kontrol penting terpotong, kecilkan gerak atau tampilkan gambar utuh. Galeri detail selalu menampilkan gambar utuh.

## 6. Skill Arena, surat dan footer · Tahap 1C

**My toolbox** · “Grab a skill and give it a toss.” Arena selebar kontainer, tinggi awal 480 px desktop dan 420 px mobile. Gunakan 18 label dari PRD §5 dalam HTML. Campur keping gelap bertulisan sheet, keping outline dengan teks ink dan beberapa keping oranye. Ukuran fisika mengikuti lebar teks setelah font siap. Sediakan tampilan daftar melalui tombol “Show list” dan jalan kembali lewat “Show playground”.

- Mulai sekali saat bagian atas arena mencapai 80% viewport. Matter.js memakai titik awal gravitasi Y 1,15, pantulan 0,5, gesekan 0,25 dan hambatan udara 0,012. Sesuaikan jika label bertumpuk terlalu tinggi.
- Seret keping dengan mouse atau sentuhan. Saat dilepas, momentum dan gravitasi mengambil alih. Sentuhan pada ruang kosong tetap mengizinkan scroll. Tangani pembatalan sentuhan, perubahan orientasi, dan posisi keping di luar batas.
- Jeda simulasi saat di luar viewport. Tampilkan daftar sebagai default untuk reduced motion. Semua nama tetap bisa diakses tanpa memainkan arena.

**Surat.** Susun lapisan dari belakang ke depan berupa badan amplop, flap, kertas, dan saku depan. Ketika scroll mencapai bagian ini, flap membuka pada progres 0–30%, kertas naik pada 25–75%, lalu sapaan dan tanda tangan terlihat penuh pada 75–100%. Gunakan scrub 0,7 detik dan gerak yang bisa dibalik saat scroll naik. Draf isi “I’m looking for an internship or a junior developer role. If you think I’d be a good fit for your team, I’d love to hear from you.” Copy menunggu review. Kontak tetap tersedia meski animasi belum selesai.

**Contact** · `/#contact`. Tampilkan Email me, LinkedIn, dan GitHub sebagai tautan teks. Gunakan sumber Contact.jsx. Letakkan nama besar Akbar Pratama di bawah tautan. Buat bentuk huruf dari titik oranye yang sedikit menjauh dari pointer lalu kembali. Sediakan teks HTML sebagai fallback. Lapisan titik dekoratif mengabaikan klik.

## 7. Burung origami Akbar · Tahap 1D

[Buka PNG asli](design-assets/bird-original.png) · satu frame menghadap kanan, RGBA transparan, 1.774 × 887 px.

![Burung origami Akbar dengan sayap oranye](design-assets/bird-original.png)

Pada ambang alpha 16/255, siluet berada di x 550–1258 dan y 270–588, sekitar 709 × 319 px. Saat build, buat turunan dengan margin transparan 6–8 px di sekeliling siluet. Simpan sumber asli. Gunakan lebar siluet sekitar 92 px di desktop dan 64 px di mobile. Acuan tabrakan makanan berada di ujung paruh, sekitar 99% lebar dan 22% tinggi dari kiri atas area siluet. Cerminkan titik ini saat burung menghadap kiri.

### Gerak yang bisa dibuat dengan satu frame

| Keadaan | Pemicu dan respons |
|---|---|
| Melayang | Gerakkan seluruh siluet naik turun ±3 px per 2,4 detik. Beri jeda hinggap agar burung tidak terus menarik perhatian. |
| Mendekati pointer | Setelah mouse bergerak, arahkan burung ke area sekitar pointer selama maksimal 3,5 detik. Pertahankan jarak sekitar 120–170 px. Miringkan badan mengikuti arah terbang sampai ±18°. Balik arah secara horizontal saat arah X stabil. |
| Makan | Klik atau tap ruang permainan menghasilkan satu serangga. Burung mendekat lewat lintasan melengkung, menukik singkat saat paruh menyentuh target, lalu kembali melayang. Tambah penghitung sekali per tangkapan. |
| Hinggap | Gunakan ruang kosong di tepi bingkai. Jika elemen berpindah atau keluar layar, lepaskan burung dari titik hinggap. |
| Menu, galeri dan transisi | Hentikan pengejaran. Saat transisi gunakan satu burung di atas sapuan dan sembunyikan burung bebas sementara. |
| Mobile dan aksesibilitas | Pada layar sentuh gunakan tap di arena makan. Berikan tombol “Feed the bird” untuk keyboard dan opsi jeda. Reduced motion menampilkan burung diam. |

Gunakan pembungkus terpisah untuk posisi, kemiringan, dan arah supaya transformasi tidak saling menimpa. Area permainan mengabaikan klik tautan, tombol, drag, seleksi teks, dan panel modal. Burung di hero tidak boleh menutupi headline, status, CTA, atau fokus keyboard.

**Kepakan lanjutan.** Satu PNG cukup untuk gerak seluruh burung. Untuk kepakan, siapkan badan lengkap tanpa sayap dan lapisan sayap transparan dengan pangkal sejajar garis lipatan. Alternatifnya buat dua pose tambahan untuk sayap mendatar dan turun dengan paruh, mata, dan badan tetap sejajar. Asli berfungsi sebagai pose atas. Coba urutan atas → tengah → bawah → tengah, sekitar 0,44 detik per siklus terbang santai. Aset tambahan belum dibuat. Panel pesan dan suara masih opsional.

### Kartu dan stiker

- Kartu ketersediaan bertali memakai pin, path SVG melengkung, dan label HTML. Coba panjang tali 220 px desktop dan 150 px mobile, 12 titik simulasi. Drag menggeser ujung tali. Lepas menghasilkan ayun balik teredam. Batasi lintasan agar kartu dapat diraih kembali.
- Tempatkan satu stiker pada tepi bingkai profil. Tap membuatnya meloncat pendek. Drag lebih dari 6 px membatalkan klik dan posisi akhir dibatasi bingkai. Berikan cara mengembalikan posisi. Hindari menutupi wajah.

## 8. Ritme animasi lintas halaman

| Peristiwa | Nilai awal untuk preview |
|---|---|
| Hover dan fokus | 140–180 ms. Ubah warna dan garis bawah. Fokus keyboard langsung terlihat. |
| Menu | Buka 320 ms, tutup 220 ms. Panel turun dari navbar dan baris masuk berselang 35 ms. |
| Teks Intro | Reveal per kelompok kata saat scroll dengan perpindahan maksimum 6 px. Pertahankan keterbacaan warna awal. Hero dan hasil proyek selalu terbaca. |
| Navigasi ke detail | Gelombang oranye naik dari bawah selama 0,88 detik. Kertas menyusul setelah 0,13 detik. Burung melintas sekitar 0,92 detik. Nama tujuan muncul setelah 0,7 detik dan lapisan terbuka saat halaman siap. |
| Loader awal | Usulan penutup tahap 5. Miniatur halaman dilipat dari kertas, burung melewati judul, lalu kertas tersingkap. Target sekitar 1 detik. Lewati jika menghambat akses ke Hero. Hindari persentase progres fiktif. |

Gunakan Lenis dan GSAP ScrollTrigger dalam satu loop untuk scroll desktop. Pertahankan native touch scroll. Saat berpindah rute, bersihkan pemicu lama dan pulihkan fokus. Tautan eksternal, email, anchor dalam halaman dan klik untuk tab baru memakai perilaku browser. Bila transisi gagal, lepaskan overlay dan lanjutkan navigasi. Hindari menjalankan loader dan transisi rute bersamaan.

## 9. Inventaris dan kesiapan

| Aset | Status dan tindakan |
|---|---|
| [Foto Akbar](<portfolio-source/src/assets/Group 14.png>) | Ada, 1.881 × 2.541 px. Buat turunan responsif saat build. |
| 10 screenshot | Ada. Urutan di §5. Tinjau data pribadi sebelum menayangkan gambar, pertahankan ejaan dan kapitalisasi path. |
| Burung | Salinan asli di `design-assets/bird-original.png`. Siapkan crop transparan saat build. Pose tambahan menunggu keputusan. |
| Grid, kartu, pin, stiker, serangga, surat, sapuan | Akan dibuat dengan CSS/SVG dan HTML. Gunakan elemen terpisah untuk bagian yang bergerak. |
| Font | Siapkan Geist, Geist Mono dan Architects Daughter beserta lisensinya saat build. |
| Konten | Konfirmasi kontribusi per proyek, status ketersediaan, statistik, dan isi surat. Tunda tombol CV sampai PDF tersedia. |
| Timerly | [Repo](https://github.com/akbarpratama-dev/Timerly) dan [alamat demo](https://timerly-chi.vercel.app/) ditemukan setelah PRD dibuat. Periksa kembali sebelum mengaktifkan tautan. |

## 10. Checklist persetujuan visual

Setiap tahap berhenti untuk review dan revisi sesuai rencana. Catat hasil di [rencana per halaman](RENCANA-PER-HALAMAN.md).

- [ ] **1A** — Review tampilan pertama, kedua ukuran layar, Hero → Intro, foto, font, kontras, menu dan fokus.
- [ ] **1B** — Hasil dan kontribusi mudah dipindai, gambar asli terbaca, parallax tidak menggeser layout.
- [ ] **1C** — Semua 18 skill tersedia, arena dapat digulir dari ruang kosong, surat dapat dibaca, semua tautan kontak bekerja.
- [ ] **1D** — Burung, kartu dan stiker merespons input yang sesuai. Uji tap dan drag secara terpisah. Periksa juga saat gerak dijeda.
- [ ] **2–4** — Setujui setiap studi kasus sebelum lanjut. Periksa galeri, CTA, sapuan, Back dan tautan langsung.
- [ ] **5** — Uji desktop 1.200 px, mobile 390 px, layar sempit 320 px dan keyboard. Target sentuh minimal 44 × 44 px. Fokus terlihat di semua permukaan. Reduced motion mematikan gerak dekoratif, loader, dan parallax. Tanpa JavaScript, profil, hasil, daftar skill dan kontak tetap terbaca.

## Tambahan Home
Foto tetap memakai selotip saat menempel. Drag atau klik membuka foto 3D dan keterangan tulisan tangan di belakang. Timeline mengikuti scroll, lima kemampuan menampilkan deskripsi singkat tanpa klik, lima langkah kerja memakai kertas catatan, dan kalender oranye memakai 365 hari dari GitHub. Token GITHUB_TOKEN opsional hanya pada server. Jika tidak tersedia, baca kalender kontribusi publik.

## Revisi interaksi 1D
Gunakan sayap SVG terpisah saat mengikuti pointer dan makan. Foto About tetap ditempel dan terbuka untuk dibalik. Stiker menetap saat dilepas. Surat tiga lipatan terbuka bertahap dan teksnya muncul berurutan. My Journey memakai satu kurva SVG untuk pesawat dan jejak putus-putus. How I Work disembunyikan sementara dari halaman dan menu. Di What I Can Do, sapuan oranye aksen #f97316 dari bawah berlangsung 500 ms dengan cubic-bezier(.65,0,.35,1). Teks dan garis label teknologi beralih ke putih selama 350 ms. Label teknologi memakai Geist Mono 12 px bobot 400, tinggi baris 18 px, padding 6 × 12 px dan radius 20 px. Latar krem beropasitas 60% saat diam dan 8% saat aktif. Panah memakai Geist 26 px bobot 400.
