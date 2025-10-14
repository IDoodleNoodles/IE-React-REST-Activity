import React, { useState } from 'react';
import { Post, User } from '../../types';
import ForumAPI from '../../services/api';
import ReplySection from './ReplySection';
import './Forum.css';

interface PostItemProps {
  post: Post;
  currentUser: User | null;
  onPostDeleted: (postId: number) => void;
  onPostUpdated: () => void;
}

const PostItem: React.FC<PostItemProps> = ({
  post,
  currentUser,
  onPostDeleted,
  onPostUpdated
}) => {
  const [showReplies, setShowReplies] = useState(true); // Show replies by default
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    setDeleting(true);
    try {
      const response = await ForumAPI.deletePost(post.id);
      if (response.success) {
        onPostDeleted(post.id);
      } else {
        alert('Failed to delete post');
      }
    } catch (error) {
      console.error('Error deleting post:', error);
      alert('Failed to delete post');
    } finally {
      setDeleting(false);
    }
  };

  const canDelete = currentUser && (currentUser.id === post.user_id);

  return (
    <div className="post-item">
      <div className="post-header">
        <div className="post-author">
          <strong>{post.user_name || `User ${post.user_id}`}</strong>
        </div>
        <div className="post-actions">
          {canDelete && (
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="delete-button"
            >
              {deleting ? 'Deleting...' : 'Delete'}
            </button>
          )}
        </div>
      </div>

      <div className="post-content">
        <p>{post.post}</p>
      </div>

      <div className="post-footer">
        {post.created_at && (
          <span className="post-date">{new Date(post.created_at).toLocaleString()}</span>
        )}
        <button
          onClick={() => setShowReplies(!showReplies)}
          className="toggle-replies-button"
        >
          {showReplies ? '▼ Hide Replies' : '▶ Show Replies'}
        </button>
      </div>

      {showReplies && (
        <ReplySection
          postId={post.id}
          currentUser={currentUser}
          onReplyUpdated={onPostUpdated}
        />
      )}
    </div>
  );
};

export default PostItem;