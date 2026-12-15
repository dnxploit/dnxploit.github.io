// Fuente única de datos del portfolio. Edita aquí y se actualizan
// la portada, "Sobre mí", el CV visual y el CV imprimible (PDF).

export const profile = {
  name: 'Daniel Pérez',
  firstName: 'Daniel',
  handle: 'dnxploit',
  role: 'Técnico en Sistemas Microinformáticos y Redes · CCNA',
  tagline: 'Del cable al servidor: redes y sistemas que funcionan.',
  location: 'Valencia, España',
  photo: '/img/daniel-perez.jpg',
  email: 'danielmi.perez@gmail.com',
  formspreeId: '', // Opcional: ID de https://formspree.io para activar el formulario
  linkedin: 'https://www.linkedin.com/in/danperfer/',
  github: 'https://github.com/dnxploit',
  cvPdf: '/cv/CV-Daniel-Perez.pdf',
};

export const bio = {
  short:
    'Técnico en Sistemas Microinformáticos y Redes (2º curso, CIPFP Mislata) con la CCNA 200-301 aprobada. Al terminar el ciclo busco un empleo estable como técnico de sistemas y redes.',
  story: [
    'Siempre he querido entender cómo funcionan las cosas por dentro: por qué un equipo no arranca, por qué una red va lenta, qué pasa entre que pulsas una tecla y aparece una web. Esa curiosidad me llevó a estudiar Sistemas Microinformáticos y Redes en el CIPFP Mislata.',
    'En el ciclo descubrí que lo que más me gusta son las redes. Una red se entiende por capas, y cada problema tiene una causa que se puede encontrar con método. Quise llevarlo más allá del temario y en octubre de 2026 aprobé la certificación CCNA 200-301 de Cisco.',
    'Aprendo mejor cuando tengo que explicar lo que hago: monto laboratorios, tomo notas y documento cada configuración. Esa costumbre es la misma que necesita un técnico para que una infraestructura se pueda mantener.',
    'Al terminar el ciclo quiero incorporarme como técnico de sistemas y redes en una empresa donde crecer a largo plazo: mantener la infraestructura funcionando, resolver incidencias con criterio y seguir formándome.',
  ],
  looking: [
    'Puesto estable como técnico de sistemas, redes o soporte IT.',
    'Incorporación al terminar el ciclo de SMR.',
    'Valencia y alrededores, o remoto.',
  ],
};

// DAFO personal (borrador: revísalo y ajústalo a tu criterio)
export const dafo = {
  debilidades: [
    'Poca experiencia laboral todavía en un entorno real de empresa.',
    'Portfolio público reciente.',
    'Inglés de nivel intermedio, aún por certificar.',
  ],
  amenazas: [
    'Mercado de perfiles junior competitivo.',
    'Ofertas que piden experiencia previa incluso para puestos de entrada.',
    'Tecnologías que cambian rápido y exigen formación continua.',
  ],
  fortalezas: [
    'CCNA 200-301 aprobada siendo estudiante de grado medio.',
    'Base sólida en redes, Linux y Windows.',
    'Método para diagnosticar y documentar problemas.',
    'Aprendizaje autónomo y constante.',
  ],
  oportunidades: [
    'Demanda continua de técnicos de sistemas y redes en empresas de todos los tamaños.',
    'Digitalización de las pymes, que necesitan quien les mantenga la red y los equipos.',
    'Certificaciones de siguiente nivel (CCNP, Linux, cloud) para seguir creciendo.',
  ],
};

export type Level = 'sólido' | 'en desarrollo' | 'aprendiendo';

// Revisa los niveles: están basados en el temario de SMR y la CCNA.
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
      { name: 'Windows cliente y servidor', level: 'sólido' },
      { name: 'Linux (Ubuntu) y Bash', level: 'sólido' },
      { name: 'Servicios de red (DNS, DHCP, web)', level: 'en desarrollo' },
      { name: 'Git y GitHub', level: 'en desarrollo' },
    ],
  },
  {
    group: 'Soporte y seguridad',
    items: [
      { name: 'Montaje y mantenimiento de equipos', level: 'sólido' },
      { name: 'Diagnóstico y resolución de incidencias', level: 'sólido' },
      { name: 'Copias de seguridad y seguridad básica', level: 'en desarrollo' },
    ],
  },
];

export const tools = ['Cisco IOS', 'Packet Tracer', 'Wireshark', 'Windows Server', 'Linux', 'Bash', 'Git'];

export const certifications = [
  { name: 'Cisco CCNA 200-301', date: 'Oct 2026', status: 'Aprobada' },
];

export const education = [
  {
    title: 'CFGM Sistemas Microinformáticos y Redes (SMR)',
    place: 'CIPFP Mislata, Valencia',
    period: '2025 – 2027', // TODO: confirma fechas
    detail: 'Actualmente en 2º curso.',
  },
];

export const languages = [
  { name: 'Español', level: 'Nativo' },
  { name: 'Inglés', level: 'Intermedio' },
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
      'Mi proyecto principal: una academia online en español para aprender redes desde cero. El curso gratuito "Redes desde cero" tiene 75 lecciones, alineadas con el temario del CCNA 200-301, y 28 laboratorios que se hacen en el navegador con una consola Cisco IOS simulada. También tiene examen final y certificado de finalización. La he diseñado, escrito y programado yo.',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind', 'Redes'],
    href: 'https://subnetacademy.com',
    featured: true,
  },
];
