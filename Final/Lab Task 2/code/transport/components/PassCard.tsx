import { FEE_PER_MONTH, type FormValues } from "../validate";

// Only the details shown on the card (no password, email or mobile)
export type PassDetails = Pick<FormValues, "fullName" | "studentId" | "route" | "slot" | "months">;

type PassCardProps = {
  pass: PassDetails;
  onReset: () => void;
};

export default function PassCard({ pass, onReset }: PassCardProps) {
  const totalFee = FEE_PER_MONTH * Number(pass.months);

  return (
    <div className="w-full max-w-md rounded-xl border-t-8 border-green-500 bg-white p-6 shadow-lg">
      <h1 className="text-2xl font-bold text-green-700">Application Successful</h1>
      <p className="mb-4 text-sm text-gray-500">Your monthly transport pass details</p>

      <div className="space-y-2 text-gray-800">
        <p>Name: {pass.fullName}</p>
        <p>Student ID: {pass.studentId}</p>
        <p>Route: {pass.route}</p>
        <p>Pickup Slot: {pass.slot}</p>
        <p>Months: {pass.months}</p>
      </div>

      <p className="mt-4 border-t border-gray-200 pt-4 text-xl font-bold">Total Fee: {totalFee} Tk</p>

      <button
        type="button"
        onClick={onReset}
        className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
      >
        Apply again
      </button>
    </div>
  );
}
