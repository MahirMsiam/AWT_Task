"use client";

import { useState } from "react";
import FormField from "./components/FormField";
import PassCard, { type PassDetails } from "./components/PassCard";
import StrengthMeter from "./components/StrengthMeter";
import { emptyForm, routes, slots, validate, type FormValues } from "./validate";

type Touched = Partial<Record<keyof FormValues, boolean>>;

const allTouched: Touched = {
  fullName: true,
  studentId: true,
  email: true,
  mobile: true,
  route: true,
  slot: true,
  months: true,
  password: true,
  confirm: true,
  terms: true,
};

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [touched, setTouched] = useState<Touched>({});
  const [pass, setPass] = useState<PassDetails | null>(null);

  // Runs on every render, so the errors update live while typing
  const errors = validate(values);
  const errorCount = Object.keys(errors).length;
  const anyTouched = Object.keys(touched).length > 0;

  function handleChange(ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setValues({ ...values, [ev.target.name]: ev.target.value });
  }

  function handleBlur(ev: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) {
    setTouched({ ...touched, [ev.target.name]: true });
  }

  function handleSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault(); // prevent page reload
    setTouched(allTouched);
    if (Object.keys(validate(values)).length > 0) return;

    setPass({
      fullName: values.fullName.trim(),
      studentId: values.studentId,
      route: values.route,
      slot: values.slot,
      months: values.months,
    });
  }

  function handleReset() {
    setValues(emptyForm);
    setTouched({});
    setPass(null);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 p-4 text-gray-900">
      {pass ? (
        <PassCard pass={pass} onReset={handleReset} />
      ) : (
        <form onSubmit={handleSubmit} noValidate className="w-full max-w-3xl rounded-xl bg-white p-6 shadow-lg">
          <h1 className="text-2xl font-bold">AIUB Transport Pass</h1>
          <p className="mb-6 text-sm text-gray-500">Apply for a monthly bus pass (1500 Tk per month)</p>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <FormField
              label="Full Name"
              name="fullName"
              value={values.fullName}
              touched={touched.fullName}
              error={errors.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <FormField
              label="Student ID"
              name="studentId"
              placeholder="23-51234-1"
              value={values.studentId}
              touched={touched.studentId}
              error={errors.studentId}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <FormField
              label="AIUB Email"
              name="email"
              type="email"
              placeholder="name@student.aiub.edu"
              value={values.email}
              touched={touched.email}
              error={errors.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <FormField
              label="Mobile"
              name="mobile"
              type="tel"
              placeholder="01XXXXXXXXX"
              value={values.mobile}
              touched={touched.mobile}
              error={errors.mobile}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <FormField
              label="Route"
              name="route"
              options={routes}
              value={values.route}
              touched={touched.route}
              error={errors.route}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <FormField
              label="Months"
              name="months"
              type="number"
              placeholder="1 to 6"
              value={values.months}
              touched={touched.months}
              error={errors.months}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <div>
              <FormField
                label="Password"
                name="password"
                type="password"
                value={values.password}
                touched={touched.password}
                error={errors.password}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <StrengthMeter password={values.password} />
            </div>
            <FormField
              label="Confirm Password"
              name="confirm"
              type="password"
              value={values.confirm}
              touched={touched.confirm}
              error={errors.confirm}
              onChange={handleChange}
              onBlur={handleBlur}
            />

            <fieldset>
              <legend className="mb-1 text-sm font-medium text-gray-700">Pickup Slot</legend>
              <div className="flex flex-wrap gap-4">
                {slots.map((slot) => (
                  <label key={slot} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="slot"
                      value={slot}
                      checked={values.slot === slot}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                    {slot}
                  </label>
                ))}
              </div>
              {touched.slot && errors.slot && <p className="mt-1 text-sm text-red-600">{errors.slot}</p>}
            </fieldset>

            <div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="terms"
                  checked={values.terms}
                  onChange={(ev) => setValues({ ...values, terms: ev.target.checked })}
                  onBlur={handleBlur}
                />
                I accept the transport rules
              </label>
              {touched.terms && errors.terms && <p className="mt-1 text-sm text-red-600">{errors.terms}</p>}
            </div>
          </div>

          {anyTouched && errorCount > 0 && (
            <p className="mt-6 text-sm text-red-600">
              {errorCount} {errorCount === 1 ? "field needs" : "fields need"} attention
            </p>
          )}

          <button
            type="submit"
            disabled={errorCount > 0}
            className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            Apply
          </button>
        </form>
      )}
    </main>
  );
}
