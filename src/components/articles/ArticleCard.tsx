import ViewIcon from 'assets/images/viewIcon.svg';
import { formatDateToFns } from 'utils/utils';
import { Link } from 'react-router-dom';
import { Article } from 'types/entities/article';
import styles from './articleCard.module.scss';

export function ArticleCard({ article }: { article: Article }) {
  const formatedDate = formatDateToFns(article.dateCreated);

  return (
    <div className={styles.articleCard} data-testid="article-card">
      <Link to={`/articles/${article.id}`}>
        <div className={styles.imageContainer}>
          <img src={article.imageURL} alt={article.title} />
        </div>
        <div className={styles.descriptions}>
          <div>
            <h4>{article.title}</h4>
          </div>
          <div className={styles.arctileInfo}>
            <p className={styles.date}>{formatedDate} </p>
            <div className={styles.flex}>
              <ViewIcon />
              <p>{article.views}</p>
            </div>
          </div>
        </div>
      </Link>
      <Link to="/profile">
        <div className={styles.profileInfo}>
          {article.user && (
            <>
              <img src="" alt="avatar icon" />
              <p>{article?.user?.username}</p>
            </>
          )}
        </div>
      </Link>
    </div>
  );
}
