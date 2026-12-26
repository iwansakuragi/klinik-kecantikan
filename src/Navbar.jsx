import { useEffect, useState } from "react";
import { NAME } from "./config";
import ThemeToggle from "./ThemeToggle";

const LINKS = [["layanan", "Perawatan"], ["alur", "Alur kunjungan"], ["janji", "Jadwal"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState({ y: 0, pct: 0, active: "" });
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const active = LINKS.filter(([id]) => document.getElementById(id)?.getBoundingClientRect().top < 160).pop()?.[0] || "";
      setScroll({ y: scrollY, pct: max > 0 ? (scrollY / max) * 100 : 0, active });
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const solid = scroll.y > 24 || open;
  const link = (id) => `tw-rounded-full tw-px-4 tw-py-2 tw-text-sm tw-font-semibold tw-no-underline tw-transition ${scroll.active === id ? "tw-bg-[#f6e1e7] tw-text-[#7b2250]" : "tw-text-[#2b1622] hover:tw-bg-[#f6e1e7]/60"}`;

  return (
    <nav aria-label="Utama" className="tw-fixed tw-inset-x-0 tw-top-0 tw-z-50 tw-px-3 tw-pt-3">
      <div className={`tw-relative tw-mx-auto tw-max-w-6xl tw-overflow-hidden tw-rounded-3xl tw-border tw-border-solid tw-backdrop-blur-xl tw-transition-all tw-duration-300 ${solid ? "tw-border-white/60 tw-bg-white/80 tw-shadow-xl tw-shadow-[#7b2250]/10" : "tw-border-transparent tw-bg-white/40"}`}>
        <div className={`tw-flex tw-items-center tw-justify-between tw-px-4 tw-transition-all ${solid ? "tw-py-2" : "tw-py-3"}`}>
          <a href="#top" className="serif tw-flex tw-min-w-0 tw-items-center tw-gap-2 tw-text-lg tw-text-[#2b1622] tw-no-underline">
            <span aria-hidden="true" className="tw-grid tw-h-9 tw-w-9 tw-shrink-0 tw-place-items-center tw-rounded-full tw-bg-gradient-to-br tw-from-[#7b2250] tw-to-[#e58c8a] tw-text-white">{NAME[0]}</span>
            <span className="tw-truncate">{NAME}</span>
          </a>
          <div className="tw-hidden tw-gap-1 md:tw-flex">{LINKS.map(([id, t]) => <a key={id} href={`#${id}`} className={link(id)}>{t}</a>)}</div>
          <ThemeToggle />
          <a href="#janji" className="tw-hidden tw-rounded-full tw-bg-gradient-to-r tw-from-[#7b2250] tw-to-[#b84a72] tw-px-5 tw-py-2.5 tw-text-sm tw-font-bold tw-text-white tw-no-underline tw-transition hover:-tw-translate-y-0.5 hover:tw-shadow-lg md:tw-block">Buat janji</a>
          <button type="button" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}
            className="tw-h-11 tw-w-11 tw-shrink-0 tw-rounded-full tw-border-0 tw-bg-[#f6e1e7] tw-text-xl tw-text-[#7b2250] md:tw-hidden">{open ? "✕" : "☰"}</button>
        </div>
        {open && <div id="menu" className="tw-grid tw-gap-1 tw-px-3 tw-pb-3 md:tw-hidden">{LINKS.map(([id, t]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={link(id)}>{t}</a>)}</div>}
        <div aria-hidden="true" className="tw-absolute tw-bottom-0 tw-left-0 tw-h-0.5 tw-bg-gradient-to-r tw-from-[#7b2250] tw-to-[#e58c8a]" style={{ width: `${scroll.pct}%` }} />
      </div>
    </nav>
  );
}
