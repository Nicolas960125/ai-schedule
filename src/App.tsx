import { useState, useRef, useEffect } from 'react';
import { useReactToPrint } from 'react-to-print';
import {
  Download,
  ChevronDown,
  Users,
  MessageSquare,
  ClipboardList,
  CheckCircle,
  Target,
  Settings,
  FileText,
  UserCircle,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize
} from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { workflowSteps } from './data/workflow';
import { weeks } from './data/weeks';

export default function App() {
  const [selectedWeek, setSelectedWeek] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    contentRef,
    documentTitle: 'Plan_de_Implementacion_Semanal',
    pageStyle: `
      @page {
        size: landscape;
        margin: 0.8cm;
      }
      @media print {
        body {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
      }
    `,
  });

  // Navegación con teclado
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          goToPreviousWeek();
          break;
        case 'ArrowRight':
          e.preventDefault();
          goToNextWeek();
          break;
        case 'Escape':
          if (isFullscreen) {
            exitFullscreen();
          }
          break;
        case '0':
        case '1':
        case '2':
        case '3':
        case '4':
        case '5':
        case '6':
        case '7':
        case '8':
          e.preventDefault();
          const weekNum = parseInt(e.key);
          if (weekNum < weeks.length) {
            setSelectedWeek(weekNum);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedWeek, isFullscreen]);

  const goToNextWeek = () => {
    setSelectedWeek((prev) => (prev < weeks.length - 1 ? prev + 1 : prev));
  };

  const goToPreviousWeek = () => {
    setSelectedWeek((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().then(() => {
        setIsFullscreen(true);
      });
    } else {
      exitFullscreen();
    }
  };

  const exitFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      });
    }
  };

  // Obtener el ícono dinámicamente
  const getIconComponent = (iconName: string) => {
    const formattedName = iconName
      .split('-')
      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
      .join('');
    return (LucideIcons as any)[formattedName];
  };

  return (
    <div
      ref={containerRef}
      className={`min-h-screen bg-slate-100 p-4 md:p-8 text-slate-900 ${isFullscreen ? 'bg-slate-900' : ''}`}
    >
      {/* Controles superiores */}
      <div className="no-print fixed top-6 right-6 z-50 flex gap-3">
        <button
          onClick={toggleFullscreen}
          className="bg-slate-700 hover:bg-slate-800 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 font-semibold transition-all hover:shadow-xl hover:scale-105"
          title={isFullscreen ? "Salir de pantalla completa (ESC)" : "Modo presentación (F11)"}
        >
          {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
        </button>
        <button
          onClick={() => handlePrint()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-lg flex items-center gap-2 font-semibold transition-all hover:shadow-xl hover:scale-105"
        >
          <Download className="w-5 h-5" />
          Exportar a PDF
        </button>
      </div>

      <div ref={contentRef} className="print-container">
        <div className="max-w-4xl mx-auto">
          {/* Cabecera */}
          <header className={`mb-6 text-center print-header ${isFullscreen ? 'text-white' : ''}`}>
            <h1 className={`text-3xl font-extrabold mb-2 tracking-tight ${isFullscreen ? 'text-white' : 'text-slate-800'}`}>
              Plan de Implementación
            </h1>
            <p className={`text-sm max-w-xl mx-auto italic ${isFullscreen ? 'text-slate-300' : 'text-slate-500'}`}>
              Ruta estratégica con asignación de responsables para Facilitadores pedagógicos y Profesores.
            </p>
          </header>

          {/* Leyenda de Roles */}
          <div className="mb-8 text-center animate-fade-in">
            <h3 className={`text-[9px] font-black uppercase tracking-widest mb-3 ${isFullscreen ? 'text-slate-400' : 'text-slate-400'}`}>
              Cadena de Valor Pedagógica
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {workflowSteps.map((step, idx) => (
                <div
                  key={idx}
                  className={`px-3 py-1.5 rounded-lg border text-[9px] font-bold uppercase ${step.color} border-current shadow-sm`}
                >
                  <span className="opacity-70">{step.role}:</span> {step.task}
                </div>
              ))}
            </div>
          </div>

          {/* Menú de Semanas en Dos Hileras */}
          <div className="flex justify-center mb-10 no-print">
            <div className="grid grid-cols-5 gap-2 max-w-md w-full">
              {weeks.map((week) => {
                const IconComponent = getIconComponent(week.icon);
                return (
                  <button
                    key={week.id}
                    onClick={() => setSelectedWeek(week.id)}
                    className={`aspect-square flex flex-col items-center justify-center p-1.5 rounded-xl transition-all duration-300 border-2 ${
                      selectedWeek === week.id
                        ? 'bg-blue-600 text-white border-blue-600 shadow-lg scale-105 z-10'
                        : `${isFullscreen ? 'bg-slate-800 text-slate-400 border-slate-700' : 'bg-white text-slate-400 border-transparent'} hover:border-blue-200 hover:bg-blue-50`
                    }`}
                  >
                    <div className={`mb-1 ${selectedWeek === week.id ? 'text-white' : 'text-blue-500'}`}>
                      {IconComponent && <IconComponent className="w-4 h-4" />}
                    </div>
                    <span className="text-[9px] font-black uppercase tracking-tighter">
                      Sem. {week.id}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navegación con flechas - Visible en modo presentación */}
          <div className="no-print flex justify-between items-center mb-6 max-w-4xl mx-auto">
            <button
              onClick={goToPreviousWeek}
              disabled={selectedWeek === 0}
              className={`p-3 rounded-full transition-all ${
                selectedWeek === 0
                  ? 'opacity-30 cursor-not-allowed bg-slate-300'
                  : `${isFullscreen ? 'bg-slate-700 hover:bg-slate-600' : 'bg-white hover:bg-blue-50'} shadow-lg hover:scale-110`
              }`}
              title="Semana anterior (←)"
            >
              <ChevronLeft className={`w-6 h-6 ${isFullscreen ? 'text-white' : 'text-slate-700'}`} />
            </button>

            <div className={`text-sm font-semibold ${isFullscreen ? 'text-slate-300' : 'text-slate-500'}`}>
              Use ← → para navegar | 0-8 para ir directo | ESC para salir
            </div>

            <button
              onClick={goToNextWeek}
              disabled={selectedWeek === weeks.length - 1}
              className={`p-3 rounded-full transition-all ${
                selectedWeek === weeks.length - 1
                  ? 'opacity-30 cursor-not-allowed bg-slate-300'
                  : `${isFullscreen ? 'bg-slate-700 hover:bg-slate-600' : 'bg-white hover:bg-blue-50'} shadow-lg hover:scale-110`
              }`}
              title="Semana siguiente (→)"
            >
              <ChevronRight className={`w-6 h-6 ${isFullscreen ? 'text-white' : 'text-slate-700'}`} />
            </button>
          </div>

          {/* Panel de Despliegue de Información */}
          <div className="relative">
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-slate-400 no-print">
              <ChevronDown className="w-6 h-6 animate-bounce opacity-40" />
            </div>

            <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden transition-all duration-300">
              {/* Título de la Semana Seleccionada */}
              <div className="bg-slate-800 px-6 py-5 text-white flex items-center justify-between">
                <div>
                  <span className="bg-blue-500 text-white text-[9px] font-black px-2.5 py-0.5 rounded-full uppercase mb-1 inline-block shadow-sm">
                    {weeks[selectedWeek].status}
                  </span>
                  <h2 className="text-2xl font-bold tracking-tight">{weeks[selectedWeek].title}</h2>
                </div>
                <div className="bg-white/10 p-3 rounded-xl">
                  {(() => {
                    const IconComponent = getIconComponent(weeks[selectedWeek].icon);
                    return IconComponent && <IconComponent className="w-8 h-8 text-blue-300" />;
                  })()}
                </div>
              </div>

              <div className="p-6 md:p-10 space-y-8">
                {/* Sección: Ejecución en Aula */}
                {weeks[selectedWeek].implementation && (
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-2xl shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-blue-800 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                        <Target className="w-4 h-4" /> Acción en Aula (Open Class)
                      </h3>
                      <span className="bg-blue-200 text-blue-700 text-[8px] font-bold px-2 py-0.5 rounded uppercase">
                        Resp: {weeks[selectedWeek].implementation.actor}
                      </span>
                    </div>
                    <p className="text-blue-900 text-base font-semibold">
                      {weeks[selectedWeek].implementation.text}
                    </p>
                  </div>
                )}

                {/* Sección Central: Tareas y Reuniones */}
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Reuniones */}
                  {weeks[selectedWeek].meetings && (
                    <div>
                      <h3 className="text-slate-400 text-[9px] font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                        <Users className="w-4 h-4 text-slate-300" /> Reuniones Clave
                      </h3>
                      <div className="space-y-3">
                        {weeks[selectedWeek].meetings.map((m, i) => (
                          <div
                            key={i}
                            className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 hover:bg-white hover:shadow-sm transition-all group"
                          >
                            <div className="flex justify-between items-start mb-1">
                              <MessageSquare className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                              <span className="text-[8px] font-bold text-slate-400 group-hover:text-blue-500 transition-colors uppercase text-right leading-tight ml-2">
                                {m.actor}
                              </span>
                            </div>
                            <p className="text-slate-700 text-xs font-semibold leading-tight mt-1">{m.text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Acciones del Facilitador/Profesor */}
                  {(weeks[selectedWeek].tasks || weeks[selectedWeek].actions) && (
                    <div>
                      <h3 className="text-slate-400 text-[9px] font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                        <ClipboardList className="w-4 h-4 text-slate-300" /> Tareas y Seguimiento
                      </h3>
                      <ul className="space-y-2.5">
                        {(weeks[selectedWeek].tasks || weeks[selectedWeek].actions)!.map((item, i) => (
                          <li
                            key={i}
                            className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex flex-col gap-1.5 hover:border-blue-200 transition-all"
                          >
                            <div className="flex items-start gap-3">
                              <CheckCircle
                                className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                                  weeks[selectedWeek].tasks ? 'text-green-500' : 'text-blue-400'
                                }`}
                              />
                              <span className="text-xs font-medium leading-tight text-slate-700">
                                {item.text}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 ml-7">
                              <UserCircle className="w-3 h-3 text-slate-300" />
                              <span className="text-[9px] font-bold text-slate-400 uppercase">{item.actor}</span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Pie de Ficha: Entregables y Flujo */}
                {(weeks[selectedWeek].deliverables || weeks[selectedWeek].flow) && (
                  <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <div className="grid sm:grid-cols-2 gap-6">
                      {weeks[selectedWeek].deliverables && (
                        <div>
                          <h4 className="text-amber-700 text-[9px] font-black uppercase mb-2 flex items-center gap-2">
                            <FileText className="w-3.5 h-3.5" /> Entregable
                          </h4>
                          <div className="flex flex-col gap-1">
                            <p className="text-slate-800 text-sm font-bold">
                              {weeks[selectedWeek].deliverables.text}
                            </p>
                            <span className="text-[9px] font-bold text-amber-600 uppercase">
                              Responsable: {weeks[selectedWeek].deliverables.actor}
                            </span>
                          </div>
                        </div>
                      )}
                      {weeks[selectedWeek].flow && (
                        <div>
                          <h4 className="text-purple-700 text-[9px] font-black uppercase mb-2 flex items-center gap-2">
                            <Settings className="w-3.5 h-3.5" /> Ruta de Validación
                          </h4>
                          <div className="bg-purple-100/40 p-2.5 rounded-lg border border-purple-200">
                            <p className="text-purple-900 text-[10px] font-bold leading-tight uppercase tracking-tighter">
                              {weeks[selectedWeek].flow}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Marcador de Proceso */}
              <div className="bg-slate-900 p-3 text-center no-print">
                <div className="flex justify-center gap-1.5">
                  {weeks.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 rounded-full transition-all duration-300 cursor-pointer hover:bg-blue-400 ${
                        i === selectedWeek ? 'w-6 bg-blue-500' : 'w-1.5 bg-slate-700'
                      }`}
                      onClick={() => setSelectedWeek(i)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}