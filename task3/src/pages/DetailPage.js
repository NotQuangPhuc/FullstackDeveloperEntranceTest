import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { fetchPostDetails } from '../redux/actions';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const DetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedPost, comments, detailsLoading, detailsError } = useSelector((state) => state);

  useEffect(() => {
    dispatch(fetchPostDetails(id));
  }, [dispatch, id]);

  if (detailsLoading) return <LoadingSpinner />;
  if (detailsError) return <ErrorMessage message={detailsError} />;

  return (
    <div>
      {selectedPost && (
        <>
          <h2>{selectedPost.title}</h2>
          <p>{selectedPost.body}</p>
          <h3>Comments</h3>
          <ul className="list-group">
            {comments.map((comment) => (
              <li key={comment.id} className="list-group-item">
                <strong>{comment.name}</strong>: {comment.body}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default DetailPage;