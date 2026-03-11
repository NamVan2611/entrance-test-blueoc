import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../store/postsSlice';

const PostList = () => {
  const dispatch = useDispatch();
  const { items: posts, loading, error } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  if (loading && posts.length === 0) {
    return <div className="loading">Loading posts...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="post-list">
      <h2>Posts</h2>
      {loading && <p className="loading-indicator">Adding post...</p>}
      <ul>
        {posts.map((post) => (
          <li key={post.id} className="post-card">
            <h3>{post.title}</h3>
            <p className="post-body">{post.body}</p>
            <span className="post-meta">Post #{post.id} • User ID: {post.userId}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostList;
