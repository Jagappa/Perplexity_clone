import Link from "next/link";

export default function Home() {
  return (
    <main className="h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-4">Perplexity Clone</h1>
      <Link
        href="/chat"
        className="px-4 py-2 bg-black text-white rounded-lg"
      >
        Start Chat
      </Link>
    </main>
  );
}
