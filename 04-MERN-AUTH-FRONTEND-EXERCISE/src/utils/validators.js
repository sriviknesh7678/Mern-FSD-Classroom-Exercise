const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
