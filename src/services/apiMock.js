// Estos datos se reemplazarán luego por llamadas fetch/axios.
export const MedicosMock = [
    { id:1, nombre:"Dra. Laura Gómez", especialidad:"Medicina General", ciudad:"Pasto", rating:4.8 },
    { id:2, nombre:"Dr. Carlos Ruiz", especialidad:"Dermatología", ciudad:"Popayán", rating:4.6 },
    { id:3, nombre:"Dra. Sofía Pérez", especialidad:"Pediatría", ciudad:"Manizales", rating:4.9 },
    { id:4, nombre:"Dr. Andrés Díaz", especialidad:"Ginecología", ciudad:"Tunja", rating:4.7 },
];

export const UsuariosMock = [
    { id:1, nombre:"Laura Gómez", rol:"Paciente", correo:"laura@correo.com" },
    { id:2, nombre:"Carlos Ruiz", rol:"Medico", correo:"carlos@correo.com" },
];

export const CitasMock = [
    { id:101, paciente:"Laura Gómez", medico:"Dr. Carlos Ruiz", fecha:"2025-11-15", hora:"09:00", estado:"Pendiente" },
    { id:102, paciente:"Dra. Sofía Pérez", medico:"Dr. Andrés Díaz", fecha:"2025-11-16", hora:"10:30", estado:"Atendida" },
];
