import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

const risks = [
  ["Fake recruiter", "Akun mengatasnamakan perusahaan besar."],
  ["Security deposit", "Pelamar diminta bayar sebelum interview."],
  ["Suspicious link", "Domain mirip, tapi bukan kanal resmi."],
];

export const Problem = () => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [0, 210], [-280, 1920], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill className="overflow-hidden bg-[#000637] px-[104px] pt-[104px] text-white">
      <div className="absolute inset-y-0 right-0 w-[820px] bg-[radial-gradient(circle_at_60%_40%,rgba(94,187,255,0.32),rgba(0,6,55,0)_58%)]" />
      <div
        className="absolute top-0 h-full w-[190px] rotate-[10deg] bg-white/10 blur-2xl"
        style={{ transform: `translateX(${sweep}px) rotate(10deg)` }}
      />
      <div className="relative text-[28px] font-black uppercase tracking-[0.13em] text-[#5ebbff]">Problem</div>
      <h1 className="relative mt-7 max-w-[840px] text-[76px] font-black leading-[0.98] tracking-[0]">
        Lowongan palsu makin sulit dibedakan.
      </h1>
      <div className="relative mt-9 max-w-[820px] text-[30px] font-semibold leading-[1.25] text-blue-100">
        Penipu meniru brand, email, dan proses rekrutmen. Jobverif.AI memindahkan keputusan dari feeling ke bukti.
      </div>
      <div className="relative mt-14 grid w-[760px] gap-5">
        {risks.map(([title, body], index) => {
          const y = interpolate(frame, [index * 13, index * 13 + 35], [70, 0], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const opacity = interpolate(frame, [index * 13, index * 13 + 28], [0, 1], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={title}
              className="rounded-[28px] border border-white/10 bg-white/10 p-7 shadow-2xl backdrop-blur"
              style={{ opacity, transform: `translateY(${y}px)` }}
            >
              <div className="text-[31px] font-black text-[#f3c33e]">{title}</div>
              <div className="mt-2 text-[24px] font-semibold leading-[1.3] text-slate-200">{body}</div>
            </div>
          );
        })}
      </div>
      <div className="absolute right-[148px] top-[178px] h-[650px] w-[520px] rounded-[42px] border border-white/10 bg-white/10 p-10 shadow-2xl backdrop-blur">
        <div className="text-[25px] font-black uppercase tracking-[0.12em] text-blue-100">Suspicious posting</div>
        <div className="mt-9 rounded-[24px] bg-white p-7 text-[#000637]">
          <div className="text-[30px] font-black">Frontend Developer</div>
          <div className="mt-2 text-[22px] font-bold text-slate-500">Global Tech Hiring</div>
          <div className="mt-8 rounded-[18px] bg-red-50 p-5 text-[22px] font-bold leading-[1.25] text-red-700">
            Red flags: upfront fee, unofficial domain, urgent deadline.
          </div>
        </div>
        <div className="mt-8 grid grid-cols-3 gap-4">
          {["78%", "3x", "12h"].map((value, index) => (
            <div key={value} className="rounded-[20px] bg-white/12 p-5 text-center">
              <div className="text-[34px] font-black text-[#f3c33e]">{value}</div>
              <div className="mt-1 text-[16px] font-bold text-blue-100">
                {index === 0 ? "risk" : index === 1 ? "reports" : "deadline"}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
