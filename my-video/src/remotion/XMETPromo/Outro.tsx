import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./theme";
import { SceneFade } from "./SceneFade";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo animation
  const logoProgress = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 100 },
    durationInFrames: 30,
  });
  const logoScale = interpolate(logoProgress, [0, 1], [0.6, 1]);

  // URL
  const urlProgress = spring({
    frame,
    fps,
    config: { damping: 200 },
    delay: 20,
    durationInFrames: 25,
  });
  const urlY = interpolate(urlProgress, [0, 1], [20, 0]);

  // Tagline
  const tagProgress = spring({
    frame,
    fps,
    config: { damping: 200 },
    delay: 35,
    durationInFrames: 25,
  });

  // Gentle pulse on the glow
  const pulseGlow = interpolate(
    frame % 60,
    [0, 30, 60],
    [0.3, 0.5, 0.3],
  );

  return (
    <SceneFade fadeOut={20}>
      <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
        {/* Central glow */}
        <div
          style={{
            position: "absolute",
            top: "45%",
            left: "50%",
            width: 1000,
            height: 700,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${COLORS.accentGlow} 0%, transparent 60%)`,
            transform: "translate(-50%, -50%)",
            opacity: pulseGlow,
          }}
        />

        {/* Centered content */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
          }}
        >
          {/* XMET Logo */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              justifyContent: "center",
              gap: 6,
              marginBottom: 28,
              transform: `scale(${logoScale})`,
              opacity: logoProgress,
            }}
          >
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 180,
                fontWeight: 900,
                color: COLORS.accent,
                letterSpacing: -6,
              }}
            >
              X
            </span>
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 180,
                fontWeight: 900,
                color: COLORS.white,
                letterSpacing: -6,
              }}
            >
              MET
            </span>
          </div>

          {/* URL */}
          <div
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 36,
              fontWeight: 400,
              color: COLORS.textMuted,
              letterSpacing: 8,
              opacity: urlProgress,
              transform: `translateY(${urlY}px)`,
              marginBottom: 40,
            }}
          >
            xmet.ro
          </div>

          {/* Tagline */}
          <div
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 20,
              fontWeight: 400,
              color: COLORS.textDim,
              letterSpacing: 4,
              textTransform: "uppercase",
              opacity: tagProgress,
            }}
          >
            Dezvoltat cu pasiune · Construit pentru conversie
          </div>
        </div>

        {/* Bottom yellow line */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 4,
            backgroundColor: COLORS.accent,
            opacity: interpolate(frame, [0, 30], [0, 0.6], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />
      </AbsoluteFill>
    </SceneFade>
  );
};
