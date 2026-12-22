MAKEUPUCCINO WEBSITE — HTML PROTOTYPE

CARA MENJALANKAN
1. Extract ZIP.
2. Buka folder hasil extract.
3. Double-click index.html atau jalankan local server:
   python3 -m http.server 8000
4. Buka http://localhost:8000

HALAMAN
- index.html (Home)
- brands.html (Our Brands)
- stores.html (Our Stores)
- beauty-classes.html
- events.html
- warehouse-sale.html (campaign landing page)
- articles.html
- article-detail.html
- gallery.html
- about-us.html
- contact.html
- member.html

CATATAN PENTING
- Ini prototype frontend HTML/CSS/JS statis, belum terhubung ke Laravel, Filament, CRM, database, atau sistem membership.
- Form kontak dan pendaftaran hanya demo UI, belum mengirim data.
- Login Member Area belum aktif dan tidak menyimpan password.
- Data alamat toko dan daftar brand diambil dari mockup awal, perlu dikonfirmasi sebelum go-live.
- Beberapa gambar merupakan gambar contoh dari Unsplash; ganti dengan aset resmi Makeupuccino.
- Konten program kelas, artikel, dan event adalah contoh struktur konten, bukan pengumuman resmi.
- Untuk production, implementasikan CMS, backend auth, validasi, SEO, optimasi aset, dan kebijakan privasi.

MEMBER AREA DEMO
- Login: member@makeupuccino.com
- Password: member123
- Dashboard: member-dashboard.html
- Riwayat belanja: member-shopping.html
- Poin & rewards: member-points.html
- Profil: member-profile.html
- Login demo memakai localStorage browser; tombol logout menghapus status login demo.
- Penukaran poin demo hanya dicatat di browser yang sama.
- Data member, transaksi, saldo poin, tier, dan katalog reward seluruhnya fiktif.

Update lokasi toko:
- Makeupuccino Jatinangor telah diperbarui menjadi Makeupuccino Majalaya.
- Alamat: Ruko Permata, Jl. Tengah No.B1, Majalaya, Kec. Majalaya, Kabupaten Bandung, Jawa Barat 40392.

BEAUTY CLASS REGISTRATION
- Halaman: beauty-classes.html
- Program pilihan: PCA dan PFA.
- Form pendaftaran membuka WhatsApp dengan isi pesan otomatis.
- Nomor WhatsApp admin masih dummy: 6281234567890.
- Untuk mengganti nomor, edit konstanta BEAUTY_CLASS_ADMIN_WA di assets/beauty-classes.js.
- Gunakan format nomor internasional tanpa tanda +, spasi, atau strip.
- Form ini tidak menyimpan pendaftaran ke database dan tidak mengunci kuota; admin melakukan konfirmasi melalui WhatsApp.
