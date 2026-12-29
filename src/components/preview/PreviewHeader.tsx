import Link from "next/link";

export function PreviewHeader() {
  return (
    <header className="border-b border-[#010101]/10 bg-white">
      <nav
        aria-label="Portfolio preview navigation"
        className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center justify-between gap-5 px-5 py-6 font-libre text-[#010101] md:px-8"
      >
        <Link
          className="text-base font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#010101]"
          href="/preview"
        >
          Khaled Abdalqader
        </Link>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm">
          <Link className="transition-opacity hover:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#010101]" href="/preview#work">
            Work
          </Link>
          <Link className="transition-opacity hover:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#010101]" href="/preview#about">
            About
          </Link>
          <Link className="border-b border-[#010101] pb-0.5 font-semibold transition-opacity hover:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#010101]" href="/">
            Current site
          </Link>
        </div>
      </nav>
    </header>
  );
}

export function ChapterProgress({ current, total }: { current: number; total: number }) {
  return (
    <div aria-label={`Project ${current} of ${total}`} className="flex items-center gap-4">
      <span className="shrink-0 text-xs font-semibold tabular-nums text-[#010101]/60">
        {String(current).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
      <div aria-hidden="true" className="flex w-32 gap-1.5 sm:w-44">
        {Array.from({ length: total }, (_, index) => (
          <span
            className={`h-1 flex-1 rounded-full ${index < current ? "bg-[#ef3150]" : "bg-[#010101]/12"}`}
            key={index}
          />
        ))}
      </div>
    </div>
  );
}
