import * as Yup from 'yup';
import { Formik, Form, FormikProps, FormikValues } from 'formik';
import { clsx } from 'clsx';
import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import { Button } from 'components/button/Button';
import { Input } from 'components/input';
import { useClickOutside } from 'hooks/useClickOutside';
import { useEscapeKeyPress } from 'hooks/useEscapeKeyPress';
import { addComment, updateComment } from 'store/slices/commentSlice';
import { useAppDispatch } from 'store/hooks';
import { UpdateComment } from 'types/entities/comment';
import styles from './createComment.module.scss';

interface CreateCommentProps {
  isEditMode: boolean;
  commentId: number | null;
  commentText: string;
}

const commentSchema = Yup.object().shape({
  comment: Yup.string().required('Required'),
});

export const CreateComment = forwardRef(
  ({ isEditMode = false, commentText = '', commentId = null }: Partial<CreateCommentProps>, ref) => {
    const formRef = useRef<FormikProps<FormikValues>>(null);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const dispatch = useAppDispatch();

    const [isCommenting, setIsCommenting] = useState(!isEditMode);

    const hideComment = () => {
      if (isEditMode) {
        setIsCommenting(false);
      }
    };

    useImperativeHandle(ref, () => ({
      setIsCommenting,
    }));

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (formRef.current) {
          formRef.current.submitForm();
        }
      }
    };

    useEffect(() => {
      if (isCommenting && inputRef.current) {
        inputRef.current?.focus();

        const inputLength = inputRef.current.value.length;
        inputRef.current.setSelectionRange(inputLength, inputLength);
      }
    }, [isCommenting]);

    useClickOutside({ ref: inputRef, callback: hideComment });
    useEscapeKeyPress(() => hideComment());

    const handleSubmitEditedComment = (values: UpdateComment) => {
      dispatch(updateComment({ id: commentId, comment: values.comment }));
      hideComment();
    };

    if (!isCommenting) return <p style={{ whiteSpace: 'pre-wrap' }}>{commentText}</p>;
    return (
      <div>
        <Formik
          initialValues={{
            comment: commentText,
          }}
          innerRef={formRef}
          validationSchema={commentSchema}
          onSubmit={(values, actions) => {
            const { comment } = values;

            if (isEditMode) {
              handleSubmitEditedComment(values);
            } else {
              dispatch(
                addComment({
                  comment,
                })
              );
              actions.resetForm();
            }
          }}
        >
          {({ errors, touched, isSubmitting }) => (
            <Form className={clsx(isEditMode ? styles.formEditMode : styles.form)}>
              <div className={styles.inputContainer}>
                <Input
                  name="comment"
                  as="textarea"
                  error={Boolean(errors.comment && touched.password)}
                  classNames={{ error: styles.red, input: styles.input }}
                  placeholder="Write comment..."
                  onKeyDown={handleKeyPress}
                  disabled={isSubmitting}
                  innerRef={(input) => {
                    inputRef.current = input;
                  }}
                />
              </div>
              {isEditMode ? (
                <div className={styles.buttons}>
                  <Button variant="secondary" onClick={hideComment}>
                    <img src="" alt="cancel" />
                  </Button>
                  <Button
                    type="submit"
                    onClick={(event) => {
                      event.stopPropagation();
                    }}
                  >
                    <img src="" alt="save" />
                  </Button>
                </div>
              ) : (
                <div className={styles.buttonContainer}>
                  <Button disabled={isSubmitting} type="submit">
                    <img src="" alt="submit" />
                  </Button>
                </div>
              )}
            </Form>
          )}
        </Formik>
      </div>
    );
  }
);
