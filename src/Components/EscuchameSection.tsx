import { WavyDivider } from "./Icons";

export const Escuchame = () => (
  <section
    id="escucha"
    style={{
      background: "var(--rojo)",
      paddingTop: "70px",
      paddingBottom: "0",
    }}
  >
    <div className="max-w-3xl mx-auto px-6 text-center">
      <h2
        className="font-display text-4xl md:text-5xl mb-6"
        style={{ color: "#fff" }}
      >
        Escúchame y Te Las Canto
      </h2>
      <p
        className="text-lg mb-10 font-semibold"
        style={{ color: "rgba(255,255,255,.88)", lineHeight: 1.7 }}
      >
        Déjame tu correo o WhatsApp y periódicamente (semanal o quincenalmente)
        te envío una creación: una canción, experimentación o poema, con el
        texto que la acompaña para que sepas de dónde salió.
        <br />
        <br />
        <span
          className="font-handw text-2xl"
          style={{ color: "var(--amarillo)" }}
        >
          Es de entrada libre · En cada entrega puedes donar si quieres apoyar
          el proyecto.
        </span>
      </p>
    </div>
    <WavyDivider fill="var(--negro)" />
  </section>
);
