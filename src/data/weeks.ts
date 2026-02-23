export interface WeekItem {
  text: string;
  actor: string;
}

export interface Week {
  id: number;
  title: string;
  icon: string;
  status: string;
  implementation?: { text: string; actor: string };
  meetings?: WeekItem[];
  tasks?: WeekItem[];
  actions?: WeekItem[];
  deliverables?: { text: string; actor: string };
  flow?: string;
}

export const weeks: Week[] = [
  {
    id: 0,
    title: 'Semana 0 — Diagnóstico Inicial',
    icon: 'search',
    status: 'Preparación',
    meetings: [
      { text: 'Reunión de alineación con equipo directivo', actor: 'Facilitador' },
      { text: 'Entrevista diagnóstica con profesores', actor: 'Facilitador' },
    ],
    tasks: [
      { text: 'Aplicar encuesta de necesidades pedagógicas', actor: 'Facilitador' },
      { text: 'Revisar planificaciones actuales de los profesores', actor: 'Facilitador' },
    ],
    deliverables: { text: 'Informe diagnóstico con hallazgos clave', actor: 'Facilitador' },
    flow: 'Diagnóstico → Análisis → Priorización → Plan de Acción',
  },
  {
    id: 1,
    title: 'Semana 1 — Planificación Colaborativa',
    icon: 'calendar',
    status: 'Activa',
    implementation: { text: 'Taller de co-diseño de unidades didácticas', actor: 'Profesor' },
    meetings: [
      { text: 'Sesión de planificación colaborativa', actor: 'Facilitador + Profesor' },
    ],
    tasks: [
      { text: 'Definir objetivos de aprendizaje alineados al currículo', actor: 'Profesor' },
      { text: 'Seleccionar estrategias pedagógicas para la unidad', actor: 'Facilitador' },
    ],
    deliverables: { text: 'Planificación de unidad didáctica co-diseñada', actor: 'Profesor' },
    flow: 'Co-diseño → Revisión → Ajuste → Aprobación',
  },
  {
    id: 2,
    title: 'Semana 2 — Modelamiento',
    icon: 'presentation',
    status: 'Activa',
    implementation: { text: 'Clase modelo a cargo del facilitador', actor: 'Facilitador' },
    meetings: [
      { text: 'Briefing previo a la clase modelo', actor: 'Facilitador + Profesor' },
      { text: 'Debriefing post clase modelo', actor: 'Facilitador + Profesor' },
    ],
    tasks: [
      { text: 'Observar y tomar notas durante la clase modelo', actor: 'Profesor' },
      { text: 'Identificar estrategias replicables', actor: 'Profesor' },
    ],
    deliverables: { text: 'Guía de estrategias observadas', actor: 'Profesor' },
    flow: 'Modelamiento → Observación → Análisis → Transferencia',
  },
  {
    id: 3,
    title: 'Semana 3 — Práctica Guiada',
    icon: 'users',
    status: 'Activa',
    implementation: { text: 'Clase ejecutada por el profesor con acompañamiento', actor: 'Profesor' },
    meetings: [
      { text: 'Reunión de retroalimentación post-observación', actor: 'Facilitador' },
    ],
    tasks: [
      { text: 'Implementar estrategias de la clase modelo', actor: 'Profesor' },
      { text: 'Registrar observaciones en rúbrica', actor: 'Facilitador' },
    ],
    deliverables: { text: 'Rúbrica de observación completada', actor: 'Facilitador' },
    flow: 'Práctica → Observación → Feedback → Mejora',
  },
  {
    id: 4,
    title: 'Semana 4 — Iteración',
    icon: 'refresh-cw',
    status: 'Activa',
    implementation: { text: 'Segunda iteración de clase con ajustes incorporados', actor: 'Profesor' },
    meetings: [
      { text: 'Sesión de análisis de evidencias', actor: 'Facilitador + Profesor' },
    ],
    tasks: [
      { text: 'Ajustar planificación según retroalimentación', actor: 'Profesor' },
      { text: 'Documentar cambios y resultados observados', actor: 'Facilitador' },
    ],
    deliverables: { text: 'Planificación ajustada con evidencia de mejora', actor: 'Profesor' },
    flow: 'Ajuste → Ejecución → Evaluación → Documentación',
  },
  {
    id: 5,
    title: 'Semana 5 — Autonomía',
    icon: 'rocket',
    status: 'Activa',
    implementation: { text: 'Clase autónoma del profesor sin intervención directa', actor: 'Profesor' },
    meetings: [
      { text: 'Reunión de cierre de ciclo', actor: 'Facilitador + Profesor' },
    ],
    tasks: [
      { text: 'Ejecutar clase de manera autónoma', actor: 'Profesor' },
      { text: 'Completar autoevaluación reflexiva', actor: 'Profesor' },
    ],
    deliverables: { text: 'Autoevaluación y portafolio de evidencias', actor: 'Profesor' },
    flow: 'Autonomía → Reflexión → Consolidación',
  },
  {
    id: 6,
    title: 'Semana 6 — Comunidad de Práctica',
    icon: 'message-circle',
    status: 'Colaboración',
    meetings: [
      { text: 'Círculo de aprendizaje entre pares', actor: 'Profesores' },
      { text: 'Presentación de buenas prácticas', actor: 'Profesor destacado' },
    ],
    tasks: [
      { text: 'Compartir experiencia exitosa con colegas', actor: 'Profesor' },
      { text: 'Facilitar intercambio de estrategias', actor: 'Facilitador' },
    ],
    deliverables: { text: 'Repositorio de buenas prácticas compartidas', actor: 'Equipo' },
    flow: 'Intercambio → Documentación → Difusión',
  },
  {
    id: 7,
    title: 'Semana 7 — Evaluación de Impacto',
    icon: 'bar-chart-2',
    status: 'Evaluación',
    meetings: [
      { text: 'Reunión de análisis de resultados', actor: 'Equipo completo' },
    ],
    tasks: [
      { text: 'Analizar datos de progreso estudiantil', actor: 'Facilitador' },
      { text: 'Comparar indicadores pre y post intervención', actor: 'Facilitador' },
    ],
    deliverables: { text: 'Informe de impacto con métricas clave', actor: 'Facilitador' },
    flow: 'Datos → Análisis → Informe → Socialización',
  },
  {
    id: 8,
    title: 'Semana 8 — Sostenibilidad',
    icon: 'shield',
    status: 'Cierre',
    meetings: [
      { text: 'Reunión de planificación del siguiente ciclo', actor: 'Equipo directivo' },
    ],
    tasks: [
      { text: 'Definir plan de sostenibilidad y seguimiento', actor: 'Facilitador' },
      { text: 'Establecer metas para el próximo ciclo', actor: 'Equipo' },
    ],
    deliverables: { text: 'Plan de sostenibilidad y hoja de ruta', actor: 'Equipo' },
    flow: 'Cierre → Planificación → Compromiso → Nuevo Ciclo',
  },
];
