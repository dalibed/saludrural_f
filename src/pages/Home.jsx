import { useState } from "react";
import { motion } from "framer-motion";
import Hero from "../components/Hero";
import CardDoctor from "../components/CardDoctor";
import { MedicosMock } from "../services/apiMock";

export default function Home() {
  const [form, setForm] = useState({ nombre: "", correo: "", mensaje: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Mensaje enviado por ${form.nombre}`);
    setForm({ nombre: "", correo: "", mensaje: "" });
  };

  return (
    <>
      <Hero />

      {/* === SERVICIOS === */}
      <section className="section section-services text-center">
        <motion.h2
          className="title text-success mb-2 title-underline"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Nuestros Servicios
        </motion.h2>
        <p className="text-muted mb-5">
          Conectamos pacientes y profesionales de la salud para ofrecer atención
          médica oportuna, eficiente y humana.
        </p>

        <div className="row g-4 container mx-auto">
          {[
            {
              icon: "🩺",
              title: "Consultas Médicas",
              text: "Atención general y especializada con médicos certificados.",
            },
            {
              icon: "📅",
              title: "Agendamiento en Línea",
              text: "Reserva, modifica o cancela tus citas desde tu dispositivo.",
            },
            {
              icon: "🏥",
              title: "Seguimiento de Pacientes",
              text: "Monitorea tu evolución y mantén comunicación constante.",
            },
          ].map((s, i) => (
            <motion.div
              key={i}
              className="col-md-4"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * i }}
            >
              <div className="card border-0 shadow-soft h-100 p-4 rounded-4 hover-up">
                <div className="display-4 mb-3">{s.icon}</div>
                <h5 className="text-success fw-semibold mb-2">{s.title}</h5>
                <p className="text-muted">{s.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* === PROFESIONALES === */}
      <section className="section section-pros text-center">
        <motion.h2
          className="title text-success mb-2 title-underline"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Profesionales Destacados
        </motion.h2>

        <div className="row g-4 container mx-auto">
          {MedicosMock.slice(0, 3).map((m, i) => (
            <motion.div
              key={m.id}
              className="col-md-4"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * i }}
            >
              <CardDoctor {...m} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* === CONTACTO === */}
      <section id="contacto" className="section section-light">
        <motion.h2
          className="title text-success text-center mb-4 title-underline"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Contáctanos
        </motion.h2>

        <form
          className="card border-0 shadow-soft p-4 mx-auto glass-card"
          style={{ maxWidth: 640 }}
          onSubmit={handleSubmit}
        >
          <div className="mb-3">
            <label className="form-label">Nombre</label>
            <input
              type="text"
              className="form-control"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Correo</label>
            <input
              type="email"
              className="form-control"
              value={form.correo}
              onChange={(e) => setForm({ ...form, correo: e.target.value })}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Mensaje</label>
            <textarea
              rows="4"
              className="form-control"
              value={form.mensaje}
              onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
              required
            ></textarea>
          </div>
          <button className="btn btn-success w-100 fw-semibold">
            Enviar mensaje
          </button>
        </form>
      </section>
    </>
  );
}
