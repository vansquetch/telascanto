export const Footer = () => (
  <footer
    style={{
      background: "var(--crema)",
      borderTop: "3px solid var(--negro)",
      padding: "30px 24px",
    }}
    className="text-center"
  >
    <p className="font-display text-2xl mb-1" style={{ color: "var(--rojo)" }}>
      Te Las Canto
    </p>
    <p className="font-handw text-lg" style={{ color: "var(--negro)" }}>
      Inteligencia Artesanal · Creando la canción a mano
    </p>
    <p className="text-sm mt-3" style={{ color: "#888" }}>
      © 2025 Te Las Canto
    </p>
  </footer>
);
