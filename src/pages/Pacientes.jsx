import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import TableList from "../components/TableList";

export default function Pacientes() {
    const [pacientes, setPacientes] = useState([]);

    const fetchPacientes = () => {
        // Simulación de backend; reemplazar con fetch('/api/pacientes/')
        setPacientes([
        { id: 1, nombre: "Laura Gómez", documento: "1012345678", correo: "laura@mail.com", telefono: "3000000001" },
        { id: 2, nombre: "Carlos Ruiz", documento: "1023456789", correo: "carlos@mail.com", telefono: "3000000002" },
        ]);
    };

    useEffect(fetchPacientes, []);

const columns = ["id", "nombre", "documento", "correo", "telefono", "acciones"];
const data = pacientes.map(p => ({
  ...p,
  acciones: <Link to={`/pacientes/${p.id}/historial`} className="btn btn-sm btn-success">Ver historial</Link>
}));

return (
  <section className="container py-5">
    <h2 className="text-success fw-bold mb-3">Pacientes Registrados</h2>
    <TableList columns={columns} data={data} />
  </section>
);
}
