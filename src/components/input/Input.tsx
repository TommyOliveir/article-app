import { Field } from 'formik';
import { clsx } from 'clsx';
import { InputProps } from './types';
import { FormLabel } from '../formLabel';
import styles from './input.module.scss';

export function Input({ name, type, label, error, classNames, placeholder, as, ...rest }: InputProps) {
  return (
    <FormLabel label={label} error={error} classNames={classNames} name={name}>
      <Field
        className={clsx(styles.input, classNames?.input)}
        name={name}
        type={type}
        as={as}
        placeholder={placeholder}
        id={name}
        {...rest}
      />
    </FormLabel>
  );
}
