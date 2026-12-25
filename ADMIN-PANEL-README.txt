MAKEUPUCCINO ADMIN PANEL - PROTOTYPE

Buka admin/login.html untuk masuk. Akun demo: superadmin / Makeupuccino2026!

Fitur prototype: login demo, Overview, CRUD Activities & Events, Our Stores, Community & Member, manajemen user, role dan permission dasar. Data disimpan di localStorage browser.

PENTING: Ini belum aman untuk production. Login, password, role, dan permission dikelola di sisi browser dan dapat dimanipulasi. Jangan unggah ke hosting publik atau gunakan password sungguhan. Untuk production perlu backend (misalnya Laravel), database, password hashing, session server-side, CSRF protection, validasi server, audit log, dan middleware authorization.


AKUN DEMO TAMBAHAN
Content Admin
Username: content-admin
Password: ContentAdmin2026!
Hak akses: Overview, Activities & Events, Our Stores, Community & Member. Menu Users & Roles disembunyikan dan akses langsung ditolak.

Catatan: autentikasi ini masih prototype frontend/localStorage dan tidak aman untuk deployment publik.


PENGATURAN HOME
- Buka Admin Panel > Pengaturan Home.
- Video hero adalah klip background preview 20 detik (akan mengulang dari awal).
- Link Google Drive digunakan untuk tombol Watch Aftermovie dan diputar penuh tanpa timer.
- Simpanan prototype menggunakan localStorage pada origin/browser yang sama.
- Pastikan video hero tersedia di path/URL yang dapat diakses dan Google Drive disetel Anyone with the link.
