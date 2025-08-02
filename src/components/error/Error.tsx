import styles from './error.module.scss';

interface ErrorProps {
  message: string;
  children: React.ReactNode;
}

export function Error({ message, children }: ErrorProps) {
  return (
    <div className={styles.error}>
      <div>
        <p>{message} </p>
        {children}
      </div>
    </div>
  );
}
