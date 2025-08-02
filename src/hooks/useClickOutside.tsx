import { RefObject, useEffect } from 'react';

interface UseClickOutsideProps<T extends HTMLElement> {
  ref: RefObject<T>;
  callback: () => void;
}

export const useClickOutside = <T extends HTMLElement>({ ref, callback }: UseClickOutsideProps<T>) => {
  const handleClick = (event: MouseEvent) => {
    if (ref.current && !ref.current.contains(event.target as Node)) {
      callback();
    }
  };

  useEffect(() => {
    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, [ref, callback]);
};
