import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { RootState } from 'store/store';
import { RegistrationForm } from './RegistrationForm';
import styles from './registrationPage.module.scss';

export function RegistrationPage() {
  const userData = useSelector((state: RootState) => state.user.user) || null;
  const navigate = useNavigate();

  useEffect(() => {
    if (userData) {
      navigate('/');
    }
  }, [userData, navigate]);

  return (
    <div className={styles.container}>
      <header className={styles.header}>Registration</header>
      <RegistrationForm />
    </div>
  );
}
