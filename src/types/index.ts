export interface User {
  id: number;
  username: string;
  // Add other user properties as returned by the API
}

export interface Post {
  id: number;
  user_id: number;
  user_name?: string;
  post: string;
  created_at?: string;
  replies?: Reply[];
}

export interface Reply {
  id: number;
  post_id: number;
  user_id: number;
  user_name?: string;
  reply: string;
  created_at?: string;
}

export interface LoginResponse {
  success?: boolean;
  user?: User;
  message?: string;
}

export interface CreateUserResponse {
  success: boolean;
  user?: User;
  message?: string;
}

export interface ApiResponse {
  success: boolean;
  message?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  register: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}