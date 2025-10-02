import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../redux/actions';
import PostItem from '../components/PostItem';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import Pagination from '../components/Pagination';

const HomePage = () => {
  const dispatch = useDispatch();
  const { posts, loading, error, currentPage, totalPosts } = useSelector((state) => state);
  const postsPerPage = 10;
  const totalPages = Math.ceil(totalPosts / postsPerPage);

  useEffect(() => {
    dispatch(fetchPosts(currentPage, postsPerPage));
  }, [dispatch, currentPage]);

  const handlePageChange = (page) => {
    dispatch(fetchPosts(page, postsPerPage));
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <h2>Posts List</h2>
      {posts.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
    </div>
  );
};

export default HomePage;