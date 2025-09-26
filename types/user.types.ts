export interface UserResponse {
  id: number;
  name: string;
  email: string;
  password?: string;
  profilePhoto: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface UpdateUserData {
  name?: string;
  profilePhoto?: string;
}

export interface UserWithToken extends UserResponse {
  accessToken: string;
  refreshToken: string;
}
