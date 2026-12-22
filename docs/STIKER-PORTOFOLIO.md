# Stiker interaktif portofolio Akbar

Draf untuk brainstorming sebelum aset dibuat. Gunakan tangkapan layar Heyyali sebagai referensi untuk potongan kertas, garis tebal, dan cara stiker menempel. Bentuk serta ilustrasinya dibuat khusus untuk portofolio ini.

## Arah visual

- Bentuk seperti stiker kertas die-cut, dengan garis ilustrasi gelap yang sedikit tidak rata dan pinggiran putih tebal mengikuti siluet.
- Gunakan isian warna datar, maksimal dua atau tiga warna utama per stiker. Tonjolkan bentuk supaya tiap stiker mudah dikenali saat kecil.
- Gunakan oranye portofolio `#FF890C`, krem `#FAF7F2`, kuning pucat `#FFE2B9`, dan tinta `#302820`. Sisakan aksen biru, hijau, merah, dan kuning untuk identitas GDGoC jika memakai logo resmi.
- Tambahkan sedikit tekstur cetak di dalam ilustrasi. Latar grid tetap berasal dari website. Bayangan ditempelkan lewat CSS agar bisa berubah saat stiker diangkat.
- Pilih pose yang mudah dibaca dalam ukuran kecil. Kemiringan akhir bisa diatur di website supaya beberapa stiker terlihat ditempel dengan sudut berbeda.

## Kandidat stiker

| Stiker | Ide gambar | Posisi awal yang diusulkan | Prioritas |
| --- | --- | --- | --- |
| Coding `</>` | Kartu editor kode kecil berwarna krem dengan tab oranye dan simbol gelap yang besar | About, dekat polaroid | Batch pertama |
| Buku | Buku catatan terbuka berisi beberapa garis pendek dengan penanda halaman oranye | My Journey, dekat 2018 atau PABW | Batch pertama |
| GDGoC | Bentuk badge bulat dengan logo resmi di tengah dan garis potong putih di luar badge | My Journey, dekat kartu GDGoC UII | Batch pertama |
| Globe | Bola dunia kecil dengan garis lintang dan satu orbit oranye | My Journey, dekat ENTEEF | Batch kedua |
| Piala | Piala kecil berwarna oranye dengan pegangan lebar dan satu kilau | My Journey, sebagai ornamen umum | Opsional |
| Bendera | Bendera finis kecil dengan pola kotak oranye dan krem | My Journey, di area kompetisi | Alternatif piala |
| Kopi | Mug krem bergagang bulat dengan gambar biji kopi pada bagian depan | About, menggantikan label Coffee | Opsional |
| Gamepad | Kontroler krem dengan tombol arah gelap dan dua tombol oranye | About, menggantikan label Gaming | Opsional |

Piala paling mudah dibaca sebagai lambang prestasi. Untuk kartu kompetisi, bendera finis lebih pas dengan cerita partisipasi. Jika piala dipilih, tempatkan jauh dari judul lomba. Untuk GDGoC, gunakan gambar logo yang kamu punya sebagai aset terpisah di atas badge supaya bentuk dan warnanya akurat.

## Prompt untuk akun generasi gambar

Lampirkan tangkapan layar Heyyali sebagai referensi material, lalu pakai prompt dasar ini dan tambahkan satu deskripsi aset di bagian akhir. Buat satu gambar per stiker. Mulai dari Coding untuk menyepakati gaya, lalu sertakan hasil yang disetujui sebagai referensi visual untuk aset berikutnya.

> Create one original die-cut paper sticker for Akbar’s personal developer portfolio. Use the attached image as a reference for the paper cut edge and bold illustrated appearance. Draw a simple, readable silhouette with slightly irregular dark brown ink outlines (#302820), flat warm cream (#FAF7F2) and orange (#FF890C), subtle printed texture inside the illustration, and one continuous thick white die-cut border. Center the whole sticker, leave 10% empty padding around it, use a square canvas and a transparent background. Render the sticker straight on. Exclude the desk, grid, external drop shadow, watermark, and extra objects. Keep details readable when displayed at 64 pixels.

Tambahkan salah satu deskripsi berikut.

| Aset | Tambahan prompt |
| --- | --- |
| Coding | “A small rounded code editor tile with a single orange header strip. Feature a large dark `</>` code symbol centered on the tile, with no other text.” |
| Buku | “An open cream notebook with two or three short ink strokes per page and a bright orange ribbon bookmark. Keep the pages mostly blank.” |
| GDGoC | “A round cream paper badge with a thin orange ring around its rim and a plain, clean center reserved for a logo that will be added separately.” |
| Globe | “A small tilted globe with simple longitude and latitude lines and one orange orbital arc. Use large shapes and minimal geographic detail.” |
| Piala | “A small orange trophy with wide rounded handles, a simple cream pedestal, and one small printed sparkle. Leave the pedestal blank.” |
| Bendera | “A short pole holding a waving orange-and-cream checkered flag. Use a bold silhouette and a simple checker pattern.” |
| Kopi | “A cream ceramic mug with a chunky rounded handle and an orange coffee-bean emblem. Use one small steam curl attached to the die-cut silhouette.” |
| Gamepad | “A cream handheld game controller with a dark directional pad and two chunky orange buttons. Use a balanced, compact shape with no wordmark.” |

Kalau simbol `</>` hasil generasi salah bentuk, buat bidang editornya kosong lalu tambahkan simbol sebagai teks atau vektor saat menyiapkan aset. Untuk file master, targetkan PNG transparan 1024 × 1024 px. Nama file bisa memakai `sticker-coding.png`, `sticker-book.png`, dan seterusnya. Cek hasil pada latar krem dan ukuran 64 px sebelum membuat semuanya. Saat integrasi, gunakan WebP transparan jika garis dan pinggiran tetap bersih.

## Usulan interaksi di website

- Saat mulai di-drag dengan mouse atau jari, stiker terangkat sedikit dan bayangannya melebar. Saat dilepas, stiker menempel di titik baru dengan sedikit gerak turun.
- Awali dengan area yang terbatas pada About dan My Journey. Jaga supaya stiker tetap di dalam layar dan tidak menutupi teks, tombol detail, atau jalur pesawat. Pada HP, swipe di luar stiker tetap menggulir halaman.
- Simpan posisi per perangkat setelah dilepas dan sediakan cara mengembalikan susunan awal. Untuk akses keyboard, sediakan cara menggeser stiker dengan tombol arah. Mode reduced motion memakai perpindahan langsung.
- Mulai dengan maksimal dua stiker yang terlihat sekaligus di layar HP. Target ukuran tampilan sekitar 52–72 px pada HP dan 64–100 px pada desktop. Tentukan ukuran akhir setelah melihat aset.

## Keputusan untuk batch pertama

1. **Gaya** — Oranye dominan dengan krem dan tinta gelap. Logo GDGoC tetap memakai warna resminya jika asetnya tersedia.
2. **Aset** — Coding, buku, dan badge GDGoC. Tambahkan globe setelah ukuran dan ketebalan garis ketiganya cocok.
3. **Area tempel** — Bebas dipindah di dalam section asal sebagai tahap pertama. Uji perpindahan antarsection setelah perilaku di HP terasa nyaman.
4. **Kompetisi** — Pilih piala sebagai ornamen umum atau bendera finis di dekat kartu kompetisi.

## Batch yang dipasang

Lima ilustrasi dibuat dengan ImageGen bawaan. Versi web disimpan sebagai WebP transparan 320 × 320 px di [public/stickers](../public/stickers). Badge GDGoC memakai interpretasi ilustrasi untuk stiker.

| Aset | Posisi awal |
| --- | --- |
| `coding.webp` | About, di atas sisi kiri polaroid |
| `book.webp` | My Journey, di seberang kartu 2018 |
| `gdgoc.webp` | My Journey, di seberang kartu GDGoC UII |
| `flag.webp` | My Journey, di seberang kartu GEMASTIK |
| `globe.webp` | My Journey, di seberang kartu ENTEEF |

Stiker bisa digeser dengan mouse, sentuhan, atau tombol arah. Shift + tombol arah menggeser lebih jauh. Posisi terakhir disimpan di browser. Area gerak mencakup panel About atau papan kartu My Journey sesuai asal stiker.

### Prompt ImageGen yang digunakan

> Make one small original matte paper die-cut sticker for an interactive portfolio on a cream grid. TRUE transparent background. Centered fully in frame square asset, bright white thick border follows silhouette closely, thick slightly irregular warm dark ink #302820, flat cream #FAF7F2 and predominantly vivid orange #FF890C, slight print texture only inside. Crisp bold recognizable icon for display at 64px, simple shape, close crop with 10% transparent padding around the shape. Flat front view, no scene, no external shadow, no border around canvas, no extra objects.

- **Coding** — “Subject: a slightly playful cream code editor tab shape with orange header strip, centered very large dark code glyph </> in legible monospace. No other text, do not add detached shapes.”
- **Buku** — “Subject: front-facing open cream notebook, simple ink lines on the pages and one vivid orange page ribbon. Bold compact shape. No text, no detached shapes.”
- **GDGoC** — “Subject: a cream community badge with an orange ring, a simple four-color developer chevron emblem in the center and exactly the legible short text GDGoC beneath. White die-cut edge outside the ring. Friendly and clean.”
- **Bendera finis** — “Subject: a small waving checkered finish flag on a short dark pole, ink outlines, checkerboard vivid orange #FF890C and cream #FAF7F2 with 3 columns and 3 rows, expressive simple silhouette. No text, no detached shapes.”

- **Globe** — “An original single die-cut paper sticker of a small tilted tabletop globe for a warm cream-and-orange developer portfolio. Simple three or four latitude/longitude lines, one orange orbital arc attached to the globe silhouette, recognizable bold globe, short stand. #FF890C orange, #FAF7F2 cream, dark bold slightly irregular #302820 ink outlines. Thick white die-cut border that hugs silhouette, subtle print grain inside, flat colors, playful clean readable at 55px. Square centered front view; artwork fills 78% of canvas, transparent background and padding, no text or external shadow.”
