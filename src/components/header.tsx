export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-14 w-full max-w-[600px] items-center justify-between px-4">
        <span className="text-lg font-semibold tracking-tight">
            picture smash
        </span>
      </div>
    </header>
  );
}