// Fuente única de datos del portfolio. Edita aquí y se actualizan
// la portada, "Sobre mí", el CV visual y el CV imprimible (PDF).

export const profile = {
  name: 'Daniel Pérez',
  firstName: 'Daniel',
  handle: 'dnxploit',
  role: 'Técnico en Sistemas Microinformáticos y Redes · CCNA',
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
    'Técnico en Sistemas Microinformáticos y Redes con certificación Cisco CCNA y experiencia en soporte técnico y en la infraestructura de red de un hospital. Busco un empleo estable como técnico de sistemas y redes.',
  story: [
    'Siempre he querido entender cómo funcionan las cosas por dentro: por qué un equipo no arranca, por qué una red va lenta, qué pasa entre que pulsas una tecla y aparece una web. Esa curiosidad me ha llevado a estudiar Sistemas Microinformáticos y Redes en el CIPFP Mislata.',
    'En el ciclo he descubierto que lo que más me gusta son las redes. Una red se entiende por capas, y cada problema tiene una causa que se puede encontrar con método. He querido llevarlo más allá del temario y en octubre de 2026 he aprobado la certificación CCNA 200-301 de Cisco.',
    'He trabajado montando y manteniendo equipos y atendiendo incidencias de clientes en Gaming House Valencia, y en mis prácticas en el Hospital Universitario Doctor Peset he trabajado junto al técnico de redes en el firewall, el NAS, los SAI y el control de acceso. Ahí he aprendido a trabajar con protocolos en un entorno donde los fallos importan.',
    'Ahora quiero incorporarme como administrador de sistemas y redes en una empresa donde crecer a largo plazo: mantener la infraestructura funcionando, resolver incidencias con criterio y seguir formándome.',
  ],
  looking: [
    'Puesto estable como administrador de sistemas, redes o soporte IT.',
    'Equipo donde crecer a largo plazo y seguir formándome.',
    'Valencia y alrededores, o remoto.',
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
    ],
  },
  {
    group: 'Sistemas',
    items: [
      { name: 'Windows Server y Active Directory (GPO, dominios)', level: 'sólido' },
      { name: 'Instalación y configuración de Windows y Linux', level: 'sólido' },
      { name: 'Git para control de versiones', level: 'en desarrollo' },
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

export const tools = ['Cisco IOS', 'Windows Server', 'Active Directory', 'Linux', 'Git', 'Microsoft Office'];

export const certifications = [
  { name: 'Cisco CCNA 200-301', date: 'Oct 2026', status: 'Aprobada' },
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
    detail: 'Junto al técnico de redes en la infraestructura del hospital: firewall, NAS, SAI y control de acceso físico.',
  },
  {
    title: 'Técnico de soporte y atención al cliente',
    place: 'Gaming House Valencia S.L.',
    period: 'Mar – nov 2025',
    detail: 'Montaje y puesta a punto de los PCs, resolución de incidencias y atención al cliente.',
  },
];

// Eventos y voluntariado. TODO: añadir fechas, lugar y detalle cuando Daniel los confirme.
export const activities = [
  {
    title: 'Final nacional de AWS GameDay 2026',
    kind: 'Competición',
    period: '2026',
    detail: 'Participación en la final nacional.',
  },
  {
    title: 'NASA Space Apps Challenge 2026',
    kind: 'Voluntariado',
    period: '2026',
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
