"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

type SetValue<T> = T | ((previous: T) => T);

const LOCAL_STORAGE_EVENT = "musa-local-storage-change";

function getServerSnapshot() {
  return null;
}

export function useLocalStorageState<T>(
  key: string,
  initialValue: T,
): [T, (value: SetValue<T>) => void] {
  const subscribe = useCallback((callback: () => void) => {
    const handleChange = () => callback();

    window.addEventListener("storage", handleChange);
    window.addEventListener(LOCAL_STORAGE_EVENT, handleChange);

    return () => {
      window.removeEventListener("storage", handleChange);
      window.removeEventListener(LOCAL_STORAGE_EVENT, handleChange);
    };
  }, []);

  const getSnapshot = useCallback(() => {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }, [key]);

  const storedValue = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const value = useMemo(() => {
    if (storedValue === null) {
      return initialValue;
    }

    try {
      return JSON.parse(storedValue) as T;
    } catch {
      return initialValue;
    }
  }, [storedValue, initialValue]);

  const setValue = useCallback(
    (nextValue: SetValue<T>) => {
      try {
        const currentStoredValue = window.localStorage.getItem(key);

        let currentValue = initialValue;

        if (currentStoredValue !== null) {
          try {
            currentValue = JSON.parse(currentStoredValue) as T;
          } catch {
            currentValue = initialValue;
          }
        }

        const resolvedValue =
          typeof nextValue === "function"
            ? (nextValue as (previous: T) => T)(currentValue)
            : nextValue;

        window.localStorage.setItem(key, JSON.stringify(resolvedValue));

        window.dispatchEvent(new Event(LOCAL_STORAGE_EVENT));
      } catch (error) {
        console.error("Local storage update failed:", error);
      }
    },
    [key, initialValue],
  );

  return [value, setValue];
}
