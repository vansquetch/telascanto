export const Marquee = () => {
  const items = [
    "♪ un nuevo amor",
    "♫ alguna celebración",
    "♪ Una tusa ni la HP",
    "♫ Nuevos comienzos",
    "♪ Ideas que rondan",
    "♪ un nuevo amor",
    "♫ alguna celebración",
    "♪ Una tusa ni la HP",
    "♫ Nuevos comienzos",
    "♪ Ideas que rondan",
    "♫ Algo que no sabes decir",
  ];
  return (
    <div
      style={{
        background: "var(--negro)",
        padding: "14px 0",
        overflow: "hidden",
      }}
    >
      <div className="marquee-track">
        {items.map((t, i) => (
          <span
            key={i}
            className="font-display text-xl mx-8 whitespace-nowrap"
            style={{
              color:
                i % 3 === 0
                  ? "var(--amarillo)"
                  : i % 3 === 1
                    ? "var(--menta)"
                    : "var(--rojo)",
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
};
