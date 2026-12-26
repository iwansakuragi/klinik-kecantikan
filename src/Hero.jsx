import { useState } from "react";
import { TREATMENTS, CONCERNS } from "./config";

export default function Hero({ onPick }) {
  const [concern, setConcern] = useState("jerawat");

  return (
    <header className="container tw-py-16">
      <section className="tw-mx-auto tw-max-w-2xl tw-rounded-[2rem] tw-bg-white/80 tw-p-6 tw-shadow-2xl tw-shadow-[#7b2250]/10">
        <h2 className="h4">Apa yang ingin Anda rawat?</h2>
        <div className="tw-my-3 tw-flex tw-flex-wrap tw-gap-2">
          {Object.entries(CONCERNS).map(([key, label]) => (
            <button key={key} type="button" className="chip" aria-pressed={concern === key} onClick={() => setConcern(key)}>
              {label}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {TREATMENTS.filter((t) => t.cat === concern).map((t) => (
            <div key={t.name} className="match">
              <span><strong>{t.name}</strong><br />{t.min} menit</span>
              <button type="button" className="btn btn-main btn-sm" onClick={() => onPick(t.name)}>Pilih</button>
            </div>
          ))}
        </div>
        <small>Saran awal, bukan diagnosis.</small>
      </section>
    </header>
  );
}