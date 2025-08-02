import AvatarIcon from 'assets/images/avatar.svg';
import TrashIcon from 'assets/images/trashIcon.svg';
import EditIcon from 'assets/images/editIcon.svg';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { MODAL_NAMES } from 'components/modal/constants/constant';
import { onOpenModal } from 'store/slices/modalSlice';
import { useRef } from 'react';
import { RootState } from 'store/store';
import styles from './comment.module.scss';
import { CreateComment } from '../createComment/CreateComment';

interface CommentProps {
  commentId: number | null;
  userId: number;
  comment: string;
  username: string;
}

interface CommentRef {
  setIsCommenting: (value: boolean) => void;
}

export function Comment({ commentId, userId, comment, username }: CommentProps) {
  const user = useSelector((state: RootState) => state.user.user);
  const commentRef = useRef<CommentRef>();
  const dispatch = useDispatch();

  const handleEdit = (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    event.stopPropagation();

    commentRef.current?.setIsCommenting(true);
  };

  const handleDelete = () => {
    dispatch(onOpenModal({ name: MODAL_NAMES.deleteCommentModal, data: { commentId } }));
  };

  return (
    <div className={styles.container}>
      <div>
        <Link to="/profile">
          <AvatarIcon />
        </Link>
      </div>
      <div className={styles.flexGrow}>
        <div className={styles.flex}>
          <Link to="/profile">
            <div>{username}</div>
          </Link>
          {user?.id === userId && (
            <div className={styles.icons}>
              <button onClick={handleEdit}>
                <EditIcon />
              </button>
              <button onClick={handleDelete}>
                <TrashIcon />
              </button>
            </div>
          )}
        </div>
        <div>
          <CreateComment ref={commentRef} isEditMode commentId={commentId} commentText={comment} />
        </div>
      </div>
    </div>
  );
}
