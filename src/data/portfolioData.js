/**
 * Datos centralizados del portafolio de Bastian Apablaza.
 *
 * NOTA PARA EDICIÓN FUTURA:
 * - La sección `technologies` y el enfoque de IA en `profile`/`about` están
 *   estructurados como perfil orientado a desarrollo con IA para que puedas
 *   reemplazarlos fácilmente por tus skills y conocimientos definitivos cuando gustes.
 * - Cada proyecto mantiene exactamente el orden de tabs solicitado:
 *   1. "Resumen" (`resumen`)
 *   2. "Problemática" (`problematica`)
 *   3. "Decisiones" (`decisiones`)
 */

export const NAV_ITEMS = [
  { id: 'inicio', numeral: '00', label: 'Portada' },
  { id: 'perfil', numeral: '01', label: 'Sobre mí' },
  { id: 'tecnologias', numeral: '02', label: 'Tecnologías' },
  { id: 'proyectos', numeral: '03', label: 'Proyectos' },
  { id: 'contacto', numeral: '04', label: 'Contacto' },
]

export const PROJECT_TABS = [
  { id: 'resumen', index: '01', label: 'Resumen' },
  { id: 'problematica', index: '02', label: 'Problemática' },
  { id: 'decisiones', index: '03', label: 'Decisiones' },
]

export const PROFILE = {
  edition: 'EDICIÓN 2026 · PORTAFOLIO DE INGENIERÍA',
  coordinates: 'VALPARAÍSO, CL · 33°02′S',
  name: 'Bastian Apablaza',
  role: 'AI-Focused Software Developer',
  credentials: 'Analista Programador · Estudiante de Ingeniería en Informática',
  institution: 'INACAP, Sede Valparaíso',
  headlineLead: 'Software con criterio editorial,',
  headlineItalic: 'potenciado por IA.',
  heroSummary:
    'Analista Programador y estudiante de Ingeniería en Informática enfocado en diseñar y construir productos web, APIs escalables y flujos inteligentes impulsados por modelos de lenguaje.',
  location: 'Valparaíso, Chile',
  languages: 'Español (Nativo) · Inglés (Intermedio)',
  contact: {
    email: 'bastianapablazavega@gmail.com',
    github: 'https://github.com/Park-Ocean',
    githubHandle: 'github.com/Park-Ocean',
    linkedin: 'https://www.linkedin.com/in/bastian-apablaza-45a112343',
    linkedinHandle: 'linkedin.com/in/bastian-apablaza',
  },
  colophonSpecs: [
    { label: 'Formación', value: 'Analista Programador · Ing. en Informática' },
    { label: 'Enfoque actual', value: 'Ingeniería de Software & IA Aplicada' },
    { label: 'Base', value: 'Valparaíso, Chile (Remoto / Híbrido)' },
    { label: 'Idiomas', value: 'Español nativo · Inglés intermedio' },
  ],
}

export const ABOUT = {
  chapter: 'CAPÍTULO 01',
  title: 'Sobre mí',
  subtitle: 'Ingeniería práctica, aprendizaje acelerado y foco en producto.',
  /**
   * TODO (Bastian): Reemplaza `imageUrl` con la ruta de tu foto (ej. '/foto-bastian.jpg'
   * guardada en la carpeta `public/`) para reemplazar el placeholder automáticamente.
   */
  portrait: {
    imageUrl: '',
    alt: 'Retrato de Bastian Apablaza',
    folio: 'FIG. 01 · RETRATO',
    caption: 'Bastian Apablaza — Valparaíso, Chile',
    placeholderHint: 'Espacio reservado para tu fotografía',
  },
  leadQuote:
    'Me interesa el punto exacto donde la arquitectura de software limpia se encuentra con la inteligencia artificial aplicada a problemas concretos.',
  paragraphs: [
    'Soy Analista Programador y actualmente curso Ingeniería en Informática en INACAP, Sede Valparaíso. Mi trabajo combina desarrollo full-stack con la integración pragmática de modelos de lenguaje, automatización de flujos y diseño de interfaces claras.',
    'A lo largo de proyectos reales y académicos he asumido tanto el desarrollo extremo a extremo como el liderazgo técnico: estructurando APIs, diseñando esquemas multi-tenant, gestionando equipos bajo metodologías ágiles y cuidando la trazabilidad del código desde el primer commit hasta el despliegue.',
    'Valoro las decisiones técnicas justificadas por encima de la complejidad innecesaria. Aprendo rápido, me adapto con naturalidad a nuevos ecosistemas y busco construir sistemas que se sientan rápidos, legibles y confiables para quienes los usan.',
  ],
  pillars: [
    {
      index: 'I',
      title: 'IA orientada a producto',
      description:
        'Integración de LLMs, recuperación de contexto y flujos asistidos que aportan valor medible en lugar de demos aisladas.',
    },
    {
      index: 'II',
      title: 'Arquitectura pragmática',
      description:
        'Modelado de datos, APIs limpias y estructuras pensadas para evolucionar con equipos pequeños sin acumular deuda prematura.',
    },
    {
      index: 'III',
      title: 'Liderazgo y método ágil',
      description:
        'Experiencia coordinando entregas con Scrumban, Jira, Confluence, GitFlow y revisiones de código ordenadas.',
    },
    {
      index: 'IV',
      title: 'Atención al detalle visual',
      description:
        'Interfaces cuidadas donde la tipografía, la jerarquía y la respuesta inmediata hacen que el software se sienta natural.',
    },
  ],
}

/**
 * TODO (Bastian): Reemplaza o ajusta estas categorías y habilidades orientadas a IA
 * cuando quieras reflejar tu stack definitivo.
 */
export const TECHNOLOGIES = {
  chapter: 'CAPÍTULO 02',
  title: 'Tecnologías & Enfoque IA',
  subtitle:
    'Ecosistema de herramientas orientado al desarrollo de aplicaciones inteligentes, servicios backend modernos e interfaces de alta precisión.',
  groups: [
    {
      index: '01',
      name: 'IA, LLMs & Orquestación',
      summary:
        'Diseño de flujos generativos confiables, extracción estructurada y asistentes conectados a conocimiento propio.',
      items: [
        'OpenAI & Anthropic APIs',
        'Prompt Engineering',
        'RAG & Embeddings',
        'Structured Outputs',
        'Function Calling',
        'Agentes & Workflows (MCP)',
        'LangChain / LangGraph',
        'Evaluación de Prompts',
      ],
    },
    {
      index: '02',
      name: 'Lenguajes & Backend',
      summary:
        'APIs tipadas de alto rendimiento, streaming en tiempo real y lógica de negocio mantenible.',
      items: [
        'Python',
        'TypeScript',
        'FastAPI',
        'Pydantic',
        'SQLAlchemy ORM',
        'Node.js',
        'APIs RESTful',
        'Streaming SSE',
      ],
    },
    {
      index: '03',
      name: 'Frontend & Interfaces',
      summary:
        'Experiencias web modernas, reactivas y accesibles enfocadas en claridad y velocidad percibida.',
      items: [
        'React 19',
        'Next.js',
        'Vite',
        'Tailwind CSS',
        'Interfaces Conversacionales',
        'i18n (react-i18next)',
        'HTML5 & CSS Moderno',
      ],
    },
    {
      index: '04',
      name: 'Datos, Cloud & Flujo',
      summary:
        'Persistencia relacional y vectorial, almacenamiento sin fricción y disciplina de entrega continua.',
      items: [
        'PostgreSQL & pgvector',
        'JSONB & SQL',
        'Firebase (Auth / Firestore)',
        'Cloudflare R2',
        'Docker',
        'Git & GitFlow',
        'Vercel',
        'Scrumban & Jira',
      ],
    },
  ],
}

export const PROJECTS = [
  {
    id: 'mvp-saas',
    numeral: '01',
    title: 'MiniMenu — MVP SaaS',
    shortTag: 'SaaS Multi-Tenant · Gastronomía',
    role: 'Co-creador & Full-Stack Developer',
    year: '2026',
    status: 'MVP en evolución',
    repoUrl: 'https://github.com/LuSpace1/mvp-saas',
    repoPrivate: true,
    liveUrl: null,
    domainNote: 'minimenu.cl',
    stack: [
      'FastAPI',
      'SQLAlchemy ORM',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'PostgreSQL 16',
      'Cloudflare R2',
      'JWT + Google OAuth 2.0',
      'react-i18next',
    ],
    tabs: {
      resumen: {
        eyebrow: '01 · RESUMEN DEL PROYECTO',
        heading: 'Plataforma SaaS multi-tenant para digitalizar cartas gastronómicas en Chile.',
        intro:
          'MiniMenu permite a restaurantes y locales de comida crear, personalizar y gestionar menús digitales multilingüe desde un panel propio, publicados en rutas dedicadas (minimenu.cl/:tenant_slug) listas para consumo móvil mediante código QR.',
        body:
          'Construido en fase MVP junto a un equipo de dos desarrolladores, el sistema sienta las bases técnicas para escalar progresivamente hacia módulos de fidelización de clientes sin reescribir el núcleo operativo.',
        highlights: [
          {
            label: 'Arquitectura',
            value: 'Multi-tenant lógico con panel admin autenticado y vistas públicas por slug',
          },
          {
            label: 'Experiencia',
            value: 'Branding por local (paleta, Google Fonts, logo, redes y respaldo PDF) + idioma ES/EN/PT',
          },
          {
            label: 'Infraestructura media',
            value: 'Almacenamiento en Cloudflare R2 con conversión forzada a WebP para carga instantánea',
          },
        ],
      },
      problematica: {
        eyebrow: '02 · PROBLEMA QUE RESUELVE',
        heading: 'Cartas estáticas, fricción móvil y costos rígidos en locales gastronómicos.',
        intro:
          'Muchos restaurantes locales siguen operando con menús en PDF subidos a enlaces genéricos: son incómodos de leer en pantallas pequeñas, requieren rediseñar archivos ante cada ajuste de precio o quiebre de stock y dejan fuera a visitantes extranjeros.',
        points: [
          {
            title: 'Actualización lenta en operación diaria',
            detail:
              'Cambiar la disponibilidad de un plato o ajustar precios en CLP debía ocurrir en segundos desde el celular o navegador, sin depender de un diseñador externo.',
          },
          {
            title: 'Barrera idiomática y dietaria',
            detail:
              'En polos turísticos como Valparaíso y Santiago, los locales pierden ventas y claridad cuando no ofrecen cartas en español, inglés y portugués ni etiquetas dietarias visibles.',
          },
          {
            title: 'Soluciones de mercado poco flexibles',
            detail:
              'Las alternativas existentes imponen comisiones altas o plantillas genéricas que borran la identidad del local y complican sumar herramientas de fidelización a futuro.',
          },
        ],
      },
      decisiones: {
        eyebrow: '03 · DECISIONES TÉCNICAS Y DE ARQUITECTURA',
        heading: 'Pragmatismo multi-tenant pensado para velocidad hoy y expansión mañana.',
        intro:
          'Cada elección de arquitectura buscó equilibrar la capacidad real de un equipo de 2 desarrolladores con los requisitos de rendimiento y crecimiento de un SaaS comercial.',
        decisions: [
          {
            title: 'Monolito multi-tenant con aislamiento por tenant_id',
            rationale:
              'Un único backend FastAPI y una sola instancia PostgreSQL con aislamiento lógico reducen drásticamente la carga operativa y aceleran despliegues respecto a microservicios prematuros.',
          },
          {
            title: 'i18n y metadatos flexibles con JSONB en PostgreSQL',
            rationale:
              'Almacenar nombres, descripciones (es/en/pt) y dietary_tags en columnas JSONB evita múltiples tablas de traducción y joins pesados al renderizar cartas completas.',
          },
          {
            title: 'Cloudflare R2 (zero egress) + WebP forzado',
            rationale:
              'El tráfico de cartas con fotografías de platos es intensivo en lecturas. R2 elimina costos de salida y WebP mantiene tiempos de carga bajos en redes móviles 4G.',
          },
          {
            title: 'Modelo preparado para evolucionar sin migraciones destructivas',
            rationale:
              'enabled_modules por tenant habilita futuros módulos de fidelización; precios en enteros CLP eliminan errores de redondeo; is_deleted conserva integridad histórica.',
          },
        ],
      },
    },
  },
  {
    id: 'impulsamente-web',
    numeral: '02',
    title: 'ImpulsaMente Web',
    shortTag: 'Full-Stack · Salud Mental & Tesis',
    role: 'Líder de Proyecto & Full-Stack Developer',
    year: '2025',
    status: 'Desplegado en Vercel',
    repoUrl: 'https://github.com/LuSpace1/impulsamente-web',
    repoPrivate: false,
    liveUrl: 'https://impulsamente-web.vercel.app',
    domainNote: 'impulsamente-web.vercel.app',
    stack: [
      'React 19',
      'Django 5',
      'Django REST Framework',
      'PostgreSQL',
      'React Router',
      'Bootstrap 5',
      'Axios',
      'Calendly',
      'Jira & Confluence',
    ],
    tabs: {
      resumen: {
        eyebrow: '01 · RESUMEN DEL PROYECTO',
        heading: 'Conexión profesional entre psicología clínica y asesoría metodológica para tesistas.',
        intro:
          'ImpulsaMente es una plataforma web que vincula a profesionales de la psicología clínica y la metodología académica con estudiantes que buscan acompañamiento psicológico, orientación de tesis o planes integrales combinados.',
        body:
          'Asumí el rol de Líder de Proyecto y Desarrollador Full-Stack junto a un equipo de 3 integrantes, coordinando la planificación ágil y construyendo tanto la interfaz responsiva en React como la API REST en Django respaldada por PostgreSQL.',
        highlights: [
          {
            label: 'Liderazgo técnico',
            value: 'Gestión del proyecto con Scrumban en Jira, documentación técnica en Confluence y code reviews',
          },
          {
            label: 'Arquitectura web',
            value: 'Frontend SPA en React 19 consumiendo API RESTful construida con Django 5 y DRF',
          },
          {
            label: 'Agendamiento real',
            value: 'Integración de reservas en línea mediante Calendly junto a catálogo de servicios y perfiles',
          },
        ],
      },
      problematica: {
        eyebrow: '02 · PROBLEMA QUE RESUELVE',
        heading: 'Apoyo fragmentado y alta fricción al buscar acompañamiento durante la tesis.',
        intro:
          'Los estudiantes en etapa de titulación suelen lidiar con dos frentes simultáneos —bloqueo metodológico y desgaste emocional—, pero la oferta disponible suele estar dispersa en canales informales sin visibilidad clara de servicios ni especialistas.',
        points: [
          {
            title: 'Baja confianza y oferta dispersa',
            detail:
              'La ausencia de un sitio formal dificultaba presentar perfiles profesionales verificables y explicar con claridad la diferencia entre sesiones individuales y planes integrales.',
          },
          {
            title: 'Coordinación manual de horas',
            detail:
              'Agendar sesiones por mensajes directos generaba idas y vueltas innecesarias, abandonos en la conversión y desorden en la agenda de los profesionales.',
          },
          {
            title: 'Manejo ordenado de datos y servicios',
            detail:
              'El equipo requería una estructura escalable que permitiera administrar servicios, perfiles y consultas de forma segura y mantenible.',
          },
        ],
      },
      decisiones: {
        eyebrow: '03 · DECISIONES TÉCNICAS Y DE ARQUITECTURA',
        heading: 'Separación clara entre cliente y API, con gobernanza real de equipo.',
        intro:
          'Las decisiones técnicas priorizaron la confiabilidad del flujo de reservas, la seguridad en el manejo de datos sensibles y la disciplina colaborativa entre los tres desarrolladores.',
        decisions: [
          {
            title: 'Frontend React desacoplado de Django REST Framework',
            rationale:
              'Separar SPA y API REST facilita desplegar el cliente en Vercel mientras el backend gestiona modelos, validaciones y panel administrativo nativo con Django Admin.',
          },
          {
            title: 'PostgreSQL en producción y SQLite en desarrollo',
            rationale:
              'Optimiza consultas e integridad relacional en entorno productivo para información sensible, sin frenar el onboarding local de los desarrolladores.',
          },
          {
            title: 'Integración de react-calendly en vez de construir un calendario propio',
            rationale:
              'Delegar zonas horarias, bloqueos y confirmaciones automáticas redujo riesgo técnico y permitió enfocar el tiempo del sprint en la experiencia de producto.',
          },
          {
            title: 'GitFlow simplificado y documentación viva',
            rationale:
              'Estandarizar ramas (main, develop, feature/*), convenciones de commits y tableros Scrumban mantuvo trazabilidad completa y entregas consistentes.',
          },
        ],
      },
    },
  },
  {
    id: 'sabores-web',
    numeral: '03',
    title: 'Sabores Web',
    shortTag: 'SPA BaaS · Gestión por Roles (RBAC)',
    role: 'Full-Stack Developer',
    year: '2025',
    status: 'Código abierto en GitHub',
    repoUrl: 'https://github.com/Park-Ocean/Proyecto-sabores',
    repoPrivate: false,
    liveUrl: null,
    domainNote: 'github.com/Park-Ocean/Proyecto-sabores',
    stack: [
      'React 19',
      'Vite',
      'Firebase Auth',
      'Cloud Firestore',
      'Cloud Functions v2',
      'Chakra UI',
      'React Router v7',
      'Framer Motion',
    ],
    tabs: {
      resumen: {
        eyebrow: '01 · RESUMEN DEL PROYECTO',
        heading: 'Aplicación web basada en roles para coordinar clientes, pedidos y reparto.',
        intro:
          'Sabores Web es una SPA construida en React utilizando Firebase como plataforma Backend-as-a-Service (BaaS) para centralizar la operación de pedidos y cuentas mediante una arquitectura estrictamente segmentada por roles.',
        body:
          'El sistema separa la experiencia en cuatro paneles dedicados —SuperAdmin, Admin, Repartidor y Cliente—, combinando actualizaciones en tiempo real en Firestore con funciones serverless para la gestión privilegiada de cuentas.',
        highlights: [
          {
            label: 'Cuatro niveles de acceso',
            value: 'Vistas especializadas para SuperAdmin, Administrador, Repartidor y Cliente + acceso público',
          },
          {
            label: 'Seguridad serverless',
            value: 'Cloud Functions v2 con Firebase Admin SDK para crear cuentas y emitir Custom Claims',
          },
          {
            label: 'Frontend moderno',
            value: 'React 19 con React Compiler, Chakra UI, React Router v7 y transiciones con Framer Motion',
          },
        ],
      },
      problematica: {
        eyebrow: '02 · PROBLEMA QUE RESUELVE',
        heading: 'Descoordinación operativa y brechas de permisos en la gestión de pedidos.',
        intro:
          'Cuando un emprendimiento gastronómico administra pedidos y despachos mediante chats o planillas compartidas, pierde visibilidad sobre qué pedido está pendiente, quién lo reparte y quién tiene autoridad para crear cuentas internas.',
        points: [
          {
            title: 'Interfaces mezcladas entre actores distintos',
            detail:
              'Un cliente, un repartidor y un administrador necesitan flujos completamente diferentes; mostrar acciones administrativas en vistas compartidas incrementa errores humanos.',
          },
          {
            title: 'El problema de sesión al crear usuarios en Firebase',
            detail:
              'Crear una cuenta nueva desde el SDK cliente de Firebase cierra automáticamente la sesión del administrador activo, rompiendo el flujo de alta de personal.',
          },
          {
            title: 'Validación frágil de privilegios en el navegador',
            detail:
              'Confiar únicamente en flags almacenados en el estado local del frontend deja expuesta la protección de rutas y operaciones críticas.',
          },
        ],
      },
      decisiones: {
        eyebrow: '03 · DECISIONES TÉCNICAS Y DE ARQUITECTURA',
        heading: 'RBAC verificable en token y aprovisionamiento seguro desde Cloud Functions.',
        intro:
          'La arquitectura aprovechó el modelo serverless de Firebase sin caer en los antipatrones típicos de lógica privilegiada en el cliente.',
        decisions: [
          {
            title: 'Cloud Function v2 (crearUsuarioConRol) con Firebase Admin SDK',
            rationale:
              'Verifica en servidor que el token invocador posea el claim superadmin, crea cuentas de admin o repartidor sin cerrar la sesión actual y persiste su perfil en Firestore.',
          },
          {
            title: 'Roles inyectados en JWT Custom Claims + AuthContext',
            rationale:
              'Usar setCustomUserClaims permite que las rutas protegidas y las reglas de seguridad validen el rol directamente desde el token firmado de Firebase Auth.',
          },
          {
            title: 'Arquitectura BaaS con Firestore en tiempo real',
            rationale:
              'Evitó mantener infraestructura de backend tradicional para sincronizar estados de pedidos entre cocina, administración y repartidores.',
          },
          {
            title: 'Páginas desacopladas por actor y React Compiler',
            rationale:
              'Separar SuperAdminPanel, AdminPanel, repartidorPage y clientePage reduce complejidad condicional y mantiene el árbol de componentes fácil de auditar.',
          },
        ],
      },
    },
  },
]
