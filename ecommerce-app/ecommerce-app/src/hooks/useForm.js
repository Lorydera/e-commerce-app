import { useCallback, useState } from "react";

/**
 * Reusable field validators. Both the Sign Up and Log In forms compose
 * their field rules from these — neither screen writes its own
 * validation logic, they just pick which rules apply to which field.
 */
export const validators = {
  required:
    (label = "This field") =>
    (value) =>
      value && value.trim() !== "" ? null : `${label} is required.`,
  email: () => (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? null : "Enter a valid email address.",
  minLength: (n, label = "This field") => (value) =>
    value && value.length >= n ? null : `${label} must be at least ${n} characters.`,
  password: () => (value) =>
    /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(value)
      ? null
      : "Password must be at least 8 characters and include a letter and a number.",
  matches: (otherField, label = "Fields") => (value, allValues) =>
    value === allValues[otherField] ? null : `${label} must match.`,
};

/**
 * useForm — shared form state + validation engine.
 *
 * `schema` is a map of fieldName -> array of validator functions, each
 * of shape (value, allValues) => errorString | null. The Sign Up and
 * Log In screens each pass their own schema built from the shared
 * `validators` above, but the state management and validation runtime
 * here is written once.
 */
export function useForm(initialValues, schema, onSubmit) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const validateField = useCallback(
    (name, allValues) => {
      const rules = schema[name] || [];
      for (const rule of rules) {
        const message = rule(allValues[name], allValues);
        if (message) return message;
      }
      return null;
    },
    [schema]
  );

  const validateAll = useCallback(
    (allValues) => {
      const nextErrors = {};
      Object.keys(schema).forEach((name) => {
        const message = validateField(name, allValues);
        if (message) nextErrors[name] = message;
      });
      return nextErrors;
    },
    [schema, validateField]
  );

  const handleChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      const nextValues = { ...values, [name]: value };
      setValues(nextValues);
      if (touched[name]) {
        setErrors((prev) => ({ ...prev, [name]: validateField(name, nextValues) }));
      }
    },
    [values, touched, validateField]
  );

  const handleBlur = useCallback(
    (e) => {
      const { name } = e.target;
      setTouched((prev) => ({ ...prev, [name]: true }));
      setErrors((prev) => ({ ...prev, [name]: validateField(name, values) }));
    },
    [values, validateField]
  );

  const handleSubmit = useCallback(
    async (e) => {
      e?.preventDefault?.();
      setSubmitError(null);
      const allTouched = Object.keys(schema).reduce((acc, k) => ({ ...acc, [k]: true }), {});
      setTouched(allTouched);
      const nextErrors = validateAll(values);
      setErrors(nextErrors);
      if (Object.keys(nextErrors).length > 0) return;

      setSubmitting(true);
      try {
        await onSubmit(values);
      } catch (err) {
        setSubmitError(err?.message || "Submission failed.");
      } finally {
        setSubmitting(false);
      }
    },
    [schema, values, validateAll, onSubmit]
  );

  return {
    values,
    errors,
    touched,
    submitting,
    submitError,
    handleChange,
    handleBlur,
    handleSubmit,
  };
}
