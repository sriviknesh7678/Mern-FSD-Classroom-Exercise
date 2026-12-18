const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const LOAN_TYPES = ["HOME", "PERSONAL", "EDUCATION", "VEHICLE"];

export const validateName = (name) => {
  if (!name || String(name).trim().length === 0) {
    return "Name is required";
  }
  return "";
};

export const validateEmail = (email) => {
  const trimmed = String(email || "").trim();
  if (!trimmed) {
    return "Email is required";
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return "Please enter a valid email address";
  }
  return "";
};

export const validatePassword = (password) => {
  const val = String(password || "");
  if (!val) {
    return "Password is required";
  }
  if (val.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (!/[A-Z]/.test(val)) {
    return "Password must contain an uppercase letter";
  }
  if (!/[a-z]/.test(val)) {
    return "Password must contain a lowercase letter";
  }
  if (!/[^A-Za-z0-9]/.test(val)) {
    return "Password must contain a special character";
  }
  return "";
};

export const validateAge = (age) => {
  const raw = String(age ?? "").trim();
  if (!raw) {
    return "Age is required";
  }
  const num = Number(raw);
  if (!Number.isInteger(num)) {
    return "Age must be a whole number";
  }
  if (num < 18) {
    return "Age must be 18 or above";
  }
  return "";
};

export const validateRegisterForm = ({ name, email, password, age }) => {
  const errors = {};
  const nameErr = validateName(name);
  const emailErr = validateEmail(email);
  const passwordErr = validatePassword(password);
  const ageErr = validateAge(age);

  if (nameErr) errors.name = nameErr;
  if (emailErr) errors.email = emailErr;
  if (passwordErr) errors.password = passwordErr;
  if (ageErr) errors.age = ageErr;

  return errors;
};

export const validateLoginForm = ({ email, password }) => {
  const errors = {};
  const emailErr = validateEmail(email);
  if (emailErr) errors.email = emailErr;
  if (!password) errors.password = "Password is required";
  return errors;
};

export const validateRequestForm = ({
  loanType,
  amount,
  tenureMonths,
  purpose,
}) => {
  const errors = {};

  if (!loanType || !LOAN_TYPES.includes(loanType)) {
    errors.loanType = "Loan type must be HOME, PERSONAL, EDUCATION or VEHICLE";
  }

  const rawAmount = String(amount ?? "").trim();
  const numAmount = Number(rawAmount);
  if (!rawAmount || Number.isNaN(numAmount)) {
    errors.amount = "Amount is required";
  } else if (numAmount < 10000 || numAmount > 10000000) {
    errors.amount = "Amount must be between 10,000 and 10,000,000";
  }

  const rawTenure = String(tenureMonths ?? "").trim();
  const numTenure = Number(rawTenure);
  if (!rawTenure || Number.isNaN(numTenure)) {
    errors.tenureMonths = "Tenure is required";
  } else if (!Number.isInteger(numTenure) || numTenure < 6 || numTenure > 360) {
    errors.tenureMonths = "Tenure must be a whole number from 6 to 360";
  }

  const trimmedPurpose = String(purpose || "").trim();
  if (!trimmedPurpose) {
    errors.purpose = "Purpose is required";
  } else if (trimmedPurpose.length < 10 || trimmedPurpose.length > 200) {
    errors.purpose = "Purpose must be between 10 and 200 characters";
  }

  return errors;
};

export const validateRemarks = (remarks, required = false) => {
  const trimmed = String(remarks || "").trim();
  if (required && !trimmed) {
    return "Remarks are required when rejecting a request";
  }
  if (trimmed.length > 300) {
    return "Remarks cannot exceed 300 characters";
  }
  return "";
};
