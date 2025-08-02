import * as Yup from 'yup';
import { Formik } from 'formik';
import { createArticle } from 'store/slices/articleSlice';
import { useNavigate } from 'react-router-dom';
import { regex } from 'config/regex';
import { useAppDispatch } from 'store/hooks';
import { CreateArticleForm } from './createArticleForm/CreateArticleForm';
import styles from './createArticle.module.scss';

const detailSchema = Yup.object().shape({
  title: Yup.string().min(6, 'Title too Short!').required('Required'),
  tags: Yup.string(),
  imageURL: Yup.string().matches(regex.url, 'Is not in correct format'),
  description: Yup.string().required('Required').min(30, 'Description too short!'),
});

export function CreateArticle() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.header}>Create Article</div>
      <div>
        <div>
          <Formik
            initialValues={{
              title: '',
              tags: '',
              imageURL: '',
              description: '',
              userId: null,
              dateCreated: '',
              views: 0,
              id: null,
            }}
            validationSchema={detailSchema}
            onSubmit={async (values) => {
              const resultAction = await dispatch(createArticle(values));
              if (createArticle.fulfilled.match(resultAction)) {
                navigate('/');
              }
            }}
          >
            <CreateArticleForm />
          </Formik>
        </div>
      </div>
    </div>
  );
}
