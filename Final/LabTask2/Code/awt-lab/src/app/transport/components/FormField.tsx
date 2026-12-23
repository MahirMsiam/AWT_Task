import type { FormValues } from "../validate";

// Full class names, so Tailwind can find them in the source code
const inputStyles = {
  normal:
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500",
  error:
    "w-full rounded-lg border border-red-500 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-red-500",
  valid:
    "w-full rounded-lg border border-green-500 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500",
};

type FormFieldProps = {
  label: string;
  name: keyof FormValues;
  type?: string;
  value: string;
  placeholder?: string;
  options?: string[]; // when given, a select is shown instead of an input
  touched?: boolean;
  error?: string;
  onChange: (ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onBlur: (ev: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => void;
};

export default function FormField({
  label,
  name,
  type = "text",
  value,
  placeholder,
  options,
  touched,
  error,
  onChange,
  onBlur,
}: FormFieldProps) {
  // Before the field is touched it always looks normal
  const status = !touched ? "normal" : error ? "error" : "valid";

  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </label>

      {options ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={inputStyles[status]}
        >
          <option value="">-- Choose one --</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          onBlur={onBlur}
          className={inputStyles[status]}
        />
      )}

      {touched && error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
