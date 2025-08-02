import { useAuth } from 'hooks/useAuth';
import { ProfileIcons } from '../profileIcons';
import { Filters } from '../filters';
import { Profile } from '../profile';
import styles from './sideBarLayout.module.scss';
import { Languages } from '../languages';

export function SideBarLayout() {
  const isLoggedIn = useAuth();

  return (
    <div className={styles.sidebar}>
      <div className={styles.profileContainer}>
        {isLoggedIn && <Profile />}
        <ProfileIcons />
      </div>
      <div className={styles.container}>
        <Filters />
      </div>
      <div className={styles.container}>
        <Languages />
      </div>
    </div>
  );
}
