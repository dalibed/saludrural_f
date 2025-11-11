// src/components/CardDoctor.jsx
import { Link } from "react-router-dom";

export default function CardDoctor({ nombre, esp, ciudad, rating, foto }) {
    return (
    <div className="card border-0 shadow-soft h-100 text-center p-4 hover-up glass-card">
        <img
        src={foto || "/img/default-doctor.jpg"}
        alt={nombre}
        className="rounded-circle mx-auto mb-3"
        style={{ width: 100, height: 100, objectFit: "cover", border: "4px solid #fff" }}
        />
        <h5 className="fw-bold text-success mb-1">{nombre}</h5>
        <p className="text-muted mb-1">{esp}</p>
        <p className="small text-secondary">{ciudad}</p>

        <div className="d-flex justify-content-center align-items-center gap-2 mb-3">
        {/* Estrella SVG con color dorado (no requiere librerías) */}
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#f3b500" aria-label="rating">
            <path d="M12 .587l3.668 7.431L24 9.748l-6 5.847L19.335 24 12 19.897 4.665 24 6 15.595 0 9.748l8.332-1.73z"/>
        </svg>
        <span className="badge badge-soft"> {rating ? Number(rating).toFixed(1) : "4.8"} </span>
        </div>

        <Link className="btn btn-success btn-sm fw-semibold" to="/medicos">Ver perfil</Link>
    </div>
    );
}
