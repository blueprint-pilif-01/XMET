import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS } from "./theme";
import { SceneFade } from "./SceneFade";

const FULL_TEXT = "Am construit cel mai tare configurator de garduri din România.";
const CHAR_FRAMES = 1.6;
const CURSOR_BLINK_FRAMES = 16;

const getTypedText = (frame: number, text: string, charFrames: number) => {
  const chars = Math.min(text.length, Math.floor(frame / charFrames));
  return text.slice(0, chars);
};

export const DevIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const typedText = getTypedText(frame, FULL_TEXT, CHAR_FRAMES);
  const cursorOpacity = interpolate(
    frame % CURSOR_BLINK_FRAMES,
    [0, CURSOR_BLINK_FRAMES / 2, CURSOR_BLINK_FRAMES],
    [1, 0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Subtle grid background animation
  const gridOffset = interpolate(frame, [0, 300], [0, -40], {
    extrapolateRight: "clamp",
  });

  // Terminal decoration
  const terminalOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Dev signature fade in
  const sigOpacity = interpolate(frame, [110, 130], [0, 0.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneFade>
      <AbsoluteFill
        style={{
          backgroundColor: COLORS.bg,
          backgroundImage: `
            linear-gradient(${COLORS.gridLine} 1px, transparent 1px),
            linear-gradient(90deg, ${COLORS.gridLine} 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          backgroundPosition: `0 ${gridOffset}px`,
        }}
      >
        {/* Ambient glow */}
        <div
          style={{
            position: "absolute",
            top: "30%",
            left: "50%",
            width: 800,
            height: 800,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${COLORS.accentDim} 0%, transparent 70%)`,
            transform: "translate(-50%, -50%)",
            opacity: 0.4,
          }}
        />

        {/* Terminal window */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 1400,
            opacity: terminalOpacity,
          }}
        >
          {/* Terminal header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "16px 24px",
              backgroundColor: "rgba(255,255,255,0.06)",
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
              borderBottom: `1px solid ${COLORS.bgCardBorder}`,
            }}
          >
            <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#ff5f57" }} />
            <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#febc2e" }} />
            <div style={{ width: 14, height: 14, borderRadius: "50%", backgroundColor: "#28c840" }} />
            <span
              style={{
                marginLeft: 16,
                fontFamily: "monospace",
                fontSize: 16,
                color: COLORS.textMuted,
              }}
            >
              developer@xmet ~
            </span>
          </div>

          {/* Terminal body */}
          <div
            style={{
              padding: "48px 56px",
              backgroundColor: "rgba(255,255,255,0.02)",
              borderBottomLeftRadius: 16,
              borderBottomRightRadius: 16,
              border: `1px solid ${COLORS.bgCardBorder}`,
              borderTop: "none",
              minHeight: 200,
            }}
          >
            {/* Prompt line */}
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 12,
                marginBottom: 24,
              }}
            >
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 22,
                  color: COLORS.accent,
                }}
              >
                $
              </span>
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 22,
                  color: COLORS.textMuted,
                }}
              >
                echo &quot;Despre ultimul proiect...&quot;
              </span>
            </div>

            {/* Main typed text */}
            <div style={{ display: "flex", alignItems: "baseline" }}>
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 52,
                  fontWeight: 700,
                  color: COLORS.white,
                  lineHeight: 1.3,
                  letterSpacing: -1,
                }}
              >
                {typedText}
              </span>
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 52,
                  fontWeight: 700,
                  color: COLORS.accent,
                  opacity: cursorOpacity,
                  marginLeft: 2,
                }}
              >
                ▌
              </span>
            </div>
          </div>
        </div>

        {/* Dev signature bottom */}
        <div
          style={{
            position: "absolute",
            bottom: 60,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: "Inter, sans-serif",
            fontSize: 18,
            color: COLORS.textDim,
            opacity: sigOpacity,
            letterSpacing: 3,
            textTransform: "uppercase",
          }}
        >
          Web Developer Perspective
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};
