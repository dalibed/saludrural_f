import { useEffect, useState } from "react";
import TableList from "../components/TableList";

export default function Citas() {
    const [citas, setCitas] = useState([]);

    const fetchCitas = () => {
        setCitas([
        { id: 1, fecha: "2025-11-10", paciente: "Laura Gómez", medico: "Dr. Ruiz", estado: "Pendiente" },
        { id: 2, fecha: "2025-11-12", paciente: "Carlos Ruiz", medico: "Dra. Pérez", estado: "Completada" },
        ]);
    };

    useEffect(fetchCitas, []);

    const columns = ["id", "fecha", "paciente", "medico", "estado"];
    const rows = citas.map(c => ({
    ...c,
    estado: c.estado === "Pendiente"
        ? <span className="badge badge-warning-soft">Pendiente</span>
        : <span className="badge badge-success-soft">Completada</span>
    }));

    return (
        <section className="container py-5">
        <h2 className="text-success fw-bold mb-4">Citas Médicas</h2>
        <TableList columns={columns} data={citas} />
        </section>
    );
}
