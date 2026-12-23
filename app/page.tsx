import PuzzleApp from "@/src/components/ScreenSwitch";

export default function Home() {
  return(
    <main className="flex min-h-dvh items-center justify-center bg-slate-100 p-3 md:p-6 2xl:p-8 dark:bg-zinc-900">
      <div className="w-full max-w-md md:max-w-2xl lg:max-w-4xl 2xl:max-w-6xl">
        <PuzzleApp/>
      </div>
    </main>
  )
}
