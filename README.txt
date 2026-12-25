MAKEUPUCCINO WEBSITE — HTML PROTOTYPE (MOCKUP UPDATE)

CARA MENJALANKAN
1. Extract ZIP.
2. Buka folder hasil extract.
3. Double-click index.html atau jalankan: python3 -m http.server 8000
4. Buka http://localhost:8000

HALAMAN UTAMA SESUAI MOCKUP
- index.html — Home / landing page
- events.html — Activities & Events (filter kategori)
- stores.html — Our Stores
- community.html — Community & Member Hub
- collaborate.html — Collaborate & Partnership Inquiry

HALAMAN PENDUKUNG YANG TETAP TERSEDIA
- brands.html, beauty-classes.html, warehouse-sale.html
- articles.html, article-detail.html, gallery.html
- about-us.html, contact.html

MEMBER AREA DEMO
- Login: member@makeupuccino.com
- Password: member123
- member.html — Login / registrasi demo
- member-dashboard.html — Dashboard
- member-shopping.html — Riwayat belanja
- member-points.html — Poin & rewards
- member-profile.html — Profil
- Login memakai localStorage browser. Data member, transaksi, saldo poin, tier, dan rewards fiktif.

CATATAN
- Ini prototype frontend HTML/CSS/JS statis, belum terhubung ke Laravel, Filament, CRM, database, atau sistem membership produksi.
- Form partnership membuka aplikasi email (mailto), belum menyimpan ke server.
- Form pendaftaran dan data event merupakan contoh UI. Tanggal, harga, kuota, alamat, dan jam buka perlu dikonfirmasi.
- Link komunitas WhatsApp masih placeholder.
- Beberapa gambar memakai aset contoh dari ZIP dan dapat diganti dengan foto resmi.
- Untuk production: integrasikan CMS, backend authentication, API CRM/POS, validasi, keamanan, SEO, optimasi aset, dan kebijakan privasi.
- Alamat Majalaya sebelumnya tetap ada pada halaman About Us.

Homepage update: hero Makeupuccino, Beauty Community & Enthusiast; ticket CTA links to warehousesale.sisterpuccino.com; Watch Aftermovie opens YouTube video NDCurTbEx74.


DESIGN UPDATE
Public pages updated to match the supplied Makeupuccino page mockups: homepage, Events, Stores, Community & Member, and Collaborate. Image artwork is temporary local SVG dummy artwork. Existing navbar, member navigation/login/logout demo behavior, and Member Area pages are retained. Inquiry form and event/community links are frontend demo placeholders and need backend/real URLs before production.
