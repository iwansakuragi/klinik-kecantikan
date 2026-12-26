import { useEffect, useRef, useState } from "react";

const SCENES = [
  ["Perawatan yang tepat dimulai dari cerita Anda.", "Konsultasikan kebutuhan kulit sebelum memilih tindakan."],
  ["Waktunya dirawat.", "Perawatan dijalankan sesuai rencana yang Anda setujui."],
  ["Beri kulit waktu untuk mekar.", "Lanjutkan dengan perawatan di rumah dan kontrol berkala."],
  ["Giliran Anda.", "Pilih jadwal dan kirim lewat WhatsApp."],
];

export default function Story() {
  const [active, setActive] = useState(0);
  const steps = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number(e.target.dataset.i))),
      { rootMargin: "-50% 0px -49% 0px" }
    );
    steps.current.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="story container">
      <div className="story-visual" aria-hidden="true">
        <div className={`story-frame shape-${active}`}>
          {SCENES.map((_, i) => (
            <img key={i} alt="" src={`${import.meta.env.BASE_URL}story/${i + 1}.webp`} className={i === active ? "on" : ""} />
          ))}
        </div>
      </div>
      <div>
        {SCENES.map(([title, text], i) => (
          <div key={title} data-i={i} ref={(el) => (steps.current[i] = el)} className="story-step">
            {i === 0 ? <h1>{title}</h1> : <h2>{title}</h2>}
            <p className="lead">{text}</p>
            {i === 3 && <a className="btn btn-main btn-lg tw-self-start" href="#janji">Buat janji</a>}
          </div>
        ))}
      </div>
    </section>
  );
}