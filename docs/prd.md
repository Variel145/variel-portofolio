# PRD: Portofolio Web Variel Marasi Sirait (Spider-Verse × One Piece Comic Edition)

## Pernyataan Masalah (Problem Statement)

Variel Marasi Sirait, mahasiswa semester 7 jurusan Sistem Informasi di Universitas Amikom Yogyakarta yang saat ini sedang magang sebagai Backend Developer di Disnaker Sleman, membutuhkan website portofolio pribadi untuk melamar di bidang **Data Science**, **Backend Engineering**, dan **Full Stack Developer**. Template portofolio standar memiliki dua kendala utama untuk profil ini:

1. Tiga jalur keahlian (*Data Science*, *Backend*, *Full Stack*) sering tercampur menjadi satu daftar umum, sehingga rekruter kesulitan menilai kedalaman spesialisasi secara cepat.
2. Pekerjaan *Backend* dan *Data Science*—seperti perancangan database, logika penilaian *self-assessment* minat karir, *automated testing*, dan pengamanan sistem di Disnaker Sleman—tidak memiliki tampilan UI yang mencolok dan sering berakhir sebagai poin teks yang kaku, sementara aturan privasi instansi melarang pembukaan kode sumber internal atau skema database asli.

Selain itu, Variel ingin portofolio ini memadukan tema komik Spider-Man dan One Piece tanpa mengorbankan keterbacaan, kecepatan akses, maupun kesan profesional di mata rekruter.

## Solusi (Solution)

Membangun website portofolio menggunakan Next.js, React, Tailwind CSS, dan Framer Motion dengan gaya **Comic-Book Mashup (Spider-Verse × Manga Panel One Piece)** bernada **Playful-Profesional**. Situs ini menggunakan positioning **Dual-Core** (*Data-Driven & Backend-Focused Full Stack Engineer*) yang dilengkapi filter kategori (`All`, `Data Science`, `Backend`, `Full Stack`) agar rekruter bisa langsung menyaring bukti proyek sesuai posisi yang dicari.

Untuk menampilkan pekerjaan teknis non-UI secara visual sekaligus menjaga privasi instansi, proyek di **Bounty Board** menggunakan diagram arsitektur komik yang telah disanitasi, badge pengujian/keamanan *Spider-Sense*, dan metrik terukur—masing-masing terhubung ke halaman studi kasus `/projects/[slug]`. Situs menggunakan Bahasa Inggris sebagai *default* dengan tombol *toggle* `EN / ID`, palet *Light Comic Paper* (`#FAF8F5` / `#111111`) disertai mode gelap **Spider-Noir** lewat *easter egg* Topi Jerami, serta tata letak *Vertical Comic Strip* 1 kolom di layar *mobile*.

## User Stories

1. Sebagai rekruter teknis, saya ingin melihat positioning utama Variel dan status magangnya di Disnaker Sleman di bagian paling atas halaman, agar saya langsung tahu peran apa yang ia incar.
2. Sebagai rekruter teknis, saya ingin melihat foto profil Variel dalam bingkai *Wanted Poster* komik dengan aksen *halftone*, agar portofolio terasa personal dan mudah diingat.
3. Sebagai *hiring manager*, saya ingin mengunduh CV Variel langsung dari bilah navigasi atas, agar saya bisa menyimpan profilnya tanpa harus mencari-cari tautan.
4. Sebagai HR atau pengulas lokal di Indonesia, saya ingin mengganti bahasa situs antara Inggris dan Indonesia dengan satu klik, agar saya bisa membaca seluruh isi dalam bahasa yang paling nyaman.
5. Sebagai pengunjung, saya ingin melihat indikator progres *scroll* berbentuk benang jaring di bawah navbar, agar saya tahu seberapa jauh saya membaca halaman komik ini.
6. Sebagai rekruter, saya ingin melompat langsung ke bagian *Story*, *Bounty Board*, *Arsenal*, atau *Contact* lewat navbar, agar saya bisa menuju bagian yang saya butuhkan dengan cepat.
7. Sebagai rekruter, saya ingin membaca riwayat magang Variel di Disnaker Sleman dan latar belakang kuliah Sistem Informasi semester 7 di Universitas Amikom Yogyakarta dalam format *timeline*, agar saya memahami perjalanan akademis dan pengalamannya.
8. Sebagai *backend lead*, saya ingin melihat detail tanggung jawab backend selama magang di Disnaker Sleman (perancangan database, logika *self-assessment*, *automated testing*, keamanan), agar saya bisa menilai kesiapan produksinya.
9. Sebagai rekruter Data Science, saya ingin memfilter *Bounty Board* dengan kategori `Data Science`, agar saya hanya melihat proyek *machine learning* dan analitik data.
10. Sebagai rekruter Backend, saya ingin memfilter *Bounty Board* dengan kategori `Backend`, agar saya bisa fokus pada arsitektur sistem, API, *testing*, dan keamanan.
11. Sebagai rekruter Full Stack, saya ingin memfilter *Bounty Board* dengan kategori `Full Stack`, agar saya bisa menilai kemampuan membangun aplikasi web dari ujung ke ujung.
12. Sebagai pengunjung, saya ingin melihat keempat proyek unggulan tersusun simetris dalam grid 2×2 saat filter `All` aktif, agar saya mendapat gambaran utuh tentang kemampuan Variel.
13. Sebagai pengulas teknis, saya ingin setiap kartu proyek di *Bounty Board* menampilkan nilai *Bounty*, badge kategori, diagram arsitektur mini, dan metrik utama, agar saya menangkap kompleksitas sistem dalam sekali lihat.
14. Sebagai pengulas teknis, saya ingin mengklik kartu proyek mana pun untuk membuka halaman `/projects/[slug]`, agar saya bisa membaca masalah, alur arsitektur, keputusan teknis, dan hasil terukurnya secara mendalam.
15. Sebagai *hiring manager*, saya ingin membagikan URL langsung ke satu studi kasus tertentu (misalnya proyek Disnaker Sleman) kepada tim saya, agar mereka bisa meninjau proyek tersebut secara spesifik.
16. Sebagai pihak internal Disnaker Sleman, saya ingin studi kasus proyek magang menggunakan diagram arsitektur yang disanitasi tanpa nama tabel asli, kredensial, atau tautan repo internal, agar data dan kode instansi tetap aman.
17. Sebagai pengulas teknis, saya ingin melihat daftar keahlian Variel terkelompok ke dalam `Data Science & ML`, `Backend & Security`, dan `Full Stack & Tools`, agar saya mudah mencocokkan *tech stack*.
18. Sebagai klien atau rekruter, saya ingin mengirim pesan lewat form kontak *Den Den Mushi* di bagian footer, agar saya bisa menghubungi Variel tanpa harus membuka aplikasi email terpisah.
19. Sebagai rekruter yang lebih suka memakai email sendiri, saya ingin tombol *Copy Email* satu klik di dekat form kontak, agar saya bisa menyalin alamat email Variel dengan cepat.
20. Sebagai rekruter, saya ingin tautan cepat ke GitHub dan LinkedIn Variel di footer, agar saya bisa memeriksa aktivitas kode dan profil profesionalnya.
21. Sebagai penggemar Spider-Man dan One Piece, saya ingin interaksi komik yang pas—efek kartu terangkat saat *hover*, pop teks *onomatopoeia* singkat (`THWIP!`, `DON!`, `SNAP!`), dan ikon Topi Jerami yang mengaktifkan mode gelap *Spider-Noir*—agar situs terasa hidup dan berkarakter.
22. Sebagai pengguna ponsel, saya ingin seluruh grid panel dan *timeline* tersusun rapi menjadi 1 kolom vertikal (*Vertical Comic Strip*) dengan diagram arsitektur yang bisa di-*scroll* horizontal jika lebar, agar tidak ada elemen yang terpotong di layar kecil.
23. Sebagai pengguna yang sensitif terhadap gerakan animasi, saya ingin animasi Framer Motion mematuhi pengaturan `prefers-reduced-motion`, agar pengalaman menjelajah tetap nyaman.
24. Sebagai rekruter yang menerima tautan portofolio di WhatsApp atau LinkedIn, saya ingin melihat kartu *preview* (Open Graph) bergaya komik dengan nama dan peran Variel, agar tautan terlihat kredibel sebelum diklik.

## Keputusan Implementasi (Implementation Decisions)

- **Kerangka Aplikasi & Routing**: Menggunakan Next.js App Router dengan dua tipe rute utama: halaman utama *single-page comic scroll* dan rute dinamis studi kasus berdasarkan *slug* proyek. Root layout dibungkus `MotionConfig` dari Framer Motion dengan `reducedMotion="user"`.
- **Modul Multi-Bahasa (i18n)**: Menyimpan kamus terstruktur bertipe kuat untuk bahasa Inggris (`en` sebagai *default*) dan Indonesia (`id`) yang mencakup seluruh teks UI, pengalaman, keahlian, dan studi kasus proyek. Pergantian bahasa memperbarui tampilan di sisi klien tanpa mereset posisi *scroll* atau filter proyek yang sedang aktif.
- **Sistem Tema & Visual**: Mendefinisikan token CSS untuk *Light Comic Paper* (latar `#FAF8F5`, panel `#FFFFFF`, tinta/border `#111111`, aksen Spider-Man `#E23636` / `#0057B8`, aksen One Piece `#F4B41A`) dan mode gelap *Spider-Noir* (latar `#0D0F14`, panel `#161A23`, tinta `#EAEAEA`). Gaya *Comic-Ink Neobrutalism* (border solid `2.5px`, bayangan keras `4px 4px 0px`) diterapkan lewat komponen pembungkus `ComicPanel` yang dapat dipakai ulang.
- **Tipografi**: Memuat font *display* komik (*Bangers* / *Space Grotesk*), font isi yang bersih (*Plus Jakarta Sans*), dan font teknis *monospace* (*JetBrains Mono*) melalui optimasi font Next.js.
- **Ornamen Komik & SVG Kustom**: Membuat seluruh pola *halftone*, garis progres *Web-Line*, ikon *easter egg* Topi Jerami, dan badge *onomatopoeia* sebagai SVG ringan buatan sendiri agar bebas masalah hak cipta dan tajam di semua resolusi.
- **Kontrak Data Proyek**: Setiap dari 4 proyek unggulan memiliki *slug*, kategori (`data-science` | `backend` | `full-stack`), label *Bounty*, penanda privasi (`internal-sanitized` vs `public`), ringkasan dwibahasa, badge metrik, node/alur diagram arsitektur komik, serta blok studi kasus terstruktur (Ringkasan, Masalah & Tujuan, Arsitektur, Keputusan Teknis, Pengujian & Keamanan, Hasil Terukur).
- **Filter Bounty Board**: Menyediakan filter kategori di sisi klien (`All`, `Data Science`, `Backend`, `Full Stack`) dengan jumlah item yang konsisten dan transisi tata letak yang halus.
- **Pengiriman Pesan Kontak**: Menghubungkan form kontak *Den Den Mushi* ke layanan form *serverless* (Formspree atau EmailJS) lengkap dengan validasi input, status *loading/success/error*, serta tombol *Quick-Copy Email* berbasis clipboard.
- **SEO & Open Graph**: Mengatur metadata Next.js dan gambar *preview* (OG Image) kustom bertema komik baik untuk halaman utama maupun rute `/projects/[slug]`.
- **Standar Copywriting**: Seluruh teks antarmuka ditulis mengikuti prinsip `humanizer`—kalimat langsung, klaim spesifik, metrik nyata, dan bebas dari klise atau pengisi gaya AI.

## Keputusan Pengujian (Testing Decisions)

Proyek ini dimulai dari nol (*greenfield*) tanpa *test suite* bawaan. Pengujian akan difokuskan pada **perilaku eksternal yang terlihat pengguna** pada *seam* tertinggi, bukan detail implementasi internal komponen atau CSS:

1. **Seam Filter & Navigasi Bounty Board**: Memastikan pemilihan tab `All`, `Data Science`, `Backend`, dan `Full Stack` menampilkan daftar proyek yang tepat, dan mengklik kartu proyek membuka `/projects/[slug]` dengan konten studi kasus yang sesuai (serta menampilkan halaman 404 untuk *slug* yang tidak ada).
2. **Seam Toggle Bahasa (`EN / ID`)**: Memastikan tombol ganti bahasa mengubah seluruh judul, menu, pengalaman, dan ringkasan proyek antara Inggris dan Indonesia tanpa merusak tata letak atau menghapus filter kategori yang aktif.
3. **Seam Easter Egg Spider-Noir**: Memastikan klik pada ikon Topi Jerami mengganti tema dokumen antara *Light Comic Paper* dan mode gelap *Spider-Noir*.
4. **Seam Form Kontak & Quick-Copy Email**: Memastikan validasi form (menolak field kosong atau format email salah), status umpan balik pengiriman (dengan me-*mock* endpoint Formspree/EmailJS saat pengujian), dan tombol *Copy Email* menyalin alamat email serta menampilkan konfirmasi.
5. **Pemeriksaan Responsivitas & Aksesibilitas**: Memastikan tidak ada *horizontal overflow* halaman di ukuran layar *mobile* (`375px`) maupun *desktop* (`1280px`), urutan fokus keyboard berjalan benar pada elemen interaktif, serta hierarki heading tetap rapi.

## Di Luar Cakupan (Out of Scope)

- CMS atau *admin dashboard* untuk mengedit konten portofolio (data proyek, pengalaman, dan keahlian dikelola langsung melalui modul data terstruktur di kode).
- Sistem akun pengguna, halaman login, atau hosting database *backend* khusus untuk situs portofolio ini.
- Simulasi eksekusi model *machine learning* secara *live* atau *sandbox* database asli untuk sistem Disnaker Sleman (digantikan oleh diagram arsitektur tersanitasi dan metrik terukur).
- Simulasi fisika berat atau kursor jaring laba-laba yang terus-menerus mengikuti gerakan mouse (tidak digunakan demi menjaga kenyamanan dan performa).
- Mesin blog atau penerbitan artikel di luar 4 studi kasus proyek terstruktur.

## Catatan Tambahan (Further Notes)

- **Identitas & Konteks Akademik**: Nama lengkap **Variel Marasi Sirait**, saat ini menempuh **Semester 7** jurusan **Sistem Informasi** di **Universitas Amikom Yogyakarta**, dan sedang menjalani magang di **Disnaker Sleman**.
- **Penggantian Placeholder**: 2 proyek Data Science dan 1 proyek Full Stack menggunakan *placeholder* terstruktur hingga Variel melengkapi judul, metrik, dan tautan repositori aslinya; proyek Backend Disnaker Sleman berpatokan pada tanggung jawab magang nyata dengan arsitektur yang disanitasi.
- **Catatan Issue Tracker**: Karena proyek ini belum memiliki repositori aktif atau *issue tracker* terkonfigurasi, PRD ini disimpan sebagai dokumen spesifikasi mandiri. Jika nanti kamu sudah membuat repositori dan ingin menyinkronkan spesifikasi ke *issue tracker*, jalankan `/setup-matt-pocock-skills`.
