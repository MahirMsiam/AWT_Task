import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

const rules = [
  "No duplicate: the course is not already registered.",
  "Prerequisite: every prerequisite must be in your completed courses.",
  `Seat limit: the course must have fewer than ${MAX_SEATS} students.`,
  `Credit limit: registered credits + course credits must be ${MAX_CREDITS} or less.`,
];

export default function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Welcome, {student.name}</h1>

      <section className="rounded border bg-white p-4">
        <h2 className="mb-2 text-xl font-semibold">Student Info</h2>
        <p><strong>Name:</strong> {student.name}</p>
        <p><strong>ID:</strong> {student.id}</p>
        <p><strong>Completed courses:</strong> {student.completed.join(", ")}</p>
      </section>

      <section className="rounded border bg-white p-4">
        <h2 className="mb-2 text-xl font-semibold">Registration Rules</h2>
        <ol className="list-decimal space-y-1 pl-6">
          {rules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ol>
      </section>

      <Link
        href="/registration/register"
        className="inline-block rounded bg-blue-700 px-5 py-2 font-semibold text-white hover:bg-blue-800"
      >
        Start Registration
      </Link>
    </div>
  );
}
