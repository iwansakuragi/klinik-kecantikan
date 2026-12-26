import { useEffect, useState } from "react";

const initial = () => {
  try {
    const saved = localStorage.getItem("theme");
    if (saved) return saved;
  } catch {}
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export default function ThemeToggle() {
  const [theme, setTheme] = useState(initial);
  const light = theme === "light";

  useEffect(() => {
    document.documentElement.setAttribute("data-bs-theme", theme);
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);

  return (
    <button type="button" onClick={() => setTheme(light ? "dark" : "light")}
      aria-label={light ? "Aktifkan mode gelap" : "Aktifkan mode terang"}
      className="tw-h-11 tw-w-11 tw-shrink-0 tw-overflow-hidden tw-rounded-full tw-border-0 tw-bg-[#f6e1e7]">
      <svg viewBox="0 0 32 32" aria-hidden="true" className="tw-h-8 tw-w-8">
        <g style={{ transform: light ? "translateY(0)" : "translateY(9px)", transition: "transform .4s" }}>
          <path d="M12 17V8l8-5v14z" fill="#d6336c" />
        </g>
        <rect x="11" y="15" width="10" height="4" fill="#d9a441" />
        <rect x="10" y="19" width="12" height="11" rx="2" fill="#7b2250" />
      </svg>
    </button>
  );
}