// ─────────────────────────────────────────────────────────────
//  DATOS DEL CATÁLOGO — este es el único archivo que hay que editar.
//  · precio y km: solo números, sin puntos ni signos (87000000, 21800).
//  · Si un dato no se conoce, déjalo vacío ('') o bórralo: la página lo oculta.
//  · vendido: true lo muestra como vendido; oculto: true lo saca del catálogo.
// ─────────────────────────────────────────────────────────────
window.CATALOGO = {
  asesora: {
    ejemplo: false, // ← true muestra un aviso de "datos de ejemplo"
    nombre: 'Lina Marcela Escobar Martínez',
    cargo: 'Asesora comercial · Usados Almotores',
    ciudad: 'Cali',
    telefono: '310 259 8509',        // como se muestra en pantalla
    whatsapp: '573102598509',        // solo dígitos, con 57 adelante
    correo: 'lmescobarm@icloud.com',
    instagram: '',                   // usuario sin @
    horario: '',
    direccion: 'Av. Cañasgordas #127, barrio Pance, Cali, Valle del Cauca',
    foto: 'asesora.webp?v=2',          // foto de perfil (cuadrada)
  },

  // Vehículo que aparece en grande al inicio (su referencia) y cuál de sus fotos usar (1 = la primera).
  destacado: 'PTS692',
  destacadoFoto: 1,

  // Opiniones REALES de clientes (con su permiso). Mientras esté vacío, la página
  // muestra una invitación para que los clientes dejen su opinión por WhatsApp.
  // Formato: { nombre: 'Carolina R.', carro: 'Kia Sonet 2025', fecha: 'Dic 2026', texto: '...', foto: 'entregas/carolina.jpg' }
  testimonios: [],

  vehiculos: [
    { id: 'NSM192', marca: 'Kia', modelo: 'Sonet Zenith', tipo: 'SUV', color: 'Blanco', anio: 2025, km: 21800, precio: 87000000, transmision: 'Automática', combustible: 'Gasolina', motor: '1.5', traccion: '4x2' },
    { id: 'GDK701', marca: 'Honda', modelo: 'HR-V', tipo: 'SUV', color: 'Rojo' },
    { id: 'PTS692', marca: 'Kia', modelo: 'Sportage Híbrida', tipo: 'SUV', color: 'Gris', combustible: 'Híbrido' },
    { id: 'PTQ859', marca: 'Kia', modelo: 'EV5 Wind', tipo: 'SUV', color: 'Gris', anio: 2025, km: 80, transmision: 'Automática', combustible: 'Eléctrico' },
    { id: 'NXT067', marca: 'Renault', modelo: 'Kardian', tipo: 'SUV', color: 'Gris' },
    { id: 'NXU351', marca: 'Toyota', modelo: 'Corolla Cross', tipo: 'SUV', color: 'Blanco' },
    { id: 'QRT220', marca: 'Volkswagen', modelo: 'Jetta', tipo: 'Sedán', color: 'Gris' },
    { id: 'NSM981', marca: 'Kia', modelo: 'Sportage', tipo: 'SUV', color: 'Gris' },
    { id: 'LSV945', marca: 'Kia', modelo: 'Sportage', tipo: 'SUV', color: 'Plata' },
    { id: 'FJO567', marca: 'Kia', modelo: 'Sportage', tipo: 'SUV', color: 'Blanco' },
    { id: 'NXS987', marca: 'Kia', modelo: 'Seltos', tipo: 'SUV', color: 'Gris' },
    { id: 'LLU766', marca: 'Kia', modelo: 'Seltos Zenith', tipo: 'SUV', color: 'Gris', anio: 2023, transmision: 'Automática', combustible: 'Gasolina' },
    { id: 'LKW002', marca: 'Kia', modelo: 'Seltos', tipo: 'SUV', color: 'Gris' },
    { id: 'LSW175', marca: 'Kia', modelo: 'Seltos', tipo: 'SUV', color: 'Plata' },
    { id: 'LFK110', marca: 'Kia', modelo: 'Sonet Vibrant', tipo: 'SUV', color: 'Blanco', anio: 2023, transmision: 'Mecánica', combustible: 'Gasolina' },
    { id: 'NMP043', marca: 'Hyundai', modelo: 'Tucson', tipo: 'SUV', color: 'Plata' },
    { id: 'GYP245', marca: 'Volkswagen', modelo: 'T-Cross', tipo: 'SUV', color: 'Gris', anio: 2020, km: 64000, transmision: 'Automática', combustible: 'Gasolina' },
    { id: 'GYQ554', marca: 'Chevrolet', modelo: 'Tracker', tipo: 'SUV', color: 'Plata' },
    { id: 'KQK922', marca: 'Kia', modelo: 'Stonic', tipo: 'SUV', color: 'Plata' },
    { id: 'IYY168', marca: 'Kia', modelo: 'Stonic', tipo: 'SUV', color: 'Blanco' },
    { id: 'NXU909', marca: 'Kia', modelo: 'K3 Cross GT Line', tipo: 'Hatchback', color: 'Plata', anio: 2025, km: 26000, transmision: 'Automática', combustible: 'Gasolina' },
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
