import { useCallback, useEffect, useState } from 'react';

export function useLocalStorage(key, initialValue) {
  const readValue = useCallback(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  }, [key, initialValue]);

  const [value, setValue] = useState(readValue);

  useEffect(() => {
    setValue(readValue());

    const handleStorage = (event) => {
      if (event.key === key) {
        setValue(readValue());
      }
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key, readValue]);

  const updateValue = useCallback(
    (nextValue) => {
      setValue((current) => {
        const resolved =
          typeof nextValue === 'function' ? nextValue(current) : nextValue;

        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          // Storage can fail in private mode or when it is full.
        }

        return resolved;
      });
    },
    [key],
  );

  return [value, updateValue];
}
