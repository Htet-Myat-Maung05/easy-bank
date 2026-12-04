import { useCallback, useState } from 'react';

export type FormErrors<T> = Partial<Record<keyof T, string>>;
export type FormTouched<T> = Partial<Record<keyof T, boolean>>;

export interface UseFormOptions<T extends Record<string, string>> {
  initialValues: T;
  validate?: (values: T) => FormErrors<T>;
  onSubmit: (values: T) => Promise<void> | void;
}

export interface UseFormReturn<T extends Record<string, string>> {
  values: T;
  errors: FormErrors<T>;
  touched: FormTouched<T>;
  isSubmitting: boolean;
  submitError: string | null;
  setFieldValue: <K extends keyof T>(field: K, value: T[K]) => void;
  setFieldTouched: <K extends keyof T>(field: K, isTouched?: boolean) => void;
  setSubmitError: (error: string | null) => void;
  handleSubmit: () => Promise<void>;
  resetForm: () => void;
}

export function useForm<T extends Record<string, string>>({
  initialValues,
  validate,
  onSubmit,
}: UseFormOptions<T>): UseFormReturn<T> {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors<T>>({});
  const [touched, setTouched] = useState<FormTouched<T>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const setFieldValue = useCallback(
    <K extends keyof T>(field: K, value: T[K]) => {
      setValues(prev => {
        const next = { ...prev, [field]: value };
        if (validate && touched[field]) {
          const nextErrors = validate(next);
          setErrors(prevErrors => ({ ...prevErrors, [field]: nextErrors[field] }));
        }
        return next;
      });
      setSubmitError(null);
    },
    [touched, validate],
  );

  const setFieldTouched = useCallback(
    <K extends keyof T>(field: K, isTouched = true) => {
      setTouched(prev => ({ ...prev, [field]: isTouched }));
      if (validate) {
        setValues(currentValues => {
          const nextErrors = validate(currentValues);
          setErrors(prevErrors => ({ ...prevErrors, [field]: nextErrors[field] }));
          return currentValues;
        });
      }
    },
    [validate],
  );

  const handleSubmit = useCallback(async () => {
    const allTouched = (Object.keys(values) as Array<keyof T>).reduce<FormTouched<T>>(
      (acc, key) => {
        acc[key] = true;
        return acc;
      },
      {},
    );
    setTouched(allTouched);
    setSubmitError(null);

    if (validate) {
      const validationErrors = validate(values);
      setErrors(validationErrors);
      const hasErrors = Object.values(validationErrors).some(Boolean);
      if (hasErrors) {
        return;
      }
    }

    setIsSubmitting(true);
    try {
      await onSubmit(values);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Something went wrong. Please try again.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  }, [onSubmit, validate, values]);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setSubmitError(null);
    setIsSubmitting(false);
  }, [initialValues]);

  return {
    values,
    errors,
    touched,
    isSubmitting,
    submitError,
    setFieldValue,
    setFieldTouched,
    setSubmitError,
    handleSubmit,
    resetForm,
  };
}
