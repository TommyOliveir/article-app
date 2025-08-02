import { Field } from 'formik';
import { clsx } from 'clsx';
import { FormLabel } from '../formLabel/FormLabel';
import { ErrorWarning } from '../errorWarning/ErrorWarning';
import { capitalizeFirstLetter } from '../../utils/utils';
import { SelectProps } from './types';
import styles from './select.module.scss';

export function Select({ label, name, options, classNames, error }: SelectProps) {
  const selectName = capitalizeFirstLetter(name);

  const selectClass = clsx(styles.select, classNames.input);
  return (
    <div className={styles.container}>
      <FormLabel name={name} label={label} classNames={{ error: styles.error }}>
        <Field className={selectClass} as="select" id={name} name={name}>
          <option className={styles.options} value="">
            {selectName}
          </option>
          {options.map((option) => (
            <option className={styles.options} key={option} value={option}>
              {option}
            </option>
          ))}
        </Field>
      </FormLabel>

      {error && <ErrorWarning classNames={styles.error} name={name} />}
    </div>
  );
}
