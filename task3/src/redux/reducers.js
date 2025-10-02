import { 
  FETCH_POSTS_REQUEST, FETCH_POSTS_SUCCESS, FETCH_POSTS_FAILURE,
  FETCH_POST_DETAILS_REQUEST, FETCH_POST_DETAILS_SUCCESS, FETCH_POST_DETAILS_FAILURE 
} from './actions';

const initialState = {
  posts: [],
  currentPage: 1,
  totalPosts: 100, // JSONPlaceholder có 100 posts, giả định để pagination
  loading: false,
  error: null,
  selectedPost: null,
  comments: [],
  detailsLoading: false,
  detailsError: null
};

const rootReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_POSTS_REQUEST:
      return { ...state, loading: true };
    case FETCH_POSTS_SUCCESS:
      return { ...state, loading: false, posts: action.payload.posts, currentPage: action.payload.page };
    case FETCH_POSTS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    case FETCH_POST_DETAILS_REQUEST:
      return { ...state, detailsLoading: true };
    case FETCH_POST_DETAILS_SUCCESS:
      return { ...state, detailsLoading: false, selectedPost: action.payload.post, comments: action.payload.comments };
    case FETCH_POST_DETAILS_FAILURE:
      return { ...state, detailsLoading: false, detailsError: action.payload };
    default:
      return state;
  }
};

export default rootReducer;