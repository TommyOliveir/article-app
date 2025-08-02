import { Button, ButtonProps } from 'components/button/Button';
import { logoutUser } from 'store/slices/authSlice';
import { onCloseModal } from 'store/slices/modalSlice';
import { useAppDispatch } from 'store/hooks';
import styles from './logoutModal.module.scss';

export function LogoutModal() {
  const dispatch = useAppDispatch();

  const handleCancel = () => {
    dispatch(onCloseModal());
  };

  const handleLogout: ButtonProps['onClick'] = () => {
    dispatch(onCloseModal());
    dispatch(logoutUser());
  };

  return (
    <div className={styles.logoutModal}>
      <h4>Are you sure you want to logout?</h4>
      <div className={styles.buttons}>
        <Button type="button" onClick={handleCancel}>
          <span>No</span>
        </Button>
        <Button type="button" variant="secondary" onClick={handleLogout}>
          <span>Yes</span>
        </Button>
      </div>
    </div>
  );
}
