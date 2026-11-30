/* Catálogo centralizado para Ofertas y Liderazgo y Desarrollo.
   Duraciones: paquetes y temarios proporcionados por STEM; títulos Bama generalizados. */
export const paquetesTecnicos = [
  {
    "id": "seguridad-industrial",
    "nombre": "Seguridad Industrial Completa",
    "horas": 24,
    "cursos": [
      {
        "nombre": "Seguridad en Riesgos Eléctricos",
        "horas": 8
      },
      {
        "nombre": "Seguridad en Trabajos en Altura",
        "horas": 8
      },
      {
        "nombre": "Seguridad en Espacios Confinados",
        "horas": 8
      }
    ]
  },
  {
    "id": "mantenimiento",
    "nombre": "Mantenimiento Industrial Pro",
    "horas": 68,
    "cursos": [
      {
        "nombre": "Mantenimiento",
        "horas": 24
      },
      {
        "nombre": "Neumática e Hidráulica",
        "horas": 12
      },
      {
        "nombre": "Instrumentación y Control",
        "horas": 16
      },
      {
        "nombre": "PLC",
        "horas": 16
      }
    ],
    "variante": "Variante reducida de 52 horas: Mantenimiento, Neumática e Hidráulica e Instrumentación y Control."
  },
  {
    "id": "diseno",
    "nombre": "Diseño y Manufactura Digital",
    "horas": 132,
    "cursos": [
      {
        "nombre": "Dibujo Mecánico",
        "horas": 48
      },
      {
        "nombre": "AutoCAD",
        "horas": 36
      },
      {
        "nombre": "SolidWorks",
        "horas": 48
      }
    ]
  },
  {
    "id": "automatizacion",
    "nombre": "Automatización y Control Básico",
    "horas": 60,
    "cursos": [
      {
        "nombre": "PLC",
        "horas": 16
      },
      {
        "nombre": "Instrumentación y Control",
        "horas": 16
      },
      {
        "nombre": "Control de Máquinas Eléctricas",
        "horas": 16
      },
      {
        "nombre": "Neumática e Hidráulica",
        "horas": 12
      }
    ]
  },
  {
    "id": "calidad",
    "nombre": "Calidad + Metrología",
    "horas": 72,
    "cursos": [
      {
        "nombre": "Calidad",
        "horas": 36
      },
      {
        "nombre": "Metrología y Normalización",
        "horas": 36
      }
    ]
  },
  {
    "id": "administrativo",
    "nombre": "Administrativo-Técnico",
    "horas": 108,
    "cursos": [
      {
        "nombre": "Informática y Diseño",
        "horas": 48
      },
      {
        "nombre": "Gestión de Proyectos",
        "horas": 36
      },
      {
        "nombre": "Contabilidad y Costos",
        "horas": 24
      }
    ]
  },
  {
    "id": "energia",
    "nombre": "Energía y HVAC",
    "horas": 54,
    "cursos": [
      {
        "nombre": "Sistemas de Generación de Energía",
        "horas": 30
      },
      {
        "nombre": "Refrigeración y Aire Acondicionado",
        "horas": 24
      }
    ]
  },
  {
    "id": "programacion",
    "nombre": "Programación",
    "horas": 60,
    "cursos": [
      {
        "nombre": "Algoritmos y Programación",
        "horas": 36
      },
      {
        "nombre": "Métodos Numéricos",
        "horas": 24
      }
    ]
  }
];

export const cursosLiderazgo = [
  {
    "id": "pensamiento-critico",
    "nombre": "Pensamiento crítico y análisis de causa raíz",
    "horas": 12,
    "categoria": "Ulises",
    "objetivo": "Diferenciar síntomas y causas para proponer soluciones fundamentadas a problemas laborales.",
    "modulos": [
      {
        "nombre": "Definir con hechos un problema y evitar conclusiones precipitadas",
        "horas": 2
      },
      {
        "nombre": "Técnica de los cinco porqués",
        "horas": 3
      },
      {
        "nombre": "Diagrama de causa y efecto para fallas repetitivas",
        "horas": 3
      },
      {
        "nombre": "Priorización mediante diagrama de Pareto",
        "horas": 2
      },
      {
        "nombre": "Acciones, responsables y verificación",
        "horas": 2
      }
    ],
    "practica": "Análisis colaborativo de un problema operativo simulado.",
    "evidencia": "Diagrama de causa raíz y propuesta de seguimiento."
  },
  {
    "id": "cultura",
    "nombre": "Cultura organizacional: compromiso y aprendizaje",
    "horas": 6,
    "categoria": "Ulises",
    "objetivo": "Fortalecer hábitos de colaboración, compromiso y aprendizaje continuo dentro de la organización.",
    "modulos": [
      {
        "nombre": "Cultura y valores organizacionales aplicados a acciones cotidianas",
        "horas": 1.5
      },
      {
        "nombre": "Compromiso y colaboración entre áreas",
        "horas": 1
      },
      {
        "nombre": "Aprendizaje de errores y mejora diaria",
        "horas": 1.5
      },
      {
        "nombre": "Compromisos observables por equipo",
        "horas": 2
      }
    ],
    "practica": "Resolución grupal de una situación de coordinación o servicio ficticia.",
    "evidencia": "Compromisos concretos e indicador de seguimiento."
  },
  {
    "id": "datos-decisiones",
    "nombre": "Análisis de datos para la toma de decisiones",
    "horas": 16,
    "categoria": "Ulises",
    "objetivo": "Tomar decisiones basadas en datos ordenados e indicadores comprensibles, sin estadística avanzada.",
    "modulos": [
      {
        "nombre": "Identificar la pregunta antes de recopilar datos",
        "horas": 3
      },
      {
        "nombre": "Sumas, promedios, porcentajes y comparaciones",
        "horas": 3
      },
      {
        "nombre": "Indicadores operativos y lectura de gráficos",
        "horas": 3
      },
      {
        "nombre": "Escenarios sencillos y riesgos de una decisión",
        "horas": 3
      },
      {
        "nombre": "Caso de negocio con recomendación y evidencia",
        "horas": 4
      }
    ],
    "practica": "Comparar resultados ficticios de dos áreas y proponer una mejora.",
    "evidencia": "Hoja de análisis y recomendación justificada."
  },
  {
    "id": "negociacion",
    "nombre": "Negociación efectiva",
    "horas": 12,
    "categoria": "Ulises",
    "objetivo": "Preparar negociaciones cotidianas y construir acuerdos claros sin afectar relaciones de colaboración.",
    "modulos": [
      {
        "nombre": "Qué negociamos y cómo definir objetivos",
        "horas": 3
      },
      {
        "nombre": "Preguntar, escuchar y comprender intereses",
        "horas": 3
      },
      {
        "nombre": "Manejo respetuoso de desacuerdos y concesiones",
        "horas": 2
      },
      {
        "nombre": "Simulaciones: proveedores, logística y coordinación",
        "horas": 3
      },
      {
        "nombre": "Compromisos de mejora personal",
        "horas": 1
      }
    ],
    "practica": "Simulación de negociación de entregas o coordinación entre departamentos.",
    "evidencia": "Guion de negociación y minuta de acuerdos."
  },
  {
    "id": "proyectos-operativos",
    "nombre": "Gestión de proyectos operativos",
    "horas": 16,
    "categoria": "Ulises",
    "objetivo": "Organizar proyectos de alcance definido desde sus objetivos hasta el seguimiento y cierre.",
    "modulos": [
      {
        "nombre": "Qué es un proyecto y qué problema resuelve",
        "horas": 2
      },
      {
        "nombre": "Definir alcance y entregables",
        "horas": 3
      },
      {
        "nombre": "Responsables, fechas y secuencia de actividades",
        "horas": 4
      },
      {
        "nombre": "Riesgos y comunicación",
        "horas": 3
      },
      {
        "nombre": "Seguimiento y señales de desviación",
        "horas": 2
      },
      {
        "nombre": "Taller de proyecto operativo",
        "horas": 2
      }
    ],
    "practica": "Planear un proyecto de mejora para un área ficticia.",
    "evidencia": "Plan de proyecto de una página, cronograma y responsables."
  },
  {
    "id": "liderazgo-equipos",
    "nombre": "Liderazgo y gestión de equipos",
    "horas": 20,
    "categoria": "Ulises",
    "objetivo": "Aplicar prácticas de supervisión, coordinación y retroalimentación en equipos de trabajo.",
    "modulos": [
      {
        "nombre": "Funciones de liderazgo en la operación diaria",
        "horas": 3
      },
      {
        "nombre": "Comunicación y retroalimentación clara",
        "horas": 4
      },
      {
        "nombre": "Delegar y acordar responsabilidades",
        "horas": 3
      },
      {
        "nombre": "Metas y seguimiento sin micromanagement",
        "horas": 3
      },
      {
        "nombre": "Motivar y desarrollar habilidades del equipo",
        "horas": 3
      },
      {
        "nombre": "Resolver desacuerdos y atender errores",
        "horas": 2
      },
      {
        "nombre": "Prácticas y compromisos observables",
        "horas": 2
      }
    ],
    "practica": "Simular reuniones breves y conversaciones de retroalimentación.",
    "evidencia": "Lista de verificación de liderazgo y plan de mejora."
  },
  {
    "id": "vision-negocio",
    "nombre": "Visión de negocio y casos de negocio",
    "horas": 16,
    "categoria": "Ulises",
    "objetivo": "Identificar oportunidades y expresar su valor potencial mediante costos, beneficios y riesgos.",
    "modulos": [
      {
        "nombre": "Generación de valor en una organización",
        "horas": 2
      },
      {
        "nombre": "Detectar problemas y oportunidades concretas",
        "horas": 3
      },
      {
        "nombre": "Definir indicadores de éxito",
        "horas": 3
      },
      {
        "nombre": "Estimar costos, ahorros y escenarios básicos",
        "horas": 4
      },
      {
        "nombre": "Construir y explicar el caso de negocio",
        "horas": 4
      }
    ],
    "practica": "Evaluar un proyecto ficticio de mejora con costos y beneficios estimados.",
    "evidencia": "Caso de negocio de una página y hoja de cálculo con supuestos."
  },
  {
    "id": "comunicacion",
    "nombre": "Comunicación efectiva y asertiva en el entorno laboral",
    "horas": 12,
    "categoria": "Nuevos Soft Skills",
    "objetivo": "Transmitir mensajes claros, escuchar activamente y sostener conversaciones laborales productivas.",
    "modulos": [
      {
        "nombre": "Fundamentos de la comunicación laboral: mensaje, canales y barreras",
        "horas": 2
      },
      {
        "nombre": "Escucha activa y comprensión del interlocutor",
        "horas": 2
      },
      {
        "nombre": "Asertividad y conversaciones difíciles",
        "horas": 3
      },
      {
        "nombre": "Comunicación escrita y coordinación entre áreas",
        "horas": 2
      },
      {
        "nombre": "Retroalimentación y práctica integradora",
        "horas": 3
      }
    ],
    "practica": "Simulación de malentendidos y rediseño de instrucciones y acuerdos.",
    "evidencia": "Guía de comunicación, mensaje escrito mejorado y acuerdos."
  },
  {
    "id": "equipos-conflictos",
    "nombre": "Trabajo en equipo y resolución de conflictos laborales",
    "horas": 12,
    "categoria": "Nuevos Soft Skills",
    "objetivo": "Fortalecer la colaboración y aplicar un proceso estructurado para resolver conflictos laborales.",
    "modulos": [
      {
        "nombre": "Equipos efectivos y roles de colaboración",
        "horas": 2
      },
      {
        "nombre": "Confianza, coordinación y comunicación colaborativa",
        "horas": 2
      },
      {
        "nombre": "Identificación y prevención de conflictos",
        "horas": 3
      },
      {
        "nombre": "Resolución de conflictos y acuerdos colaborativos",
        "horas": 3
      },
      {
        "nombre": "Simulación y plan de colaboración",
        "horas": 2
      }
    ],
    "practica": "Resolver en equipo un desacuerdo ficticio de prioridades.",
    "evidencia": "Acuerdo de colaboración con responsables y plazos."
  },
  {
    "id": "adaptabilidad",
    "nombre": "Adaptabilidad y gestión del cambio organizacional",
    "horas": 10,
    "categoria": "Nuevos Soft Skills",
    "objetivo": "Desarrollar flexibilidad y aprendizaje para participar de forma constructiva en los cambios organizacionales.",
    "modulos": [
      {
        "nombre": "Comprender el cambio en las organizaciones",
        "horas": 2
      },
      {
        "nombre": "Reacciones y resistencia al cambio",
        "horas": 2
      },
      {
        "nombre": "Flexibilidad y aprendizaje continuo",
        "horas": 2
      },
      {
        "nombre": "Estrategias para implementar cambios",
        "horas": 2
      },
      {
        "nombre": "Caso integrador y plan de adaptación",
        "horas": 2
      }
    ],
    "practica": "Diseñar adopción gradual de una nueva herramienta o procedimiento.",
    "evidencia": "Plan breve de adaptación con responsables y seguimiento."
  },
  {
    "id": "inteligencia-emocional",
    "nombre": "Inteligencia emocional aplicada al trabajo",
    "horas": 12,
    "categoria": "Nuevos Soft Skills",
    "objetivo": "Aplicar autorregulación y empatía para mejorar relaciones y afrontar situaciones laborales tensas.",
    "modulos": [
      {
        "nombre": "Autoconciencia emocional en el entorno laboral",
        "horas": 2
      },
      {
        "nombre": "Autorregulación y respuestas ante presión",
        "horas": 3
      },
      {
        "nombre": "Empatía y escucha interpersonal",
        "horas": 2
      },
      {
        "nombre": "Emociones en conflictos y conversaciones difíciles",
        "horas": 3
      },
      {
        "nombre": "Práctica integradora y compromisos personales",
        "horas": 2
      }
    ],
    "practica": "Simulación de una conversación difícil bajo presión.",
    "evidencia": "Plan personal de autorregulación y guion de conversación empática."
  },
  {
    "id": "gestion-tiempo",
    "nombre": "Gestión del tiempo, prioridades y productividad laboral",
    "horas": 8,
    "categoria": "Nuevos Soft Skills",
    "objetivo": "Organizar actividades y prioridades para cumplir compromisos y reducir interrupciones.",
    "modulos": [
      {
        "nombre": "Diagnóstico del uso del tiempo",
        "horas": 1.5
      },
      {
        "nombre": "Priorización y definición de objetivos",
        "horas": 2
      },
      {
        "nombre": "Planeación diaria y semanal",
        "horas": 2
      },
      {
        "nombre": "Interrupciones, reuniones y productividad sostenible",
        "horas": 1.5
      },
      {
        "nombre": "Taller de aplicación y seguimiento",
        "horas": 1
      }
    ],
    "practica": "Reorganizar una jornada laboral simulada ante urgencias y plazos.",
    "evidencia": "Matriz de prioridades y plan semanal."
  }
];
