"use client";

import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS, type Course } from "../data";

type Message = { text: string; ok: boolean } | null;

function CourseRow({ course, onTake }: { course: Course; onTake: (code: string) => void }) {
  const isFull = course.enrolled >= MAX_SEATS;
  return (
    <tr>
      <td className="border p-2">{course.code}</td>
      <td className="border p-2">{course.name}</td>
      <td className="border p-2">{course.credits}</td>
      <td className="border p-2">{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</td>
      <td className="border p-2">
        {course.enrolled} / {MAX_SEATS}{" "}
        {isFull ? (
          <span className="font-bold text-red-600">FULL</span>
        ) : (
          <span className="text-green-700">({MAX_SEATS - course.enrolled} seats left)</span>
        )}
      </td>
      <td className="border p-2">
        <button
          onClick={() => onTake(course.code)}
          className="rounded bg-blue-700 px-3 py-1 text-white hover:bg-blue-800"
        >
          Take
        </button>
      </td>
    </tr>
  );
}

function RegisteredList({
  registered,
  totalCredits,
  onDrop,
}: {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
}) {
  return (
    <section className="rounded border bg-white p-4">
      <h2 className="mb-2 text-xl font-semibold">Registered Courses</h2>
      {registered.length === 0 ? (
        <p className="italic text-gray-500">No courses registered yet.</p>
      ) : (
        <ul className="space-y-2">
          {registered.map((c) => (
            <li key={c.code} className="flex items-center justify-between border-b pb-1">
              <span>
                {c.code} - {c.name} ({c.credits} cr)
              </span>
              <button
                onClick={() => onDrop(c.code)}
                className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
              >
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-3 font-bold">
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>
    </section>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // Rule 1: no duplicate
    if (registered.some((c) => c.code === code)) {
      setMessage({ text: `You have already taken ${code}.`, ok: false });
      return;
    }
    // Rule 2: prerequisite (registered is not passed, so only check completed)
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({ text: `Cannot take ${code}. Prerequisite not completed: ${missing}.`, ok: false });
      return;
    }
    // Rule 3: seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`, ok: false });
      return;
    }
    // Rule 4: credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        ok: false,
      });
      return;
    }

    setRegistered([...registered, course]);
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setMessage({ text: `${code} registered successfully.`, ok: true });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ text: `${code} dropped.`, ok: true });
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Course Registration</h1>
      <p>
        {student.name} ({student.id}) | Completed: {student.completed.join(", ")}
      </p>

      {message && (
        <p
          className={`rounded p-3 font-semibold ${
            message.ok ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
          }`}
        >
          {message.text}
        </p>
      )}

      <RegisteredList registered={registered} totalCredits={totalCredits} onDrop={handleDrop} />

      <table className="w-full border-collapse bg-white text-left">
        <thead className="bg-blue-100">
          <tr>
            <th className="border p-2">Code</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Credits</th>
            <th className="border p-2">Prerequisite</th>
            <th className="border p-2">Seats</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c) => (
            <CourseRow key={c.code} course={c} onTake={handleTake} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
