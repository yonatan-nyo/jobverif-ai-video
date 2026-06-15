import { AbsoluteFill, Sequence } from "remotion";
import { Benefits } from "./scenes/Benefits";
import { HomeSearchDemo } from "./scenes/HomeSearchDemo";
import { Intro } from "./scenes/Intro";
import { Outro } from "./scenes/Outro";
import { OnboardingAuthDemo } from "./scenes/OnboardingAuthDemo";
import { VerificationDemo } from "./scenes/VerificationDemo";

export const AppShowcaseVideo = () => {
  return (
    <AbsoluteFill className="overflow-hidden bg-[#f7f9fc] font-sans text-[#000637]">
      <Sequence durationInFrames={150}>
        <Intro />
      </Sequence>
      <Sequence from={150} durationInFrames={750}>
        <OnboardingAuthDemo />
      </Sequence>
      <Sequence from={900} durationInFrames={840}>
        <HomeSearchDemo />
      </Sequence>
      <Sequence from={1740} durationInFrames={1650}>
        <VerificationDemo />
      </Sequence>
      <Sequence from={3390} durationInFrames={1200}>
        <Benefits />
      </Sequence>
      <Sequence from={4590} durationInFrames={900}>
        <Outro />
      </Sequence>
    </AbsoluteFill>
  );
};
