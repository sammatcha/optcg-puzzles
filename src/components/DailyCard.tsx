


export default function DailyCard({onPlay}: {onPlay: () => void}) {
    
    
    return(
        <div className="mx-auto flex min-h-96 w-full max-w-2xl flex-col items-start gap-4 rounded-2xl bg-white p-6 shadow-lg md:p-10 dark:bg-zinc-800 dark:shadow-none">
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-700 dark:text-slate-300">
                Free to play · Every day
            </p>
            <span className="w-fit rounded-full bg-amber-100 px-3 py-1 text-base font-bold uppercase text-amber-900 dark:bg-amber-400/20 dark:text-amber-200">
                Daily puzzle
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-6xl dark:text-zinc-50">
                {"Today's puzzle"}
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">Daily One Piece puzzles.</p>

            <div className="mt-auto flex w-full items-center justify-between gap-4">
                <button
                    onClick={onPlay}
                    className="rounded-full bg-black px-8 py-4 text-lg font-bold text-white hover:opacity-90 dark:bg-zinc-100 dark:text-zinc-900"
                >
                    {"Play today's puzzle"}
                </button>
                {/* <span className="text-sm text-slate-600">Next in 06:42:10</span> */}
            </div>
        </div>
    )
}
