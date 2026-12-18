import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-sm text-cyan">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">This page <span className="gradient-text">doesn&apos;t exist</span>.</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">The link may be broken or the page may have moved. Head back to the portfolio.</p>
        <Link href="/" className="btn btn-primary mt-8">Back to home</Link>
      </div>
    </main>
  );
}
