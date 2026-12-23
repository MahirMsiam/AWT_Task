import Link from "next/link";

export default function HomePage() {
  return (
    <main className="p-4">
      <Link href="/transport" className="text-blue-600 underline">
        Transport Pass
      </Link>
    </main>
  );
}