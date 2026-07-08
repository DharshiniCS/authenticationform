import { useMemo, useState } from 'react';

/**
 * Generic form-state hook.
 * @param {Object} initialValues - initial field values
 * @param {Object} validators - map of field -> (value, allValues) => errorString
 */
export function useFormValidation(initialValues, validators) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});

  const errors = useMemo(() => {
    const next = {};
    Object.keys(validators).forEach((field) => {
      next[field] = validators[field](values[field], values) || '';
    });
    return next;
  }, [values, validators]);

  const isValid = useMemo(() => Object.values(errors).every((e) => !e), [errors]);

  function handleChange(field) {
    return (e) => {
      const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
      setValues((prev) => ({ ...prev, [field]: val }));
    };
  }

  function handleBlur(field) {
    return () => setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function touchAll() {
    const allTouched = Object.keys(validators).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTouched(allTouched);
  }

  return { values, setValues, errors, touched, isValid, handleChange, handleBlur, touchAll };
}
