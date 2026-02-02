export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthUser {
  id: number;
  username: string;
  role: 'ADMIN' | 'CLIENT';
  email?: string;
}

export interface LoginResponse {
  user: AuthUser;
  token?: string;
  message?: string;
}

export interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  getProfile: () => Promise<void>;
}
