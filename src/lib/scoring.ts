export interface Answer {
  groupId: number;
  most: number; // index of the option chosen as MOST
  least: number; // index of the option chosen as LEAST
}

export interface DISCScores {
  D: number;
  I: number;
  S: number;
  C: number;
}

export interface DISCProfile {
  natural: DISCScores;       // "Yo soy" – perfil natural (MOST)
  adapted: DISCScores;       // "Yo debería" – perfil adaptado (inverse of LEAST)
  difference: DISCScores;    // difference between natural and adapted
  dominantStyle: string;
  secondaryStyle: string;
  profilePattern: string;
  intensityLevel: DISCScores; // 0-100 percentile
  consistencyIndex: number;  // 0-100
}

import { questionGroups } from "@/data/questions";

const DIMENSIONS = ["D", "I", "S", "C"] as const;

export function calculateProfile(answers: Answer[]): DISCProfile {
  // Raw tallies
  const mostCounts: DISCScores = { D: 0, I: 0, S: 0, C: 0 };
  const leastCounts: DISCScores = { D: 0, I: 0, S: 0, C: 0 };

  for (const answer of answers) {
    const group = questionGroups.find((g) => g.id === answer.groupId);
    if (!group) continue;
    const mostDim = group.options[answer.most].dimension;
    const leastDim = group.options[answer.least].dimension;
    mostCounts[mostDim]++;
    leastCounts[leastDim]++;
  }

  // Natural profile: based on MOST selections (raw → intensity)
  const totalGroups = answers.length; // normally 28
  const natural: DISCScores = {
    D: Math.round((mostCounts.D / totalGroups) * 100),
    I: Math.round((mostCounts.I / totalGroups) * 100),
    S: Math.round((mostCounts.S / totalGroups) * 100),
    C: Math.round((mostCounts.C / totalGroups) * 100),
  };

  // Adapted profile: based on what was NOT chosen as LEAST
  const adapted: DISCScores = {
    D: Math.round(((totalGroups - leastCounts.D) / totalGroups) * 100),
    I: Math.round(((totalGroups - leastCounts.I) / totalGroups) * 100),
    S: Math.round(((totalGroups - leastCounts.S) / totalGroups) * 100),
    C: Math.round(((totalGroups - leastCounts.C) / totalGroups) * 100),
  };

  const difference: DISCScores = {
    D: Math.abs(natural.D - adapted.D),
    I: Math.abs(natural.I - adapted.I),
    S: Math.abs(natural.S - adapted.S),
    C: Math.abs(natural.C - adapted.C),
  };

  // Convert to intensity percentiles (bell curve approximation)
  const intensityLevel = toPercentiles(natural);

  // Determine dominant and secondary
  const sorted = DIMENSIONS.slice().sort(
    (a, b) => intensityLevel[b] - intensityLevel[a]
  );
  const dominantStyle = sorted[0];
  const secondaryStyle = sorted[1];

  // Profile pattern name
  const profilePattern = getProfilePattern(intensityLevel, dominantStyle, secondaryStyle);

  // Consistency index (how aligned natural vs adapted)
  const totalDiff = DIMENSIONS.reduce((s, d) => s + difference[d], 0);
  const consistencyIndex = Math.max(0, Math.round(100 - totalDiff * 0.8));

  return {
    natural,
    adapted,
    difference,
    dominantStyle,
    secondaryStyle,
    profilePattern,
    intensityLevel,
    consistencyIndex,
  };
}

function toPercentiles(scores: DISCScores): DISCScores {
  // Map 0-100 raw → 0-100 percentile with sigmoid-like transformation
  const transform = (v: number) => {
    const normalized = v / 100;
    const sigmoid = 1 / (1 + Math.exp(-6 * (normalized - 0.25)));
    return Math.round(sigmoid * 100);
  };
  return {
    D: transform(scores.D),
    I: transform(scores.I),
    S: transform(scores.S),
    C: transform(scores.C),
  };
}

function getProfilePattern(
  intensity: DISCScores,
  dominant: string,
  secondary: string
): string {
  const high = (d: string) => intensity[d as keyof DISCScores] >= 60;
  const low = (d: string) => intensity[d as keyof DISCScores] < 40;

  if (high("D") && high("I") && low("S") && low("C")) return "Promotor";
  if (high("D") && low("I") && low("S") && high("C")) return "Director";
  if (high("D") && low("I") && low("S") && low("C")) return "Orientado a Resultados";
  if (low("D") && high("I") && high("S") && low("C")) return "Consejero";
  if (low("D") && high("I") && low("S") && low("C")) return "Comunicador";
  if (low("D") && low("I") && high("S") && high("C")) return "Coordinador";
  if (low("D") && low("I") && high("S") && low("C")) return "Especialista";
  if (low("D") && low("I") && low("S") && high("C")) return "Analista";
  if (high("D") && high("I")) return "Creativo";
  if (high("I") && high("S")) return "Facilitador";
  if (high("S") && high("C")) return "Planificador";
  if (high("D") && high("C")) return "Perfeccionista";

  return `${dominant}${secondary} - Patrón Mixto`;
}

// ─── Descriptive content for the PDA-like report ───

export interface ProfileDescriptions {
  generalDescription: string;
  strengths: string[];
  areasForDevelopment: string[];
  communicationStyle: string;
  leadershipStyle: string;
  decisionMaking: string;
  underPressure: string;
  motivators: string[];
  idealEnvironment: string[];
  behavioralTendencies: string;
  teamRole: string;
}

export function getProfileDescriptions(
  profile: DISCProfile
): ProfileDescriptions {
  const { dominantStyle, secondaryStyle, intensityLevel } = profile;
  const key = `${dominantStyle}${secondaryStyle}`;

  const descriptions: Record<string, ProfileDescriptions> = {
    DI: {
      generalDescription:
        "Usted presenta un perfil orientado a la acción y a la influencia social. Es una persona que busca resultados de forma rápida y eficiente, mientras mantiene relaciones interpersonales activas y entusiastas. Su combinación de determinación y carisma le permite liderar equipos hacia objetivos ambiciosos, generando entusiasmo en quienes le rodean.",
      strengths: [
        "Liderazgo carismático y orientado a resultados",
        "Capacidad para motivar y movilizar equipos",
        "Toma de decisiones rápida y asertiva",
        "Visión estratégica con habilidad para comunicarla",
        "Alta energía y dinamismo en el trabajo",
        "Capacidad de negociación y persuasión",
      ],
      areasForDevelopment: [
        "Puede ser impaciente con procesos detallados",
        "Tendencia a asumir riesgos sin análisis profundo",
        "Necesita desarrollar mayor escucha activa",
        "Puede pasar por alto los sentimientos de otros en la prisa por resultados",
        "Beneficiaría de mayor atención al seguimiento y detalle",
      ],
      communicationStyle:
        "Comunicación directa, enérgica y persuasiva. Prefiere conversaciones rápidas y orientadas a soluciones. Utiliza un lenguaje dinámico y motivador, enfocándose en el panorama general más que en los detalles.",
      leadershipStyle:
        "Líder visionario y carismático. Inspira a su equipo con entusiasmo y los impulsa hacia metas ambiciosas. Delega con facilidad y espera resultados rápidos. Crea ambientes de trabajo dinámicos y competitivos.",
      decisionMaking:
        "Toma decisiones rápidas basadas en intuición y visión general. Prefiere actuar y ajustar sobre la marcha antes que analizar exhaustivamente. Confía en su instinto y en su capacidad de influir en los resultados.",
      underPressure:
        "Bajo presión, puede volverse más autoritario y exigente. Su nivel de impaciencia aumenta y puede tomar decisiones precipitadas. Sin embargo, su capacidad de liderazgo natural suele emerger con fuerza en momentos de crisis.",
      motivators: [
        "Nuevos desafíos y proyectos ambiciosos",
        "Reconocimiento público por logros",
        "Libertad para tomar decisiones",
        "Oportunidades de crecimiento y avance",
        "Interacción social y networking",
      ],
      idealEnvironment: [
        "Ambiente dinámico y competitivo",
        "Libertad para innovar y tomar riesgos",
        "Metas claras con autonomía para alcanzarlas",
        "Interacción frecuente con personas",
        "Cultura de reconocimiento al desempeño",
      ],
      behavioralTendencies:
        "Tiende a ser enérgico, expresivo y orientado hacia la acción. Se mueve rápidamente entre tareas y busca constantemente nuevas oportunidades. Es naturalmente sociable y competitivo, lo que le permite conectar con otros mientras persigue sus objetivos.",
      teamRole:
        "En equipo, asume naturalmente el rol de líder o promotor de ideas. Motiva al grupo, establece dirección clara y genera entusiasmo. Es el catalizador que impulsa al equipo hacia nuevas metas.",
    },
    DS: {
      generalDescription:
        "Usted combina la determinación y orientación a resultados con una base de estabilidad y persistencia. Es una persona que busca alcanzar metas ambiciosas de manera consistente y confiable. Su perfil muestra una combinación poco común de urgencia por resultados con la paciencia necesaria para sostener esfuerzos a largo plazo.",
      strengths: [
        "Perseverancia excepcional hacia las metas",
        "Balance entre acción y estabilidad",
        "Capacidad de liderar con consistencia",
        "Determinación sostenida en el tiempo",
        "Confiabilidad en la entrega de resultados",
        "Manejo efectivo de proyectos a largo plazo",
      ],
      areasForDevelopment: [
        "Puede resistirse a cambios inesperados",
        "Tendencia a la obstinación en su enfoque",
        "Necesita trabajar en flexibilidad ante nuevas ideas",
        "Puede ser poco expresivo emocionalmente",
        "Beneficiaría de mayor apertura a la innovación",
      ],
      communicationStyle:
        "Comunicación directa pero medida. Prefiere datos concretos y planificación clara. Habla con autoridad pero también con calma, transmitiendo seguridad y determinación.",
      leadershipStyle:
        "Líder firme y confiable. Establece dirección clara y mantiene el curso con consistencia. Genera confianza por su constancia y determinación.",
      decisionMaking:
        "Toma decisiones de manera determinada después de evaluar los factores clave. Combina la acción rápida con la consideración de consecuencias a largo plazo.",
      underPressure:
        "Bajo presión, se vuelve más controlador y rígido. Tiende a aferrarse a su plan original y puede ser resistente al input de otros.",
      motivators: [
        "Metas claras y alcanzables",
        "Estabilidad con oportunidades de progreso",
        "Control sobre su entorno de trabajo",
        "Reconocimiento por consistencia y resultados",
        "Proyectos de largo plazo con impacto tangible",
      ],
      idealEnvironment: [
        "Estructura clara con cierta autonomía",
        "Expectativas bien definidas",
        "Ambiente estable pero orientado a resultados",
        "Oportunidades para demostrar competencia",
        "Equipo confiable y comprometido",
      ],
      behavioralTendencies:
        "Combina la urgencia por resultados con la paciencia para el proceso. Es metódico en su acción, persistente ante obstáculos y confiable en sus compromisos.",
      teamRole:
        "En equipo, es el ancla que mantiene al grupo enfocado y avanzando consistentemente. Aporta determinación y estabilidad al grupo.",
    },
    DC: {
      generalDescription:
        "Usted presenta un perfil orientado tanto a resultados como a la calidad y precisión. Es una persona exigente consigo misma y con los demás, que busca la excelencia en todo lo que emprende. Combina la ambición por lograr metas con un rigor analítico que le permite tomar decisiones bien fundamentadas.",
      strengths: [
        "Estándares de calidad excepcionales",
        "Pensamiento estratégico con ejecución disciplinada",
        "Análisis riguroso para la toma de decisiones",
        "Independencia y autosuficiencia",
        "Orientación a resultados con atención al detalle",
        "Capacidad de identificar y resolver problemas complejos",
      ],
      areasForDevelopment: [
        "Puede ser excesivamente crítico con otros",
        "Tendencia al perfeccionismo paralizante",
        "Necesita desarrollar mayor empatía interpersonal",
        "Puede ser inflexible ante enfoques diferentes",
        "Beneficiaría de mayor delegación y confianza en otros",
      ],
      communicationStyle:
        "Comunicación directa, lógica y basada en datos. Prefiere presentaciones bien estructuradas con evidencia sólida. Puede parecer frío o distante en su comunicación.",
      leadershipStyle:
        "Líder exigente y orientado a la excelencia. Establece estándares altos y espera competencia técnica de su equipo. Lidera con el ejemplo y con datos.",
      decisionMaking:
        "Toma decisiones basadas en análisis exhaustivo y datos concretos. No se apresura, pero cuando decide, actúa con determinación y convicción.",
      underPressure:
        "Bajo presión, se vuelve más exigente y perfeccionista. Puede volverse excesivamente crítico y distante emocionalmente. Tiende a microgestionar.",
      motivators: [
        "Desafíos intelectuales complejos",
        "Estándares de excelencia claros",
        "Autonomía para trabajar con su propio método",
        "Reconocimiento por competencia técnica",
        "Oportunidades para mejorar sistemas y procesos",
      ],
      idealEnvironment: [
        "Ambiente profesional con altos estándares",
        "Recursos y datos para análisis profundo",
        "Tiempo para hacer las cosas correctamente",
        "Poca política organizacional",
        "Valoración del conocimiento y la competencia",
      ],
      behavioralTendencies:
        "Es analítico, directo y orientado a la calidad. Trabaja con precisión y determinación, buscando siempre la mejor solución posible. Prefiere la lógica sobre las emociones.",
      teamRole:
        "En equipo, aporta rigor analítico y estándares de calidad. Es el que asegura que las decisiones estén bien fundamentadas y que el trabajo cumpla con los más altos estándares.",
    },
    ID: {
      generalDescription:
        "Usted presenta un perfil altamente sociable y orientado a la influencia, complementado con determinación y empuje para lograr resultados. Es una persona naturalmente carismática que conecta fácilmente con otros y los moviliza hacia objetivos comunes. Su entusiasmo es contagioso y su capacidad de persuasión es excepcional.",
      strengths: [
        "Excelentes habilidades de comunicación y persuasión",
        "Capacidad de inspirar y motivar a otros",
        "Networking natural y construcción de relaciones",
        "Creatividad e innovación en la resolución de problemas",
        "Adaptabilidad social en diferentes contextos",
        "Entusiasmo y energía contagiosa",
      ],
      areasForDevelopment: [
        "Puede perder foco por exceso de entusiasmo",
        "Tendencia a comprometerse con demasiados proyectos",
        "Necesita desarrollar mayor seguimiento y cierre",
        "Puede evitar confrontaciones necesarias",
        "Beneficiaría de mayor análisis antes de actuar",
      ],
      communicationStyle:
        "Comunicación expresiva, entusiasta y persuasiva. Utiliza historias, humor y energía emocional para conectar. Prefiere la interacción cara a cara y los ambientes informales.",
      leadershipStyle:
        "Líder inspirador y participativo. Crea ambientes de trabajo energéticos y colaborativos. Motiva a través del entusiasmo y las relaciones personales.",
      decisionMaking:
        "Toma decisiones basadas en intuición y en el impacto que tendrán en las relaciones. Prefiere el consenso pero puede ser asertivo cuando es necesario.",
      underPressure:
        "Bajo presión, puede volverse desorganizado y emocional. Tiende a buscar apoyo social y puede tomar decisiones impulsivas para resolver rápidamente.",
      motivators: [
        "Reconocimiento social y popularidad",
        "Proyectos creativos e innovadores",
        "Trabajo en equipo y colaboración",
        "Libertad de expresión y flexibilidad",
        "Nuevas experiencias y variedad",
      ],
      idealEnvironment: [
        "Ambiente social y colaborativo",
        "Flexibilidad y dinamismo",
        "Oportunidades para presentar y comunicar",
        "Cultura de reconocimiento y celebración",
        "Variedad de proyectos y responsabilidades",
      ],
      behavioralTendencies:
        "Es expresivo, sociable y orientado a las personas. Se mueve rápidamente entre actividades, genera energía en los grupos y busca constantemente nuevas conexiones y oportunidades sociales.",
      teamRole:
        "En equipo, es el comunicador y motivador natural. Mantiene la moral alta, facilita las relaciones entre miembros y aporta creatividad e ideas frescas.",
    },
    IS: {
      generalDescription:
        "Usted presenta un perfil altamente orientado a las personas, combinando sociabilidad con empatía y estabilidad. Es una persona que valora profundamente las relaciones humanas y trabaja para crear ambientes armoniosos. Su capacidad de escucha y genuino interés por los demás le convierten en un excelente consejero y facilitador.",
      strengths: [
        "Empatía excepcional y habilidades interpersonales",
        "Capacidad de crear ambientes de confianza",
        "Escucha activa y comprensión emocional",
        "Paciencia y apoyo hacia los demás",
        "Habilidad para mediar y resolver conflictos",
        "Lealtad y compromiso con las relaciones",
      ],
      areasForDevelopment: [
        "Dificultad para dar retroalimentación negativa",
        "Puede priorizar las relaciones sobre los resultados",
        "Necesita trabajar en asertividad y firmeza",
        "Tendencia a evitar confrontaciones",
        "Puede absorber el estrés emocional de otros",
      ],
      communicationStyle:
        "Comunicación cálida, empática y centrada en las personas. Prefiere conversaciones personales y crea un espacio seguro para que otros se expresen. Escucha más de lo que habla.",
      leadershipStyle:
        "Líder servicial y facilitador. Crea ambientes inclusivos donde todos se sienten valorados. Lidera a través de las relaciones y el apoyo emocional.",
      decisionMaking:
        "Toma decisiones considerando el impacto en las personas y las relaciones. Busca consenso y prefiere soluciones que beneficien a todos.",
      underPressure:
        "Bajo presión, puede volverse pasivo y evitar tomar posición. Tiende a internalizar el estrés y puede tener dificultad para establecer límites.",
      motivators: [
        "Relaciones significativas y auténticas",
        "Ambiente armonioso y colaborativo",
        "Oportunidades de ayudar a otros",
        "Estabilidad y seguridad",
        "Reconocimiento por su contribución al equipo",
      ],
      idealEnvironment: [
        "Ambiente cálido y colaborativo",
        "Relaciones de trabajo cercanas",
        "Estabilidad y previsibilidad",
        "Cultura de apoyo mutuo",
        "Tiempo para construir relaciones",
      ],
      behavioralTendencies:
        "Es cálido, paciente y genuinamente interesado en los demás. Prioriza las relaciones y la armonía, busca crear espacios seguros y se destaca en roles de apoyo y consejería.",
      teamRole:
        "En equipo, es el cohesionador y facilitador. Mantiene las relaciones saludables, apoya emocionalmente a los miembros y crea un ambiente de confianza y colaboración.",
    },
    IC: {
      generalDescription:
        "Usted combina habilidades sociales con un enfoque analítico y orientado a la calidad. Es una persona que puede conectar con otros mientras mantiene altos estándares de trabajo. Su capacidad de comunicar ideas complejas de manera accesible le hace valioso en roles que requieren tanto competencia técnica como habilidades interpersonales.",
      strengths: [
        "Comunicación efectiva de información técnica",
        "Balance entre sociabilidad y análisis",
        "Creatividad fundamentada en datos",
        "Versatilidad en diferentes contextos",
        "Atención al detalle sin perder la perspectiva humana",
        "Persuasión basada en evidencia",
      ],
      areasForDevelopment: [
        "Puede tener tensión interna entre espontaneidad y control",
        "Tendencia a sobre-analizar en situaciones sociales",
        "Necesita trabajar en consistencia de enfoque",
        "Puede ser indeciso entre actuar y analizar",
        "Beneficiaría de mayor enfoque en prioridades",
      ],
      communicationStyle:
        "Comunicación articulada y adaptable. Puede ser tanto expresivo como preciso según la situación. Combina datos con narrativas para persuadir efectivamente.",
      leadershipStyle:
        "Líder comunicativo y orientado a la calidad. Inspira con ideas bien fundamentadas y crea estándares claros mientras mantiene relaciones positivas.",
      decisionMaking:
        "Toma decisiones balanceando datos con el impacto en las personas. Analiza opciones pero también consulta con otros antes de decidir.",
      underPressure:
        "Bajo presión, oscila entre actuar impulsivamente y sobre-analizar. Puede buscar validación excesiva de otros o retirarse a trabajar solo.",
      motivators: [
        "Proyectos que combinen creatividad y análisis",
        "Reconocimiento tanto social como profesional",
        "Oportunidades de aprendizaje continuo",
        "Variedad con estructura",
        "Impacto positivo en las personas a través del trabajo técnico",
      ],
      idealEnvironment: [
        "Ambiente que valore tanto la competencia como las relaciones",
        "Oportunidades para presentar ideas e investigaciones",
        "Cultura de aprendizaje colaborativo",
        "Balance entre trabajo individual y grupal",
        "Estándares de calidad con ambiente positivo",
      ],
      behavioralTendencies:
        "Alterna entre momentos de sociabilidad y periodos de trabajo enfocado y analítico. Busca expresar ideas de calidad y conectar con otros de manera significativa.",
      teamRole:
        "En equipo, aporta tanto energía social como rigor analítico. Es el puente entre el equipo técnico y el humano, facilitando la comunicación de ideas complejas.",
    },
    SD: {
      generalDescription:
        "Usted combina estabilidad y persistencia con determinación para lograr resultados. Es una persona confiable que trabaja de manera consistente hacia sus objetivos, prefiriendo un enfoque metódico pero firme. Su fortaleza radica en sostener esfuerzos a largo plazo con una dirección clara.",
      strengths: [
        "Consistencia y confiabilidad excepcionales",
        "Persistencia ante obstáculos",
        "Balance entre paciencia y acción",
        "Lealtad y compromiso con los proyectos",
        "Capacidad de mantener el enfoque a largo plazo",
        "Estabilidad emocional bajo presión",
      ],
      areasForDevelopment: [
        "Puede ser resistente a cambios rápidos",
        "Tendencia a la rigidez en su método",
        "Necesita mayor flexibilidad y adaptabilidad",
        "Puede ser lento para iniciar nuevos proyectos",
        "Beneficiaría de mayor apertura a ideas innovadoras",
      ],
      communicationStyle:
        "Comunicación calmada, firme y directa. Prefiere información estructurada y tiempo para procesarla. No es dado a las exageraciones.",
      leadershipStyle:
        "Líder consistente y confiable. Establece rutinas efectivas y mantiene al equipo enfocado. Lidera con el ejemplo y con dedicación.",
      decisionMaking:
        "Toma decisiones de manera deliberada y cuidadosa. Evalúa opciones con calma pero actúa con firmeza una vez que decide.",
      underPressure:
        "Bajo presión, se aferra a lo conocido y puede volverse terco. Mantiene la calma exterior pero puede acumular frustración internamente.",
      motivators: [
        "Estabilidad con sentido de propósito",
        "Resultados tangibles a largo plazo",
        "Reconocimiento por lealtad y dedicación",
        "Rutinas efectivas y predecibles",
        "Control sobre su ritmo de trabajo",
      ],
      idealEnvironment: [
        "Ambiente estable con dirección clara",
        "Cambios graduales y planificados",
        "Reconocimiento por dedicación",
        "Equipo comprometido y leal",
        "Tareas bien definidas con objetivos claros",
      ],
      behavioralTendencies:
        "Es constante, determinado y metódico. Trabaja de manera consistente y confiable, prefiriendo la estabilidad con un enfoque claro hacia los resultados.",
      teamRole:
        "En equipo, es el pilar de estabilidad y consistencia. Mantiene al grupo enfocado y aporta la dedicación necesaria para completar proyectos largos.",
    },
    SI: {
      generalDescription:
        "Usted presenta un perfil orientado a las relaciones y la estabilidad. Es una persona cálida, paciente y genuinamente interesada en crear conexiones significativas con los demás. Valora la armonía en su entorno y trabaja activamente para mantenerla, combinando su naturaleza sociable con una base de consistencia y lealtad.",
      strengths: [
        "Excelentes habilidades de relación interpersonal",
        "Paciencia y tolerancia excepcionales",
        "Capacidad de crear ambientes armoniosos",
        "Lealtad y compromiso con las personas",
        "Escucha empática y apoyo emocional",
        "Trabajo en equipo ejemplar",
      ],
      areasForDevelopment: [
        "Dificultad para confrontar problemas directamente",
        "Tendencia a evitar conflictos necesarios",
        "Puede ser demasiado complaciente",
        "Necesita trabajar en asertividad",
        "Puede resistirse a cambios que afecten relaciones",
      ],
      communicationStyle:
        "Comunicación cálida, amigable y no confrontativa. Prefiere conversaciones personales en ambientes relajados. Escucha activamente y responde con empatía.",
      leadershipStyle:
        "Líder facilitador y democrático. Crea consenso y se asegura de que todos se sientan incluidos. Lidera con amabilidad y consistencia.",
      decisionMaking:
        "Toma decisiones buscando el bienestar de todos los involucrados. Prefiere el consenso y evita decisiones que generen conflicto.",
      underPressure:
        "Bajo presión, se vuelve más pasivo y complaciente. Puede internaliztar el estrés y tener dificultad para expresar su desacuerdo.",
      motivators: [
        "Relaciones sólidas y armoniosas",
        "Ambiente de trabajo cálido y colaborativo",
        "Estabilidad y seguridad",
        "Reconocimiento por su contribución al equipo",
        "Oportunidades de ayudar y apoyar a otros",
      ],
      idealEnvironment: [
        "Ambiente familiar y acogedor",
        "Relaciones de trabajo cercanas y estables",
        "Cambios graduales y comunicados",
        "Cultura de apoyo y reconocimiento",
        "Tiempo para construir relaciones de confianza",
      ],
      behavioralTendencies:
        "Es naturalmente cálido, paciente y orientado al equipo. Busca crear y mantener relaciones armoniosas mientras trabaja de manera consistente y leal.",
      teamRole:
        "En equipo, es el cohesionador que mantiene las relaciones saludables y el ambiente positivo. Aporta estabilidad emocional y apoyo a todos los miembros.",
    },
    SC: {
      generalDescription:
        "Usted presenta un perfil orientado a la calidad, la estabilidad y el trabajo metódico. Es una persona que combina la paciencia y consistencia con un alto nivel de atención al detalle y estándares de calidad. Prefiere trabajar en ambientes estructurados donde pueda asegurar la excelencia en cada tarea.",
      strengths: [
        "Atención al detalle excepcional",
        "Consistencia y confiabilidad en la calidad",
        "Paciencia para tareas complejas y prolongadas",
        "Capacidad de seguir procesos y estándares",
        "Trabajo metódico y organizado",
        "Estabilidad emocional y profesional",
      ],
      areasForDevelopment: [
        "Puede ser excesivamente cauteloso",
        "Tendencia a la resistencia al cambio",
        "Necesita desarrollar mayor asertividad",
        "Puede ser lento para tomar decisiones",
        "Beneficiaría de mayor apertura a la improvisación",
      ],
      communicationStyle:
        "Comunicación reservada, precisa y factual. Prefiere la comunicación escrita o formal. Comparte información de manera organizada y bien pensada.",
      leadershipStyle:
        "Líder técnico y orientado a procesos. Establece sistemas y estándares claros. Lidera con competencia y consistencia.",
      decisionMaking:
        "Toma decisiones de manera cautelosa y bien fundamentada. Analiza todas las opciones y sus posibles consecuencias antes de actuar.",
      underPressure:
        "Bajo presión, se vuelve más rígido y detallista. Puede quedarse paralizado por el análisis o aferrarse a procedimientos conocidos.",
      motivators: [
        "Estándares claros de calidad",
        "Ambiente estable y predecible",
        "Reconocimiento por competencia técnica",
        "Tiempo suficiente para hacer las cosas bien",
        "Procesos claros y bien definidos",
      ],
      idealEnvironment: [
        "Ambiente estructurado y organizado",
        "Expectativas claras y bien definidas",
        "Tiempo para trabajo detallado y de calidad",
        "Estabilidad y previsibilidad",
        "Valoración de la competencia técnica",
      ],
      behavioralTendencies:
        "Es metódico, paciente y orientado a la calidad. Trabaja de manera consistente siguiendo procesos establecidos y asegurándose de que cada detalle sea correcto.",
      teamRole:
        "En equipo, es el garante de calidad y consistencia. Aporta atención al detalle, seguimiento de procesos y estándares elevados de trabajo.",
    },
    CD: {
      generalDescription:
        "Usted presenta un perfil analítico y orientado a resultados. Combina el rigor analítico con la determinación para lograr objetivos. Es una persona que busca la excelencia a través de un enfoque sistemático y fundamentado en datos, mientras mantiene un empuje firme hacia los resultados.",
      strengths: [
        "Análisis riguroso y fundamentado",
        "Determinación para lograr estándares altos",
        "Pensamiento estratégico basado en datos",
        "Independencia y autonomía",
        "Capacidad de resolver problemas complejos",
        "Orientación a la mejora continua",
      ],
      areasForDevelopment: [
        "Puede ser excesivamente crítico y exigente",
        "Tendencia al perfeccionismo",
        "Necesita desarrollar mayor calidez interpersonal",
        "Puede ser inflexible ante enfoques diferentes",
        "Beneficiaría de mayor colaboración",
      ],
      communicationStyle:
        "Comunicación precisa, directa y fundamentada en datos. Prefiere presentaciones lógicas y bien estructuradas. Puede parecer distante o frío.",
      leadershipStyle:
        "Líder exigente y basado en competencia. Establece altos estándares y espera excelencia. Lidera con datos y resultados.",
      decisionMaking:
        "Toma decisiones basadas en análisis exhaustivo. No se apresura y fundamenta cada decisión con evidencia sólida.",
      underPressure:
        "Bajo presión, se vuelve más analítico y controlador. Puede microgestionar y ser excesivamente crítico con el trabajo de otros.",
      motivators: [
        "Desafíos analíticos complejos",
        "Autonomía para aplicar su metodología",
        "Estándares claros de excelencia",
        "Datos y recursos para análisis profundo",
        "Reconocimiento por competencia y resultados",
      ],
      idealEnvironment: [
        "Ambiente profesional con altos estándares",
        "Autonomía y recursos para análisis",
        "Cultura basada en meritocracia",
        "Procesos bien definidos y optimizables",
        "Mínima política organizacional",
      ],
      behavioralTendencies:
        "Es analítico, preciso y determinado. Busca la excelencia a través de un enfoque sistemático y no se conforma con resultados mediocres.",
      teamRole:
        "En equipo, aporta rigor analítico, estándares de calidad y enfoque en resultados. Es el que asegura que las decisiones estén bien fundamentadas.",
    },
    CI: {
      generalDescription:
        "Usted combina habilidades analíticas con sociabilidad y capacidad de comunicación. Es una persona que puede profundizar en los detalles y al mismo tiempo presentar sus hallazgos de manera accesible y atractiva. Su perfil le permite ser riguroso sin perder la conexión humana.",
      strengths: [
        "Capacidad de comunicar información compleja",
        "Balance entre análisis y creatividad",
        "Versatilidad en diferentes contextos profesionales",
        "Atención al detalle con perspectiva humana",
        "Capacidad de investigación y presentación",
        "Adaptabilidad intelectual",
      ],
      areasForDevelopment: [
        "Puede tener conflicto interno entre precisión y espontaneidad",
        "Tendencia a ser indeciso entre análisis y acción",
        "Necesita mayor consistencia de enfoque",
        "Puede ser disperso entre múltiples intereses",
        "Beneficiaría de mayor enfoque en prioridades clave",
      ],
      communicationStyle:
        "Comunicación articulada y adaptable. Alterna entre presentaciones detalladas y conversaciones informales según la audiencia.",
      leadershipStyle:
        "Líder que combina competencia técnica con habilidades interpersonales. Inspira confianza tanto por su conocimiento como por su capacidad de conectar.",
      decisionMaking:
        "Toma decisiones equilibrando datos con la perspectiva de las personas involucradas. Consulta y analiza antes de actuar.",
      underPressure:
        "Bajo presión, puede oscilar entre sobre-analizar y buscar validación social. Necesita tiempo para procesar y encontrar el equilibrio.",
      motivators: [
        "Proyectos que combinen investigación y comunicación",
        "Reconocimiento intelectual y social",
        "Aprendizaje continuo y variedad",
        "Oportunidades de enseñar y compartir conocimiento",
        "Ambientes que valoren tanto la calidad como las relaciones",
      ],
      idealEnvironment: [
        "Cultura de aprendizaje y desarrollo",
        "Balance entre trabajo individual y colaborativo",
        "Estándares de calidad con ambiente positivo",
        "Oportunidades de presentar y comunicar ideas",
        "Variedad intelectual con estructura base",
      ],
      behavioralTendencies:
        "Alterna entre periodos de análisis profundo y momentos de sociabilidad activa. Busca entender y conectar, combinando el rigor con la calidez.",
      teamRole:
        "En equipo, es el traductor entre lo técnico y lo humano. Facilita la comprensión de ideas complejas y aporta tanto rigor como empatía.",
    },
    CS: {
      generalDescription:
        "Usted presenta un perfil altamente orientado a la calidad y la estabilidad. Es una persona metódica, paciente y comprometida con la excelencia. Combina un enfoque analítico detallado con la consistencia necesaria para mantener altos estándares en el tiempo.",
      strengths: [
        "Atención al detalle excepcional",
        "Consistencia y confiabilidad",
        "Capacidad de trabajo metódico prolongado",
        "Seguimiento riguroso de procesos",
        "Estabilidad emocional",
        "Compromiso con la calidad",
      ],
      areasForDevelopment: [
        "Puede ser excesivamente cauteloso",
        "Resistencia significativa al cambio",
        "Necesita mayor asertividad y visibilidad",
        "Puede ser lento para actuar",
        "Beneficiaría de mayor toma de riesgos calculados",
      ],
      communicationStyle:
        "Comunicación reservada, precisa y bien organizada. Prefiere la comunicación escrita y formal. Comparte cuando tiene información bien fundamentada.",
      leadershipStyle:
        "Líder técnico y estable. Establece procesos claros y mantiene estándares consistentes. Lidera con competencia y dedicación.",
      decisionMaking:
        "Toma decisiones de manera muy cautelosa. Analiza exhaustivamente y prefiere la seguridad sobre la velocidad.",
      underPressure:
        "Bajo presión, se paraliza por sobre-análisis o se aferra rígidamente a procedimientos conocidos. Tiende a internalizarel estrés.",
      motivators: [
        "Excelencia técnica y estándares claros",
        "Estabilidad y predictibilidad",
        "Tiempo para trabajo detallado",
        "Procesos bien definidos",
        "Reconocimiento por calidad y precisión",
      ],
      idealEnvironment: [
        "Ambiente estructurado y predecible",
        "Expectativas claras y estables",
        "Valoración de la calidad sobre la velocidad",
        "Espacio para concentración y detalle",
        "Cambios mínimos y bien planificados",
      ],
      behavioralTendencies:
        "Es meticuloso, paciente y orientado a la calidad. Trabaja de manera consistente, siguiendo estándares establecidos con dedicación y precisión.",
      teamRole:
        "En equipo, es el guardián de la calidad y los procesos. Asegura que el trabajo cumpla con los estándares establecidos y mantiene la consistencia.",
    },
  };

  // Try exact match, then reversed, then fallback
  if (descriptions[key]) return descriptions[key];
  const reversed = `${secondaryStyle}${dominantStyle}`;
  if (descriptions[reversed]) return descriptions[reversed];

  // Fallback: use the dominant style description
  const fallbackKey = Object.keys(descriptions).find((k) =>
    k.startsWith(dominantStyle)
  );
  return descriptions[fallbackKey || "DI"];
}

export function getAxisLabel(dimension: string): string {
  const labels: Record<string, string> = {
    D: "Dominancia",
    I: "Influencia",
    S: "Estabilidad",
    C: "Cumplimiento",
  };
  return labels[dimension] || dimension;
}

export function getDimensionColor(dimension: string): string {
  const colors: Record<string, string> = {
    D: "#DC2626",
    I: "#F59E0B",
    S: "#10B981",
    C: "#3B82F6",
  };
  return colors[dimension] || "#6B7280";
}

export function getEnergyBalance(profile: DISCProfile): {
  taskOriented: number;
  peopleOriented: number;
  fastPaced: number;
  moderatePaced: number;
} {
  const { intensityLevel } = profile;
  return {
    taskOriented: Math.round((intensityLevel.D + intensityLevel.C) / 2),
    peopleOriented: Math.round((intensityLevel.I + intensityLevel.S) / 2),
    fastPaced: Math.round((intensityLevel.D + intensityLevel.I) / 2),
    moderatePaced: Math.round((intensityLevel.S + intensityLevel.C) / 2),
  };
}
