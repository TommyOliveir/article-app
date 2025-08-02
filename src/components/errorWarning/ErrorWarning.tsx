import { ErrorMessage } from 'formik';

interface ErrorWarningProps {
  name: string;
  classNames: string;
}

export function ErrorWarning({ classNames, name }: ErrorWarningProps) {
  return <ErrorMessage className={classNames} name={name} component="div" />;
}
