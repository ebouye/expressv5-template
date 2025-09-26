import { RegisterData, UserResponse, UserWithToken } from "../types";
import { LoginData, LoginToken } from "../types/auth.types";
import { createAccessToken, createRefreshToken } from "../utils/jwt";
import { HttpError } from "../utils/http-error";
import HttpStatusCodes from "../utils/http-status-codes";
import hashPassword from "../utils/hash-password";
import userService from "./user.service";
import { v4 as uuidv4 } from "uuid";

// Variables

export const Errors = {
  Unauth: "Unauthorized",
  EmailNotFound(email: string) {
    return `User with email "${email} not found`;
  },
  EmailAlreadyRegistered(email: string) {
    return `User with this "${email} already registered`;
  },
} as const;

// Functions

/**
 * Register a user
 */
const registerUser = async (
  registerData: RegisterData
): Promise<UserWithToken> => {
  const existingUser = await userService.findUserByEmail(registerData.email);

  if (existingUser) {
    throw new HttpError(
      HttpStatusCodes.CONFLICT,
      Errors.EmailAlreadyRegistered(existingUser.email)
    );
  }

  const { password, ...data } = registerData;
  const hashedPassword = await hashPassword.getHash(password);
  const newUser = await userService.createUser({
    ...data,
    password: hashedPassword,
  });
  const accessToken = await createAccessToken(newUser.id, newUser.email);
  const refreshToken = await createRefreshToken(newUser.id);

  return { ...newUser, accessToken, refreshToken };
};

/**
 * Login a user
 */
const login = async (loginData: LoginData): Promise<LoginToken> => {
  const user = await userService.findUserByEmail(loginData.email);

  if (!user)
    throw new HttpError(
      HttpStatusCodes.UNAUTHORIZED,
      Errors.EmailNotFound(loginData.email)
    );

  const checkPassword = await hashPassword.compare(
    loginData.password,
    user.password as string
  );
  if (!checkPassword)
    throw new HttpError(HttpStatusCodes.FORBIDDEN, "Invalid credentials.");

  const accessToken = await createAccessToken(user.id, user.email);
  const refreshToken = await createRefreshToken(user.id);
  return { accessToken, refreshToken };
};

// async function generateRefreshToken(userId: number) {
//   const token = uuidv4();
// }

// Export defaults
export default {
  registerUser,
  login,
};
