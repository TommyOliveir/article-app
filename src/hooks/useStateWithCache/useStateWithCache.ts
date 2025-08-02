import { useState, useRef } from 'react';

export const useStateWithCache = <T>(initialValue: T) => {
  const prevValueRef = useRef<T>(initialValue);
  const prevValue = prevValueRef.current;

  const [value, setValue] = useState<T>(initialValue);

  const updateState = (newValue: T) => {
    prevValueRef.current = value;
    setValue(newValue);
  };

  return [value, updateState, prevValue] as const;
};
