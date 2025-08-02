import { renderHook, act } from '@testing-library/react';
import { useStateWithCache } from './useStateWithCache';

describe('useStateWithCache', () => {
  test('should return initial value', () => {
    const { result } = renderHook(() => useStateWithCache(0));
    const [value] = result.current;
    expect(value).toBe(0);
  });

  test('should update state and return previous value', async () => {
    const { result } = renderHook(() => useStateWithCache(0));
    const [value, updateState] = result.current;

    expect(value).toBe(0);

    await act(async () => {
      updateState(2);
    });

    const updatedValue = result.current[0];
    const prevValue = result.current[2];

    expect(updatedValue).toBe(2);
    expect(prevValue).toBe(0);
  });
  test('should update state and return previous value when passing an array', async () => {
    const { result } = renderHook(() => useStateWithCache(['apple', 'banana']));
    const [value, updateState] = result.current;

    expect(value).toHaveLength(2);
    expect(value).toEqual(['apple', 'banana']);

    await act(async () => {
      updateState(['apple', 'banana', 'coconut']);
    });

    const [updatedValue, , prevValue] = result.current;

    expect(updatedValue).toHaveLength(3);
    expect(prevValue).toHaveLength(2);
  });

  test('should update state and return previous value when pass an object', async () => {
    const { result } = renderHook(() => useStateWithCache({ name: 'Bruce', surname: 'Wayne' }));
    const [value, updateState] = result.current;

    expect(value).toEqual({ name: 'Bruce', surname: 'Wayne' });

    await act(async () => {
      updateState({ name: 'Peter', surname: 'Parker' });
    });

    const [updatedValue, , prevValue] = result.current;

    expect(updatedValue).toEqual({ name: 'Peter', surname: 'Parker' });
    expect(prevValue).toEqual({ name: 'Bruce', surname: 'Wayne' });
  });
});
