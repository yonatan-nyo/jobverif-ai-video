import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  CommunityScreen,
  ProfileScreen,
  ResultScreen,
} from "../components/figma/JobverifPhone";

const benefits = [
  [
    "Clear decision",
    "Safety score mengubah risiko menjadi keputusan yang cepat dibaca.",
  ],
  [
    "Explainable result",
    "Alasan aman atau mencurigakan ditulis dalam bahasa pengguna.",
  ],
  [
    "Community loop",
    "Laporan pengguna memperkuat perlindungan untuk pelamar lain.",
  ],
  ["Saved context", "Profil menyimpan riwayat verifikasi dan laporan penting."],
];

export const Benefits = () => {
  const frame = useCurrentFrame();
  const sceneRise = interpolate(frame, [0, 52], [42, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const phoneX = interpolate(frame, [0, 55], [120, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const float = Math.sin(frame / 18) * 8;
  const phoneRotate = interpolate(frame, [0, 90], [6, -1.5], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const phoneStyle = (
    delay: number,
    x: number,
    y: number,
    rotate: number,
    scale: number,
  ) => {
    const progress = interpolate(frame - delay, [0, 42], [0, 1], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const drift = Math.sin((frame - delay) / 24) * 6;

    return {
      opacity: progress,
      transform: `translate(${x}px, ${y + drift}px) translateY(${(1 - progress) * 86}px) rotate(${rotate + drift * 0.03}deg) scale(${scale + progress * 0.02})`,
    };
  };

  return (
    <AbsoluteFill className="bg-[radial-gradient(circle_at_78%_50%,#e3f2ff_0%,#f7f9fc_42%,#ffffff_84%)] px-[92px] pt-[132px]">
      <div
        className="relative"
        style={{ transform: `translateY(${sceneRise}px)` }}
      >
        <div className="text-[28px] font-black uppercase tracking-[0.14em] text-[#5ebbff]">
          UX Significance
        </div>
        <h1 className="mt-6 max-w-[620px] text-[40px] font-black leading-[1] tracking-[0] text-[#000637]">
          Pengguna butuh keputusan yang bisa dipercaya.
        </h1>
        <div className="relative mt-10 grid w-[620px] gap-4">
          {benefits.map(([title, body], index) => {
            const opacity = interpolate(
              frame,
              [index * 20, index * 20 + 28],
              [0, 1],
              {
                easing: Easing.out(Easing.cubic),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            );
            const y = interpolate(
              frame,
              [index * 20, index * 20 + 34],
              [48, 0],
              {
                easing: Easing.out(Easing.cubic),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            );
            const x = interpolate(
              frame,
              [index * 20, index * 20 + 34],
              [-24, 0],
              {
                easing: Easing.out(Easing.cubic),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              },
            );

            return (
              <div
                key={title}
                className="rounded-[26px] bg-[#f7f9fc] p-6 shadow-sm ring-1 ring-slate-200/70"
                style={{ opacity, transform: `translate(${x}px, ${y}px)` }}
              >
                <div className="text-[31px] font-black text-[#013186]">
                  {title}
                </div>
                <div className="mt-3 text-[24px] font-semibold leading-[1.25] text-slate-600">
                  {body}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div
        className="absolute bottom-[-62px] right-[-10px] scale-[115%]"
        style={phoneStyle(24, 0, 0, 7, 0.5)}
      >
        <CommunityScreen />
      </div>
      <div
        className="absolute bottom-[-108px] right-[685px] scale-125"
        style={phoneStyle(12, 0, 0, -9, 0.46)}
      >
        <ProfileScreen />
      </div>
      <div className="absolute inset-y-0 right-0 w-[900px] bg-[radial-gradient(circle_at_54%_42%,rgba(94,187,255,0.18),rgba(255,255,255,0)_62%)]" />
      <div
        className="absolute bottom-[-60px] right-[340px] scale-125"
        style={{
          transform: `translateX(${phoneX}px) translateY(${float}px) rotate(${phoneRotate}deg)`,
        }}
      >
        <div style={phoneStyle(0, 0, 0, 0, 0.55)}>
          <ResultScreen />
        </div>
      </div>
    </AbsoluteFill>
  );
};
