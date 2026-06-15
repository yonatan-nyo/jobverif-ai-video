import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  CompanyProfileScreen,
  HomeScreen,
  LoadingAnalysisScreen,
  ResultScreen,
  ScamResultScreen,
  SearchScreen,
} from "../components/figma/JobverifPhone";

export const FeatureDemo = () => {
  const frame = useCurrentFrame();
  const carouselX = interpolate(
    frame,
    [0, 300, 600, 900, 1200, 1500, 1799],
    [0, -610, -1220, -1830, -2440, -3050, -3300],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const beamWidth = interpolate(frame, [20, 1760], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const active = Math.min(5, Math.floor(frame / 300));
  const labels = [
    ["Paste link", "Home menaruh quick verify sebagai aksi pertama."],
    ["Search & filter", "Cari role, company, kategori, dan jenis kerja."],
    ["Analyze", "AI scan domain, bahasa, gaji, dan pola laporan."],
    ["Safe result", "Skor aman memberi alasan dan rekomendasi apply."],
    ["Scam result", "Skor rendah menampilkan red flags dan tombol report."],
    ["Company profile", "Profil perusahaan membantu validasi sebelum melamar."],
  ];

  return (
    <AbsoluteFill className="bg-[linear-gradient(110deg,#f7f9fc_0%,#eaf4ff_54%,#dff2ff_100%)] px-[92px] pt-[86px]">
      <div className="text-[28px] font-black uppercase tracking-[0.14em] text-[#013186]">
        Product Demo
      </div>
      <h1 className="mt-5 max-w-[780px] text-[66px] font-black leading-[1] tracking-[0] text-[#000637]">
        Demo verifikasi lowongan dari awal sampai keputusan.
      </h1>
      <div className="mt-10 h-2 w-[650px] overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-[#013186]"
          style={{ width: `${beamWidth * 100}%` }}
        />
      </div>
      <div className="mt-10 grid w-[640px] gap-5">
        {labels.map(([title, body], index) => (
          <div
            key={title}
            className={`rounded-[26px] p-7 ${active === index ? "bg-[#013186] text-white shadow-2xl" : "bg-white text-[#000637] shadow-sm"}`}
            style={{
              opacity: interpolate(
                frame,
                [index * 110, index * 110 + 60],
                [0.28, 1],
                {
                  easing: Easing.out(Easing.cubic),
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              ),
              transform: `translateX(${interpolate(
                frame,
                [index * 180, index * 180 + 90],
                [-34, 0],
                {
                  easing: Easing.out(Easing.cubic),
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                },
              )}px)`,
            }}
          >
            <div className="text-[30px] font-black">
              {index + 1}. {title}
            </div>
            <div
              className={`mt-2 text-[22px] font-semibold ${active === index ? "text-blue-100" : "text-slate-600"}`}
            >
              {body}
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-[-178px] right-[-40px] h-[980px] w-[1200px] overflow-hidden">
        <div
          className="flex gap-[68px]"
          style={{
            transform: `translateX(${carouselX}px) scale(0.66)`,
            transformOrigin: "left top",
          }}
        >
          <HomeScreen />
          <SearchScreen />
          <LoadingAnalysisScreen />
          <ResultScreen />
          <ScamResultScreen />
          <CompanyProfileScreen />
        </div>
      </div>
    </AbsoluteFill>
  );
};
