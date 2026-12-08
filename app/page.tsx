export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-zinc-950">
      <main className="flex w-full max-w-2xl flex-col items-center gap-6 px-8 py-24 text-center">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-amber-600">
          6IX Studios
        </p>
        <h1 className="text-5xl font-bold tracking-tight text-zinc-900 sm:text-6xl dark:text-zinc-50">
          WordUp!
        </h1>
        <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          The word game that gets everyone talking. New site under construction
          — full product details, online ordering, and wholesale quotes are on
          the way.
        </p>
        <div className="mt-4 rounded-lg bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
          Site rebuild in progress — check back soon.
        </div>
      </main>
    </div>
  );
}
