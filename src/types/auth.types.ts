export interface JwtPayload {
  sub?: number;
  iat: number;
  exp: number;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface LoginToken {
  accessToken: string;
  refreshToken: string;
}
