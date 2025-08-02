import { Form, useFormikContext } from 'formik';
import { Button } from 'components/button/Button';
import { Input } from 'components/input';
import { useNavigate } from 'react-router-dom';
import noImage from 'assets/images/noImage.svg';
import { Article } from 'types/entities/article';
import styles from './createArticleForm.module.scss';
import { TextArea } from '../textArea/TextArea';

export function CreateArticleForm() {
  const { errors, touched, values } = useFormikContext<Article>();

  const urlLinkImage = values.imageURL;
  const navigate = useNavigate();

  const handleCancel = () => navigate('/');

  return (
    <div className={styles.article}>
      <div className={styles.imageContainer}>
        {urlLinkImage && (
          <img
            src={urlLinkImage}
            alt="ArticleImage"
            className={styles.normalImage}
            onError={(event) => {
              const target = event.target as HTMLImageElement;
              target.src = noImage;
              target.onerror = null;
              target.classList.remove(styles.normalImage);
              target.classList.add(styles.brokenImage);
            }}
          />
        )}
        {!urlLinkImage && <p>Fill Image URL input to show image</p>}
      </div>
      <Form className={styles.details}>
        <div className={styles.formGroup1}>
          <Input
            name="title"
            type="text"
            label="Title"
            error={Boolean(errors.title)}
            classNames={{ error: styles.red, input: styles.input }}
          />
          <Input
            name="tags"
            type="text"
            label="
          Tags(seperated by commas)"
            error={Boolean(errors.tags && touched.tags)}
            classNames={{ error: styles.red, input: styles.input }}
          />
          <Input
            name="imageURL"
            type="text"
            label="Image URL"
            error={Boolean(errors.imageURL && touched.imageURL)}
            classNames={{ error: styles.red, input: styles.input }}
          />
          <div className={styles.buttonContainer}>
            <Button type="button" variant="secondary" onClick={handleCancel}>
              <p>Cancel</p>
            </Button>
          </div>
        </div>
        <div>
          <TextArea
            name="description"
            label="Description"
            error={Boolean(errors.description && touched.description)}
            classNames={{ error: styles.red }}
          />
          <div>
            <Button type="submit">
              <p>Create Article</p>
            </Button>
          </div>
        </div>
      </Form>
    </div>
  );
}
