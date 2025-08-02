import AvatarIcon from 'assets/images/avatar.svg';
import { useAppSelector } from 'store/hooks';
import styles from './profile.module.scss';

export function Profile() {
  const userData = useAppSelector((state) => state.user.user);
  return (
    <div className={styles.profile}>
      <div className={styles.avatar}>
        <AvatarIcon />
      </div>
      <div className={styles.profileDetails}>
        <h2 className={styles.fullname}>{userData?.username}</h2>
        <p className={styles.email}>{userData?.email}</p>
      </div>
    </div>
  );
}
