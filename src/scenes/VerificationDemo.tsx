import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  CompanyProfileScreen,
  LoadingAnalysisScreen,
  ResultScreen,
  ScamResultScreen,
} from "../components/figma/JobverifPhone";

export const VerificationDemo = () => {
  const frame = useCurrentFrame();
  const stage = Math.min(3, Math.floor(frame / 410));
  const screen =
    stage === 0 ? (
      <LoadingAnalysisScreen />
    ) : stage === 1 ? (
      <ResultScreen />
    ) : stage === 2 ? (
      <ScamResultScreen />
    ) : (
      <CompanyProfileScreen />
    );
  const titles = [
    ["AI analysis", "Sistem memeriksa domain, gaji, kontak, dan pola bahasa."],
    [
      "Safe path",
      "Lowongan aman diberi skor tinggi, alasan, dan tombol apply.",
    ],
    [
      "Risk path",
      "Lowongan mencurigakan menampilkan red flags dan aksi report.",
    ],
    [
      "Company proof",
      "Profil perusahaan membantu validasi sebelum pengguna melamar.",
    ],
  ];
  const active = titles[stage];
  return (
    <AbsoluteFill className="overflow-hidden bg-[#000637] px-[92px] pt-[126px] text-white">
      <div className="absolute inset-y-0 right-0 w-[780px] bg-[radial-gradient(circle_at_52%_48%,rgba(94,187,255,0.3),rgba(0,6,55,0)_62%)]" />
      <div className="relative text-[27px] font-black uppercase tracking-[0.14em] text-[#5ebbff]">
        03 Verification Result
      </div>
      <h1 className="relative mt-5 max-w-[560px] text-[51px] font-black leading-[1.02]">
        Keputusan dibuat jelas: aman, mencurigakan, atau butuh bukti perusahaan.
      </h1>
      <div className="relative mt-10 grid w-[510px] grid-cols-1 gap-4">
        {titles.map(([title], index) => (
          <div
            key={title}
            className={`rounded-[20px] px-6 py-4 text-[22px] font-black ${stage === index ? "bg-[#f3c33e] text-[#000637]" : "bg-white/10 text-blue-100"}`}
          >
            {index + 1}. {title}
          </div>
        ))}
      </div>
      <div
        className="absolute left-[708px] top-[96px]"
        style={{
          transform: `scale(0.78) rotate(${stage % 2 === 0 ? -2 : 2}deg)`,
          transformOrigin: "top left",
        }}
      >
        {screen}
      </div>
      <div
        className="absolute bottom-[130px] w-[500px] rounded-[30px] bg-white p-8 text-[#000637] shadow-2xl"
        style={{ left: 1260 }}
      >
        <div className="text-[24px] font-black uppercase tracking-[0.12em] text-[#5ebbff]">
          Significance
        </div>
        <div className="mt-4 text-[38px] font-black leading-[1.05]">
          {active[0]}
        </div>
        <div className="mt-4 text-[25px] font-semibold leading-[1.28] text-slate-600">
          {active[1]}
        </div>
      </div>
    </AbsoluteFill>
  );
};
