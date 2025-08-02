import { ErrorWarning } from '../errorWarning/ErrorWarning';

interface FormlabelProps {
  children: React.ReactNode;
  label?: string;
  error?: boolean;
  classNames?: {
    error?: string;
  };
  name: string;
}

export function FormLabel({ children, label, error, classNames, name }: FormlabelProps) {
  return (
    <div>
      {label && <label htmlFor={name}>{label}</label>}
      {children}
      {error && <ErrorWarning classNames={` ${classNames?.error}`} name={name} />}
    </div>
  );
}
