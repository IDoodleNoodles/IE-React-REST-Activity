import React, { useState } from 'react';
import { User, Reply } from '../../types';
import ForumAPI from '../../services/api';
import './Forum.css';

interface ReplySectionProps {
  postId: number;
  currentUser: User | null;
  onReplyUpdated: () => void;
}

const ReplySection: React.FC<ReplySectionProps> = ({
  postId,
  currentUser,
  onReplyUpdated
}) => {
  const [replies, setReplies] = useState<Reply[]>([]);
  const [newReply, setNewReply] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Load replies from localStorage on component mount
  React.useEffect(() => {
    const savedReplies = localStorage.getItem(`replies_${postId}`);
    if (savedReplies) {
      try {
        setReplies(JSON.parse(savedReplies));
      } catch (error) {
        console.error('Error loading replies:', error);
      }
    }
  }, [postId]);

  // Save replies to localStorage whenever replies change
  React.useEffect(() => {
    if (replies.length > 0) {
      localStorage.setItem(`replies_${postId}`, JSON.stringify(replies));
    }
  }, [replies, postId]);

  // Note: Since there's no API endpoint to fetch replies for a specific post,
  // we'll manage replies locally with localStorage persistence.

  const handleSubmitReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !newReply.trim()) return;

    setSubmitting(true);
    try {
      const response = await ForumAPI.replyToPost(currentUser.id, postId, newReply.trim());
      if (response.success) {
        // Since we don't have a reply fetch endpoint, we'll add the reply locally
        const localReply: Reply = {
          id: Date.now(), // Temporary ID
          post_id: postId,
          user_id: currentUser.id,
          user_name: currentUser.username,
          reply: newReply.trim(),
          created_at: new Date().toISOString()
        };
        setReplies([...replies, localReply]);
        setNewReply('');
        onReplyUpdated();
      } else {
        alert('Failed to post reply');
      }
    } catch (error) {
      console.error('Error posting reply:', error);
      alert('Failed to post reply');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteReply = async (replyId: number) => {
    if (!window.confirm('Are you sure you want to delete this reply?')) return;

    try {
      const response = await ForumAPI.deleteReply(replyId);
      if (response.success) {
        setReplies(replies.filter(reply => reply.id !== replyId));
        onReplyUpdated();
      } else {
        alert('Failed to delete reply');
      }
    } catch (error) {
      console.error('Error deleting reply:', error);
      alert('Failed to delete reply');
    }
  };

  return (
    <div className="reply-section">
      <div className="replies-list">
        {replies.length === 0 ? (
          <p className="no-replies">No replies yet. Be the first to reply!</p>
        ) : (
          replies.map((reply) => (
            <div key={reply.id} className="reply-item">
              <div className="reply-header">
                <strong>{reply.user_name || `User ${reply.user_id}`}</strong>
                {reply.created_at && (
                  <span className="reply-date">
                    {new Date(reply.created_at).toLocaleString()}
                  </span>
                )}
                {currentUser && currentUser.id === reply.user_id && (
                  <button
                    onClick={() => handleDeleteReply(reply.id)}
                    className="delete-reply-button"
                  >
                    Delete
                  </button>
                )}
              </div>
              <div className="reply-content">
                <p>{reply.reply}</p>
              </div>
            </div>
          ))
        )}
      </div>

      {currentUser && (
        <form onSubmit={handleSubmitReply} className="reply-form">
          <div className="form-group">
            <label htmlFor={`reply-${postId}`}>Add a reply:</label>
            <textarea
              id={`reply-${postId}`}
              value={newReply}
              onChange={(e) => setNewReply(e.target.value)}
              placeholder="Write your reply here..."
              rows={3}
              disabled={submitting}
              required
            />
          </div>
          <button type="submit" disabled={submitting || !newReply.trim()} className="reply-submit-button">
            {submitting ? 'Posting...' : 'Post Reply'}
          </button>
        </form>
      )}
    </div>
  );
};

export default ReplySection;