import { useState, useEffect } from "react";
import TableList from "../components/TableList";
import ModalForm from "../components/ModalForm";
import { Toast } from "bootstrap";


export default function Usuarios() {
    const [usuarios, setUsuarios] = useState([]);
    const [nuevo, setNuevo] = useState({ nombre: "", rol: "Paciente", correo: "" });

    const fetchUsuarios = () => {
        setUsuarios([
        { id: 1, nombre: "Admin", rol: "Administrador", correo: "admin@correo.com" },
        { id: 2, nombre: "Dr. Ruiz", rol: "Médico", correo: "ruiz@correo.com" },
        ]);
    };

    useEffect(fetchUsuarios, []);

    const addUsuario = (e) => {
    e.preventDefault();
    setUsuarios([...usuarios, { id: usuarios.length + 1, ...nuevo }]);
    setNuevo({ nombre: "", rol: "Paciente", correo: "" });

    const t = new Toast(document.getElementById("toastOK"));
    t.show();
    };

    return (
        <>
        <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="text-success fw-bold">Usuarios</h2>
            <button className="btn btn-success" data-bs-toggle="modal" data-bs-target="#mdlNuevo">
            + Nuevo
            </button>
        </div>

        <TableList columns={["id", "nombre", "rol", "correo"]} data={usuarios} />

        <ModalForm id="mdlNuevo" title="Nuevo Usuario" onSubmit={addUsuario}>
            <div className="mb-3">
            <label className="form-label">Nombre</label>
            <input
                className="form-control"
                value={nuevo.nombre}
                onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
            />
            </div>
            <div className="mb-3">
            <label className="form-label">Rol</label>
            <select
                className="form-select"
                value={nuevo.rol}
                onChange={(e) => setNuevo({ ...nuevo, rol: e.target.value })}
            >
                <option>Paciente</option>
                <option>Médico</option>
                <option>Administrador</option>
            </select>
            </div>
            <div className="mb-3">
            <label className="form-label">Correo</label>
            <input
                type="email"
                className="form-control"
                value={nuevo.correo}
                onChange={(e) => setNuevo({ ...nuevo, correo: e.target.value })}
            />
            </div>

        </ModalForm>
            {/* TOAST de éxito */}
        <div className="position-fixed bottom-0 end-0 p-3" style={{ zIndex: 1080 }}>
            <div id="toastOK" className="toast align-items-center text-bg-success border-0" role="alert" aria-live="assertive" aria-atomic="true">
                <div className="d-flex">
                    <div className="toast-body">Usuario creado correctamente</div>
                    <button type="button" className="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
    </div>
    </div>
        </>
    );
}
