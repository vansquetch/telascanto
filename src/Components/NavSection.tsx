import logo from "../assets/logo.webp";

export const Nav = () => (
  <nav
    style={{
      background: "var(--negro)",
    }}
    className="sticky top-0 z-50 px-20 py-5 flex items-center justify-center sm:justify-between"
  >
    <img
      src={logo}
      alt="Te Las Canto"
      style={{ maxWidth: 200, width: "90%" }}
    />
    <div
      className="hidden md:flex items-center gap-6 font-semibold text-sm"
      style={{ fontFamily: "'Nunito', sans-serif" }}
    >
      <a
        href="#como"
        className="hover:underline"
        style={{ color: "var(--negro)" }}
      >
        ¿Cómo funciona?
      </a>
      <a
        href="#precios"
        className="hover:underline"
        style={{ color: "var(--negro)" }}
      >
        Precios
      </a>
      <a
        href="#escucha"
        className="hover:underline"
        style={{ color: "var(--negro)" }}
      >
        Escúchame
      </a>
      <a href="#contacto">
        <button
          className="btn-main"
          style={{ padding: "8px 22px", fontSize: "1rem" }}
        >
          ¡La quiero!
        </button>
      </a>
    </div>
  </nav>
);
