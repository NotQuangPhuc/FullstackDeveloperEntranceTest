import React from 'react';
import { Link } from 'react-router-dom';

const PostItem = ({ post }) => (
  <div className="card mb-3">
    <div className="card-body">
      <h5 className="card-title">
        <Link to={`/post/${post.id}`}>{post.title}</Link>
      </h5>
    </div>
  </div>
);

export default PostItem;