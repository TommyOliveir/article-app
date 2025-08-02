import type { FieldConfig } from 'formik';

export interface SelectProps extends FieldConfig {
  label?: string;
  error?: boolean;
  classNames: { error?: string; input?: string; select?: string };
  options: string[];
}
