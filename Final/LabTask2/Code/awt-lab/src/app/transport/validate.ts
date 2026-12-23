export type FormValues = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  slot: string;
  months: string;
  password: string;
  confirm: string;
  terms: boolean;
};

// Same keys as the form, but each one is an optional error message
export type FormErrors = Partial<Record<keyof FormValues, string>>;

export type Strength = "weak" | "medium" | "strong";

export const routes = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
export const slots = ["7:00 AM", "8:30 AM", "10:00 AM"];
export const FEE_PER_MONTH = 1500;

export const emptyForm: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "",
  password: "",
  confirm: "",
  terms: false,
};

// weak = under 8 characters, medium = long enough but missing a rule, strong = all rules passed
export function getStrength(password: string): Strength {
  if (password.length < 8) return "weak";
  if (/[A-Z]/.test(password) && /[0-9]/.test(password)) return "strong";
  return "medium";
}

// Returns only the fields that are wrong. An empty object means the form is valid.
export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!/^[A-Za-z ]+$/.test(values.fullName) || values.fullName.trim().length < 3) {
    errors.fullName = "Enter your full name (letters only)";
  }

  if (!/^[0-9]{2}-[0-9]{5}-[0-9]$/.test(values.studentId)) {
    errors.studentId = "ID must look like 23-51234-1";
  }

  if (!/^[^\s@]+@student\.aiub\.edu$/.test(values.email)) {
    errors.email = "Use your AIUB student email";
  }

  // 01 + a digit from 3 to 9 + 8 more digits = 11 digits
  if (!/^01[3-9][0-9]{8}$/.test(values.mobile)) {
    errors.mobile = "Enter a valid BD mobile number";
  }

  if (!routes.includes(values.route)) {
    errors.route = "Select a route";
  }

  if (!slots.includes(values.slot)) {
    errors.slot = "Choose a pickup slot";
  }

  if (!/^[1-6]$/.test(values.months)) {
    errors.months = "Months must be 1 to 6";
  }

  if (getStrength(values.password) !== "strong") {
    errors.password = "Weak password";
  }

  if (values.confirm === "" || values.confirm !== values.password) {
    errors.confirm = "Passwords do not match";
  }

  if (!values.terms) {
    errors.terms = "You must accept the transport rules";
  }

  return errors;
}
