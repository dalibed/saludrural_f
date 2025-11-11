// ✅ Importa correctamente la imagen local
import { Link } from "react-router-dom";
import heroImg from "@/assets/home.jpg";


export default function Hero() {
  return (
    // ✅ Aplica la imagen como fondo en línea con overlay verde
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(15,157,88,.55), rgba(15,157,88,.55)), url(${heroImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Contenido con z-index para quedar sobre el fondo */}
      <div className="hero-content text-center text-white">
        <h1 className="fw-bold display-5 mb-3 text-shadow">
          Atención médica donde la necesites 💚
        </h1>

        <p className="lead mb-4">
          Conecta con especialistas confiables desde tu comunidad.
          Recibe atención oportuna y cercana, estés donde estés.
        </p>

        {/* Botones principales */}
        <div className="d-flex justify-content-center gap-2 flex-wrap">
          <Link
            to="/medicos"
            className="btn btn-light btn-lg text-success fw-semibold btn-pulse"
          >
            Buscar médicos
          </Link>
          <Link
            to="/#contacto"
            className="btn btn-outline-light btn-lg fw-semibold"
          >
            Contáctanos
          </Link>
        </div>

        {/* Indicador scroll */}
        <div className="mt-5">
          <small className="opacity-75">Desplázate para saber más</small>
          <div style={{ fontSize: "1.5rem" }}>↓</div>
        </div>
      </div>
    </section>
  );
}
