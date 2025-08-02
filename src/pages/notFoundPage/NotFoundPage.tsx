import styles from './notFoundPage.module.scss';

export function NotFoundPage() {
  return (
    <div className={styles.notFoundPage}>
      <div>
        <h2>Oops..</h2>
        <h1>404</h1>
        <p>Page not Found</p>
      </div>
    </div>
  );
}
