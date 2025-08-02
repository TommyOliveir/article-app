import { renderWithRedux } from 'test';
import userEventLib from '@testing-library/user-event';
import { screen } from '@testing-library/react';
import { registerUser } from '../../store/slices/authSlice';
import * as authSlice from '../../store/slices/authSlice';
import { RegistrationForm } from './RegistrationForm';

jest.spyOn(authSlice, 'registerUser');

const renderRegistrationForm = ({ props } = { props: {} }) => {
  const userEvent = userEventLib.setup();
  const view = renderWithRedux(<RegistrationForm {...props} />);
  return { view, userEvent };
};

function getRegistrationFormControls() {
  return {
    emailInput: screen.getByLabelText('Email'),
    usernameInput: screen.getByLabelText('Username'),
    passwordInput: screen.getByLabelText('Password'),
    confirmPasswordInput: screen.getByLabelText('Confirm Password'),
    dateOfBirthPicker: screen.getByLabelText('Date of Birth'),
    genderSelect: screen.getByRole('combobox'),
    submitButton: screen.getByRole('button', { name: 'Submit' }),
  };
}

describe('Registration Form', () => {
  test('should render component without errors', () => {
    renderRegistrationForm();

    Object.values(getRegistrationFormControls()).forEach((control) => expect(control).toBeInTheDocument());
  });

  test('should register user successfully', async () => {
    const { userEvent } = renderRegistrationForm();
    const {
      emailInput,
      usernameInput,
      passwordInput,
      confirmPasswordInput,
      dateOfBirthPicker,
      genderSelect,
      submitButton,
    } = getRegistrationFormControls();

    await userEvent.type(emailInput, 'gab@gmail.com');
    await userEvent.type(usernameInput, 'Gabriel');
    await userEvent.type(passwordInput, 'passWord123@');
    await userEvent.type(confirmPasswordInput, 'passWord123@');
    await userEvent.type(dateOfBirthPicker, '03/01/1991');
    await userEvent.selectOptions(genderSelect, 'male');
    await userEvent.click(submitButton);

    expect(registerUser).toHaveBeenCalledTimes(1);
    expect(registerUser).toHaveBeenCalledWith({
      username: 'Gabriel',
      email: 'gab@gmail.com',
      dateOfBirth: '03/01/1991',
      gender: 'male',
      password: 'passWord123@',
      confirmPassword: 'passWord123@',
    });
  });

  describe('display error messages when inputs are empty', () => {
    test('should display required error message when email field is empty', async () => {
      const { userEvent } = renderRegistrationForm();
      const { emailInput, submitButton } = getRegistrationFormControls();

      await userEvent.click(emailInput);
      await userEvent.click(submitButton);

      const warningMessage = await screen.findByText('Email Required');

      expect(warningMessage).toBeInTheDocument();
    });

    test('should display required error message when username field is empty', async () => {
      const { userEvent } = renderRegistrationForm();
      const { usernameInput, submitButton } = getRegistrationFormControls();

      await userEvent.click(usernameInput);
      await userEvent.click(submitButton);

      const warningMessage = await screen.findByText('Username Required');

      expect(warningMessage).toBeInTheDocument();
    });

    test('should display required error message when password field is empty', async () => {
      const { userEvent } = renderRegistrationForm();
      const { passwordInput, submitButton } = getRegistrationFormControls();

      await userEvent.click(passwordInput);
      await userEvent.click(submitButton);

      const warningMessage = await screen.findByText('Password Required');

      expect(warningMessage).toBeInTheDocument();
    });

    test('should display required error message when confirm password field is empty', async () => {
      const { userEvent } = renderRegistrationForm();
      const { confirmPasswordInput, submitButton } = getRegistrationFormControls();

      await userEvent.click(confirmPasswordInput);
      await userEvent.click(submitButton);

      const warningMessage = await screen.findByText('Confirm Password Required');

      expect(warningMessage).toBeInTheDocument();
    });

    test('should display required error message when date field is empty', async () => {
      const { userEvent } = renderRegistrationForm();
      const { dateOfBirthPicker, submitButton } = getRegistrationFormControls();

      await userEvent.click(dateOfBirthPicker);
      await userEvent.click(submitButton);

      const warningMessage = await screen.findByText('Date Required');

      expect(warningMessage).toBeInTheDocument();
    });

    test('should display required error message when gender select field is empty', async () => {
      const { userEvent } = renderRegistrationForm();
      const { genderSelect, submitButton } = getRegistrationFormControls();

      await userEvent.click(genderSelect);
      await userEvent.click(submitButton);

      const warningMessage = await screen.findByText('Gender Required');

      expect(warningMessage).toBeInTheDocument();
    });
  });

  test('should display error message when input an invalid email', async () => {
    const { userEvent } = renderRegistrationForm();
    const { emailInput, submitButton } = getRegistrationFormControls();

    await userEvent.type(emailInput, 'eee');
    await userEvent.click(submitButton);

    const warningMessage = await screen.findByText('Invalid email');

    expect(warningMessage).toBeInTheDocument();
  });

  test.each([
    { value: 'short', errorMessage: 'username too Short!' },
    { value: 'tooooooooooooooooooooooooooooooooooolong', errorMessage: 'username too Long!' },
  ])('should display "$errorMessage" error message when value equals to "$value"', async ({ value, errorMessage }) => {
    const { userEvent } = renderRegistrationForm();
    const { usernameInput, submitButton } = getRegistrationFormControls();

    await userEvent.type(usernameInput, value);
    await userEvent.click(submitButton);

    const warningMessage = await screen.findByText(errorMessage);

    expect(warningMessage).toBeInTheDocument();
  });

  test('should display error message when input an invalid password', async () => {
    const { userEvent } = renderRegistrationForm();
    const { passwordInput, submitButton } = getRegistrationFormControls();

    await userEvent.type(passwordInput, 'password');
    await userEvent.click(submitButton);

    const warningMessage = await screen.findByText(
      'Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character'
    );

    expect(warningMessage).toBeInTheDocument();
  });

  test('should display error message when confirmPassword and password does not match', async () => {
    const { userEvent } = renderRegistrationForm();
    const { confirmPasswordInput, submitButton } = getRegistrationFormControls();

    await userEvent.type(confirmPasswordInput, 'pass');
    await userEvent.click(submitButton);

    const warningMessage = await screen.findByText('Passwords must match');

    expect(warningMessage).toBeInTheDocument();
  });

  test('should display error message when user is not older than 14', async () => {
    const { userEvent } = renderRegistrationForm();
    const { dateOfBirthPicker, submitButton } = getRegistrationFormControls();

    await userEvent.type(dateOfBirthPicker, '03/01/2024');
    await userEvent.click(submitButton);

    const warningMessage = await screen.findByText('Should be older than 14');

    expect(warningMessage).toBeInTheDocument();
  });
});
