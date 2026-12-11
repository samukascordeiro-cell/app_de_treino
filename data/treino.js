export const ETAPAS = [
  {
    id: "aquecimento",
    titulo: "Aquecimento",
    descricao: "Caminhada leve no lugar e mobilidade de ombros, quadril e tornozelos.",
    minutos: 3,
    emoji: "🔥",
  },
  {
    id: "forca",
    titulo: "Força de corpo livre",
    descricao: "Agachamentos, flexões (ou apoio nos joelhos) e avanços em ritmo controlado.",
    minutos: 8,
    emoji: "💪",
  },
  {
    id: "core",
    titulo: "Core e estabilidade",
    descricao: "Prancha, ponte de glúteos e abdominais curtos, mantendo a respiração firme.",
    minutos: 5,
    emoji: "🧠",
  },
  {
    id: "cardio",
    titulo: "Cardio curto",
    descricao: "Polichinelos ou corrida parada em intervalos de 30 segundos.",
    minutos: 6,
    emoji: "🏃",
  },
  {
    id: "alongamento",
    titulo: "Alongamento final",
    descricao: "Respiração profunda e alongamento dos principais grupos musculares.",
    minutos: 3,
    emoji: "🧘",
  },
];

export const MINUTOS_TOTAIS = ETAPAS.reduce(
  (total, etapa) => total + etapa.minutos,
  0
);

export const CHAVE_TREINOS = "@pulso:treinos";
export const CHAVE_PROGRESSO = "@pulso:progresso-atual";
