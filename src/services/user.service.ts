import { Prisma } from "../../generated/prisma";
import { UpdateUserData, UserResponse, RegisterData } from "../types/";
import { prisma } from "../utils/prisma-client";

const createUser = async (data: RegisterData): Promise<UserResponse> => {
  return await prisma.user.create({
    data,
    select: {
      id: true,
      firstName: true,
      lastName: true,
      password: true,
      email: true,
      profilePhoto: true,
      createdAt: true,
    },
  });
};

const findUserById = async (
  id: Prisma.UserWhereUniqueInput["id"]
): Promise<UserResponse | null> => {
  return await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      profilePhoto: true,
      createdAt: true,
    },
  });
};

const findUserByEmail = async (
  email: Prisma.UserWhereUniqueInput["email"]
): Promise<UserResponse | null> => {
  return await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      password: true,
      profilePhoto: true,
      createdAt: true,
    },
  });
};

const updateUser = async (
  id: Prisma.UserWhereUniqueInput["id"],
  data: UpdateUserData
): Promise<UserResponse> => {
  return await prisma.user.update({
    where: { id },
    data,
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      profilePhoto: true,
      updatedAt: true,
    },
  });
};

const uploadPhoto = async (
  id: Prisma.UserWhereUniqueInput["id"],
  photoUrl: string
): Promise<UserResponse> => {
  return await prisma.user.update({
    where: { id },
    data: { profilePhoto: photoUrl },
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      profilePhoto: true,
      updatedAt: true,
    },
  });
};

export default {
  findUserByEmail,
  findUserById,
  createUser,
  updateUser,
  uploadPhoto,
};
