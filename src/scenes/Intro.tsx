import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HomeScreen, Logo } from "../components/figma/JobverifPhone";

export const Intro = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });
  const headlineY = interpolate(frame, [10, 52], [70, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headlineOpacity = interpolate(frame, [10, 42], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneY = interpolate(frame, [35, 92], [120, 0], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneRotate = interpolate(frame, [35, 120], [-9, -2], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneOpacity = interpolate(frame, [30, 62], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shineX = interpolate(frame, [54, 135], [-420, 560], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill className="bg-[radial-gradient(circle_at_76%_32%,#d9edff_0%,#eef6ff_32%,#f7f9fc_68%,#f7f9fc_100%)] px-[118px] pt-[122px]">
      <div
        className="origin-left pt-40"
        style={{ transform: `scale(${logoScale})` }}
      >
        <Logo size="lg" />
      </div>
      <div
        style={{
          opacity: headlineOpacity,
          transform: `translateY(${headlineY}px)`,
        }}
      >
        <div className="mt-10 max-w-[1000px] text-[72px] font-black leading-[0.95] tracking-[0] text-[#000637]">
          Cek lowongan kerja sebelum kena scam.
        </div>
        <div className="mt-6 max-w-[720px] text-[28px] font-semibold leading-[1.2] text-slate-600">
          AI job verification app dengan skor keamanan, laporan komunitas, dan
          profil perusahaan.
        </div>
      </div>
      <div className="mt-10 flex w-[700px] gap-4">
        {["Domain check", "AI verdict", "Community report"].map(
          (item, index) => {
            const opacity = interpolate(
              frame,
              [46 + index * 12, 78 + index * 12],
              [0, 1],
              {
                easing: Easing.out(Easing.cubic),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            );
            return (
              <div
                key={item}
                className="rounded-full bg-white px-6 py-3 text-[20px] font-black text-[#013186] shadow-lg"
                style={{ opacity }}
              >
                {item}
              </div>
            );
          },
        )}
      </div>
      <div
        className="absolute bottom-[-70px] right-[170px]"
        style={{
          opacity: phoneOpacity,
          transform: `translateY(${phoneY}px) rotate(${phoneRotate}deg) scale(0.84)`,
        }}
      >
        <div
          className="pointer-events-none absolute left-[-120px] top-0 z-30 h-[1450px] w-[150px] rotate-[16deg] bg-white/45 blur-xl"
          style={{ transform: `translateX(${shineX}px) rotate(16deg)` }}
        />
        <HomeScreen />
      </div>
    </AbsoluteFill>
  );
};
