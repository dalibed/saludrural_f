import { Link } from "react-router-dom";

export default function Header() {
  return (
    // 1) AGREGADO: clase "sticky" mantiene la navbar fija al hacer scroll
    <nav className="navbar navbar-expand-lg navbar-dark sticky">
      <div className="container">
        <Link className="navbar-brand fw-bold text-white" to="/">SaludRural</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item"><Link className="nav-link" to="/">Inicio</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/medicos">Médicos</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/pacientes">Pacientes</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/citas">Citas</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/usuarios">Usuarios</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/dashboard">Dashboard</Link></li>
            {/* 2) CAMBIO: antes era <a href="#contacto">, ahora <Link to="/#contacto"> para NO recargar la SPA */}
            <li className="nav-item"><Link className="nav-link" to="/#contacto">Contacto</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
