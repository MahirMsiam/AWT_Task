import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Offered Courses</h1>
      <table className="w-full border-collapse bg-white text-left">
        <thead className="bg-blue-100">
          <tr>
            <th className="border p-2">Code</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Credits</th>
            <th className="border p-2">Prerequisite</th>
            <th className="border p-2">Seats</th>
            <th className="border p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {initialCourses.map((c) => (
            <tr key={c.code}>
              <td className="border p-2">
                <Link
                  href={`/registration/courses/${c.code.replace(" ", "-")}`}
                  className="text-blue-700 underline"
                >
                  {c.code}
                </Link>
              </td>
              <td className="border p-2">{c.name}</td>
              <td className="border p-2">{c.credits}</td>
              <td className="border p-2">{c.prereq.length > 0 ? c.prereq.join(", ") : "None"}</td>
              <td className="border p-2">{c.enrolled} / {MAX_SEATS}</td>
              <td className="border p-2">
                {c.enrolled >= MAX_SEATS ? (
                  <span className="font-bold text-red-600">FULL</span>
                ) : (
                  <span className="text-green-700">{MAX_SEATS - c.enrolled} seats left</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
