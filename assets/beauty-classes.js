/*
 * NOMOR WHATSAPP ADMIN (DUMMY)
 * Ganti nilai di bawah dengan nomor WhatsApp admin Makeupuccino.
 * Gunakan format internasional tanpa tanda +, spasi, atau strip.
 * Contoh: 6281234567890
 */
const BEAUTY_CLASS_ADMIN_WA = "6285155338916";

document.querySelectorAll("[data-select-class]").forEach((link) => {
  link.addEventListener("click", () => {
    const select = document.getElementById("bc-class");
    if (select) select.value = link.dataset.selectClass;
  });
});

const beautyClassForm = document.getElementById("beautyClassForm");
if (beautyClassForm) {
  beautyClassForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!beautyClassForm.reportValidity()) return;

    const data = new FormData(beautyClassForm);
    const message = [
      "Halo Admin Makeupuccino, saya ingin mendaftar Beauty Class.",
      "",
      "Nama: " + (data.get("name") || "-"),
      "Nomor WhatsApp: " + (data.get("phone") || "-"),
      "Email: " + (data.get("email") || "-"),
      "Program: " + (data.get("class") || "-"),
      "Jadwal yang diminati: " + (data.get("schedule") || "-"),
      "Jumlah peserta: " + (data.get("count") || "-"),
      "Catatan: " + (data.get("note") || "-"),
      "",
      "Mohon informasi jadwal, biaya, dan ketersediaan kelas. Terima kasih."
    ].join("\n");

    const target = "https://wa.me/" + BEAUTY_CLASS_ADMIN_WA + "?text=" + encodeURIComponent(message);
    window.open(target, "_blank", "noopener,noreferrer");
  });
}
