import { EMAIL_REGEX, PASSWORD_MIN_LENGTH } from '../constants';

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface LoginValidationMessages {
  emailRequired: string;
  emailInvalid: string;
  passwordRequired: string;
  passwordMinLength: string;
}

const DEFAULT_VALIDATION_MESSAGES: LoginValidationMessages = {
  emailRequired: 'Email address is required',
  emailInvalid: 'Please enter a valid email address',
  passwordRequired: 'Password is required',
  passwordMinLength: `Password must be at least ${PASSWORD_MIN_LENGTH} characters`,
};

export function validateEmail(
  email: string,
  messages: Pick<LoginValidationMessages, 'emailRequired' | 'emailInvalid'> = DEFAULT_VALIDATION_MESSAGES,
): string | undefined {
  const trimmed = email.trim();
  if (!trimmed) {
    return messages.emailRequired;
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return messages.emailInvalid;
  }
  return undefined;
}

export function validatePassword(
  password: string,
  messages: Pick<LoginValidationMessages, 'passwordRequired' | 'passwordMinLength'> = DEFAULT_VALIDATION_MESSAGES,
): string | undefined {
  if (!password) {
    return messages.passwordRequired;
  }
  if (password.length < PASSWORD_MIN_LENGTH) {
    return messages.passwordMinLength;
  }
  return undefined;
}

export function validateLoginForm(
  values: LoginFormValues,
  messages: Partial<LoginValidationMessages> = {},
): Partial<Record<keyof LoginFormValues, string>> {
  const merged = { ...DEFAULT_VALIDATION_MESSAGES, ...messages };
  const errors: Partial<Record<keyof LoginFormValues, string>> = {};

  const emailError = validateEmail(values.email, merged);
  if (emailError) {
    errors.email = emailError;
  }

  const passwordError = validatePassword(values.password, merged);
  if (passwordError) {
    errors.password = passwordError;
  }

  return errors;
}
