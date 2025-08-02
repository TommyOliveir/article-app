import WindowIcon from 'src/assets/images/windowIcon.svg';
import BurgerIcon from 'src/assets/images/burgerIcon.svg';
import styles from './burgerMenu.module.scss';

export function BurgerMenu() {
  return (
    <div className={styles.container}>
      <WindowIcon />
      <BurgerIcon />
    </div>
  );
}
