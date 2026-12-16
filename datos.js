// ─────────────────────────────────────────────────────────────
//  DATOS DEL CATÁLOGO — este es el único archivo que hay que editar.
//  · precio y km: solo números, sin puntos ni signos (87000000, 21800).
//  · Si un dato no se conoce, déjalo vacío ('') o bórralo: la página lo oculta.
//  · vendido: true lo muestra como vendido; oculto: true lo saca del catálogo.
// ─────────────────────────────────────────────────────────────
window.CATALOGO = {
  asesora: {
    ejemplo: true, // ← poner en false cuando los datos de contacto sean reales
    nombre: 'Nombre Apellido',
    cargo: 'Asesora comercial de vehículos usados multimarca',
    ciudad: '',
    telefono: '+57 300 000 0000',   // como se muestra en pantalla
    whatsapp: '573000000000',        // solo dígitos, con 57 adelante
    correo: '',
    instagram: '',                   // usuario sin @
    horario: '',
    direccion: '',
    foto: '',                        // ruta a su foto, p. ej. 'asesora.jpg'
  },

  vehiculos: [
    { id: 'NSM192', marca: 'Kia', modelo: 'Sonet Zenith', tipo: 'SUV', color: 'Blanco', anio: 2025, km: 21800, precio: 87000000, transmision: 'Automática', combustible: 'Gasolina', motor: '1.5', traccion: '4x2' },
    { id: 'GDK701', marca: 'Honda', modelo: 'HR-V', tipo: 'SUV', color: 'Rojo' },
    { id: 'PTS692', marca: 'Kia', modelo: 'Sportage', tipo: 'SUV', color: 'Gris' },
    { id: 'PTQ859', marca: 'Kia', modelo: '', tipo: 'SUV', color: 'Gris' },
    { id: 'NXT067', marca: 'Renault', modelo: 'Kardian', tipo: 'SUV', color: 'Gris' },
    { id: 'NXU351', marca: 'Toyota', modelo: 'Corolla Cross', tipo: 'SUV', color: 'Blanco' },
    { id: 'QRT220', marca: 'Volkswagen', modelo: 'Jetta', tipo: 'Sedán', color: 'Gris' },
    { id: 'NSM981', marca: 'Kia', modelo: 'Sportage', tipo: 'SUV', color: 'Gris' },
    { id: 'LSV945', marca: 'Kia', modelo: 'Sportage', tipo: 'SUV', color: 'Plata' },
    { id: 'FJO567', marca: 'Kia', modelo: 'Sportage', tipo: 'SUV', color: 'Blanco' },
    { id: 'NXS987', marca: 'Kia', modelo: 'Seltos', tipo: 'SUV', color: 'Gris' },
    { id: 'LLU766', marca: 'Kia', modelo: 'Seltos', tipo: 'SUV', color: 'Gris' },
    { id: 'LKW002', marca: 'Kia', modelo: 'Seltos', tipo: 'SUV', color: 'Gris' },
    { id: 'LSW175', marca: 'Kia', modelo: 'Seltos', tipo: 'SUV', color: 'Plata' },
    { id: 'LFK110', marca: 'Kia', modelo: 'Sonet', tipo: 'SUV', color: 'Blanco' },
    { id: 'NMP043', marca: 'Hyundai', modelo: 'Tucson', tipo: 'SUV', color: 'Plata' },
    { id: 'GYP245', marca: 'Volkswagen', modelo: 'T-Cross', tipo: 'SUV', color: 'Gris' },
    { id: 'GYQ554', marca: 'Chevrolet', modelo: 'Tracker', tipo: 'SUV', color: 'Plata' },
    { id: 'KQK922', marca: 'Kia', modelo: 'Stonic', tipo: 'SUV', color: 'Plata' },
    { id: 'IYY168', marca: 'Kia', modelo: 'Stonic', tipo: 'SUV', color: 'Blanco' },
    { id: 'NXU909', marca: 'Kia', modelo: 'K3', tipo: 'Sedán', color: 'Plata' },
    { id: 'NXS971', marca: 'Kia', modelo: 'K3 Cross', tipo: 'Hatchback', color: 'Gris' },
    { id: 'LKX127', marca: 'Mazda', modelo: 'Mazda 3', tipo: 'Hatchback', color: 'Rojo' },
    { id: 'NMR082', marca: 'Kia', modelo: 'Rio', tipo: 'Hatchback', color: 'Blanco' },
    { id: 'LSU273', marca: 'Kia', modelo: 'Soluto', tipo: 'Sedán', color: 'Azul' },
    { id: 'GJU241', marca: 'Nissan', modelo: 'Versa', tipo: 'Sedán', color: 'Rojo' },
    { id: 'GYN776', marca: 'Renault', modelo: 'Logan', tipo: 'Sedán', color: 'Gris' },
    { id: 'KNP696', marca: 'Renault', modelo: 'Sandero', tipo: 'Hatchback', color: 'Gris' },
    { id: 'PTR858', marca: 'Renault', modelo: 'Kwid', tipo: 'Hatchback', color: 'Plata' },
    { id: 'LLK294', marca: 'Volkswagen', modelo: 'Gol', tipo: 'Hatchback', color: 'Plata' },
    { id: 'IFX850', marca: 'Volkswagen', modelo: 'Gol', tipo: 'Hatchback', color: 'Blanco' },
    { id: 'KQP709', marca: 'Volkswagen', modelo: 'Voyage', tipo: 'Sedán', color: 'Gris' },
    { id: 'JZS207', marca: 'Chevrolet', modelo: 'Onix', tipo: 'Sedán', color: 'Gris' },
    { id: 'KQL297', marca: 'Kia', modelo: 'Picanto', tipo: 'Hatchback', color: 'Plata' },
    { id: 'LYU077', marca: 'Kia', modelo: 'Picanto', tipo: 'Hatchback', color: 'Rojo' },
  ],
};
