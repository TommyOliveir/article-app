import { renderWithReduxAndRouter, renderWithRedux } from 'test';
import userEventLib from '@testing-library/user-event';
import { screen } from '@testing-library/react';
import { LogoutModal } from 'components/modal/logoutModal/LogoutModal';
import { ProfileIcons } from './ProfileIcons';

jest.mock('hooks/useAuth', () => ({
  useAuth: jest.fn(() => true),
}));

const renderProfileIcons = ({ props } = { props: {} }) => {
  const userEvent = userEventLib.setup();
  const view = renderWithReduxAndRouter(<ProfileIcons {...props} />);
  return { view, userEvent };
};

describe('Logout button', () => {
  test('should display "logout modal alert" when logout button is clicked', async () => {
    const { userEvent } = renderProfileIcons();

    const logoutbutton = screen.getByTestId('logout-button');

    await userEvent.click(logoutbutton);
    renderWithRedux(<LogoutModal />);

    const logoutAlert = screen.getByText('Are you sure you want to logout?');
    const noButton = screen.getByRole('button', { name: 'No' });
    const yesButton = screen.getByRole('button', { name: 'Yes' });

    expect(logoutAlert).toBeInTheDocument();
    expect(noButton).toBeInTheDocument();
    expect(yesButton).toBeInTheDocument();
  });
});
