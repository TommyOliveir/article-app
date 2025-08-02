import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { Select } from 'components/select';
import styles from './languages.module.scss';

const SignupSchema = Yup.object().shape({
  languages: Yup.string().required('Required'),
});

export function Languages() {
  const handleSubmit = () => {};

  return (
    <div>
      <Formik
        initialValues={{
          languages: 't@gmail.com',
        }}
        validationSchema={SignupSchema}
        onChange={() => {}}
        onSubmit={handleSubmit}
      >
        <Form className={styles.form}>
          <Select name="languages" type="select" options={['IT', 'ENG']} classNames={{ select: styles.languages }} />
        </Form>
      </Formik>
    </div>
  );
}
