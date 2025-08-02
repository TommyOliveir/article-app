import { Field } from 'formik';
import { FormLabel } from 'components/formLabel';
import styles from './textArea.module.scss';

interface TextAreaProps {
  name: string;
  label: string;
  error: boolean;
  classNames: {
    error: string;
  };
}

export function TextArea({ name, label = '', error = false, classNames }: TextAreaProps) {
  return (
    <FormLabel label={label} error={error} name={name} classNames={classNames}>
      <Field className={`${styles.textArea} `} as="textarea" name={name} />
    </FormLabel>
  );
}
