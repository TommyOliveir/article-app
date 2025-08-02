import AvatarIcon from 'assets/images/avatar.svg';
import { formatDateToFns } from 'utils/utils';
import { Button } from 'components/button/Button';
import { useSelector } from 'react-redux';
import { RootState } from 'store/store';
import { Article } from 'types/entities/article';
import styles from './creatorInfo.module.scss';

export function CreatorInfo({ currentArticle }: { currentArticle: Partial<Article> | null }) {
  const user = useSelector((state: RootState) => state.user.user);
  const articleCreatorID = currentArticle?.userId;

  const formatedDate = currentArticle?.dateCreated ? formatDateToFns(currentArticle.dateCreated) : null;
  const isCreator = articleCreatorID === user?.id;

  return (
    <div className={styles.creatorInfo}>
      <div>
        <AvatarIcon />
      </div>
      <div className={styles.media}>
        <div className={styles.text}>
          <p>{currentArticle?.user?.username}</p>
          <div className={styles.date}>
            <p>{formatedDate}</p>
            <p>views</p>
          </div>
        </div>

        {isCreator && (
          <Button type="submit">
            <p>Edit</p>
          </Button>
        )}
      </div>
    </div>
  );
}
