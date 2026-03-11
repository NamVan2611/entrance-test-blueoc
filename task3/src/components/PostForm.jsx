import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addPost } from '../store/postsSlice';

const PostForm = () => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [userId, setUserId] = useState(1);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    const newPost = {
      title: title.trim(),
      body: body.trim(),
      userId: Number(userId),
    };

    dispatch(addPost(newPost));
    setTitle('');
    setBody('');
  };

  return (
    <form onSubmit={handleSubmit} className="post-form">
      <h2>Add New Post</h2>
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter post title"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="body">Content</label>
        <textarea
          id="body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Enter post content"
          rows={4}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="userId">User ID</label>
        <input
          id="userId"
          type="number"
          min="1"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
      </div>
      <button type="submit" className="btn-submit">
        Add Post
      </button>
    </form>
  );
};

export default PostForm;
