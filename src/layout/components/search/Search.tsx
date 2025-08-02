import SearchIcon from 'assets/images/searchIcon.svg';
import styles from './search.module.scss';

interface SearchProps {
  classNames: { search: string };
}

export function Search({ classNames }: SearchProps) {
  return (
    <div className={styles.searchContainer}>
      <input className={`${styles.searchBar} ${classNames.search || ''}`} type="search" />
      <div className={styles.icon}>
        <SearchIcon />
      </div>
    </div>
  );
}
