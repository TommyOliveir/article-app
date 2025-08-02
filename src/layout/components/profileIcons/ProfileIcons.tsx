import { Link } from 'react-router-dom';
import ProfileIcon from 'assets/images/profile.svg';
import AboutIcon from 'assets/images/about.svg';
import HomeIcon from 'assets/images/home.svg';
import ArticlesIcon from 'assets/images/articles.svg';
import LogoutIcon from 'assets/images/logout.svg';
import { useDispatch } from 'react-redux';
import { useAuth } from 'hooks/useAuth';
import { onOpenModal } from 'store/slices/modalSlice';
import { clsx } from 'clsx';
import { MODAL_NAMES } from 'components/modal/constants/constant';
import { APPLICATION_ROUTES } from '../../../routes/constants';
import styles from './profileIcons.module.scss';

export function ProfileIcons() {
  const isLoggedIn = useAuth();
  const dispatch = useDispatch();

  const handleLoggedIn = () => dispatch(onOpenModal({ name: MODAL_NAMES.loginModal, data: { articleID: 11 } }));

  const handleLoggedOut = () => dispatch(onOpenModal({ name: MODAL_NAMES.logoutModal }));

  return (
    <div className={styles.profileIcons}>
      <Link className={styles.icon} to={APPLICATION_ROUTES.home}>
        <HomeIcon />
      </Link>
      <Link className={styles.icon} to={APPLICATION_ROUTES.about}>
        <AboutIcon />
      </Link>

      {isLoggedIn ? (
        <>
          <Link className={styles.icon} to={APPLICATION_ROUTES.profile}>
            <ProfileIcon width={15} />
          </Link>
          <Link data-testid="cypress-create-article" className={styles.icon} to={APPLICATION_ROUTES.createArticle}>
            <ArticlesIcon width={15} />
          </Link>
          <button onClick={handleLoggedOut} className={styles.icon} data-testid="logout-button">
            <LogoutIcon />
          </button>
        </>
      ) : (
        <button data-testid="cypress-login" type="button" onClick={handleLoggedIn} className={clsx(styles.icon, styles.login)}>
          Login
        </button>
      )}
    </div>
  );
}
