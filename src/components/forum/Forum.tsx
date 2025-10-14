import React, { useState } from 'react';
import Header from './Header';
import PostList from './PostList';
import NewPost from './NewPost';
import './Forum.css';

const Forum: React.FC = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handlePostCreated = () => {
    // Force a re-render of PostList by updating refresh key
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="forum-container">
      <Header />
      <main className="forum-main">
        <div className="forum-content">
          <NewPost onPostCreated={handlePostCreated} />
          <PostList key={refreshKey} />
        </div>
      </main>
    </div>
  );
};

export default Forum;