import Link from "next/link";

export default function HomePage(): JSX.Element {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col items-center justify-center px-4 text-center">
      <h1 className="mb-2 text-2xl font-semibold">AI Business OS Africa</h1>
      <p className="mb-6 text-sm text-gray-600">One dashboard that runs your business.</p>
      <Link
        href="/signup"
        className="rounded-lg bg-gray-900 px-6 py-3 text-base font-medium text-white"
      >
        Get started
      </Link>
    </main>
  );
}
