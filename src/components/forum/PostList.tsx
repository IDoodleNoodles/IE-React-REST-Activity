import React, { useState, useEffect } from 'react';
import { Post } from '../../types';
import { useAuth } from '../../context/AuthContext';
import ForumAPI from '../../services/api';
import PostItem from './PostItem';
import './Forum.css';

const PostList: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const { user } = useAuth();

  const fetchPosts = async (page: number = 1) => {
    setLoading(true);
    setError('');
    try {
      const fetchedPosts = await ForumAPI.getPosts(page);
      setPosts(fetchedPosts);
      setCurrentPage(page);
    } catch (err) {
      setError('Failed to load posts. Please try again.');
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts(1);
  }, []);

  const handlePostDeleted = (postId: number) => {
    setPosts(posts.filter(post => post.id !== postId));
  };

  const handlePostUpdated = () => {
    fetchPosts(currentPage);
  };

  if (loading) {
    return <div className="loading">Loading posts...</div>;
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={() => fetchPosts(currentPage)} className="retry-button">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="post-list">
      <div className="post-list-header">
        <h2>Forum Posts</h2>
        <button onClick={() => fetchPosts(currentPage)} className="refresh-button">
          Refresh
        </button>
      </div>

      {posts.length === 0 ? (
        <p className="no-posts">No posts available. Be the first to post!</p>
      ) : (
        <div className="posts-container">
          {posts.map((post) => (
            <PostItem
              key={post.id}
              post={post}
              currentUser={user}
              onPostDeleted={handlePostDeleted}
              onPostUpdated={handlePostUpdated}
            />
          ))}
        </div>
      )}

      <div className="pagination">
        <button
          onClick={() => fetchPosts(currentPage - 1)}
          disabled={currentPage <= 1}
          className="pagination-button"
        >
          Previous
        </button>
        <span className="page-info">Page {currentPage}</span>
        <button
          onClick={() => fetchPosts(currentPage + 1)}
          className="pagination-button"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default PostList;