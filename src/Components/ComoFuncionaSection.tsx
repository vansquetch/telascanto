import { WavyDivider } from "./Icons";

export const ComoFunciona = () => {
  const steps = [
    {
      n: "1",
      color: "var(--rojo)",
      title: "Nos encontramos",
      desc: "30-40 minutos de conversación virtual. Exploramos lo que quieres expresar: el amor, la celebración, la tristeza, el caos.",
    },
    {
      n: "2",
      color: "var(--menta)",
      title: "Escribo la letra",
      desc: "A mi estilo musical. Sin plantillas, sin IA, sin atajos. Todo a pulso, todo humano, todo a mano.",
    },
    {
      n: "3",
      color: "var(--menta)",
      title: "Te paso el borrador",
      desc: "Lo revisas antes de grabar. Ajustamos lo que necesites.",
    },
    {
      n: "4",
      color: "var(--rojo)",
      title: "Grabo la canción",
      desc: "2 a 3 minutos de canción con producción sencilla y sentimiento real.",
    },
  ];

  return (
    <section
      id="como"
      style={{
        background: "var(--negro)",
        paddingTop: "70px",
      }}
    >
      <div className="max-w-5xl mx-auto px-6">
        <h2
          className="font-display text-4xl md:text-5xl text-center mb-14"
          style={{ color: "var(--crema)" }}
        >
          ¿Cómo te las canto?
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {steps.map((s, i) => (
            <div
              key={i}
              className="wiggly p-7 flex gap-5 items-start"
              style={{
                background: "var(--crema)",
                animationDelay: `${i * 0.15}s`,
              }}
            >
              <div
                className="step-num"
                style={{
                  background: s.color,
                  borderColor: "var(--crema)",
                }}
              >
                {s.n}
              </div>
              <div>
                <h3
                  className="font-display text-2xl mb-2"
                  style={{ color: "var(--negro)" }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    lineHeight: 1.6,
                  }}
                >
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <WavyDivider fill="var(--crema)" style={{ paddingTop: "70px" }} />
    </section>
  );
};
