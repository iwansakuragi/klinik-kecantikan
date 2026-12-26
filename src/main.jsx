import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "swiper/css";
import "swiper/css/pagination";
import "./style.css";
import "./tailwind.css";
import "./theme.css";
import Navbar from "./Navbar";
import Traveler, { Stage } from "./Traveler";
import Hero from "./Hero";
import Treatments from "./Treatments";
import Journey from "./Journey";
import Booking from "./Booking";
import { TREATMENTS } from "./config";
import CtaFooter from "./CtaFooter";

function App() {
  const [pick, setPick] = useState(TREATMENTS[0].name);
  const book = (name) => {
    setPick(name);
    document.getElementById("janji").scrollIntoView();
  };

  return (
    <>
      <Navbar />
        <Traveler />
        <main id="top">
          <Stage i={0}>
            <div className="container tw-pt-28">
              <h1>Kulit sehat dimulai dari perawatan yang tepat.</h1>
              <p className="lead">Konsultasi, pilih perawatan, lalu atur jadwal.</p>
            </div>
            <Hero onPick={book} />
          </Stage>
          <Stage i={1}><Treatments onPick={book} /></Stage>
          <Stage i={2}><Journey /></Stage>
          <Stage i={3}><Booking pick={pick} onPick={setPick} /></Stage>
        </main>
        <Stage i={4}><CtaFooter /></Stage>
    </>
  );
}

createRoot(document.getElementById("root")).render(<StrictMode><App /></StrictMode>);