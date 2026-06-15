import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  HomeScreen,
  JobResultsScreen,
  SearchScreen,
} from "../components/figma/JobverifPhone";
import { Touch } from "./Touch";

export const HomeSearchDemo = () => {
  const frame = useCurrentFrame();
  const stage = frame < 360 ? 0 : frame < 600 ? 1 : 2;
  const phoneScale = interpolate(
    frame,
    [0, 120, 360, 600, 760],
    [0.74, 0.8, 0.8, 0.78, 0.76],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );
  const phoneX = interpolate(frame, [0, 320, 520, 760], [0, 0, -210, -250], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const screens = [
    { start: 0, end: 360, node: <HomeScreen key="home" /> },
    { start: 360, end: 600, node: <SearchScreen key="search" /> },
    { start: 600, end: 840, node: <JobResultsScreen key="results" /> },
  ];

  return (
    <AbsoluteFill className="overflow-hidden bg-[radial-gradient(circle_at_78%_54%,#e3f2ff_0%,#f7f9fc_46%,#ffffff_86%)] px-[92px] pt-[132px]">
      <div className="absolute -right-[180px] bottom-[-240px] h-[760px] w-[760px] rounded-full bg-[#f3c33e]/14 blur-3xl" />
      <div className="relative pt-20 text-[27px] font-black uppercase tracking-[0.14em] text-[#5ebbff]">
        02 Main Task
      </div>
      <h1 className="relative mt-5 max-w-[790px] text-[62px] font-black leading-[0.98] text-[#000637]">
        Dari quick verify ke pencarian lowongan.
      </h1>
      <div className="relative mt-10 grid w-[710px] gap-5">
        <DemoStep
          active={frame < 180}
          title="Paste job link"
          body="Shortcut utama dibuat paling dekat dengan hero search bar."
        />
        <DemoStep
          active={frame >= 180 && frame < 360}
          title="Choose verify method"
          body="Pengguna bisa cek lewat link, screenshot, atau nama perusahaan."
        />
        <DemoStep
          active={frame >= 360 && frame < 600}
          title="Search jobs"
          body="Pengguna mengetik role untuk masuk ke daftar lowongan relevan."
        />
        <DemoStep
          active={frame >= 600}
          title="Review job list"
          body="Daftar lowongan menampilkan status aman, caution, dan risky."
        />
      </div>

      <div
        className="absolute right-[118px] top-[58px] scale-115"
        style={{
          transform: `translateX(${phoneX}px) scale(${phoneScale}) rotate(${stage === 0 ? 3 : -1}deg)`,
        }}
      >
        <div className="relative h-[1180px] w-[542px]">
          {screens.map(({ start, end, node }, index) => {
            const opacity = interpolate(
              frame,
              [start - 14, start + 12, end - 14, end + 12],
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
          <div className="pointer-events-none absolute inset-0 z-40">
            {stage === 0 ? (
              <>
                <Touch x={280} y={365} start={112} label="Paste" />
                <Touch x={120} y={620} start={292} label="Link" />
              </>
            ) : null}
            {stage === 1 ? (
              <Touch x={180} y={200} start={475} label="Type" />
            ) : null}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const DemoStep = ({
  active,
  title,
  body,
}: {
  active: boolean;
  title: string;
  body: string;
}) => (
  <div
    className={`rounded-[26px] p-6 shadow-sm ring-1 ring-slate-200/70 ${active ? "bg-[#013186] text-white" : "bg-white text-[#000637]"}`}
  >
    <div className="text-[27px] font-black">{title}</div>
    <div
      className={`mt-2 text-[20px] font-semibold leading-[1.25] ${active ? "text-blue-100" : "text-slate-600"}`}
    >
      {body}
    </div>
  </div>
);
