import { WA, NAME } from "./config";

export default function CtaFooter() {
  const chat = `https://wa.me/${WA}?text=${encodeURIComponent(`Halo ${NAME}, saya ingin konsultasi.`)}`;

  return (
    <>
      <section className="container tw-py-12">
        <div className="tw-rounded-[2rem] tw-bg-gradient-to-br tw-from-[#7b2250] tw-to-[#b84a72] tw-px-6 tw-py-12 tw-text-center tw-text-white">
          <h2>Masih bingung pilih perawatan?</h2>
          <p>Ceritakan kebutuhan kulit Anda, admin bantu arahkan jadwal konsultasi.</p>
          <a className="btn btn-light btn-lg tw-rounded-full" href={chat} target="_blank" rel="noopener noreferrer">
            Chat via WhatsApp
          </a>
        </div>
      </section>

      <footer className="container tw-py-10">
        <div className="row g-4">
          <div className="col-md-5">
            <h3 className="h5 serif">{NAME}</h3>
            <p>Konsultasi dan perawatan kulit dengan rencana yang jelas.</p>
          </div>
          <div className="col-6 col-md-3">
            <h3 className="h6">Menu</h3>
            <a className="d-block" href="#layanan">Perawatan</a>
            <a className="d-block" href="#alur">Alur kunjungan</a>
            <a className="d-block" href="#janji">Jadwal</a>
          </div>
          <div className="col-6 col-md-4">
            <h3 className="h6">Kunjungi kami</h3>
            <p>[Alamat klinik]<br />[Hari dan jam buka]</p>
          </div>
        </div>
        <hr />
        <small>Website contoh. Data layanan bukan data klinik sebenarnya.</small>
        <small className="d-block">Dibuat oleh <a href="https://mizzapp.com">MizzApp</a></small>
      </footer>
    </>
  );
}