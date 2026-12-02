import Link from "next/link";
import { student } from "./data";

export default function HomePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Welcome, {student.name}</h1>
      <p>ID: {student.id}</p>
      <p>Completed courses: {student.completed.join(", ")}</p>

      <h2 className="mt-4 text-xl font-bold">Registration Rules</h2>
      <ol className="list-decimal pl-6">
        <li>No duplicate: you cannot take the same course twice.</li>
        <li>Prerequisite: you must have completed the prerequisite.</li>
        <li>Seat limit: the course must have fewer than 40 students.</li>
        <li>Credit limit: total credits cannot be more than 17.</li>
      </ol>

      <Link href="/registration/register" className="mt-4 inline-block border px-3 py-1">
        Start Registration
      </Link>
    </div>
  );
}
