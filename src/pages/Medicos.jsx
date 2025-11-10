import { useEffect, useState } from "react";
import CardDoctor from "../components/CardDoctor";
import { MedicosMock } from "../services/apiMock";

export default function Medicos() {
    const [medicos, setMedicos] = useState([]);

    const fetchMedicos = () => {
        // Simulación de backend; reemplazar con fetch('/api/medicos/')
        setMedicos(MedicosMock);
    };

    useEffect(fetchMedicos, []);

    return (
        <section className="py-5 container text-center">
        <h2 className="text-success fw-bold mb-4">Nuestros Médicos</h2>
        <div className="row g-4">
            {medicos.map((m) => (
            <div key={m.id} className="col-md-4">
                <CardDoctor {...m} />
            </div>
            ))}
        </div>
        </section>
    );
}
