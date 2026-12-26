import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, A11y } from "swiper/modules";

const STEPS = [
  ["Konsultasi", "Ceritakan keluhan dan riwayat perawatan."],
  ["Rencana", "Dapatkan penjelasan pilihan, durasi, dan biaya."],
  ["Perawatan", "Tindakan sesuai rencana yang disetujui."],
  ["Tindak lanjut", "Panduan di rumah dan jadwal kontrol."],
];

export default function Journey() {
  return (
    <section id="alur" className="container tw-py-16">
      <h2>Alur kunjungan</h2>
      <Swiper modules={[Pagination, A11y]} pagination={{ clickable: true }} spaceBetween={16}
        slidesPerView={1.15} breakpoints={{ 768: { slidesPerView: 3 } }}>
        {STEPS.map(([title, text], i) => (
          <SwiperSlide key={title}>
            <div className="tile step">
              <span className="serif tw-text-4xl tw-text-[#b84a72]">0{i + 1}</span>
              <h3 className="h5 tw-mt-2">{title}</h3>
              <p>{text}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}