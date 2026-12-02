"use client";

import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS, type Course } from "../data";

type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

function CourseRow({ course, onTake }: CourseRowProps) {
  return (
    <tr>
      <td className="border p-2">{course.code}</td>
      <td className="border p-2">{course.name}</td>
      <td className="border p-2">{course.credits}</td>
      <td className="border p-2">{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</td>
      <td className="border p-2">
        {course.enrolled} / {MAX_SEATS}{" "}
        {course.enrolled >= MAX_SEATS ? (
          <span className="text-red-600">FULL</span>
        ) : (
          `(${MAX_SEATS - course.enrolled} seats left)`
        )}
      </td>
      <td className="border p-2">
        <button onClick={() => onTake(course.code)} className="border px-2">
          Take
        </button>
      </td>
    </tr>
  );
}

type RegisteredListProps = {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

function RegisteredList({ registered, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <div className="mt-4 border p-2">
      <h2 className="text-xl font-bold">Registered Courses</h2>
      {registered.length === 0 ? (
        <p>No courses registered yet.</p>
      ) : (
        <ul>
          {registered.map((c) => (
            <li key={c.code}>
              {c.code} - {c.name} ({c.credits} cr){" "}
              <button onClick={() => onDrop(c.code)} className="border px-2">
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="font-bold">
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>
    </div>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function showError(text: string) {
    setMessage(text);
    setIsError(true);
  }

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // Rule 1: no duplicate
    if (registered.some((c) => c.code === code)) {
      showError(`You have already taken ${code}.`);
      return;
    }

    // Rule 2: prerequisite
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      showError(`Cannot take ${code}. Prerequisite not completed: ${missing}.`);
      return;
    }

    // Rule 3: seat limit
    if (course.enrolled >= MAX_SEATS) {
      showError(`${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).`);
      return;
    }

    // Rule 4: credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      showError(`Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`);
      return;
    }

    // All rules passed
    setRegistered([...registered, course]);
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setMessage(`${code} registered successfully.`);
    setIsError(false);
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage(`${code} dropped.`);
    setIsError(false);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Course Registration</h1>
      <p>
        {student.name} ({student.id})
      </p>

      {message && <p className={isError ? "mt-2 text-red-600" : "mt-2 text-green-600"}>{message}</p>}

      <RegisteredList registered={registered} totalCredits={totalCredits} onDrop={handleDrop} />

      <table className="mt-4 border bg-yellow-50">
        <thead>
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
