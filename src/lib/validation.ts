export type PhoneValidationResult =
  | { valid: true; digits: string }
  | { valid: false; error: string };

const MIN_PHONE_DIGITS = 10;
const MAX_PHONE_DIGITS = 15;
const MAX_SEQUENTIAL_RUN = 6;

/**
 * Checks whether a digit string contains an ascending or descending
 * sequential run of at least `minRun` digits (e.g. 123456 or 987654).
 */
function hasSequentialRun(digits: string, minRun = MAX_SEQUENTIAL_RUN): boolean {
  if (digits.length < minRun) return false;

  let ascRun = 1;
  let descRun = 1;

  for (let i = 1; i < digits.length; i++) {
    const prev = Number(digits[i - 1]);
    const curr = Number(digits[i]);
    const diff = (curr - prev + 10) % 10;

    ascRun = diff === 1 ? ascRun + 1 : 1;
    descRun = diff === 9 ? descRun + 1 : 1;

    if (ascRun >= minRun || descRun >= minRun) {
      return true;
    }
  }

  return false;
}

/**
 * Checks whether a digit string is formed by repeating a short pattern
 * (e.g. 1212121212, 1231231234, 1234123412, 1234512345).
 */
function isRepeatingPattern(digits: string): boolean {
  if (/^(\d)\1{5,}$/.test(digits)) {
    return true;
  }

  for (let len = 2; len <= 5; len++) {
    const block = digits.slice(0, len);
    const fullCyclic = block.repeat(Math.ceil(digits.length / len)).slice(0, digits.length);
    if (fullCyclic === digits) {
      return true;
    }
    if (len === 2 && digits.startsWith(block.repeat(4))) {
      return true;
    }
    if (len === 3 && digits.startsWith(block.repeat(3))) {
      return true;
    }
  }

  return false;
}

function hasBalancedParentheses(value: string): boolean {
  let depth = 0;
  let digitsInParen = 0;

  for (const ch of value) {
    if (ch === "(") {
      if (depth > 0) return false;
      depth++;
      digitsInParen = 0;
    } else if (ch === ")") {
      if (depth === 0 || digitsInParen < 2) return false;
      depth--;
    } else if (depth > 0 && /\d/.test(ch)) {
      digitsInParen++;
    }
  }

  return depth === 0;
}

/**
 * Validates a contact phone number for format, E.164 digit length,
 * and common fake/dummy patterns (sequential, repeated, low-diversity digits).
 */
export function validatePhoneNumber(rawPhone: string): PhoneValidationResult {
  if (typeof rawPhone !== "string" || !rawPhone.trim()) {
    return { valid: false, error: "Please enter your contact number." };
  }

  const trimmed = rawPhone.trim();

  if (!/^\+?[\d\s().-]+$/.test(trimmed) || !hasBalancedParentheses(trimmed)) {
    return {
      valid: false,
      error: "Please enter a valid phone number (digits, spaces, +, -, or parentheses only).",
    };
  }

  const digits = trimmed.replace(/\D/g, "");

  if (digits.length < MIN_PHONE_DIGITS || digits.length > MAX_PHONE_DIGITS) {
    return {
      valid: false,
      error: "Please enter a valid contact number with 10 to 15 digits.",
    };
  }

  if (trimmed.startsWith("+") && digits.startsWith("0")) {
    return {
      valid: false,
      error: "Country code cannot start with 0.",
    };
  }

  if (digits.startsWith("00")) {
    return {
      valid: false,
      error: "Please enter a valid phone number (use + instead of 00 for country codes).",
    };
  }

  if (!trimmed.startsWith("+") && digits.length === 10 && digits.startsWith("0")) {
    return {
      valid: false,
      error: "Please enter a valid 10-digit phone number without a leading 0.",
    };
  }

  // Indian +91 numbers must have 10 subscriber digits after 91 and not start with 0.
  if (trimmed.startsWith("+91") && (digits.length !== 12 || digits[2] === "0")) {
    return {
      valid: false,
      error: "Please enter a valid 10-digit phone number after +91.",
    };
  }

  // NANP +1 numbers must have 10 subscriber digits with valid area & exchange codes.
  if (
    trimmed.startsWith("+1") &&
    (digits.length !== 11 || digits[1] === "0" || digits[1] === "1" || digits[4] === "0" || digits[4] === "1")
  ) {
    return {
      valid: false,
      error: "Please enter a valid +1 phone number.",
    };
  }

  const last10 = digits.slice(-10);

  if (new Set(last10).size <= 2) {
    return {
      valid: false,
      error: "Please enter a real, valid contact number.",
    };
  }

  if (hasSequentialRun(digits) || hasSequentialRun(last10)) {
    return {
      valid: false,
      error: "Please enter a real, valid contact number (sequential numbers are not allowed).",
    };
  }

  if (isRepeatingPattern(digits) || isRepeatingPattern(last10)) {
    return {
      valid: false,
      error: "Please enter a real, valid contact number (repeated patterns are not allowed).",
    };
  }

  return { valid: true, digits };
}
