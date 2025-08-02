import { ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';
import styles from './Button.module.scss';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  classNames?: { button: string };
  variant?: 'primary' | 'secondary';
}

export function Button({ children, classNames, type = 'button', onClick, variant = 'primary' }: ButtonProps) {
  const variantStyles = {
    primary: styles.primary,
    secondary: styles.secondary,
  };

  return (
    <button onClick={onClick} className={clsx(styles.button, classNames?.button, variantStyles[variant])} type={type}>
      {children}
    </button>
  );
}
