import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, RAL_COLORS } from "./theme";
import { SceneFade } from "./SceneFade";

const STEPS = [
  {
    num: 1,
    title: "Tipul Lamelei",
    desc: "Orizontal sau Vertical · Dreptunghiular sau Romboid",
  },
  {
    num: 2,
    title: "Culoare RAL",
    desc: "9 culori premium + culori personalizate",
  },
  {
    num: 3,
    title: "Panouri Gard",
    desc: "Dimensiuni personalizate · Calcul automat suprafață",
  },
  {
    num: 4,
    title: "Poartă Auto",
    desc: "Culisantă · Batantă · Autoportantă + Automatizare",
  },
  {
    num: 5,
    title: "Poartă Pietonală",
    desc: "Dimensiuni · Direcție deschidere · Încuietoare",
  },
  {
    num: 6,
    title: "Termen Instalare",
    desc: "Urgent · 3 luni · 6 luni · 12 luni",
  },
  {
    num: 7,
    title: "Sumar & Contact",
    desc: "Recapitulare completă · Trimitere cerere",
  },
];

const STEP_DURATION = 57; // ~1.9s per step

// Lamella visualization component
const LamellaViz: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const slats = 8;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: 20 }}>
      {Array.from({ length: slats }).map((_, i) => {
        const slotProgress = spring({
          frame,
          fps,
          config: { damping: 200 },
          delay: 8 + i * 2,
          durationInFrames: 15,
        });
        return (
          <div
            key={i}
            style={{
              width: interpolate(slotProgress, [0, 1], [0, 260]),
              height: 18,
              backgroundColor: COLORS.accent,
              borderRadius: 3,
              opacity: slotProgress,
            }}
          />
        );
      })}
      <div
        style={{
          marginTop: 8,
          fontFamily: "Inter, sans-serif",
          fontSize: 14,
          color: COLORS.textMuted,
          letterSpacing: 2,
        }}
      >
        ORIZONTAL · 100mm · DREPTUNGHIULAR
      </div>
    </div>
  );
};

// RAL Colors visualization
const ColorViz: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 12,
        padding: 20,
        maxWidth: 340,
      }}
    >
      {RAL_COLORS.map((color, i) => {
        const colorProgress = spring({
          frame,
          fps,
          config: { damping: 200 },
          delay: 5 + i * 3,
          durationInFrames: 15,
        });
        const isSelected = i === 0; // Highlight first one
        return (
          <div
            key={color.name}
            style={{
              width: 56,
              height: 56,
              borderRadius: 12,
              backgroundColor: color.hex,
              border: isSelected
                ? `3px solid ${COLORS.accent}`
                : `1px solid ${COLORS.bgCardBorder}`,
              opacity: colorProgress,
              transform: `scale(${interpolate(colorProgress, [0, 1], [0.5, 1])})`,
              boxShadow: isSelected
                ? `0 0 20px ${COLORS.accentGlow}`
                : "0 4px 12px rgba(0,0,0,0.3)",
            }}
          />
        );
      })}
    </div>
  );
};

// Panels visualization
const PanelViz: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const panels = [
    { w: "12.5m", h: "1.8m", qty: 4 },
    { w: "3.0m", h: "2.0m", qty: 2 },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: 20 }}>
      {panels.map((p, i) => {
        const panelProg = spring({
          frame,
          fps,
          config: { damping: 200 },
          delay: 8 + i * 8,
          durationInFrames: 18,
        });
        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "14px 20px",
              borderRadius: 12,
              backgroundColor: COLORS.bgCard,
              border: `1px solid ${COLORS.bgCardBorder}`,
              opacity: panelProg,
              transform: `translateX(${interpolate(panelProg, [0, 1], [30, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 20,
                fontWeight: 700,
                color: COLORS.accent,
              }}
            >
              {p.w} × {p.h}
            </div>
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 16,
                color: COLORS.textMuted,
              }}
            >
              × {p.qty} buc
            </div>
          </div>
        );
      })}
      <div
        style={{
          fontFamily: "Inter, sans-serif",
          fontSize: 15,
          color: COLORS.textDim,
          marginTop: 4,
        }}
      >
        Suprafață totală: 102.0 m²
      </div>
    </div>
  );
};

// Gate visualization
const GateViz: React.FC<{ frame: number; fps: number; type: "auto" | "pedestrian" }> = ({
  frame,
  fps,
  type,
}) => {
  const gateTypes =
    type === "auto"
      ? ["Culisantă", "Batantă", "Autoportantă"]
      : ["Stânga", "Dreapta"];

  return (
    <div style={{ display: "flex", gap: 12, padding: 20 }}>
      {gateTypes.map((gt, i) => {
        const gateProg = spring({
          frame,
          fps,
          config: { damping: 200 },
          delay: 8 + i * 6,
          durationInFrames: 18,
        });
        const isSelected = i === 0;
        return (
          <div
            key={gt}
            style={{
              padding: "16px 24px",
              borderRadius: 14,
              backgroundColor: isSelected ? COLORS.accentDim : COLORS.bgCard,
              border: `1px solid ${isSelected ? COLORS.accentGlow : COLORS.bgCardBorder}`,
              fontFamily: "Inter, sans-serif",
              fontSize: 18,
              fontWeight: isSelected ? 600 : 400,
              color: isSelected ? COLORS.accent : COLORS.white,
              opacity: gateProg,
              transform: `translateY(${interpolate(gateProg, [0, 1], [15, 0])}px)`,
            }}
          >
            {gt}
          </div>
        );
      })}
    </div>
  );
};

// Timeline visualization
const TimelineViz: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const options = ["Urgent", "3 luni", "6 luni", "12 luni"];
  return (
    <div style={{ display: "flex", gap: 14, padding: 20 }}>
      {options.map((opt, i) => {
        const optProg = spring({
          frame,
          fps,
          config: { damping: 200 },
          delay: 6 + i * 5,
          durationInFrames: 18,
        });
        const isSelected = i === 1;
        return (
          <div
            key={opt}
            style={{
              padding: "14px 28px",
              borderRadius: 50,
              backgroundColor: isSelected ? COLORS.accent : COLORS.bgCard,
              border: `1px solid ${isSelected ? COLORS.accent : COLORS.bgCardBorder}`,
              fontFamily: "Inter, sans-serif",
              fontSize: 18,
              fontWeight: isSelected ? 700 : 400,
              color: isSelected ? COLORS.bg : COLORS.white,
              opacity: optProg,
              transform: `scale(${interpolate(optProg, [0, 1], [0.8, 1])})`,
            }}
          >
            {opt}
          </div>
        );
      })}
    </div>
  );
};

// Summary visualization
const SummaryViz: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const items = [
    { label: "Model", value: "Orizontal · Dreptunghiular · 100mm" },
    { label: "Culoare", value: "RAL 7016 — Antracit" },
    { label: "Panouri", value: "102.0 m² · 6 bucăți" },
    { label: "Poartă Auto", value: "Culisantă · 4.0m × 2.0m" },
    { label: "Termen", value: "3 luni" },
  ];
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, padding: 16 }}>
      {items.map((item, i) => {
        const itemProg = spring({
          frame,
          fps,
          config: { damping: 200 },
          delay: 5 + i * 4,
          durationInFrames: 15,
        });
        return (
          <div
            key={item.label}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px 16px",
              borderRadius: 10,
              backgroundColor: COLORS.bgCard,
              border: `1px solid ${COLORS.bgCardBorder}`,
              opacity: itemProg,
              transform: `translateX(${interpolate(itemProg, [0, 1], [20, 0])}px)`,
            }}
          >
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 15,
                color: COLORS.textMuted,
                fontWeight: 500,
              }}
            >
              {item.label}
            </span>
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 15,
                color: COLORS.white,
                fontWeight: 600,
              }}
            >
              {item.value}
            </span>
          </div>
        );
      })}
    </div>
  );
};

// Get visualization component for each step
const getStepViz = (stepNum: number, localFrame: number, fps: number) => {
  switch (stepNum) {
    case 1:
      return <LamellaViz frame={localFrame} fps={fps} />;
    case 2:
      return <ColorViz frame={localFrame} fps={fps} />;
    case 3:
      return <PanelViz frame={localFrame} fps={fps} />;
    case 4:
      return <GateViz frame={localFrame} fps={fps} type="auto" />;
    case 5:
      return <GateViz frame={localFrame} fps={fps} type="pedestrian" />;
    case 6:
      return <TimelineViz frame={localFrame} fps={fps} />;
    case 7:
      return <SummaryViz frame={localFrame} fps={fps} />;
    default:
      return null;
  }
};

export const ConfigSteps: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Calculate which step we're on
  const currentStepIndex = Math.min(
    STEPS.length - 1,
    Math.floor(frame / STEP_DURATION),
  );
  const localFrame = frame - currentStepIndex * STEP_DURATION;
  const step = STEPS[currentStepIndex];

  // Progress bar
  const progressPercent = interpolate(
    frame,
    [0, durationInFrames - 30],
    [0, 100],
    { extrapolateRight: "clamp" },
  );

  // Step card animation
  const cardIn = spring({
    frame: localFrame,
    fps,
    config: { damping: 200 },
    durationInFrames: 18,
  });
  const cardX = interpolate(cardIn, [0, 1], [80, 0]);

  // Step number
  const numScale = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 150 },
    durationInFrames: 20,
  });

  return (
    <SceneFade>
      <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
        {/* Background grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(${COLORS.gridLine} 1px, transparent 1px),
              linear-gradient(90deg, ${COLORS.gridLine} 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
            opacity: 0.6,
          }}
        />

        {/* Ambient glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "35%",
            width: 800,
            height: 600,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${COLORS.accentDim} 0%, transparent 70%)`,
            transform: "translate(-50%, -50%)",
            opacity: 0.4,
          }}
        />

        {/* Progress bar at top */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 5,
            backgroundColor: "rgba(255,255,255,0.06)",
          }}
        >
          <div
            style={{
              width: `${progressPercent}%`,
              height: "100%",
              backgroundColor: COLORS.accent,
              borderRadius: "0 3px 3px 0",
              boxShadow: `0 0 20px ${COLORS.accentGlow}`,
            }}
          />
        </div>

        {/* Step indicator dots */}
        <div
          style={{
            position: "absolute",
            top: 36,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: 12,
          }}
        >
          {STEPS.map((_, i) => (
            <div
              key={i}
              style={{
                width: i === currentStepIndex ? 32 : 10,
                height: 10,
                borderRadius: 5,
                backgroundColor:
                  i <= currentStepIndex ? COLORS.accent : "rgba(255,255,255,0.1)",
                transition: "width 0.3s",
              }}
            />
          ))}
        </div>

        {/* Main layout */}
        <div
          style={{
            position: "absolute",
            top: 100,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            padding: "0 100px",
            gap: 80,
          }}
        >
          {/* Left side - Step info */}
          <div
            style={{
              flex: "0 0 500px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            {/* Step number */}
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 160,
                fontWeight: 900,
                color: COLORS.accent,
                lineHeight: 1,
                opacity: 0.15,
                transform: `scale(${numScale})`,
                marginBottom: -40,
              }}
            >
              0{step.num}
            </div>

            {/* Step title */}
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 48,
                fontWeight: 800,
                color: COLORS.white,
                letterSpacing: -1,
                opacity: cardIn,
                transform: `translateX(${cardX}px)`,
                marginBottom: 16,
              }}
            >
              {step.title}
            </div>

            {/* Step description */}
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 22,
                fontWeight: 400,
                color: COLORS.textMuted,
                lineHeight: 1.5,
                opacity: interpolate(cardIn, [0.3, 1], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              {step.desc}
            </div>
          </div>

          {/* Right side - Step visualization */}
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                padding: "32px 40px",
                borderRadius: 24,
                backgroundColor: "rgba(255,255,255,0.03)",
                border: `1px solid ${COLORS.bgCardBorder}`,
                boxShadow: `0 20px 60px rgba(0,0,0,0.3), 0 0 40px ${COLORS.accentDim}`,
                minWidth: 400,
                minHeight: 280,
                display: "flex",
                alignItems: "center",
                opacity: cardIn,
                transform: `translateX(${cardX * 0.5}px)`,
              }}
            >
              {getStepViz(step.num, localFrame, fps)}
            </div>
          </div>
        </div>

        {/* Bottom label */}
        <div
          style={{
            position: "absolute",
            bottom: 30,
            right: 50,
            fontFamily: "Inter, sans-serif",
            fontSize: 16,
            color: COLORS.textDim,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          Pas {step.num} din 7
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};
