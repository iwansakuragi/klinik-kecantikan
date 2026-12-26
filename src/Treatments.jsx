import { useEffect, useRef, useState } from "react";
import Isotope from "isotope-layout";
import { TREATMENTS, CONCERNS } from "./config";

export default function Treatments({ onPick }) {
  const [filter, setFilter] = useState("*");
  const [sort, setSort] = useState("original-order");
  const grid = useRef(null);
  const iso = useRef(null);

  useEffect(() => {
    iso.current = new Isotope(grid.current, {
      itemSelector: ".item",
      layoutMode: "fitRows",
      getSortData: { name: "[data-name]", min: "[data-min] parseInt" },
    });
    document.fonts?.ready.then(() => iso.current?.layout());
    return () => { iso.current.destroy(); iso.current = null; };
  }, []);

  useEffect(() => {
    iso.current.arrange({ filter, sortBy: sort });
  }, [filter, sort]);

  const filters = [["*", "Semua"], ...Object.entries(CONCERNS).map(([k, v]) => ["." + k, v])];

  return (
    <section id="layanan" className="container tw-py-16">
      <p className="tw-mb-1 tw-text-sm tw-font-bold tw-uppercase tw-tracking-widest tw-text-[#b84a72]">Layanan</p>
      <h2>Pilih perawatan Anda</h2>

      <div className="tw-mb-4 tw-flex tw-flex-wrap tw-items-center tw-gap-2">
        {filters.map(([key, label]) => (
          <button key={key} type="button" className="chip" aria-pressed={filter === key} onClick={() => setFilter(key)}>
            {label}
          </button>
        ))}
        <select className="form-select tw-w-auto md:tw-ml-auto" aria-label="Urutkan" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="original-order">Rekomendasi</option>
          <option value="name">Nama A–Z</option>
          <option value="min">Durasi tersingkat</option>
        </select>
      </div>

      <div ref={grid} className="row">
        {TREATMENTS.map((t) => (
          <div key={t.name} className={`item col-md-6 col-lg-4 p-2 ${t.cat}`} data-name={t.name} data-min={t.min}>
            <article className="tile tw-flex tw-flex-col">
              <span className="tw-self-start tw-rounded-full tw-bg-[#f6e1e7] tw-px-3 tw-py-1 tw-text-xs tw-font-bold tw-text-[#7b2250]">
                {CONCERNS[t.cat]}
              </span>
              <h3 className="h5 tw-mt-3">{t.name}</h3>
              <p>{t.note}</p>
              <div className="tw-mt-auto tw-flex tw-items-center tw-justify-between">
                <strong>{t.min} menit</strong>
                <button type="button" className="btn btn-outline-main btn-sm" onClick={() => onPick(t.name)}>Pilih jadwal</button>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}