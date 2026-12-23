import AnswerOptions from "./AnswerOptions";
import Board from "./Board";
import type { Puzzle } from "@/src/puzzle";

export default function PuzzleScreen({puzzle, onBack}: {puzzle: Puzzle, onBack?: () => void}) {
    return (
        <div className="@container w-full">
            <div className="grid w-full content-start gap-3 rounded-2xl bg-white p-4 shadow-lg @xl:gap-5 @xl:p-6 @3xl:grid-cols-[auto_minmax(0,1fr)] @3xl:grid-rows-[auto_1fr_1fr] @3xl:gap-x-8 @3xl:gap-y-5 @6xl:p-8 dark:bg-zinc-800 dark:shadow-none">
                <button type="button" onClick={onBack} className="-my-2 min-h-11 w-fit text-sm lg:text-lg font-medium text-slate-700 lg:col-span-2 dark:text-slate-300">
                    ← Back
                </button>
                <p className="text-base leading-snug text-slate-900 md:text-lg @3xl:col-start-2 @3xl:row-start-2 @3xl:self-end lg:text-xl dark:text-zinc-50">{puzzle.question}</p>
                <div className="min-w-0 @3xl:col-start-1 @3xl:row-span-2 @3xl:row-start-2 @3xl:self-center">
                    <Board puzzle={puzzle} />
                </div>
                <div className="@3xl:col-start-2 @3xl:row-start-3 @3xl:self-start">
                    <AnswerOptions key={puzzle.id} puzzle={puzzle} />
                </div>
            </div>
        </div>
    );
}
