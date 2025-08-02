import { useSelector } from 'react-redux';
import { addArticleRating, currentRatingSelector, getAllRatings, hasRatedSelector } from 'store/slices/ratingSlice';
import Rate from 'rc-rate';
import { useParams } from 'react-router-dom';
import { RootState } from 'store/store';
import { useAppDispatch } from 'store/hooks';
import styles from './ratings.module.scss';

export function Ratings() {
  const params = useParams();
  const targetId = Number(params.id);
  const dispatch = useAppDispatch();
  const user = useSelector((state: RootState) => state.user.user);

  const hasRated = useSelector((state: RootState) => hasRatedSelector(state, user, targetId));
  const currentRating = useSelector((state: RootState) => currentRatingSelector(state, targetId));

  const handleChange = async (rating: number) => {
    if (hasRated) return;
    dispatch(addArticleRating({ rating }));
    dispatch(getAllRatings());
  };

  return (
    <div className={styles.ratings}>
      <Rate
        style={{ fontSize: 30 }}
        onChange={handleChange}
        value={Number(currentRating?.toFixed(1))}
        disabled={!user}
        allowHalf
      />
      <p>/ {currentRating}</p>
    </div>
  );
}
