import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./theme";
import { SceneFade } from "./SceneFade";

export const ConfigIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Big text scale in
  const titleScale = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 120 },
    durationInFrames: 30,
  });
  const titleTranslateY = interpolate(titleScale, [0, 1], [30, 0]);

  // Yellow underline
  const lineWidth = spring({
    frame,
    fps,
    config: { damping: 200 },
    delay: 18,
    durationInFrames: 25,
  });
  const underlineWidth = interpolate(lineWidth, [0, 1], [0, 600]);

  // Subtitle
  const subProgress = spring({
    frame,
    fps,
    config: { damping: 200 },
    delay: 35,
    durationInFrames: 20,
  });
  const subY = interpolate(subProgress, [0, 1], [25, 0]);

  // Decorative elements
  const decorOpacity = interpolate(frame, [10, 30], [0, 0.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneFade>
      <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
        {/* Center glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 1000,
            height: 600,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${COLORS.accentGlow} 0%, transparent 60%)`,
            transform: "translate(-50%, -50%)",
            opacity: interpolate(frame, [0, 20], [0, 0.5], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />

        {/* Decorative brackets */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 900,
            height: 300,
            border: `2px solid ${COLORS.accent}`,
            borderRadius: 8,
            opacity: decorOpacity,
          }}
        />

        {/* Main content */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
          }}
        >
          {/* Big title */}
          <div
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 100,
              fontWeight: 900,
              color: COLORS.white,
              letterSpacing: 12,
              textTransform: "uppercase",
              transform: `scale(${titleScale}) translateY(${titleTranslateY}px)`,
              opacity: titleScale,
            }}
          >
            CONFIGURA
            <span style={{ color: COLORS.accent }}>TORUL</span>
          </div>

          {/* Yellow underline */}
          <div
            style={{
              width: underlineWidth,
              height: 5,
              backgroundColor: COLORS.accent,
              margin: "16px auto",
              borderRadius: 3,
            }}
          />

          {/* Subtitle */}
          <div
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 32,
              fontWeight: 400,
              color: COLORS.textMuted,
              letterSpacing: 6,
              transform: `translateY(${subY}px)`,
              opacity: subProgress,
              marginTop: 20,
            }}
          >
            7 pași · Complet personalizabil
          </div>
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};
