// Fuente única de datos del portfolio. Edita aquí y se actualizan
// la portada, "Sobre mí", el CV visual y el CV imprimible (PDF).
// Las líneas marcadas con TODO son datos que solo tú puedes completar.

export const profile = {
  name: 'Dani', // TODO: nombre y apellidos completos
  handle: 'dnxploit',
  role: 'Técnico en redes · CCNA · Seguridad de bajo nivel',
  tagline: 'Entiendo las redes por fuera y los binarios por dentro.',
  location: 'Valencia, España',
  photo: '', // TODO: ruta a tu foto en /public (p. ej. '/img/dani.jpg'). Vacío = se muestra el logo.
  email: '', // TODO: email profesional (p. ej. nombre.apellido@...)
  formspreeId: '', // TODO opcional: ID de https://formspree.io para activar el formulario
  linkedin: 'https://www.linkedin.com/in/danperfer/',
  github: 'https://github.com/dnxploit',
  cvPdf: '/cv/CV-Dani-dnxploit.pdf',
};

export const bio = {
  short:
    'Estudiante de 2º de SMR en el CIPFP Mislata con la CCNA 200-301 aprobada. Mi base son las redes; mi destino, la seguridad de bajo nivel: ingeniería inversa, internals de Windows y desarrollo de exploits.',
  story: [
    'Empecé desmontando videojuegos. Abría la memoria de un juego con Cheat Engine, seguía punteros con x64dbg y miraba binarios en IDA sin entender la mitad. Lo que me enganchó no era hacer trampas, era entender por qué funcionaba.',
    'Esa curiosidad me llevó a estudiar Sistemas Microinformáticos y Redes. Ahí descubrí que una red se puede leer igual que un binario: capas, protocolos y decisiones que alguien tomó por una razón. En octubre de 2026 aprobé la CCNA 200-301.',
    'Cuando a mi madre le llegó un "contrato en PDF" que en realidad era un .apk, juntar las dos cosas fue natural: lo frené a tiempo, lo analicé de forma estática y seguí el rastro, capa a capa de cifrado, hasta su servidor de control. Lo documenté todo en un análisis público.',
    'Ahora sigo una hoja de ruta de dos años, pública en GitHub: C, ensamblador x86-64, sistemas operativos, reversing, explotación y kernel de Windows. Aprendo en público porque documentar me obliga a entender, y porque a alguien le puede servir.',
  ],
};

// DAFO personal (borrador: revísalo y ajústalo a tu criterio)
export const dafo = {
  debilidades: [
    'Aún sin experiencia laboral en el sector (prácticas FCT pendientes).',
    'Programación en C y ensamblador todavía en fase de aprendizaje.',
    'Portfolio público reciente, con pocos proyectos publicados.',
  ],
  amenazas: [
    'Mercado junior competitivo y con muchos perfiles similares.',
    'Muchas ofertas de seguridad piden grado universitario o experiencia previa.',
    'Tecnologías que cambian rápido y exigen formación continua.',
  ],
  fortalezas: [
    'CCNA 200-301 aprobada siendo estudiante de grado medio.',
    'Capacidad demostrada de análisis: análisis completo de un troyano bancario Android.',
    'Aprendizaje autónomo y constante, documentado en público.',
    'Base sólida en redes, Linux y Windows.',
  ],
  oportunidades: [
    'Alta demanda de perfiles de redes y ciberseguridad.',
    'Continuidad formativa con ASIR y certificaciones (OSED a largo plazo).',
    'Comunidad abierta: CTFs, crackmes y recursos como OpenSecurityTraining2.',
    'El japonés como valor diferencial para empresas internacionales.',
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
      { name: 'Linux (Ubuntu) y Bash', level: 'sólido' },
      { name: 'Windows cliente y servidor', level: 'sólido' },
      { name: 'Git y GitHub', level: 'en desarrollo' },
    ],
  },
  {
    group: 'Seguridad y RE',
    items: [
      { name: 'Análisis estático de malware Android (jadx, apktool)', level: 'en desarrollo' },
      { name: 'Debuggers y desensambladores (x64dbg, IDA)', level: 'en desarrollo' },
      { name: 'Python para análisis y descifrado', level: 'en desarrollo' },
      { name: 'C y ensamblador x86-64', level: 'aprendiendo' },
    ],
  },
];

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
  { name: 'Inglés', level: 'Lectura técnica' }, // TODO: nivel real (A2, B1, B2...)
  { name: 'Japonés', level: 'Estudiando (Genki) · objetivo JLPT N2' },
];

export type ProjectKind = 'personal' | 'académico' | 'profesional';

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
    title: 'Análisis de un troyano bancario Android',
    kind: 'personal',
    date: 'Jul 2026',
    summary:
      'Análisis estático completo de un dropper disfrazado de "contrato en PDF": tres capas de cifrado (LCG+XOR, XOR de clave repetida y AES/CBC con PBKDF2) hasta extraer la IP del servidor C2.',
    tags: ['Android', 'Malware', 'jadx', 'Python'],
    href: '/proyectos/pdf-contrato-troyano/',
    featured: true,
  },
  {
    title: 'low-level-journey',
    kind: 'personal',
    date: '2026 – hoy',
    summary:
      'Hoja de ruta pública de dos años hacia la seguridad de bajo nivel: C, ensamblador x86-64, internals de SO, reversing, pwn y kernel de Windows. Cada fase termina con código, notas o un writeup.',
    tags: ['C', 'x86-64', 'Reversing', 'Roadmap'],
    href: 'https://github.com/dnxploit/low-level-journey',
    featured: true,
  },
  {
    title: 'Certificación CCNA 200-301',
    kind: 'académico',
    date: 'Oct 2026',
    summary:
      'Preparación y aprobado de la certificación de Cisco durante el ciclo de SMR: direccionamiento, switching, routing, servicios IP, seguridad y automatización básica.',
    tags: ['Cisco', 'Redes', 'Packet Tracer'],
    featured: true,
  },
  {
    title: 'AdvancedBlocker',
    kind: 'personal',
    date: 'Proyecto previo',
    summary:
      'Plugin en Java para servidores BungeeCord de Minecraft que bloquea comandos y el autocompletado, con alertas a administradores, permisos de bypass y comprobación de actualizaciones.',
    tags: ['Java', 'Gradle', 'BungeeCord'],
    href: 'https://github.com/dnxploit/AdvancedBlocker',
  },
  // TODO: añade proyectos del ciclo (montajes de red, prácticas de Packet Tracer, FCT...)
];

export const roadmap = [
  { phase: '01', topic: 'C desde cero', status: 'en curso' },
  { phase: '02', topic: 'Ensamblador x86-64 y debuggers', status: 'planificado' },
  { phase: '03', topic: 'Sistemas operativos e internals x86-64', status: 'planificado' },
  { phase: '04', topic: 'Ingeniería inversa', status: 'planificado' },
  { phase: '05', topic: 'Explotación de binarios', status: 'planificado' },
  { phase: '06', topic: 'Internals y kernel de Windows', status: 'planificado' },
  { phase: '07', topic: 'Especialización (OSED)', status: 'planificado' },
];
