import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import ForumAPI from '../../services/api';
import './Forum.css';

interface NewPostProps {
  onPostCreated: () => void;
}

const NewPost: React.FC<NewPostProps> = ({ onPostCreated }) => {
  const [postContent, setPostContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const { user } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !postContent.trim()) return;

    setSubmitting(true);
    try {
      const response = await ForumAPI.createPost(user.id, postContent.trim());
      if (response.success) {
        setPostContent('');
        setShowForm(false);
        onPostCreated();
      } else {
        alert('Failed to create post');
      }
    } catch (error) {
      console.error('Error creating post:', error);
      alert('Failed to create post');
    } finally {
      setSubmitting(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="new-post-container">
      {!showForm ? (
        <button onClick={() => setShowForm(true)} className="new-post-button">
          Create New Post
        </button>
      ) : (
        <div className="new-post-form">
          <h3>Create New Post</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="post-content">What's on your mind?</label>
              <textarea
                id="post-content"
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                placeholder="Share your thoughts..."
                rows={4}
                disabled={submitting}
                required
              />
            </div>
            <div className="form-actions">
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setPostContent('');
                }}
                className="cancel-button"
                disabled={submitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting || !postContent.trim()}
                className="submit-button"
              >
                {submitting ? 'Posting...' : 'Post'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default NewPost;