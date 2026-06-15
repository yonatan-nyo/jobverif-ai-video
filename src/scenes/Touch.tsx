import { Easing, interpolate, useCurrentFrame } from "remotion";

export const Touch = ({
  x,
  y,
  start,
  label,
}: {
  x: number;
  y: number;
  start: number;
  label?: string;
}) => {
  const frame = useCurrentFrame();
  const local = frame - start;
  const opacity = interpolate(local, [0, 8, 50, 62], [0, 1, 1, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(local, [0, 16, 42], [0.72, 1, 1.05], {
    easing: Easing.out(Easing.back(1.4)),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ring = interpolate(local, [8, 36], [0.35, 1.8], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringOpacity = interpolate(local, [8, 36], [0.48, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div className="absolute z-40" style={{ left: x, top: y, opacity, transform: `scale(${scale})` }}>
      <div
        className="absolute -left-8 -top-8 h-16 w-16 rounded-full border-[5px] border-[#f3c33e]"
        style={{ opacity: ringOpacity, transform: `scale(${ring})` }}
      />
      <div className="absolute -left-7 -top-7 grid h-14 w-14 place-items-center rounded-full bg-white text-[#013186] shadow-2xl ring-4 ring-[#f3c33e]">
        <svg
          aria-hidden="true"
          className="h-9 w-9"
          fill="none"
          viewBox="0 0 24 24"
        >
          <path
            d="M8.5 11.5V5.75a1.75 1.75 0 1 1 3.5 0v4.35m0-.1V8.75a1.75 1.75 0 1 1 3.5 0v2.1m0-.35V10a1.75 1.75 0 1 1 3.5 0v4.25c0 4.25-2.35 6.75-6.25 6.75h-1.3a5.7 5.7 0 0 1-4.55-2.28l-2.96-3.95a1.8 1.8 0 0 1 2.72-2.34L8.5 14.3v-2.8Z"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
        </svg>
      </div>
      {label ? (
        <div className="absolute left-10 top-[-22px] whitespace-nowrap rounded-full bg-[#000637] px-4 py-2 text-[18px] font-black text-white shadow-lg">
          {label}
        </div>
      ) : null}
    </div>
  );
};
