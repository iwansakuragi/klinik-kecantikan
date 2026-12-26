// Ganti isi file ini untuk tiap klinik
export const WA = "6285179900630"; // nomor WhatsApp admin klinik
export const NAME = new URLSearchParams(location.search).get("klinik")?.slice(0, 40) || "Aurelle Aesthetic";
export const TREATMENTS = [
  { name: "Konsultasi kulit", cat: "wajah", min: 30, note: "Kenali kondisi kulit sebelum memilih perawatan." },
  { name: "Facial dasar", cat: "wajah", min: 60, note: "Membersihkan wajah dan komedo." },
  { name: "Perawatan jerawat", cat: "jerawat", min: 45, note: "Ditentukan setelah diperiksa." },
  { name: "Perawatan bekas jerawat", cat: "jerawat", min: 60, note: "Rencana bertahap sesuai kondisi kulit." },
  { name: "Perawatan cerah", cat: "kusam", min: 60, note: "Untuk kulit yang tampak kusam." },
  { name: "Body spa", cat: "tubuh", min: 90, note: "Relaksasi dan perawatan kulit tubuh." },
];
export const CONCERNS = { jerawat: "Jerawat", kusam: "Kulit kusam", wajah: "Perawatan rutin", tubuh: "Perawatan tubuh" };
