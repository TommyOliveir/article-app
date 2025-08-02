import type { FieldConfig } from 'formik';

export interface InputProps extends FieldConfig {
  label?: string;
  error?: boolean;
  classNames?: { input?: string; error?: string };
  placeholder?: string;
  onKeyDown?: (e: KeyboardEvent) => void;
  disabled?: boolean;
}
