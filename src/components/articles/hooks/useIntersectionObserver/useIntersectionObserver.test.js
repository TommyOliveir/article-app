import { createRef } from 'react';
import { renderHook } from '@testing-library/react';
import { useIntersectionObserver } from './useIntersectionObserver';
import 'intersection-observer';

describe('useIntersectionObserver hook', () => {
  test('should returns initial value of isIntersecting as false', () => {
    const { result } = renderHook(() => useIntersectionObserver(createRef(), undefined));

    expect(result.current).toBe(false);
  });

  test('should return true when intersecting', () => {
    const mockElement = document.createElement('div');

    window.IntersectionObserver = jest.fn().mockImplementation((callback) => {
      callback([{ isIntersecting: true }]);
      return {
        observe: jest.fn(),
        unobserve: jest.fn(),
      };
    });

    const { result } = renderHook(() => useIntersectionObserver({ current: mockElement }, {}));

    expect(result.current).toBe(true);
  });

  test('should cleanup return false when not intersecting', () => {
    const mockElement = document.createElement('div');

    window.IntersectionObserver = jest.fn().mockImplementation((callback) => {
      callback([{ isIntersecting: false }]);
      return {
        observe: jest.fn(),
        unobserve: jest.fn(),
      };
    });

    const { result } = renderHook(() => useIntersectionObserver({ current: mockElement }));
    expect(result.current).toBe(false);
  });
});
