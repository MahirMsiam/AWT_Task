import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);
  if (!course) notFound();

  const missing = course.prereq.find((p) => !student.completed.includes(p));
  const isFull = course.enrolled >= MAX_SEATS;

  return (
    <div className="max-w-xl space-y-4 rounded border bg-white p-6">
      <h1 className="text-3xl font-bold">{course.code}</h1>
      <p><strong>Name:</strong> {course.name}</p>
      <p><strong>Credits:</strong> {course.credits}</p>
      <p><strong>Prerequisite:</strong> {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</p>
      <p>
        <strong>Seats:</strong> {course.enrolled} / {MAX_SEATS}{" "}
        {isFull ? (
          <span className="font-bold text-red-600">FULL</span>
        ) : (
          <span className="text-green-700">({MAX_SEATS - course.enrolled} seats left)</span>
        )}
      </p>
      <p className={`text-lg font-semibold ${missing ? "text-red-600" : "text-green-700"}`}>
        {missing ? `Not eligible: missing ${missing}` : "Eligible"}
      </p>
      <Link href="/registration/courses" className="text-blue-700 underline">
        Back to courses
      </Link>
    </div>
  );
}
