// XMET Promo Video Theme
export const COLORS = {
  bg: "#0a0a0a",
  bgLight: "#141419",
  bgCard: "rgba(255,255,255,0.04)",
  bgCardBorder: "rgba(255,255,255,0.08)",
  accent: "#FCD000",
  accentDim: "rgba(252,208,0,0.15)",
  accentGlow: "rgba(252,208,0,0.3)",
  white: "#ffffff",
  textMuted: "#8a8a9a",
  textDim: "#555566",
  gridLine: "rgba(255,255,255,0.03)",
};

export const RAL_COLORS = [
  { name: "RAL 7016", label: "Antracit", hex: "#383E42" },
  { name: "RAL 8017", label: "Ciocolată", hex: "#44322D" },
  { name: "RAL 9010", label: "Alb Pur", hex: "#F1ECE1" },
  { name: "RAL 9005", label: "Negru Intens", hex: "#0A0A0A" },
  { name: "RAL 6011", label: "Verde", hex: "#6D7F53" },
  { name: "RAL 1019", label: "Bej", hex: "#9C8E7E" },
  { name: "Golden Oak", label: "Stejar Auriu", hex: "#B8860B" },
  { name: "Oak", label: "Stejar", hex: "#8B7355" },
  { name: "Walnut", label: "Nuc", hex: "#5C4033" },
];

export const SCENE_DURATIONS = {
  devIntro: 155,
  heroReveal: 155,
  gallery: 140,
  configIntro: 100,
  configSteps: 400,
  stats: 130,
  outro: 120,
} as const;

// Total: 1200 frames = 40 seconds @ 30fps
export const TOTAL_FRAMES = Object.values(SCENE_DURATIONS).reduce(
  (a, b) => a + b,
  0,
);

export const FADE_DURATION = 12; // frames for fade in/out
