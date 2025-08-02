import { renderWithReduxAndRouter } from 'test';
import userEventLib from '@testing-library/user-event';
import { screen, waitFor, act } from '@testing-library/react';
import { createRef } from 'react';
import { CreateComment } from './CreateComment';
import { addComment, updateComment } from '../../../store/slices/commentSlice';
import * as commentsSlice from '../../../store/slices/commentSlice';

jest.spyOn(commentsSlice, 'addComment');
jest.spyOn(commentsSlice, 'updateComment');

const renderCreateComment = ({ props } = { props: {} }) => {
  const ref = createRef();
  const userEvent = userEventLib.setup();
  const view = renderWithReduxAndRouter(<CreateComment ref={ref} {...props} />);
  return { view, userEvent, ref };
};

describe('CreateComment', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('edit comment mode', () => {
    test('should call update action on submit', async () => {
      const { userEvent, ref } = renderCreateComment({
        props: { isEditMode: true, commentId: 123, commentText: 'default text' },
      });

      act(() => ref.current.setIsCommenting(true));

      const input = await screen.findByRole('textbox');
      await userEvent.click(input);
      await userEvent.type(input, ' with addition space sensitive');
      await userEvent.keyboard('{Enter}');

      expect(updateComment).toHaveBeenCalledTimes(1);
      expect(updateComment).toHaveBeenCalledWith(
        expect.objectContaining({ comment: 'default text with addition space sensitive' })
      );
    });

    test('should render save and cancel buttons when edit mode is set', async () => {
      const { ref } = renderCreateComment({
        props: { isEditMode: true, commentId: 123, commentText: 'default text' },
      });

      act(() => ref.current.setIsCommenting(true));

      const saveButton = screen.getByAltText('save');
      const cancelButton = screen.getByAltText('cancel');

      expect(saveButton).toBeInTheDocument();
      expect(cancelButton).toBeInTheDocument();
    });

    test('should render text of comment', () => {
      renderCreateComment({ props: { isEditMode: true, commentText: 'text' } });
      const text = screen.getByText('text');

      expect(text).toBeInTheDocument();
    });
  });

  describe('create comment mode', () => {
    test('should use text of comment as input value', () => {
      renderCreateComment({ props: { isEditMode: false, commentText: 'default text' } });
      const input = screen.getByRole('textbox');
      expect(input.value).toBe('default text');
    });

    test('should render input component', () => {
      renderCreateComment({ props: { isEditMode: false, commentText: 'text', commentId: 1 } });
      const input = screen.getByRole('textbox');
      expect(input).toBeInTheDocument();
    });

    test('should call creation action on submit', async () => {
      const { userEvent } = renderCreateComment({ props: { isEditMode: false, commentText: 'default text' } });
      const input = screen.getByRole('textbox');

      await userEvent.click(input);
      await userEvent.type(input, ' with addition');
      await userEvent.keyboard('{Enter}');

      expect(addComment).toHaveBeenCalledTimes(1);
    });

    test('should render submit button', async () => {
      renderCreateComment({ props: { isEditMode: false, commentText: 'default text' } });
      const button = screen.getByRole('button', { type: 'submit' });

      expect(button).toBeInTheDocument();
    });

    test('should submit comment when button was clicked', async () => {
      const { userEvent } = renderCreateComment({ props: { isEditMode: false, commentText: 'default text' } });
      const button = screen.getByRole('button');

      await userEvent.click(button);
      expect(addComment).toHaveBeenCalledTimes(1);
      expect(addComment).toHaveBeenCalledWith(expect.objectContaining({ comment: 'default text' }));
    });

    test('should submit when enter key pressed', async () => {
      const { userEvent } = renderCreateComment({ props: { isEditMode: false, commentText: 'default text' } });
      const input = screen.getByRole('textbox');

      await userEvent.click(input);
      await userEvent.type(input, ' with addition');

      expect(input.value).toEqual('default text with addition');

      await userEvent.keyboard('{Enter}');

      await waitFor(() => {
        expect(input.value).toEqual('default text');
      });

      expect(addComment).toHaveBeenCalledTimes(1);
      expect(addComment).toHaveBeenCalledWith(expect.objectContaining({ comment: 'default text with addition' }));
    });
  });

  describe('handleKeyPress functionality', () => {
    test('should submit form when Enter key is pressed without Shift', async () => {
      const { userEvent } = renderCreateComment({ props: { isEditMode: false } });
      const input = screen.getByRole('textbox');

      await userEvent.type(input, 'Test comment');
      await userEvent.keyboard('{Enter}');

      expect(addComment).toHaveBeenCalledTimes(1);
      expect(addComment).toHaveBeenCalledWith(expect.objectContaining({ comment: 'Test comment' }));
    });

    test('should not submit form when Enter key is pressed with Shift', async () => {
      const { userEvent } = renderCreateComment({ props: { isEditMode: false } });
      const input = screen.getByRole('textbox');

      userEvent.type(input, 'Test comment');
      userEvent.keyboard('{Shift}{Enter}');

      expect(addComment).not.toHaveBeenCalled();
    });
  });
});
