import { getStrength } from "../validate";

// Full class names, so Tailwind can find them in the source code
const barStyles = {
  weak: "h-full w-1/3 rounded-full bg-red-500",
  medium: "h-full w-2/3 rounded-full bg-yellow-400",
  strong: "h-full w-full rounded-full bg-green-500",
};

export default function StrengthMeter({ password }: { password: string }) {
  if (password === "") return null;

  const strength = getStrength(password);

  return (
    <div className="mt-2">
      <div className="h-1.5 w-full rounded-full bg-gray-200">
        <div className={barStyles[strength]} />
      </div>
      <p className="mt-1 text-xs text-gray-500">Strength: {strength}</p>
    </div>
  );
}
