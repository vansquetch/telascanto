import { MusicNote, WavyDivider } from "./Icons";
import teayudo from "../assets/te-ayudo.png";
import rcrubio from "../assets/rc-rubio.webp";

export const Hero = () => (
  <section
    className="relative overflow-hidden pt-5"
    style={{
      background: "var(--rojo)",
      paddingBottom: "0",
    }}
  >
    {/* Floating blobs */}

    {/* Floating notes */}
    {[
      { left: "12%", bottom: "18%", delay: "0s", color: "var(--crema)" },
      { left: "22%", bottom: "40%", delay: "1.2s", color: "var(--menta)" },
      { left: "80%", bottom: "30%", delay: ".6s", color: "var(--amarillo)" },
      { left: "70%", bottom: "55%", delay: "2s", color: "var(--negro)" },
    ].map((n, i) => (
      <MusicNote
        key={i}
        color={n.color}
        style={{
          position: "absolute",
          left: n.left,
          bottom: n.bottom,
          animation: `float-up 3.5s ease-in ${n.delay} infinite`,
        }}
      />
    ))}

    <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
      {/* Logo */}
      <div className="reveal mb-6 flex flex-col sm:flex-row justify-center items-center max-w-full">
        <img
          src={rcrubio}
          alt="Te Las Canto"
          style={{ maxWidth: 300, width: "90%" }}
        />
        <div className="">
          <img
            src={teayudo}
            alt="Te Las Canto"
            style={{ maxWidth: 300, width: "90%", marginBottom: 10 }}
          />
          <a href="#contacto">
            <button className="btn-main">Quiero mi canción 🎶</button>
          </a>
        </div>
      </div>
    </div>

    <WavyDivider fill="var(--negro)" />
  </section>
);
