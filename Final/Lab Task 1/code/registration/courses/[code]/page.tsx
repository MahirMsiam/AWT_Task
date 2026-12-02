import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

// Page reads params at request time, so let it render on each request
export const instant = false;

export default async function CourseDetailPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);
  if (!course) notFound();

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <div>
      <h1 className="text-2xl font-bold">{course.code}</h1>
      <p>Name: {course.name}</p>
      <p>Credits: {course.credits}</p>
      <p>Prerequisite: {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</p>
      <p>
        Seats: {course.enrolled} / {MAX_SEATS}{" "}
        {course.enrolled >= MAX_SEATS && <span className="text-red-600">FULL</span>}
      </p>
      {missing ? (
        <p className="text-red-600">Not eligible: missing {missing}</p>
      ) : (
        <p className="text-green-600">Eligible</p>
      )}
      <Link href="/registration/courses" className="text-blue-600 underline">
        Back to courses
      </Link>
    </div>
  );
}
