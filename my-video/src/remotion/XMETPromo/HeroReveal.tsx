import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./theme";
import { SceneFade } from "./SceneFade";

const FEATURES = [
  "Garanție 15 Ani",
  "Calitate Premium",
  "Instalare Profesională",
];

export const HeroReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // XMET Logo animation
  const logoScale = spring({ frame, fps, config: { damping: 200 }, durationInFrames: 25 });
  const logoX = interpolate(logoScale, [0, 1], [-100, 0]);

  // Subtitle
  const subY = spring({ frame, fps, config: { damping: 200 }, delay: 15, durationInFrames: 25 });
  const subtitleY = interpolate(subY, [0, 1], [40, 0]);
  const subtitleOpacity = subY;

  // Hero image
  const heroProgress = spring({ frame, fps, config: { damping: 200 }, delay: 25, durationInFrames: 30 });
  const heroX = interpolate(heroProgress, [0, 1], [200, 0]);
  const heroOpacity = heroProgress;

  // Feature pills
  const pillDelays = [50, 58, 66];

  return (
    <SceneFade>
      <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
        {/* Background gradient */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(ellipse at 30% 50%, ${COLORS.accentDim} 0%, transparent 60%)`,
            opacity: 0.5,
          }}
        />

        {/* Left content */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            bottom: 0,
            width: "55%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingLeft: 120,
          }}
        >
          {/* XMET Logo */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 4,
              marginBottom: 32,
              transform: `translateX(${logoX}px)`,
              opacity: logoScale,
            }}
          >
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 120,
                fontWeight: 900,
                color: COLORS.accent,
                letterSpacing: -4,
              }}
            >
              X
            </span>
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 120,
                fontWeight: 900,
                color: COLORS.white,
                letterSpacing: -4,
              }}
            >
              MET
            </span>
          </div>

          {/* Subtitle */}
          <div
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 38,
              fontWeight: 400,
              color: COLORS.textMuted,
              lineHeight: 1.4,
              transform: `translateY(${subtitleY}px)`,
              opacity: subtitleOpacity,
              marginBottom: 48,
            }}
          >
            Garduri și Porți din
            <br />
            <span style={{ color: COLORS.white, fontWeight: 600 }}>
              Aluminiu Premium
            </span>
          </div>

          {/* Feature pills */}
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {FEATURES.map((feature, i) => {
              const pillProgress = spring({
                frame,
                fps,
                config: { damping: 200 },
                delay: pillDelays[i],
                durationInFrames: 20,
              });
              const pillY = interpolate(pillProgress, [0, 1], [20, 0]);

              return (
                <div
                  key={feature}
                  style={{
                    padding: "12px 28px",
                    borderRadius: 50,
                    backgroundColor: i === 0 ? COLORS.accentDim : COLORS.bgCard,
                    border: `1px solid ${i === 0 ? COLORS.accentGlow : COLORS.bgCardBorder}`,
                    fontFamily: "Inter, sans-serif",
                    fontSize: 18,
                    fontWeight: 500,
                    color: i === 0 ? COLORS.accent : COLORS.white,
                    opacity: pillProgress,
                    transform: `translateY(${pillY}px)`,
                  }}
                >
                  {feature}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right - Hero Image */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            right: 80,
            transform: `translateY(-50%) translateX(${heroX}px)`,
            opacity: heroOpacity,
            width: 680,
            height: 520,
            borderRadius: 24,
            overflow: "hidden",
            border: `1px solid ${COLORS.bgCardBorder}`,
            boxShadow: `0 40px 80px rgba(0,0,0,0.5), 0 0 60px ${COLORS.accentDim}`,
          }}
        >
          <Img
            src={staticFile("xmet/hero.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          {/* Glass overlay on image */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: 100,
              background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
            }}
          />
        </div>

        {/* Yellow accent line */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 4,
            backgroundColor: COLORS.accent,
            opacity: 0.6,
          }}
        />
      </AbsoluteFill>
    </SceneFade>
  );
};
