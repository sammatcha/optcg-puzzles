type Side = "yours" | "theirs" | "neutral";

type SquareProps = {
  value?: number | string; // center text (power)
  counter?: number;        // left-edge strip (hand cards)
  side?: Side;
  don?: number;
  total?: number;
  donActive?: boolean;
  rested?: boolean;
  small?: boolean;
  leader?: boolean;
};

const topBar: Record<Side, string> = {
  yours: "bg-sky-600 dark:bg-sky-500/90 z-40",
  theirs: "bg-rose-600 dark:bg-rose-400 z-40",
  neutral: "",
};

const stripTone: Record<Side, string> = {
  yours: "bg-sky-200 text-sky-950 dark:bg-sky-400/90 dark:text-zinc-50 z-10",
  theirs: "bg-rose-200 text-rose-950 dark:bg-rose-400/90 dark:text-zinc-50 z-10",
  neutral: "bg-zinc-300 text-zinc-900 dark:bg-zinc-600 dark:text-zinc-50",
};

export default function Card({
  value,
  counter,
  side = "neutral",
  don = 0,
  donActive = true,
  total ,
  rested = false,
  small = false,
  leader = false,
}: SquareProps) {
  const card = small
    ? "w-[11cqw] h-[15.4cqw] text-[max(9px,2.6cqw)]"
    : "w-[13cqw] h-[18.2cqw] text-[max(10px,3.4cqw)]";
  const box = small
    ? rested ? "w-[15.4cqw] h-[11cqw]" : "w-[11cqw] h-[15.4cqw]"
    : rested ? "w-[18.2cqw] h-[13cqw]" : "w-[13cqw] h-[18.2cqw]";
  const pill = "rounded-full px-[1.2cqw] py-[0.5cqw] text-[max(10px,2.8cqw)] leading-none whitespace-nowrap";
  const pillPos = "-bottom-[1.2cqw] -left-[1.2cqw]";
  const totalPos = "-top-[1.2cqw] -right-[1.2cqw]";

  return (
    <div className={`${box} relative shrink-0 flex items-center justify-center`}>
      <div
        className={`${card} overflow-hidden relative flex items-center justify-center rounded-[0.6cqw] border-2 border-zinc-900 bg-white font-bold text-slate-700 dark:border-zinc-100 dark:bg-zinc-800 dark:text-zinc-50 ${
          leader ? "outline-2 outline-offset-2 outline-zinc-900 dark:outline-zinc-100" : ""
        } ${
          rested ? "rotate-90" : ""
        }`}
      >
        {side !== "neutral" ? (
          <span
            aria-hidden="true"
            className={`${topBar[side]} absolute inset-x-0 top-0 h-[1cqw]`}
          />
        ) : null}

        <span className={`inline-block text-[max(13px,4cqw)] ${rested ? "-rotate-90" : ""}`}>{value}</span>

        {counter ? (
          <span className={`${stripTone[side]} absolute bottom-0 left-0 top-0 flex w-[4.6cqw] items-center justify-center text-[max(10px,2.8cqw)] font-semibold tracking-wide [writing-mode:vertical-rl] rotate-180`}>
            +{counter}
          </span>
        ) : null}
      </div>
      {don > 0 && (
          <span
            className={`absolute ${pillPos} ${pill} ${
              donActive
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "border border-dashed border-zinc-400 bg-zinc-100 text-zinc-500 dark:border-zinc-500 dark:bg-zinc-700 dark:text-zinc-400"
            } `}
          >
            DON!! x{don}
          </span>
        )}
       {donActive && total !== undefined && (
          <span className={`${totalPos} ${pill}  absolute border border-zinc-900 bg-amber-300 font-medium text-amber-950 dark:border-zinc-100 dark:bg-amber-400 dark:text-amber-950 `}>
            ={total}
          </span>
        )}
    </div>
  );
}
