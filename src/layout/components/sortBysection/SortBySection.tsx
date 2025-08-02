import { Link } from 'react-router-dom';
import ArrowDownIcon from 'assets/images/downIcon.svg';
import styles from './sortBySection.module.scss';

export function SortBySection() {
  return (
    <div className={styles.sort}>
      Sort by:
      <ul>
        <li>
          <Link to="/">
            Views <ArrowDownIcon />
          </Link>
        </li>
        <li>
          <Link to="/">
            Likes <ArrowDownIcon />
          </Link>
        </li>
      </ul>
    </div>
  );
}
