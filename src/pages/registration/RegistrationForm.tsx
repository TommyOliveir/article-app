import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { differenceInYears } from 'date-fns';
import { Input } from 'components/input/Input';
import { Button } from 'components/button/Button';
import { Select } from 'components/select/Select';
import { regex } from 'config/regex';
import { useAppDispatch } from 'store/hooks';
import { registerUser } from '../../store/slices/authSlice';
import styles from './registrationForm.module.scss';

const SignupSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email Required'),
  username: Yup.string().min(6, 'username too Short!').max(24, 'username too Long!').required('Username Required'),
  password: Yup.string()
    .required('Password Required')
    .matches(
      regex.password,
      'Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and One Special Case Character'
    ),
  confirmPassword: Yup.string()
    .required('Confirm Password Required')
    .oneOf([Yup.ref('password'), ''], 'Passwords must match'),
  dateOfBirth: Yup.string()
    .required('Date Required')
    .test('dateOfBirth', 'Should be older than 14', (value) => differenceInYears(new Date(), new Date(value)) >= 14),
  gender: Yup.string().required('Gender Required'),
});

export function RegistrationForm() {
  const dispatch = useAppDispatch();
  return (
    <div className={styles.formContainer}>
      <Formik
        initialValues={{
          email: '',
          username: '',
          password: '',
          confirmPassword: '',
          dateOfBirth: '',
          gender: '',
        }}
        validationSchema={SignupSchema}
        onSubmit={(values) => {
          dispatch(registerUser(values));
        }}
      >
        {({ errors, touched }) => (
          <Form className={styles.form}>
            <Input
              name="email"
              type="email"
              label="Email"
              error={Boolean(errors.email)}
              classNames={{ error: styles.red, input: styles.input }}
            />
            <Input
              type="text"
              name="username"
              label="Username"
              error={Boolean(errors.username && touched.username)}
              classNames={{ error: styles.red, input: styles.input }}
            />
            <Input
              name="password"
              type="password"
              label="Password"
              error={Boolean(errors.password && touched.password)}
              classNames={{ error: styles.red, input: styles.input }}
            />
            <Input
              name="confirmPassword"
              type="password"
              label="Confirm Password"
              error={Boolean(errors.confirmPassword && touched.confirmPassword)}
              classNames={{ error: styles.red, input: styles.input }}
            />
            <Input
              name="dateOfBirth"
              type={process.env.NODE_ENV !== 'test' ? 'date' : 'text'}
              label="Date of Birth"
              error={Boolean(errors.dateOfBirth && touched.dateOfBirth)}
              classNames={{ error: styles.red, input: styles.input }}
            />

            <Select
              name="gender"
              label="Gender"
              type="select"
              options={['male', 'female']}
              classNames={{ error: styles.red, input: styles.input }}
              error={Boolean(errors.gender && touched.gender)}
            />

            <div className={styles.buttonContainer}>
              <Button type="submit">
                <p>Submit</p>
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
