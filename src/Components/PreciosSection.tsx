import { WavyDivider } from "./Icons";

export const Precios = () => {
  const extras = [
    { label: "Video, dedicatoria y envío personalizado", price: "$50.000" },
    {
      label: "Producción y arreglos",
      price: "desde $50.000",
    },
    {
      label: "Reel 1 minuto musical",
      price: "desde $80.000",
    },
  ];

  return (
    <section
      id="precios"
      style={{
        background: "var(--crema)",
        paddingTop: "70px",
      }}
    >
      <div className="max-w-4xl mx-auto px-6">
        <h2
          className="font-display text-4xl md:text-5xl text-center mb-4"
          style={{ color: "var(--negro)" }}
        >
          Precios
        </h2>
        <p
          className="font-handw text-2xl text-center mb-14"
          style={{ color: "var(--rojo)" }}
        >
          Como quieras, Te Las Canto
        </p>

        {/* Main price card */}
        <div
          className="wiggly note-lines p-10 text-center mb-8 relative overflow-hidden"
          style={{ background: "#fff", maxWidth: 520, margin: "0 auto 2rem" }}
        >
          <div
            className="blob-amarillo absolute"
            style={{
              width: 120,
              height: 120,
              right: -30,
              top: -30,
              opacity: 0.3,
            }}
          />
          <p
            className="font-handw text-xl mb-2"
            style={{ color: "var(--negro)" }}
          >
            Canción personalizada completa
          </p>
          <p
            className="font-display"
            style={{
              fontSize: "3.5rem",
              color: "var(--rojo)",
              lineHeight: 1.1,
            }}
          >
            $150.000
          </p>
          <p className="mt-3 text-sm" style={{ color: "#555" }}>
            Incluye los 4 pasos: reunión, letra, borrador y grabación
          </p>
          <div className="mt-8">
            <a href="#contacto">
              <button className="btn-main w-full" style={{ width: "100%" }}>
                ¡La quiero!
              </button>
            </a>
          </div>
        </div>

        {/* Extras */}
        <div
          className="max-w-520px mx-auto"
          style={{ maxWidth: 520, margin: "0 auto" }}
        >
          <p
            className="font-handw text-xl mb-4 text-center"
            style={{ color: "var(--negro)" }}
          >
            También puedes pedir:
          </p>
          <div className="flex flex-col gap-3">
            {extras.map((e, i) => (
              <div
                key={i}
                className="wiggly flex justify-between items-center px-6 py-4"
                style={{
                  background: i === 0 ? "var(--rojo)" : "var(--crema)",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Nunito', sans-serif",
                    fontWeight: 600,
                  }}
                >
                  {e.label}
                </span>
                <span
                  className="price-badge"
                  style={{ background: "var(--negro)", marginLeft: 12 }}
                >
                  {e.price}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <WavyDivider fill="var(--negro)" style={{ paddingTop: "70px" }} />
    </section>
  );
};
