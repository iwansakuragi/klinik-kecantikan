import { WA, NAME, TREATMENTS } from "./config";

export default function Booking({ pick, onPick }) {
  const submit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const note = f.catatan ? ` Catatan: ${f.catatan}` : "";
    const text = `Halo ${NAME}, saya ${f.nama}. Ingin ${pick} pada ${f.tanggal}, ${f.waktu}.${note}`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <section id="janji" className="container tw-py-16">
      <div className="finder booking tw-mx-auto">
        <h2>Ajukan jadwal</h2>
        <form onSubmit={submit} className="row g-3">
          <label className="col-12">Nama
            <input className="form-control" name="nama" required autoComplete="name" />
          </label>
          <label className="col-12">Perawatan
            <select className="form-select" value={pick} onChange={(e) => onPick(e.target.value)}>
              {TREATMENTS.map((t) => <option key={t.name}>{t.name}</option>)}
            </select>
          </label>
          <label className="col-6">Tanggal
            <input className="form-control" type="date" name="tanggal" required />
          </label>
          <label className="col-6">Waktu
            <select className="form-select" name="waktu">
              <option>pagi</option><option>siang</option><option>sore</option>
            </select>
          </label>
          {pick.includes("jerawat") && (
            <label className="col-12">Sudah berapa lama berjerawat? (opsional)
              <input className="form-control" name="catatan" />
            </label>
          )}
          <div className="col-12">
            <button type="submit" className="btn btn-main w-100">Kirim lewat WhatsApp</button>
          </div>
          <small>Jadwal berlaku setelah dikonfirmasi admin.</small>
        </form>
      </div>
    </section>
  );
}