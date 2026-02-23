export interface WorkflowStep {
  role: string;
  task: string;
  color: string;
}

export const workflowSteps: WorkflowStep[] = [
  { role: 'Facilitador', task: 'Diseño de Sesión', color: 'text-blue-600 bg-blue-50' },
  { role: 'Profesor', task: 'Ejecución en Aula', color: 'text-green-600 bg-green-50' },
  { role: 'Facilitador', task: 'Observación y Feedback', color: 'text-purple-600 bg-purple-50' },
  { role: 'Profesor', task: 'Reflexión y Ajuste', color: 'text-amber-600 bg-amber-50' },
  { role: 'Equipo', task: 'Validación de Resultados', color: 'text-rose-600 bg-rose-50' },
];
