import { useSelector } from 'react-redux';
import { filteredCommentSelectorByArticleId } from 'store/slices/commentSlice';
import { useParams } from 'react-router-dom';
import { RootState } from 'store/store';
import { Comment } from './comment/Comment';

export function Comments() {
  const params = useParams();
  const articleId = Number(params.id);

  const articleComments = useSelector((state: RootState) => filteredCommentSelectorByArticleId(state, articleId));

  return (
    <div>
      {articleComments.map((data) => (
        <Comment
          key={data.id}
          commentId={data.id}
          userId={data.userId}
          comment={data.comment}
          username={data.user?.username}
        />
      ))}
    </div>
  );
}
