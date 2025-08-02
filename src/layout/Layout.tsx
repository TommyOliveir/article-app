import { Outlet, useLocation } from 'react-router-dom';
import { ModalContainer } from 'components/modal/ModalContainer';
import { useAppSelector } from 'store/hooks';
import { BurgerMenu } from './components/burgerMenu';
import { SideBarLayout } from './components/sideBarLayout';
import styles from './layout.module.scss';

export function Layout() {
  const { pathname: currentPath } = useLocation();
  const error = useAppSelector((state) => state.article.error);

  return (
    <div className={styles.container}>
      <SideBarLayout />
      <Outlet />
      <ModalContainer />
      {currentPath === '/' && !error && <BurgerMenu />}
    </div>
  );
}
