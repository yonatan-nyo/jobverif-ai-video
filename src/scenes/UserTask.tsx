import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";

const leftRows = [
  {
    goal:
      "P1 - Sebagai pencari kerja, saya ingin menemukan berbagai lowongan pekerjaan atau magang dari berbagai platform online, seperti LinkedIn sehingga saya dapat memperoleh peluang kerja yang sesuai dengan kebutuhan dan kemampuan saya.",
    tasks: [
      "F1.1 Sistem menyediakan fitur pencarian lowongan pekerjaan",
      "F1.2 Sistem menyediakan filter pencarian berdasarkan posisi, lokasi, atau jenis pekerjaan",
      "F1.3 Sistem menampilkan daftar lowongan pekerjaan yang tersedia",
    ],
    pic: "13523007",
  },
  {
    goal:
      "P2 - Sebagai pencari kerja, saya ingin memastikan apakah suatu lowongan pekerjaan terpercaya atau berpotensi scam, sehingga saya dapat menghindari penipuan serta risiko kerugian finansial atau kebocoran data pribadi.",
    tasks: [
      "F2.1 Sistem melakukan analisis atau pengecekan kredibilitas lowongan pekerjaan",
      "F2.2 Sistem menampilkan status keamanan lowongan (aman / mencurigakan)",
    ],
    pic: "13523008",
  },
];

const rightRows = [
  {
    goal:
      "P3 - Sebagai pencari kerja, saya ingin mencari informasi tambahan mengenai perusahaan yang membuka lowongan pekerjaan, sehingga saya dapat menilai apakah perusahaan tersebut legitimate dan dapat dipercaya.",
    tasks: [
      "F3.1 Sistem menampilkan profil perusahaan yang membuka lowongan",
      "F3.2 Sistem menyediakan link menuju website resmi perusahaan",
    ],
    pic: "13523029",
  },
  {
    goal:
      "P4 - Sebagai pencari kerja, saya ingin mengetahui indikator yang menunjukkan bahwa suatu lowongan pekerjaan mencurigakan, sehingga saya dapat lebih mudah mengenali dan menghindari potensi penipuan.",
    tasks: [
      "F4.1 Sistem menampilkan indikator atau tanda-tanda lowongan scam",
      "F4.2 Sistem memberikan penjelasan alasan mengapa lowongan dianggap mencurigakan",
    ],
    pic: "13523036",
  },
  {
    goal:
      "P5 - Sebagai pengguna platform pencarian kerja, saya ingin membagikan atau melaporkan informasi mengenai lowongan pekerjaan yang mencurigakan, sehingga pengguna lain dapat terhindar dari potensi penipuan yang sama.",
    tasks: [
      "F5.1 Sistem menyediakan fitur pelaporan lowongan scam",
      "F5.2 Sistem memungkinkan pengguna membagikan informasi lowongan mencurigakan kepada pengguna lain",
    ],
    pic: "13523043",
  },
];

const nav = ["Topic", "User Goals", "User Persona", "Design Challenges", "UX Goals"];

export const UserTask = () => {
  const frame = useCurrentFrame();
  const titleY = interpolate(frame, [0, 35], [42, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tableOpacity = interpolate(frame, [20, 60], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scanX = interpolate(frame % 520, [0, 520], [-90, 1920], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill className="bg-white px-[60px] py-[38px] text-[#121212]">
      <div className="flex items-center justify-between">
        <div className="text-[34px] font-black tracking-[0.02em] text-[#2d6da3]">JOBVERIF.AI</div>
        <div className="flex gap-[74px] text-[30px] font-medium text-[#2d6da3]">
          {nav.map((item) => (
            <div key={item} className={item === "User Goals" ? "font-black text-[#10184f] underline decoration-[#2d6da3] underline-offset-4" : ""}>
              {item}
            </div>
          ))}
        </div>
      </div>

      <div style={{ transform: `translateY(${titleY}px)` }}>
        <h1 className="mt-[86px] text-[64px] font-black uppercase tracking-[0.01em] text-[#10184f]">User Task</h1>
      </div>

      <div className="relative mt-[42px] grid grid-cols-2 gap-[28px]" style={{ opacity: tableOpacity }}>
        <TaskTable rows={leftRows} />
        <TaskTable rows={rightRows} />
        <div
          className="pointer-events-none absolute -top-4 h-[635px] w-[72px] bg-[#f7bd08]/25 blur-xl"
          style={{ transform: `translateX(${scanX}px)` }}
        />
      </div>
    </AbsoluteFill>
  );
};

type Row = {
  goal: string;
  tasks: string[];
  pic: string;
};

const TaskTable = ({ rows }: { rows: Row[] }) => {
  return (
    <div className="overflow-hidden border-[2px] border-[#2a2a2a] bg-white">
      <div className="grid grid-cols-[44%_42%_14%] bg-[#f7bd08] text-center text-[22px] font-black">
        <Cell header>Proses Bisnis (User Goal)</Cell>
        <Cell header>Fungsional Aplikasi (User Task)</Cell>
        <Cell header>PIC</Cell>
      </div>
      {rows.map((row) => (
        <div key={row.goal} className="grid grid-cols-[44%_42%_14%] border-t-[2px] border-[#2a2a2a]">
          <Cell className="text-[21px] leading-[1.23]">{row.goal}</Cell>
          <div className="grid">
            {row.tasks.map((task) => (
              <Cell key={task} className="min-h-[105px] border-b-[2px] border-[#6a6a6a] text-[22px] leading-[1.2] last:border-b-0">
                {task}
              </Cell>
            ))}
          </div>
          <div className="grid">
            {row.tasks.map((task) => (
              <Cell key={`${task}-${row.pic}`} className="min-h-[105px] border-b-[2px] border-[#6a6a6a] text-[18px] last:border-b-0">
                {row.pic}
              </Cell>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const Cell = ({
  children,
  className = "",
  header = false,
}: {
  children: React.ReactNode;
  className?: string;
  header?: boolean;
}) => {
  return (
    <div className={`flex items-center justify-center border-r-[2px] border-[#2a2a2a] p-4 text-center last:border-r-0 ${header ? "min-h-[72px]" : ""} ${className}`}>
      {children}
    </div>
  );
};
