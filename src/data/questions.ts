export interface QuestionOption {
  text: string;
  textEs: string;
  dimension: "D" | "I" | "S" | "C";
}

export interface QuestionGroup {
  id: number;
  options: QuestionOption[];
}

// 28 groups of 4 adjectives each. The respondent selects the one that
// MOST describes them and the one that LEAST describes them.
// Each option maps to one DISC dimension.
export const questionGroups: QuestionGroup[] = [
  {
    id: 1,
    options: [
      { text: "Determined", textEs: "Decidido/a", dimension: "D" },
      { text: "Enthusiastic", textEs: "Entusiasta", dimension: "I" },
      { text: "Patient", textEs: "Paciente", dimension: "S" },
      { text: "Careful", textEs: "Cuidadoso/a", dimension: "C" },
    ],
  },
  {
    id: 2,
    options: [
      { text: "Competitive", textEs: "Competitivo/a", dimension: "D" },
      { text: "Joyful", textEs: "Alegre", dimension: "I" },
      { text: "Considerate", textEs: "Considerado/a", dimension: "S" },
      { text: "Analytical", textEs: "Analítico/a", dimension: "C" },
    ],
  },
  {
    id: 3,
    options: [
      { text: "Adventurous", textEs: "Aventurero/a", dimension: "D" },
      { text: "Persuasive", textEs: "Persuasivo/a", dimension: "I" },
      { text: "Reliable", textEs: "Confiable", dimension: "S" },
      { text: "Perfectionist", textEs: "Perfeccionista", dimension: "C" },
    ],
  },
  {
    id: 4,
    options: [
      { text: "Daring", textEs: "Audaz", dimension: "D" },
      { text: "Charming", textEs: "Encantador/a", dimension: "I" },
      { text: "Loyal", textEs: "Leal", dimension: "S" },
      { text: "Systematic", textEs: "Sistemático/a", dimension: "C" },
    ],
  },
  {
    id: 5,
    options: [
      { text: "Assertive", textEs: "Asertivo/a", dimension: "D" },
      { text: "Sociable", textEs: "Sociable", dimension: "I" },
      { text: "Stable", textEs: "Estable", dimension: "S" },
      { text: "Precise", textEs: "Preciso/a", dimension: "C" },
    ],
  },
  {
    id: 6,
    options: [
      { text: "Direct", textEs: "Directo/a", dimension: "D" },
      { text: "Optimistic", textEs: "Optimista", dimension: "I" },
      { text: "Calm", textEs: "Tranquilo/a", dimension: "S" },
      { text: "Reserved", textEs: "Reservado/a", dimension: "C" },
    ],
  },
  {
    id: 7,
    options: [
      { text: "Independent", textEs: "Independiente", dimension: "D" },
      { text: "Communicative", textEs: "Comunicativo/a", dimension: "I" },
      { text: "Tolerant", textEs: "Tolerante", dimension: "S" },
      { text: "Disciplined", textEs: "Disciplinado/a", dimension: "C" },
    ],
  },
  {
    id: 8,
    options: [
      { text: "Forceful", textEs: "Enérgico/a", dimension: "D" },
      { text: "Expressive", textEs: "Expresivo/a", dimension: "I" },
      { text: "Gentle", textEs: "Amable", dimension: "S" },
      { text: "Meticulous", textEs: "Meticuloso/a", dimension: "C" },
    ],
  },
  {
    id: 9,
    options: [
      { text: "Ambitious", textEs: "Ambicioso/a", dimension: "D" },
      { text: "Inspiring", textEs: "Inspirador/a", dimension: "I" },
      { text: "Supportive", textEs: "Colaborador/a", dimension: "S" },
      { text: "Organized", textEs: "Organizado/a", dimension: "C" },
    ],
  },
  {
    id: 10,
    options: [
      { text: "Demanding", textEs: "Exigente", dimension: "D" },
      { text: "Lively", textEs: "Vivaz", dimension: "I" },
      { text: "Compassionate", textEs: "Compasivo/a", dimension: "S" },
      { text: "Cautious", textEs: "Cauteloso/a", dimension: "C" },
    ],
  },
  {
    id: 11,
    options: [
      { text: "Resolute", textEs: "Resuelto/a", dimension: "D" },
      { text: "Convincing", textEs: "Convincente", dimension: "I" },
      { text: "Agreeable", textEs: "Complaciente", dimension: "S" },
      { text: "Rigorous", textEs: "Riguroso/a", dimension: "C" },
    ],
  },
  {
    id: 12,
    options: [
      { text: "Dominant", textEs: "Dominante", dimension: "D" },
      { text: "Talkative", textEs: "Conversador/a", dimension: "I" },
      { text: "Predictable", textEs: "Predecible", dimension: "S" },
      { text: "Methodical", textEs: "Metódico/a", dimension: "C" },
    ],
  },
  {
    id: 13,
    options: [
      { text: "Courageous", textEs: "Valiente", dimension: "D" },
      { text: "Magnetic", textEs: "Magnético/a", dimension: "I" },
      { text: "Peaceful", textEs: "Pacífico/a", dimension: "S" },
      { text: "Thorough", textEs: "Minucioso/a", dimension: "C" },
    ],
  },
  {
    id: 14,
    options: [
      { text: "Pioneer", textEs: "Pionero/a", dimension: "D" },
      { text: "Spontaneous", textEs: "Espontáneo/a", dimension: "I" },
      { text: "Diplomatic", textEs: "Diplomático/a", dimension: "S" },
      { text: "Accurate", textEs: "Exacto/a", dimension: "C" },
    ],
  },
  {
    id: 15,
    options: [
      { text: "Decisive", textEs: "Determinado/a", dimension: "D" },
      { text: "Cheerful", textEs: "Jovial", dimension: "I" },
      { text: "Content", textEs: "Conforme", dimension: "S" },
      { text: "Logical", textEs: "Lógico/a", dimension: "C" },
    ],
  },
  {
    id: 16,
    options: [
      { text: "Bold", textEs: "Intrépido/a", dimension: "D" },
      { text: "Outgoing", textEs: "Extrovertido/a", dimension: "I" },
      { text: "Serene", textEs: "Sereno/a", dimension: "S" },
      { text: "Prudent", textEs: "Prudente", dimension: "C" },
    ],
  },
  {
    id: 17,
    options: [
      { text: "Self-reliant", textEs: "Autosuficiente", dimension: "D" },
      { text: "Friendly", textEs: "Amigable", dimension: "I" },
      { text: "Modest", textEs: "Modesto/a", dimension: "S" },
      { text: "Conscientious", textEs: "Concienzudo/a", dimension: "C" },
    ],
  },
  {
    id: 18,
    options: [
      { text: "Results-driven", textEs: "Orientado/a a resultados", dimension: "D" },
      { text: "Charismatic", textEs: "Carismático/a", dimension: "I" },
      { text: "Harmonious", textEs: "Armonioso/a", dimension: "S" },
      { text: "Detail-oriented", textEs: "Detallista", dimension: "C" },
    ],
  },
  {
    id: 19,
    options: [
      { text: "Persistent", textEs: "Persistente", dimension: "D" },
      { text: "Animated", textEs: "Animado/a", dimension: "I" },
      { text: "Kind", textEs: "Bondadoso/a", dimension: "S" },
      { text: "Formal", textEs: "Formal", dimension: "C" },
    ],
  },
  {
    id: 20,
    options: [
      { text: "Firm", textEs: "Firme", dimension: "D" },
      { text: "Popular", textEs: "Popular", dimension: "I" },
      { text: "Cooperative", textEs: "Cooperativo/a", dimension: "S" },
      { text: "Compliant", textEs: "Cumplidor/a", dimension: "C" },
    ],
  },
  {
    id: 21,
    options: [
      { text: "Vigorous", textEs: "Vigoroso/a", dimension: "D" },
      { text: "Fun-loving", textEs: "Divertido/a", dimension: "I" },
      { text: "Easygoing", textEs: "Apacible", dimension: "S" },
      { text: "Restrained", textEs: "Contenido/a", dimension: "C" },
    ],
  },
  {
    id: 22,
    options: [
      { text: "Strong-willed", textEs: "Tenaz", dimension: "D" },
      { text: "Playful", textEs: "Juguetón/a", dimension: "I" },
      { text: "Helpful", textEs: "Servicial", dimension: "S" },
      { text: "Conventional", textEs: "Convencional", dimension: "C" },
    ],
  },
  {
    id: 23,
    options: [
      { text: "Risk-taker", textEs: "Arriesgado/a", dimension: "D" },
      { text: "Enthusiastic", textEs: "Efusivo/a", dimension: "I" },
      { text: "Adaptable", textEs: "Adaptable", dimension: "S" },
      { text: "Structured", textEs: "Estructurado/a", dimension: "C" },
    ],
  },
  {
    id: 24,
    options: [
      { text: "Commanding", textEs: "Imperativo/a", dimension: "D" },
      { text: "Warm", textEs: "Cálido/a", dimension: "I" },
      { text: "Lenient", textEs: "Indulgente", dimension: "S" },
      { text: "Factual", textEs: "Objetivo/a", dimension: "C" },
    ],
  },
  {
    id: 25,
    options: [
      { text: "Driven", textEs: "Emprendedor/a", dimension: "D" },
      { text: "Trusting", textEs: "Confiado/a", dimension: "I" },
      { text: "Respectful", textEs: "Respetuoso/a", dimension: "S" },
      { text: "Critical thinker", textEs: "Crítico/a", dimension: "C" },
    ],
  },
  {
    id: 26,
    options: [
      { text: "Impatient", textEs: "Impaciente", dimension: "D" },
      { text: "Generous", textEs: "Generoso/a", dimension: "I" },
      { text: "Thoughtful", textEs: "Reflexivo/a", dimension: "S" },
      { text: "Perfectionist", textEs: "Perfeccionista", dimension: "C" },
    ],
  },
  {
    id: 27,
    options: [
      { text: "Restless", textEs: "Inquieto/a", dimension: "D" },
      { text: "Influential", textEs: "Influyente", dimension: "I" },
      { text: "Sentimental", textEs: "Sentimental", dimension: "S" },
      { text: "Conservative", textEs: "Conservador/a", dimension: "C" },
    ],
  },
  {
    id: 28,
    options: [
      { text: "Indomitable", textEs: "Indomable", dimension: "D" },
      { text: "Vibrant", textEs: "Vibrante", dimension: "I" },
      { text: "Accommodating", textEs: "Complaciente", dimension: "S" },
      { text: "Deliberate", textEs: "Deliberado/a", dimension: "C" },
    ],
  },
];
