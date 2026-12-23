 "use client";
import { useState } from "react";
import type { Puzzle } from "@/src/puzzle";

export default function AnswerOptions({ puzzle }: { puzzle: Puzzle }) {
  const [picked, setPicked] = useState<string | null>(null);
  const answered = picked !== null;

  return (
      <div className="grid grid-cols-2 gap-2 text-slate-900 md:gap-3 dark:text-zinc-50">
        {puzzle.options.map((o) => {
          const isRight = o.id === puzzle.recommended;
          const isPicked = o.id === picked;
          const style = !answered
            ? "border-slate-200 bg-white hover:border-slate-900 hover:bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-800 dark:hover:border-zinc-100 dark:hover:bg-zinc-700"
            : isRight
              ? "border-green-600 bg-green-100 dark:border-green-400 dark:bg-green-950"
              : isPicked
                ? "border-red-600 bg-red-100 dark:border-red-400 dark:bg-red-950"
                : "border-zinc-300 opacity-60 dark:border-zinc-600";
          return (
            <button
              key={o.id}
              disabled={answered}
              onClick={() => setPicked(o.id)}
              className={`min-h-11 rounded-xl border-2 px-3 py-2 text-left text-sm font-medium md:min-h-12 md:px-4 md:text-base 2xl:min-h-14 ${style}`}
            >
              {o.label}
            </button>
          );
        })}
      </div>
   
  );
}