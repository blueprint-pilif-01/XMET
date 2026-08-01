import { loadFont } from "@remotion/google-fonts/Inter";
import { AbsoluteFill, Series } from "remotion";
import { SCENE_DURATIONS } from "./theme";
import { DevIntro } from "./DevIntro";
import { HeroReveal } from "./HeroReveal";
import { Gallery } from "./Gallery";
import { ConfigIntro } from "./ConfigIntro";
import { ConfigSteps } from "./ConfigSteps";
import { Stats } from "./Stats";
import { Outro } from "./Outro";

// Load Inter font for the entire composition
loadFont("normal", {
  subsets: ["latin", "latin-ext"],
  weights: ["400", "500", "600", "700", "800", "900"],
});

export const XMETPromo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      <Series>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.devIntro}>
          <DevIntro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.heroReveal}>
          <HeroReveal />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.gallery}>
          <Gallery />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.configIntro}>
          <ConfigIntro />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.configSteps}>
          <ConfigSteps />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.stats}>
          <Stats />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE_DURATIONS.outro}>
          <Outro />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
