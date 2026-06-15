import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  HomeScreen,
  Logo,
  ResultScreen,
} from "../components/figma/JobverifPhone";

export const Outro = () => {
  const frame = useCurrentFrame();
  const logoProgress = interpolate(frame, [0, 24], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaProgress = interpolate(frame, [24, 54], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneOpacity = interpolate(frame, [25, 70], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaY = interpolate(frame, [44, 94], [70, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ctaOpacity = interpolate(frame, [44, 84], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneFloat = Math.sin(frame / 18) * 7;

  const bobStyle = (
    delay: number,
    scale: number,
    tilt: number,
    x: number,
    y: number,
  ) => {
    const progress = interpolate(frame - delay, [0, 42], [0, 1], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const drift = Math.sin((frame - delay) / 24) * 5;

    return {
      opacity: progress,
      transform: `translate(${x}px, ${y + drift}px) rotate(${tilt + drift * 0.03}deg) scale(${scale + progress * 0.02})`,
    };
  };

  return (
    <AbsoluteFill className="bg-[radial-gradient(circle_at_78%_36%,#d9edff_0%,#f7f9fc_42%,#ffffff_100%)] px-[104px] pt-[140px] text-[#000637]">
      <div
        className="pt-20"
        style={{
          opacity: interpolate(logoProgress, [0, 1], [0, 1]),
          transform: `translateY(${interpolate(logoProgress, [0, 1], [22, 0])}px) scale(${interpolate(logoProgress, [0, 1], [0.94, 1])})`,
          transformOrigin: "left top",
        }}
      >
        <Logo size="lg" />
      </div>
      <h1 className="mt-14 max-w-[900px] text-[76px] font-black leading-[0.98] tracking-[0]">
        Lamar kerja dengan bukti, bukan tebak-tebakan.
      </h1>
      <div className="mt-8 max-w-[820px] text-[30px] font-semibold leading-[1.24] text-slate-600">
        Jobverif.AI menjaga pencari kerja dari penipuan rekrutmen, dari link
        pertama sampai keputusan melamar.
      </div>
      <div
        className="mt-12 inline-flex rounded-full bg-[#f3c33e] px-12 py-6 text-[34px] font-black text-[#000637] shadow-2xl w-fit"
        style={{
          opacity: ctaOpacity,
          transform: `translateY(${ctaY + interpolate(ctaProgress, [0, 1], [18, 0])}px) scale(${interpolate(ctaProgress, [0, 1], [0.96, 1])})`,
        }}
      >
        Verify before apply
      </div>
      <div
        className="absolute bottom-[82px] right-[300px] scale-150"
        style={{
          opacity: interpolate(frame, [18, 52], [0, 0.58], {
            easing: Easing.in(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transform: `translateY(${phoneFloat}px) rotate(-14deg) scale(0.42)`,
          transformOrigin: "center bottom",
        }}
      >
        <ResultScreen />
      </div>
      <div
        className="absolute bottom-[-84px] right-[116px] scale-105"
        style={{
          ...bobStyle(28, 0.82, 6, 0, 0),
          opacity: phoneOpacity,
        }}
      >
        <HomeScreen />
      </div>
    </AbsoluteFill>
  );
};
