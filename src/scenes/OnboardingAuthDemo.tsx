import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  LoginScreen,
  OnboardingScreen,
  SplashScreen,
} from "../components/figma/JobverifPhone";
import { Touch } from "./Touch";

const phones = [
  <SplashScreen key="splash" />,
  <OnboardingScreen key="onboarding" />,
  <LoginScreen key="login" />,
];

export const OnboardingAuthDemo = () => {
  const frame = useCurrentFrame();
  const stage = frame < 120 ? 0 : frame < 420 ? 1 : 2;
  const stageStart = stage === 0 ? 0 : stage === 1 ? 120 : 420;
  const stageEnd = stage === 0 ? 120 : stage === 1 ? 420 : 750;
  const localFrame = frame - stageStart;
  const stageDuration = stageEnd - stageStart;
  const copy = [
    [
      "Brand recognition",
      "Splash screen memberi sinyal aplikasi aman dan fokus pada verifikasi kerja.",
    ],
    [
      "Value in seconds",
      "Onboarding menjelaskan manfaat sebelum pengguna diminta mengambil aksi.",
    ],
    [
      "Fast entry",
      "Login sederhana menjaga fokus pengguna tetap pada verifikasi lowongan.",
    ],
  ][stage];

  const phoneX = interpolate(frame, [0, 45], [110, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const copyY = interpolate(localFrame, [0, 16], [28, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const copyOpacity = interpolate(
    localFrame,
    [0, 10, stageDuration - 18, stageDuration],
    [0, 1, 1, 0],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <AbsoluteFill className="overflow-hidden bg-[radial-gradient(circle_at_78%_44%,#d9edff_0%,#eef6ff_36%,#f7f9fc_72%,#f7f9fc_100%)] px-[104px] pt-[132px]">
      <div className="text-[27px] pt-32 font-black uppercase tracking-[0.14em] text-[#013186]">
        01 Entry Experience
      </div>
      <h1 className="mt-5 max-w-[1060px] text-[66px] w-full font-black leading-[0.98] text-[#000637]">
        Mulai cepat tanpa bikin pengguna ragu.
      </h1>
      <div className="mt-12 grid w-[700px] grid-cols-3 gap-4">
        {["Splash", "Onboarding", "Login"].map((item, index) => (
          <div
            key={item}
            className={`rounded-[22px] px-6 py-5 text-center text-[22px] font-black ${stage === index ? "bg-[#013186] text-white" : "bg-white text-[#013186] shadow-sm"}`}
          >
            {item}
          </div>
        ))}
      </div>
      <div
        className="mt-14 w-[720px] rounded-[34px] bg-white/90 p-8 shadow-xl"
        style={{ opacity: copyOpacity, transform: `translateY(${copyY}px)` }}
      >
        <div className="text-[38px] font-black text-[#000637]">{copy[0]}</div>
        <div className="mt-3 text-[26px] font-semibold leading-[1.28] text-slate-600">
          {copy[1]}
        </div>
      </div>

      <div
        className="absolute right-[130px] top-[18px] h-[1180px] w-[642px] scale-[110%]"
        style={{
          transform: `translateX(${phoneX}px) rotate(-3deg) scale(0.82)`,
        }}
      >
        {phones.map((phone, index) => {
          const start = index === 0 ? 0 : index === 1 ? 120 : 420;
          const end = index === 0 ? 120 : index === 1 ? 420 : 750;
          const opacity = interpolate(
            frame,
            [start - 14, start + 12, end - 16, end + 12],
            [0, 1, 1, 0],
            {
              easing: Easing.out(Easing.cubic),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          );
          const x = interpolate(
            frame,
            [start - 14, start + 18, end - 16, end + 12],
            [42, 0, 0, -36],
            {
              easing: Easing.out(Easing.cubic),
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            },
          );

          return (
            <div
              key={index}
              className="absolute left-0 top-0"
              style={{ opacity, transform: `translateX(${x}px)` }}
            >
              {phone}
            </div>
          );
        })}
        {stage === 1 ? (
          <Touch x={280} y={1025} start={352} label="Next" />
        ) : null}
        {stage === 2 ? (
          <Touch x={278} y={698} start={675} label="Login" />
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
