import { renderWithReduxAndRouter } from 'test';
import userEventLib from '@testing-library/user-event';
import { cleanup, screen } from '@testing-library/react';
import { logoutUser } from 'store/slices/authSlice';
import { onCloseModal } from 'store/slices/modalSlice';
import { LogoutModal } from './LogoutModal';
import { Profile } from '../../../layout/components/profile/Profile';

jest.mock('store/slices/modalSlice', () => ({
  ...jest.requireActual('store/slices/modalSlice'),
  onCloseModal: jest.fn(() => ({ type: 'test' })),
}));

jest.mock('store/slices/authSlice', () => ({
  ...jest.requireActual('store/slices/authSlice'),
  logoutUser: jest.fn(() => ({ type: 'test' })),
}));

jest.mock('store/hooks', () => ({
  ...jest.requireActual('store/hooks'),
  useAppSelector: jest.fn().mockReturnValue({ username: 'Keanu Reeves', email: 'test@gmail.com' }),
}));

const renderLogoutModal = ({ props } = { props: {} }) => {
  const userEvent = userEventLib.setup();
  const view = renderWithReduxAndRouter(<LogoutModal {...props} />);
  return { view, userEvent };
};

describe('Logout modal alert', () => {
  test('should render correctly', async () => {
    renderLogoutModal();

    const logoutAlert = screen.getByText('Are you sure you want to logout?');
    const noButton = screen.getByRole('button', { name: 'No' });
    const yesButton = screen.getByRole('button', { name: 'Yes' });

    expect(logoutAlert).toBeInTheDocument();
    expect(noButton).toBeInTheDocument();
    expect(yesButton).toBeInTheDocument();
  });

  test('should close the logout modal alert when the "No" button is clicked', async () => {
    const { userEvent } = renderLogoutModal();

    const noButton = screen.getByRole('button', { name: 'No' });
    await userEvent.click(noButton);

    expect(onCloseModal).toHaveBeenCalledTimes(1);
  });

  test('should logout User when "Yes" button is clicked', async () => {
    renderWithReduxAndRouter(<Profile />);
    const { userEvent } = renderLogoutModal();

    const yesButton = screen.getByRole('button', { name: 'Yes' });
    const userName = screen.getByText('Keanu Reeves');
    const userMail = screen.getByText('test@gmail.com');

    await userEvent.click(yesButton);
    cleanup();

    expect(logoutUser).toHaveBeenCalledTimes(1);
    expect(userName).not.toBeInTheDocument();
    expect(userMail).not.toBeInTheDocument();
  });
});
