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

const GALLERY_IMAGES = [
  { src: "xmet/20250318150210_z1.jpg", x: 80, y: 100, w: 480, h: 340, rot: -3, delay: 0 },
  { src: "xmet/20250320092930_5T0A3870-Edit.jpg", x: 520, y: 60, w: 440, h: 320, rot: 2, delay: 5 },
  { src: "xmet/20250318155250_4V9A2599.jpg", x: 920, y: 120, w: 460, h: 330, rot: -1.5, delay: 10 },
  { src: "xmet/IMG_3574.jpg", x: 1380, y: 80, w: 420, h: 340, rot: 3, delay: 15 },
  { src: "xmet/20250320095352_DSC08199-Edit.jpg", x: 200, y: 420, w: 500, h: 340, rot: 1.5, delay: 8 },
  { src: "xmet/20250318164236_DSC01438.jpg", x: 680, y: 400, w: 460, h: 340, rot: -2, delay: 13 },
  { src: "xmet/IMG_4085.jpg", x: 1120, y: 440, w: 480, h: 320, rot: 2.5, delay: 18 },
];

export const Gallery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Slow drift
  const drift = interpolate(frame, [0, 200], [0, -30], {
    extrapolateRight: "clamp",
  });

  // Counter text
  const counterProgress = spring({
    frame,
    fps,
    config: { damping: 200 },
    delay: 40,
    durationInFrames: 25,
  });

  return (
    <SceneFade>
      <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
        {/* Ambient glow */}
        <div
          style={{
            position: "absolute",
            top: "40%",
            left: "50%",
            width: 1200,
            height: 800,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${COLORS.accentDim} 0%, transparent 60%)`,
            transform: "translate(-50%, -50%)",
            opacity: 0.3,
          }}
        />

        {/* Gallery images */}
        {GALLERY_IMAGES.map((img, i) => {
          const imgProgress = spring({
            frame,
            fps,
            config: { damping: 200 },
            delay: img.delay,
            durationInFrames: 25,
          });
          const imgY = interpolate(imgProgress, [0, 1], [60, 0]);
          const imgScale = interpolate(imgProgress, [0, 1], [0.85, 1]);

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: img.x,
                top: img.y + drift,
                width: img.w,
                height: img.h,
                borderRadius: 16,
                overflow: "hidden",
                border: `1px solid ${COLORS.bgCardBorder}`,
                boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
                opacity: imgProgress,
                transform: `translateY(${imgY}px) scale(${imgScale}) rotate(${img.rot}deg)`,
              }}
            >
              <Img
                src={staticFile(img.src)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          );
        })}

        {/* Overlay text */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            zIndex: 20,
          }}
        >
          <div
            style={{
              padding: "32px 56px",
              borderRadius: 20,
              backgroundColor: "rgba(10,10,10,0.85)",
              backdropFilter: "blur(20px)",
              border: `1px solid ${COLORS.bgCardBorder}`,
              opacity: counterProgress,
              transform: `scale(${interpolate(counterProgress, [0, 1], [0.8, 1])})`,
            }}
          >
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 72,
                fontWeight: 900,
                color: COLORS.accent,
                letterSpacing: -2,
              }}
            >
              500+
            </div>
            <div
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 24,
                fontWeight: 400,
                color: COLORS.textMuted,
                marginTop: 4,
                letterSpacing: 4,
                textTransform: "uppercase",
              }}
            >
              Proiecte Realizate
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};
