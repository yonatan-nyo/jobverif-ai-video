import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  CompanyProfileScreen,
  HomeScreen,
  LoadingAnalysisScreen,
  ReportFormOneScreen,
  ReportFormTwoScreen,
  ReportSuccessScreen,
  ResultScreen,
  ScamResultScreen,
} from "../components/figma/JobverifPhone";
import { Touch } from "./Touch";

const titles = [
  [
    "Reporting",
    "Pengguna bisa melaporkan indikasi scam, meninjau bukti, lalu submit laporan.",
  ],
  [
    "AI analysis",
    "Pengguna mulai dari paste link di home, lalu sistem memeriksa domain, gaji, kontak, dan pola bahasa.",
  ],
  ["Safe path", "Lowongan aman diberi skor tinggi, alasan, dan tombol apply."],
  ["Risk path", "Lowongan mencurigakan menampilkan red flags dan aksi report."],
  [
    "Company proof",
    "Profil perusahaan membantu validasi sebelum pengguna melamar.",
  ],
];

export const VerificationDemo = () => {
  const frame = useCurrentFrame();
  const reportFormOneY = interpolate(frame, [18, 148], [0, -620], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const reportFormTwoY = interpolate(frame, [220, 348], [0, -430], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const reportSuccessY = interpolate(frame, [420, 540], [0, -320], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const screens = [
    {
      end: 200,
      step: 0,
      node: <ReportFormOneScreen key="report-1" y={reportFormOneY} />,
    },
    {
      end: 400,
      step: 0,
      node: <ReportFormTwoScreen key="report-2" y={reportFormTwoY} />,
    },
    {
      end: 600,
      step: 0,
      node: <ReportSuccessScreen key="report-success" y={reportSuccessY} />,
    },
    { end: 780, step: 1, node: <HomeScreen key="home-paste" /> },
    { end: 980, step: 1, node: <LoadingAnalysisScreen key="loading" /> },
    { end: 1200, step: 2, node: <ResultScreen key="safe" /> },
    { end: 1425, step: 3, node: <ScamResultScreen key="scam" /> },
    { end: 1650, step: 4, node: <CompanyProfileScreen key="company" /> },
  ];
  const screenIndex = screens.findIndex(({ end }) => frame < end);
  const activeScreenIndex =
    screenIndex === -1 ? screens.length - 1 : screenIndex;
  const stage = screens[activeScreenIndex].step;
  const active = titles[stage];

  return (
    <AbsoluteFill className="overflow-hidden bg-[#000637] px-[92px] pt-[126px] text-white">
      <div className="absolute inset-y-0 right-0 w-[780px] bg-[radial-gradient(circle_at_52%_48%,rgba(94,187,255,0.3),rgba(0,6,55,0)_62%)]" />
      <div className="relative text-[27px] font-black uppercase tracking-[0.14em] text-[#5ebbff]">
        03 Verification
      </div>
      <h1 className="relative mt-5 max-w-[560px] text-[51px] font-black leading-[1.02]">
        Dari laporan pengguna sampai keputusan verifikasi yang jelas.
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
        <div className="relative h-[1180px] w-[542px]">
          {screens.map(({ node, end }, index) => {
            const start = index === 0 ? 0 : screens[index - 1].end;
            const opacity = interpolate(
              frame,
              [start - 18, start + 14, end - 18, end + 14],
              [0, 1, 1, 0],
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
                style={{ opacity }}
              >
                {node}
              </div>
            );
          })}
          {activeScreenIndex === 0 ? (
            <Touch x={272} y={1080} start={150} label="Next" />
          ) : null}
          {activeScreenIndex === 1 ? (
            <Touch x={270} y={958} start={350} label="Submit" />
          ) : null}
          {activeScreenIndex === 3 ? (
            <Touch x={105} y={665} start={700} label="Click" />
          ) : null}
        </div>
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
