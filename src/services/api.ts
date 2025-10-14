import axios from 'axios';
import { Post, LoginResponse, CreateUserResponse, ApiResponse } from '../types';

const BASE_URL = 'http://hyeumine.com';

axios.defaults.timeout = 10000;
axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded';

class ForumAPI {
  static async getPosts(page: number = 1): Promise<Post[]> {
    try {
      const response = await axios.get(`${BASE_URL}/forumGetPosts.php`, {
        params: { page }
      });
      return response.data || [];
    } catch (error) {
      console.error('Error fetching posts:', error);
      throw new Error('Failed to fetch posts');
    }
  }

  static async createUser(username: string, password: string): Promise<CreateUserResponse> {
    try {
      const formData = new URLSearchParams();
      formData.append('username', username);
      formData.append('password', password);

      const response = await axios.post(`${BASE_URL}/forumCreateUser.php`, formData);
      return response.data;
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error('Failed to create user');
    }
  }

  static async login(username: string, password: string): Promise<LoginResponse> {
    try {
      const formData = new URLSearchParams();
      formData.append('username', username);
      formData.append('password', password);

      const response = await axios.post(`${BASE_URL}/forumLogin.php`, formData);
      return response.data;
    } catch (error) {
      console.error('Error logging in:', error);
      throw new Error('Failed to login');
    }
  }

  static async createPost(userId: number, postContent: string): Promise<ApiResponse> {
    try {
      const formData = new URLSearchParams();
      formData.append('id', userId.toString());
      formData.append('post', postContent);

      const response = await axios.post(`${BASE_URL}/forumNewPost.php`, formData);
      return response.data;
    } catch (error) {
      console.error('Error creating post:', error);
      throw new Error('Failed to create post');
    }
  }

  static async deletePost(postId: number): Promise<ApiResponse> {
    try {
      const response = await axios.get(`${BASE_URL}/forumDeletePost.php`, {
        params: { id: postId }
      });
      return response.data;
    } catch (error) {
      console.error('Error deleting post:', error);
      throw new Error('Failed to delete post');
    }
  }

  static async replyToPost(userId: number, postId: number, replyContent: string): Promise<ApiResponse> {
    try {
      const formData = new URLSearchParams();
      formData.append('user_id', userId.toString());
      formData.append('post_id', postId.toString());
      formData.append('reply', replyContent);

      const response = await axios.post(`${BASE_URL}/forumReplyPost.php`, formData);
      return response.data;
    } catch (error) {
      console.error('Error replying to post:', error);
      throw new Error('Failed to reply to post');
    }
  }

  static async deleteReply(replyId: number): Promise<ApiResponse> {
    try {
      const response = await axios.get(`${BASE_URL}/forumDeleteReply.php`, {
        params: { id: replyId }
      });
      return response.data;
    } catch (error) {
      console.error('Error deleting reply:', error);
      throw new Error('Failed to delete reply');
    }
  }
}

export default ForumAPI;