import { useAppDispatch } from 'store/hooks';
import { Input } from 'components/input';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { loginUser } from 'store/slices/authSlice';
import { Button } from 'components/button/Button';
import { Link } from 'react-router-dom';
import { regex } from 'config/regex';
import { APPLICATION_ROUTES } from 'routes/constants';
import styles from './loginModal.module.scss';

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().required('Required').matches(regex.password, 'Incorrect Password'),
});

export function LoginModal() {
  const dispatch = useAppDispatch();

  return (
    <Formik
      initialValues={{
        email: '',
        password: '',
      }}
      validationSchema={LoginSchema}
      onSubmit={(values) => {
        dispatch(loginUser(values));
      }}
    >
      {({ errors, touched }) => (
        <Form className={styles.form}>
          <Input
            name="email"
            label="Email"
            type="email"
            error={Boolean(errors.email && touched.email)}
            classNames={{ error: styles.error, input: styles.input }}
          />
          <Input
            name="password"
            type="password"
            label="Password"
            error={!!errors.password}
            classNames={{ error: styles.error, input: styles.input }}
          />

          <div className={styles.flex}>
            <Link className={styles.link} to={APPLICATION_ROUTES.registration}>
              <p>Need account?</p>
            </Link>
            <Button type="submit">
              <p>Submit</p>
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
