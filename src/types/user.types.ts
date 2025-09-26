export interface UserResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  password?: string;
  profilePhoto: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface UpdateUserData {
  firstName?: string;
  lastName?: string;
  profilePhoto?: string;
}

export interface UserWithToken extends UserResponse {
  accessToken: string;
  refreshToken: string;
}
