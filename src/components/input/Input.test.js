import { screen } from '@testing-library/react';
import { render } from 'test';
import '@testing-library/jest-dom';
import { Formik } from 'formik';
import { createRef } from 'react';
import { Input } from './Input';

jest.mock('formik', () => ({
  ...jest.requireActual('formik'),
  ErrorMessage: () => 'ErrorMessage',
}));

const renderInput = (props) =>
  render(
    <Formik>
      <Input name="test-input" {...props} />
    </Formik>
  );

describe('Input', () => {
  test('should render correctly', () => {
    renderInput({
      name: 'input',
      type: 'input',
      label: 'textLabel',
      placeholder: 'placeholder',
      classNames: { input: 'string' },
      error: true,
    });
    const element = screen.getByRole('textbox');
    expect(element).toBeInTheDocument();
  });

  test('should apply classNames when passed as prop', () => {
    renderInput({ classNames: { input: 'string' } });
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('string');
  });

  test('should not apply classNames when not passed as prop', () => {
    renderInput({ classNames: { input: undefined } });
    const input = screen.getByRole('textbox');
    expect(input).not.toHaveClass('undefined');
  });

  test('should not render error on default', () => {
    renderInput();
    const input = screen.queryByText('ErrorMessage');
    expect(input).toEqual(null);
  });

  test('should render error message when error is true', () => {
    renderInput({ error: true, label: 'withError' });
    const input = screen.getByText('ErrorMessage');
    expect(input).toBeInTheDocument();
  });

  test('should apply label passed as prop', () => {
    renderInput({ name: 'inputLabel', label: 'inputLabel' });
    const input = screen.getByText('inputLabel');
    expect(input).toBeInTheDocument();
  });

  test('should apply type for input', () => {
    renderInput({ type: 'email' });
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('type', 'email');
  });

  test('should apply placeholder for input', () => {
    renderInput({ placeholder: 'write here' });
    const input = screen.getByRole('textbox');
    expect(input.getAttribute('placeholder')).toBe('write here');
  });

  test('should apply innerRef is defined', () => {
    const innerRef = createRef();
    renderInput({ innerRef });
    expect(innerRef.current).not.toBeNull();
  });

  test('should have types as select', async () => {
    renderInput({ as: 'select' });
    const input = screen.getByRole('combobox');

    expect(input).toBeInTheDocument();
    expect(input.tagName).toBe('SELECT');
  });
});
