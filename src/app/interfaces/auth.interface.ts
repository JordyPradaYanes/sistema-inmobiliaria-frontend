export interface LoginCredentials {
  email: string;
  password: string;
}

export interface UserInfo {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token?: string;
  user?: UserInfo;
}