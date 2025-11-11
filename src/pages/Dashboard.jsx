import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
    const [resumen, setResumen] = useState({
        usuarios: 3,
        pacientes: 5,
        medicos: 2,
        citas: 4,
    });

    useEffect(() => {
        // Reemplazar luego con fetch('/api/dashboard/')
    }, []);

    const rutas = {
        usuarios: "/usuarios",
        pacientes: "/pacientes",
        medicos: "/medicos",
        citas: "/citas"
    };

    return (
        <>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="text-success fw-bold">Dashboard</h2>
            </div>
            <div className="row g-4">
                {Object.entries(resumen).map(([k, v]) => (
                    <div key={k} className="col-6 col-md-3">
                        <Link to={rutas[k]} className="text-decoration-none">
                            <div className="card glass-card text-center border-0 shadow-soft p-4 rounded-4 hover-up">
                                <div className="opacity-75 mb-1 text-success text-capitalize">{k}</div>
                                <div className="display-6 fw-bold text-success">{v}</div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </>
    );
}
