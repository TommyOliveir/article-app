import { screen } from '@testing-library/react';
import { render } from 'test';
import userEventLib from '@testing-library/user-event';
import { Button } from './Button';
import '@testing-library/jest-dom';

const renderButton = ({ props, children = 'string' } = { props: {}, children: 'string' }) => {
  const userEvent = userEventLib.setup();

  const view = render(<Button {...props}>{children}</Button>);

  return { view, userEvent };
};

describe('Button', () => {
  test('should render correctly', () => {
    renderButton();
    const element = screen.getByRole('button');
    expect(element).toBeInTheDocument();
  });

  test('should render children', () => {
    renderButton({ children: <p>Click me</p> });
    const buttonText = screen.getByText('Click me');
    expect(buttonText).toBeDefined();
  });

  test('should apply type for button', () => {
    renderButton({ children: <p>Click me</p>, props: { type: 'submit' } });
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'submit');
  });

  test('should call onClick handler when clicked', async () => {
    const handleClick = jest.fn();
    const { userEvent } = renderButton({ props: { onClick: handleClick } });
    const button = screen.getByRole('button');
    await userEvent.click(button);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('should use default props for missing props', () => {
    renderButton();
    const button = screen.getByRole('button');
    expect(button).toBeInTheDocument();
    expect(button.type).toBe('button');
  });

  test('should have a variant prop "primary" ', () => {
    renderButton({ children: <p>Click me</p>, props: { variant: 'primary' } });
    const button = screen.getByRole('button');
    expect(button).toHaveClass('primary');
  });
});
