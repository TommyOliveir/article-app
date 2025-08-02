import { Search } from '../search';
import { SortBySection } from '../sortBysection';
import { CategoryFilterItem } from './categoryFilterItem/CategoryFilterItem';
import styles from './filters.module.scss';

export function Filters() {
  return (
    <div>
      <div className={styles.filterNavigation}>
        <Search classNames={{ search: styles.search }} />
        <CategoryFilterItem to="allPosts" label="All Posts" />
        <CategoryFilterItem to="itposts" label="IT posts" />
        <CategoryFilterItem to="cars" label="Cars" />
        <CategoryFilterItem to="economy" label="Economy" />
        <CategoryFilterItem to="science" label="Science" />
      </div>
      <div>
        <SortBySection />
      </div>
    </div>
  );
}
