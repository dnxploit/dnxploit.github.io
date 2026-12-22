// Fuente única de datos del portfolio. Edita aquí y se actualizan
// la portada, "Sobre mí", el CV visual y el CV imprimible (PDF).

export const profile = {
  name: 'Daniel Pérez',
  firstName: 'Daniel',
  handle: 'dnxploit',
  role: 'Técnico de sistemas y redes · CCNA',
  location: 'Paterna, Valencia',
  photo: '/img/daniel-perez.jpg',
  email: 'danielmi.perez@gmail.com',
  formspreeId: '', // Opcional: ID de https://formspree.io para activar el formulario
  linkedin: 'https://www.linkedin.com/in/danperfer/',
  github: 'https://github.com/dnxploit',
  cvPdf: '/cv/CV-Daniel-Perez.pdf',
};

export const bio = {
  short:
    'Técnico de sistemas y redes con certificación Cisco CCNA, centrado en redes y formándome en la nube con AWS. Tengo experiencia en soporte técnico y prácticas en el departamento de informática de un hospital. Busco un empleo estable como técnico de redes y sistemas.',
  story: [
    'Siempre he querido entender cómo funcionan las cosas por dentro: por qué un equipo no arranca, por qué una red va lenta, qué pasa entre que pulsas una tecla y aparece una web. Esa curiosidad me ha llevado a estudiar Sistemas Microinformáticos y Redes en el CIPFP Mislata.',
    'En el ciclo he descubierto que lo que más me gusta son las redes. Una red se entiende por capas, y cada problema tiene una causa que se puede encontrar con método. He querido llevarlo más allá del temario y en octubre de 2026 he aprobado la certificación CCNA 200-301 de Cisco.',
    'He trabajado montando y manteniendo equipos y atendiendo incidencias de clientes en Gaming House Valencia, y en mis prácticas en el Hospital Universitario Doctor Peset he conocido de cerca, junto al técnico de redes, la infraestructura del hospital: firewall, NAS, SAI y control de acceso. Ahí he montado un servidor Git con Gitea y he aprendido a trabajar con protocolos en un entorno donde los fallos importan.',
    'Ahora quiero incorporarme como administrador de sistemas y redes en una empresa donde crecer a largo plazo: mantener la infraestructura funcionando, resolver incidencias con criterio y seguir formándome.',
  ],
  looking: [
    'Puesto estable como administrador de sistemas, redes o soporte IT.',
    'Equipo donde crecer a largo plazo y seguir formándome.',
    'Valencia y alrededores, o remoto. Disponibilidad para turnos y viajes.',
  ],
};

export const dafo = {
  debilidades: [
    'Experiencia en IT todavía corta (prácticas y soporte).',
    'Portfolio público reciente.',
    'Inglés aún sin certificar.',
  ],
  amenazas: [
    'Mercado de perfiles junior competitivo.',
    'Ofertas que piden experiencia previa incluso para puestos de entrada.',
    'Tecnologías que cambian rápido y exigen formación continua.',
  ],
  fortalezas: [
    'Certificación Cisco CCNA 200-301.',
    'Experiencia real en soporte técnico y atención al cliente.',
    'Prácticas en la infraestructura de red de un hospital.',
    'Organización, seguimiento de procedimientos y aprendizaje rápido.',
  ],
  oportunidades: [
    'Demanda continua de técnicos de sistemas y redes en empresas de todos los tamaños.',
    'Digitalización de las pymes, que necesitan quien les mantenga la red y los equipos.',
    'Certificaciones de siguiente nivel (CCNP, Linux, cloud) para seguir creciendo.',
  ],
};

export type Level = 'sólido' | 'en desarrollo' | 'aprendiendo';

export const skills: { group: string; items: { name: string; level: Level }[] }[] = [
  {
    group: 'Redes',
    items: [
      { name: 'Routing y switching (Cisco IOS)', level: 'sólido' },
      { name: 'VLAN, STP, EtherChannel', level: 'sólido' },
      { name: 'OSPF, ACL, NAT, DHCP', level: 'sólido' },
      { name: 'Subnetting IPv4 / IPv6', level: 'sólido' },
      { name: 'Laboratorios en Packet Tracer', level: 'sólido' },
    ],
  },
  {
    group: 'Sistemas',
    items: [
      { name: 'Windows Server y Active Directory (GPO, dominios)', level: 'sólido' },
      { name: 'Instalación y configuración de Windows y Linux', level: 'sólido' },
      { name: 'Git para control de versiones', level: 'en desarrollo' },
      { name: 'Nube: fundamentos de AWS', level: 'aprendiendo' },
    ],
  },
  {
    group: 'Soporte',
    items: [
      { name: 'Montaje, mantenimiento y reparación de equipos', level: 'sólido' },
      { name: 'Resolución de incidencias y atención al usuario', level: 'sólido' },
      { name: 'Ofimática (Word, Excel, PowerPoint)', level: 'sólido' },
    ],
  },
];

export const tools = ['Cisco IOS', 'Packet Tracer', 'Windows Server', 'Active Directory', 'Linux', 'Git', 'AWS', 'Microsoft Office'];

export const certifications = [
  { name: 'Cisco CCNA 200-301', date: 'Oct 2026', status: 'Aprobada' },
  { name: 'AWS Cloud Practitioner Essentials', date: 'En curso', status: 'Curso de Amazon Web Services' },
];

export const education = [
  {
    title: 'CFGM Sistemas Microinformáticos y Redes (SMR)',
    place: 'CIPFP Mislata, Valencia',
    period: '2025 – 2027',
    detail: '',
  },
  {
    title: 'FP Básica en Informática de Oficina',
    place: 'IES Juan de Garay, Valencia',
    period: '2023 – 2025',
    detail: 'Nota media: 9,20.',
  },
];

export const experience = [
  {
    title: 'Prácticas formativas · Departamento de informática',
    place: 'Hospital Universitario Doctor Peset, Valencia',
    period: 'May – jun 2026',
    detail: 'Junto al técnico de redes, conociendo la infraestructura del hospital (firewall, NAS, SAI y control de acceso). Montaje de un servidor Git con Gitea.',
  },
  {
    title: 'Técnico de soporte y atención al cliente',
    place: 'Gaming House Valencia S.L.',
    period: 'Mar – nov 2025',
    detail: 'Montaje y puesta a punto de los más de 30 PCs del local, reparación de equipos, resolución de incidencias y atención al cliente.',
  },
];

// Eventos y voluntariado (solo mes y año, a petición de Daniel).
export const activities = [
  {
    title: 'Final nacional de AWS GameDay 2026',
    kind: 'Competición',
    period: 'Dic 2026',
    detail: 'Participación en la final nacional.',
  },
  {
    title: 'NASA Space Apps Challenge 2026',
    kind: 'Voluntariado',
    period: 'Nov 2026',
    detail: 'Voluntario en el hackathon.',
  },
];

export const languages = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'B1 (sin certificar)' },
];

export type ProjectKind = 'personal' | 'académico' | 'profesional';

// Solo se publican los proyectos que Daniel apruebe.
export const projects: {
  title: string;
  kind: ProjectKind;
  date: string;
  summary: string;
  tags: string[];
  href?: string;
  featured?: boolean;
}[] = [
  {
    title: 'Subnet Academy',
    kind: 'personal',
    date: '2026 – hoy',
    summary:
      'Mi proyecto principal: una academia online en español para aprender redes desde cero. El curso gratuito "Redes desde cero" tiene 75 lecciones, alineadas con el temario del CCNA 200-301, y 28 laboratorios que se hacen en el navegador con una consola Cisco IOS simulada. También tiene examen final y certificado de finalización. He diseñado el proyecto y el contenido, y lo he desarrollado con ayuda de IA.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind', 'Redes'],
    href: '/subnet-academy/',
    featured: true,
  },
];
