import { useState } from "react";

export const Contacto = () => {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    nombre: "",
    contacto: "",
    motivo: "",
    tipo: "cancion",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = () => {
    if (!form.contacto) return;
    setSent(true);
  };

  const inputStyle = {
    width: "100%",
    border: "3px solid var(--negro)",
    borderRadius: 16,
    padding: "12px 16px",
    fontFamily: "'Nunito', sans-serif",
    fontSize: "1rem",
    background: "#fff",
    marginBottom: 16,
  };

  return (
    <section
      id="contacto"
      style={{
        background: "var(--negro)",
        paddingTop: "70px",
        paddingBottom: "70px",
      }}
    >
      <div className="max-w-xl mx-auto px-6">
        <h2
          className="font-display text-4xl md:text-5xl text-center mb-3"
          style={{ color: "var(--crema)" }}
        >
          ¡La quiero!
        </h2>
        <p
          className="font-handw text-2xl text-center mb-10"
          style={{ color: "var(--amarillo)" }}
        >
          Cuéntame qué tienes en la cabeza
        </p>

        {sent ? (
          <div
            className="wiggly p-10 text-center"
            style={{ background: "var(--crema)" }}
          >
            <p
              className="font-display text-3xl mb-3"
              style={{ color: "var(--rojo)" }}
            >
              ¡Listo! 🎶
            </p>
            <p className="font-handw text-xl">
              Te escribo muy pronto. Gracias por confiarme algo tan especial.
            </p>
          </div>
        ) : (
          <div className="wiggly p-8" style={{ background: "var(--crema)" }}>
            <label className="font-semibold block mb-1">¿Cómo te llamas?</label>
            <input
              className="tlc-input"
              name="nombre"
              style={inputStyle}
              placeholder="Tu nombre"
              value={form.nombre}
              onChange={handleChange}
            />

            <label className="font-semibold block mb-1">
              Correo o WhatsApp
            </label>
            <input
              className="tlc-input"
              name="contacto"
              style={inputStyle}
              placeholder="Para que pueda escribirte"
              value={form.contacto}
              onChange={handleChange}
            />

            <label className="font-semibold block mb-1">¿Qué quieres?</label>
            <select
              className="tlc-input"
              name="tipo"
              style={{ ...inputStyle, cursor: "pointer" }}
              value={form.tipo}
              onChange={handleChange}
            >
              <option value="cancion">Una canción personalizada</option>
              <option value="suscripcion">Suscribirme y escucharte</option>
              <option value="ambos">Las dos cosas</option>
            </select>

            <label className="font-semibold block mb-1">
              Cuéntame (opcional)
            </label>
            <textarea
              className="tlc-input"
              name="motivo"
              style={{ ...inputStyle, minHeight: 100, resize: "vertical" }}
              placeholder="¿Para quién es? ¿Qué quieres expresar? No hay respuesta incorrecta."
              value={form.motivo}
              onChange={handleChange}
            />

            <button
              className="btn-main"
              style={{ width: "100%" }}
              onClick={handleSubmit}
            >
              Enviar 🎵
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
