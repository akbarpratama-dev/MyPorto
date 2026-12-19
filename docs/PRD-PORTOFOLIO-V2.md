# PRD — Portofolio Akbar Pratama V2

Status: rancangan untuk ditinjau. Tahap ini menghasilkan PRD.

## 1. Tujuan

Membantu calon perekrut dan klien memahami siapa Akbar, keahlian yang ia gunakan, dan hasil proyeknya, lalu menghubunginya. Gunakan ritme editorial dan pola interaksi Heyyali sebagai acuan, dengan konten Akbar, aksen oranye, dan aset orisinal.

Alur utama: pahami profil → lihat hasil proyek → cek skill → buka GitHub, LinkedIn, atau email.

## 2. Struktur dan isi

| Bagian | Isi dan perilaku |
|---|---|
| Navbar | Nama Akbar Pratama, Menu, dan CTA kontak. Menu menampilkan Home, About, Projects, Skills, Contact. Di desktop navbar mengambang. Tautan Home dan bagian lain tetap bisa digunakan dengan keyboard. |
| Hero | Copy Inggris sesuai bagian 2.1. Nama, peran, ketersediaan, dan CTA terlihat sejak awal. `View projects` langsung menuju Selected Projects. `GitHub` membuka profil Akbar. Kartu ketersediaan bertali bersifat opsional. |
| Intro | **Tepat setelah Hero.** Foto potret asli dalam polaroid berselotip oranye dan copy About di bagian 2.1. Dua kolom di desktop dan bertumpuk di mobile. Statistik 5+ proyek dan 1+ tahun pengalaman mengikuti data sumber dan perlu dikonfirmasi sebelum publikasi. |
| Selected Projects | LaporWarga tampil pertama, lalu Lektura dan Timerly. Screenshot asli, hasil proyek, dan kontribusi pribadi dapat dipindai di Home. Parallax tetap bergerak di dalam bingkai gambar. |
| Detail proyek | Tampilkan hasil dan kontribusi di bagian atas, lalu konteks masalah, keputusan desain atau teknis, galeri, stack, dan tautan yang tersedia. Usulan rute: /projects/laporwarga, /projects/lektura, /projects/timerly. |
| Skill Arena | Keping berisi 18 skill asli. Keping jatuh, bertabrakan, dan bisa diambil atau dilempar kembali. Daftar skill tetap terbaca saat animasi dimatikan. |
| Surat | Catatan singkat menuju bagian kontak. Kertas bergerak mengikuti scroll, dengan isi tetap bisa dibaca tanpa efek gerak. Copy final belum tersedia. |
| Kontak dan footer | Email, GitHub, LinkedIn, dan informasi peluang kerja dari sumber. Burung origami menjadi interaksi tambahan. |

**Keputusan tetap:** adegan studio ilustratif ditiadakan. Urutan awal **Hero → Intro**. Parallax tetap dipakai pada **screenshot proyek**. Halaman Services, Blog, testimoni, dan FAQ dari referensi berada di luar lingkup awal.

### 2.1 Copy final Hero dan About

**Hero**

Fullstack Developer  
Open to internships and junior developer roles

**I build web apps for real workflows.**


**View projects** · **GitHub**

**About**

*Hey, nice to meet you.*

I’m Akbar, an Informatics student and web developer. I enjoy exploring new technologies and learning how other developers approach the same problem.

I’m looking for a role where I can contribute to a team, learn from code reviews, and get better at shipping software people use.

### 2.2 Layout proyek untuk perekrut

Setiap showcase di Home memuat screenshot asli, nama proyek, satu kalimat hasil, dan blok **What I built** berisi satu atau dua kontribusi pribadi yang sudah dikonfirmasi. Di desktop, gambar dan teks berdampingan. Di mobile, nama dan ringkasan hasil muncul sebelum gambar, lalu kontribusi dan tautan tepat di bawahnya. Stack menjadi label pendukung. Hasil dan kontribusi terlihat tanpa hover, klik detail, atau menunggu animasi.

| Proyek | Hasil yang bisa ditulis sekarang | Kontribusi yang perlu dikonfirmasi bersama Akbar |
|---|---|---|
| LaporWarga | Warga bisa mengirim laporan dan melacak statusnya. | Bagian alur pelaporan, pelacakan status, atau dashboard admin yang dikerjakan sendiri. |
| Lektura | Pengguna bisa bertanya dan mendapatkan jawaban berdasarkan dokumen akademik. | Bagian antarmuka chat, pengelolaan dokumen, atau integrasi alur RAG yang dikerjakan sendiri. |
| Timerly | Pengguna bisa mengatur sesi fokus dan melihat hasil sesi. | Bagian konfigurasi, timer, penyimpanan lokal, atau ringkasan sesi yang dikerjakan sendiri. |

Tabel kontribusi di atas adalah bahan konfirmasi, bukan copy siap tayang. Setelah dikonfirmasi, tulis kontribusi sebagai tindakan konkret orang pertama. Gunakan angka dampak hanya jika ada data pendukung. Jika demo tersedia, tampilkan **Live demo** bersama **Case study**. Tautan kode muncul jika repo proyek tersedia. Timerly bisa ditinjau lewat galeri dan studi kasus sambil menunggu tautan demo dan repo khusus.

## 3. Arah visual

- Geist untuk judul dan teks, Geist Mono untuk label, Architects Daughter untuk catatan tangan.
- Acuan desktop pada lebar 1.200 px: hero sekitar 149 px, judul bagian sekitar 77 px, menu 60 px, isi 16 px. Acuan mobile pada lebar 390 px: hero 58 px, judul bagian 40 px, menu 34 px, isi 16 px. Ukuran judul dibuat responsif dan disesuaikan agar nama tetap terbaca.
- Latar krem, teks gelap, aksen oranye pada CTA, penanda interaktif, dan transisi. Pilih nilai oranye setelah mengecek kontras. Sisakan ruang yang cukup agar gerak tidak menutupi isi utama.
- Desktop memakai showcase besar dan komposisi foto serta teks berdampingan. Mobile memakai satu kolom, tombol dengan area sentuh yang memadai, dan navigasi tanpa overflow horizontal.

## 4. Spesifikasi interaksi

| Interaksi | Perilaku yang dituju |
|---|---|
| Scroll | Lenis menghaluskan scroll dan menyelaraskan posisi dengan GSAP ScrollTrigger lewat satu loop animasi. Anchor tetap membawa pengunjung ke bagian yang tepat. |
| Loader | Adegan pembuka singkat dengan kertas dan burung. Konten dapat segera dipakai saat halaman siap. Detail ilustrasi dan durasi masih usulan. |
| Pindah halaman | Sapuan oranye saat membuka detail proyek atau kembali ke Home. Judul tujuan muncul pada sapuan. Akses URL langsung dan tombol Back tetap berfungsi. |
| Parallax | Bingkai membatasi area gambar. Screenshot sedikit bergeser vertikal atau berubah skala selama melewati viewport. Efek tidak mengubah ruang layout dan berkurang pada layar kecil. |
| Kartu bertali | Kartu mengikuti drag mouse atau sentuhan, berputar mengikuti arah tali, lalu mengayun kembali saat dilepas. Scroll vertikal tetap berfungsi di luar area drag. |
| Stiker | Klik atau tap memberi respons singkat. Stiker yang bisa digeser berhenti dekat titik lepas. Penempatan final setelah melihat hasil responsif. |
| Burung origami | Di desktop, burung mendekati area pointer tanpa menempel pada kursor. Klik atau tap pada area permainan bisa memberi makan. Kontrol situs tetap punya prioritas. Panel pesan dan suara merupakan pengembangan; audio dimulai setelah tindakan pengguna. |
| Skill Arena | Matter.js menjalankan gravitasi dan tabrakan. Ketika arena terlihat, keping jatuh dan bisa diseret dengan mouse atau touch. Sediakan alternatif daftar statis dan jeda simulasi saat arena di luar layar. |

Saat pengguna memilih reduced motion, tampilkan konten langsung, gunakan navigasi sederhana, dan kurangi atau matikan parallax, penerbangan burung, serta simulasi otomatis.

## 5. Inventaris konten

Sumber: repo `akbarpratama-dev/portofolio`, salinan lokal `portfolio-source/`, commit `cbc1984`.

| Konten | Sumber |
|---|---|
| Foto profil | `src/assets/Group 14.png` |
| Nama, bio, statistik, tautan sosial | `src/components/Hero.jsx`, `About.jsx`, `Contact.jsx` |
| Data proyek | `src/components/Projects.jsx` |
| LaporWarga | 3 screenshot di `src/assets/laporwarga/`. Platform laporan warga. Stack: PHP, MySQL, Docker, Apache, Cloudflare. |
| Lektura | 3 screenshot di `src/assets/lektura/`. Chatbot akademik berbasis RAG. Stack: React, n8n, RAG, Supabase, Fetch API. |
| Timerly | 4 screenshot di `src/assets/TIMERly/`. Aplikasi fokus. Stack: React, Tailwind CSS, Framer Motion, LocalStorage. |
| Daftar skill | `src/components/Skills.jsx`. HTML, CSS, JavaScript, PHP, Python, Java, React, Node.js, Laravel, Bootstrap, Tailwind, Docker, MySQL, Supabase, n8n, Figma, Photoshop, Illustrator. |

**Belum tersedia:** PDF CV, URL demo Timerly, dan URL repo khusus Timerly. Tautan hanya ditampilkan ketika tujuannya tersedia. Foto dan screenshot dioptimasi untuk web dengan file asli tetap tersimpan.

## 6. Stack dan pembagian komponen

Rencana: Next.js + TypeScript, Tailwind CSS dan CSS khusus, Lenis, GSAP + ScrollTrigger, Matter.js, dan Vercel. Simpan data profil, proyek, dan skill terpisah dari komponen. Pisahkan navbar, transisi, showcase, surat, kartu bertali, burung, dan Skill Arena agar bisa disetel satu per satu. Gunakan Frontend Design dan 21st.dev sebagai referensi desain dan komponen, bukan dependensi runtime.

## 7. Tahap pengerjaan

1. **Fondasi:** siapkan konten, font, warna, Hero → Intro, showcase, detail proyek, dan kontak.
2. **Gerak utama:** sambungkan Lenis dan GSAP, lalu buat parallax proyek, transisi halaman, dan surat.
3. **Interaksi:** tambahkan kartu bertali, Skill Arena, dan burung. Cek mouse dan sentuhan sebelum menambah variasi.
4. **Penyelesaian:** loader, koreksi ritme dan visual mobile, pemeriksaan aksesibilitas, tautan, dan ukuran aset.

## 8. Kriteria penerimaan

- Home menunjukkan Hero → Intro tanpa adegan studio di antaranya.
- Foto profil dan 10 screenshot proyek berasal dari repo pengguna. Deskripsi dan stack sesuai proyek.
- Ketiga detail proyek bisa dibuka dari kartu dan lewat URL langsung. Tautan yang tampil punya tujuan valid.
- Dari Hero, `View projects` langsung menuju showcase LaporWarga. Di Home dan bagian atas detail, perekrut bisa melihat hasil dan kontribusi terverifikasi tanpa membuka galeri, hover, atau menunggu animasi.
- Parallax pada screenshot terlihat saat scroll dan seluruh informasi proyek tetap dapat dibaca saat reduced motion aktif.
- Kartu bertali dan Skill Arena bisa dioperasikan dengan mouse dan sentuhan tanpa mengganggu scroll di luar komponen.
- Navbar, CTA, dan tautan kontak bisa dioperasikan dengan keyboard. Fokus terlihat. Animasi tambahan tidak menghalangi penggunaan.
- Pada viewport 390 px dan 1.200 px tidak ada overflow horizontal yang tidak disengaja. Font dan hierarki tetap jelas.

## 9. Keputusan tersisa

- Copy final surat dan nama domain publik.
- Konfirmasi kontribusi pribadi pada masing-masing proyek sebelum copy `What I built` dipublikasikan.
- Bentuk final burung dan loader.
- Apakah panel pesan dan suara burung masuk rilis pertama.
- PDF CV dan tautan Timerly ketika tersedia.

## Revisi Home setelah 1C
About mendapat foto bolak-balik dan empat stiker. Setelah Projects tampil My journey, What I can do, My toolbox, GitHub activity, lalu surat dan kontak. Nama kampus mengikuti panduan UII. GDGoC UII 2024 dan partisipasi kompetisi boleh tampil. Belum ada magang. Tambahkan foto kompetisi dan sertifikat Dicoding setelah diterima. Jangan menyatakan kemenangan atau sertifikasi yang belum dikonfirmasi.

## Data Journey terkonfirmasi
Dicoding JavaScript (21 Juli 2024, KEXL1V1LMXG2), GDGoC UII (2024), Dicoding Back-End (25 Januari 2026, 72ZDKG50LPYW), presentasi EduNomad sebagai peserta ENTEEF Hackathon (20 Mei 2026), lalu studi Informatika di UII. Tampilkan pratinjau halaman pertama ketiga sertifikat. Tidak ada klaim kemenangan.

What I Can Do menampilkan Frontend Development, Backend Development, UI/UX Design, Workflow Automation dan Game Development. Deskripsi serta tag teknologi selalu terlihat.
