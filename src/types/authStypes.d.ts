export interface User {
  name?: string;
  email: string;
  password: string;
  confirmPassword?: string;
}

export interface AuthState {
  users: User[];
  currentUser: User | null;
  isLoggedIn: boolean;
  error: string | null;
}

export interface ErrorState {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}
