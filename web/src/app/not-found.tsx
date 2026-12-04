import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <p className="label text-brand-bright">404 · Off the plans</p>
      <h1 className="font-display mt-6 text-5xl font-extrabold uppercase text-bone sm:text-7xl">Nothing built here.</h1>
      <p className="mt-6 max-w-md text-muted">The page you’re looking for has moved or never existed.</p>
      <Link href="/" className="mt-10 rounded-sm bg-brand px-6 py-3.5 font-semibold text-white hover:bg-brand-bright">
        Back to home
      </Link>
    </main>
  );
}
