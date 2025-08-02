import { Button, ButtonProps } from 'components/button/Button';
import { onCloseModal } from 'store/slices/modalSlice';
import { deleteComment } from 'store/slices/commentSlice';
import { useAppDispatch, useAppSelector } from 'store/hooks';
import styles from './deleteCommentModal.module.scss';

export function DeleteCommentModal() {
  const modalData = useAppSelector((state) => state.modal.data);
  const dispatch = useAppDispatch();

  const handleCancel = () => {
    dispatch(onCloseModal());
  };

  const handleDelete: ButtonProps['onClick'] = (e) => {
    e.preventDefault();

    if (!('commentId' in modalData)) return;

    dispatch(deleteComment({ id: Number(modalData.commentId) }));
    dispatch(onCloseModal());
  };

  return (
    <div className={styles.deleteCommentModal}>
      <h4>Are you sure you want to delete the comment?</h4>
      <p className={styles.text}>This action cannot be undone</p>
      <div className={styles.buttons}>
        <Button type="button" onClick={handleCancel}>
          <p>No</p>
        </Button>
        <Button type="button" variant="secondary" onClick={handleDelete}>
          <p>Yes</p>
        </Button>
      </div>
    </div>
  );
}
