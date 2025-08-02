import { renderHook } from '@testing-library/react';
import userEventLib from '@testing-library/user-event';
import { useEscapeKeyPress } from './useEscapeKeyPress';

const renderUseEscapeKeyPress = () => {
  const mockCallback = jest.fn();
  const userEvent = userEventLib.setup();
  const view = renderHook(() => useEscapeKeyPress(mockCallback));
  return { userEvent, mockCallback, view };
};

describe('useEscapeKeyPress', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should call callback on Escape key press', async () => {
    const { mockCallback, userEvent } = renderUseEscapeKeyPress();

    await userEvent.keyboard('{Escape}');

    expect(mockCallback).toHaveBeenCalledTimes(1);
  });
  test('should not call callback on other key presses', async () => {
    const { mockCallback, userEvent } = renderUseEscapeKeyPress();

    await userEvent.keyboard('a');

    expect(mockCallback).not.toHaveBeenCalled();
  });

  test('should useEscapeKeyPress cleans up event listener on unmount', async () => {
    const { mockCallback, view, userEvent } = renderUseEscapeKeyPress();

    await userEvent.keyboard('{Escape}');

    view.unmount();

    await userEvent.keyboard('{Escape}');

    expect(mockCallback).toHaveBeenCalledTimes(1);
  });
});
