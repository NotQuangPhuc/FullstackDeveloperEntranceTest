import axios from 'axios';

export const FETCH_POSTS_REQUEST = 'FETCH_POSTS_REQUEST';
export const FETCH_POSTS_SUCCESS = 'FETCH_POSTS_SUCCESS';
export const FETCH_POSTS_FAILURE = 'FETCH_POSTS_FAILURE';

export const FETCH_POST_DETAILS_REQUEST = 'FETCH_POST_DETAILS_REQUEST';
export const FETCH_POST_DETAILS_SUCCESS = 'FETCH_POST_DETAILS_SUCCESS';
export const FETCH_POST_DETAILS_FAILURE = 'FETCH_POST_DETAILS_FAILURE';

export const fetchPosts = (page = 1, limit = 10) => {
  return async (dispatch) => {
    dispatch({ type: FETCH_POSTS_REQUEST });
    try {
      const response = await axios.get(`https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`);
      dispatch({ type: FETCH_POSTS_SUCCESS, payload: { posts: response.data, page } });
    } catch (error) {
      dispatch({ type: FETCH_POSTS_FAILURE, payload: error.message });
    }
  };
};

export const fetchPostDetails = (postId) => {
  return async (dispatch) => {
    dispatch({ type: FETCH_POST_DETAILS_REQUEST });
    try {
      const postResponse = await axios.get(`https://jsonplaceholder.typicode.com/posts/${postId}`);
      const commentsResponse = await axios.get(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`);
      dispatch({ 
        type: FETCH_POST_DETAILS_SUCCESS, 
        payload: { post: postResponse.data, comments: commentsResponse.data } 
      });
    } catch (error) {
      dispatch({ type: FETCH_POST_DETAILS_FAILURE, payload: error.message });
    }
  };
};