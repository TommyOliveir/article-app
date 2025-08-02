import { createPortal } from 'react-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useRef } from 'react';
import { onCloseModal } from 'store/slices/modalSlice';
import { RootState } from 'store/store';
import styles from './modal.module.scss';
import { DeleteCommentModal } from './deleteCommentModal/DeleteCommentModal';
import { LoginModal } from './loginModal/LoginModal';
import { LogoutModal } from './logoutModal/LogoutModal';

const ModalType: Record<string, JSX.Element> = {
  loginModal: <LoginModal />,
  deleteCommentModal: <DeleteCommentModal />,
  logoutModal: <LogoutModal />,
};

export function ModalContainer() {
  const modalName = useSelector((state: RootState) => state.modal.modalName);

  const dispatch = useDispatch();
  const modalChildrenRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (event: MouseEvent) => {
      if (typeof modalChildrenRef.current === 'object' && modalChildrenRef.current !== null) {
        const element = modalChildrenRef.current;

        if (!element.contains(event.target as HTMLElement)) {
          dispatch(onCloseModal());
        }
      }
    };
    document.addEventListener('mousedown', handler);

    return () => {
      document.removeEventListener('mousedown', handler);
    };
  }, [dispatch, modalChildrenRef]);

  if (!modalName) return null;

  return createPortal(
    <div className={styles.modalOverlay}>
      <div ref={modalChildrenRef} className={styles.modalContainer}>
        {ModalType[modalName]}
      </div>
    </div>,
    document.body
  );
}
