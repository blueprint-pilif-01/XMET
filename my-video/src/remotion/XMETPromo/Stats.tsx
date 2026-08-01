import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./theme";
import { SceneFade } from "./SceneFade";

const STATS = [
  { value: "500+", label: "Proiecte", icon: "📐" },
  { value: "10+", label: "Ani Experiență", icon: "⏱" },
  { value: "15", label: "Ani Garanție", icon: "🛡" },
];

const TECH = ["React", "TypeScript", "Tailwind CSS", "Framer Motion"];

export const Stats: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dev quote
  const quoteProgress = spring({
    frame,
    fps,
    config: { damping: 200 },
    delay: 55,
    durationInFrames: 25,
  });

  // Tech stack
  const techProgress = spring({
    frame,
    fps,
    config: { damping: 200 },
    delay: 70,
    durationInFrames: 25,
  });

  return (
    <SceneFade>
      <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
        {/* Background glow */}
        <div
          style={{
            position: "absolute",
            top: "40%",
            left: "50%",
            width: 1400,
            height: 800,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${COLORS.accentDim} 0%, transparent 60%)`,
            transform: "translate(-50%, -50%)",
            opacity: 0.3,
          }}
        />

        {/* Stats row */}
        <div
          style={{
            position: "absolute",
            top: "26%",
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            gap: 80,
          }}
        >
          {STATS.map((stat, i) => {
            const statProgress = spring({
              frame,
              fps,
              config: { damping: 200 },
              delay: 5 + i * 10,
              durationInFrames: 25,
            });
            const statY = interpolate(statProgress, [0, 1], [40, 0]);
            const counterValue = Math.round(
              interpolate(statProgress, [0, 1], [0, parseInt(stat.value)]),
            );
            const displayValue =
              stat.value.includes("+")
                ? `${counterValue}+`
                : `${counterValue}`;

            return (
              <div
                key={stat.label}
                style={{
                  textAlign: "center",
                  opacity: statProgress,
                  transform: `translateY(${statY}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 96,
                    fontWeight: 900,
                    color: COLORS.accent,
                    letterSpacing: -4,
                    lineHeight: 1,
                  }}
                >
                  {displayValue}
                </div>
                <div
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 22,
                    fontWeight: 400,
                    color: COLORS.textMuted,
                    marginTop: 12,
                    letterSpacing: 3,
                    textTransform: "uppercase",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Divider */}
        <div
          style={{
            position: "absolute",
            top: "56%",
            left: "50%",
            transform: "translateX(-50%)",
            width: 120,
            height: 2,
            backgroundColor: COLORS.accent,
            opacity: 0.4,
          }}
        />

        {/* Dev quote */}
        <div
          style={{
            position: "absolute",
            top: "62%",
            left: 0,
            right: 0,
            textAlign: "center",
            opacity: quoteProgress,
            transform: `translateY(${interpolate(quoteProgress, [0, 1], [20, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 28,
              fontWeight: 500,
              color: COLORS.white,
              fontStyle: "italic",
              lineHeight: 1.5,
            }}
          >
            &quot;Clientul configurează tot. Eu primesc cererea completă.&quot;
          </div>
        </div>

        {/* Tech stack */}
        <div
          style={{
            position: "absolute",
            bottom: 80,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            gap: 32,
            opacity: techProgress,
          }}
        >
          {TECH.map((tech, i) => {
            const techItemProg = spring({
              frame,
              fps,
              config: { damping: 200 },
              delay: 75 + i * 5,
              durationInFrames: 18,
            });
            return (
              <div
                key={tech}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  opacity: techItemProg,
                }}
              >
                {i > 0 && (
                  <span
                    style={{
                      color: COLORS.textDim,
                      fontSize: 20,
                      marginRight: 8,
                    }}
                  >
                    ·
                  </span>
                )}
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 20,
                    fontWeight: 500,
                    color: COLORS.textMuted,
                    letterSpacing: 1,
                  }}
                >
                  {tech}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};
