import { useEffect, useState } from "react";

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

    return (
    <div className="row g-4">
    {Object.entries(resumen).map(([k, v]) => (
        <div key={k} className="col-6 col-md-3">
        <div className="card glass-card text-center border-0 shadow-soft p-4 rounded-4 hover-up">
            <div className="opacity-75 mb-1 text-success text-capitalize">{k}</div>
            <div className="display-6 fw-bold text-success">{v}</div>
        </div>
        </div>
    ))}
    </div>
    );
}
