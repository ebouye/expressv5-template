import { Request, Response } from "express";
import HttpStatusCodes from "../utils/http-status-codes";
import userService from "../services/user.service";
import { HttpError } from "../utils/http-error";
import { UpdateUserData } from "../types";

async function getProfile(req: Request, res: Response) {
  const user = await userService.findUserById(req.user!.id);

  if (!user) {
    res
      .status(HttpStatusCodes.NOT_FOUND)
      .json({ success: false, message: "User not found." });
  }

  res.status(HttpStatusCodes.OK).json({ success: true, data: user });
}

async function updateProfile(req: Request, res: Response) {
  const user = await userService.findUserById(req.user?.id);
  const updateUserData = req.body as UpdateUserData;

  if (!user) {
    throw new HttpError(
      HttpStatusCodes.NOT_FOUND,
      "User not found with this ID."
    );
  }
  const upatedUser = await userService.updateUser(user.id, updateUserData);
  res.status(HttpStatusCodes.OK).json({ success: true, data: upatedUser });
}

async function uploadUserPhoto(req: Request, res: Response) {
  if (!req.file) {
    throw new HttpError(400, "No image sent.");
  }

  const userId = req.user?.id;
  const user = await userService.findUserById(userId);

  if (!user) {
    throw new HttpError(
      HttpStatusCodes.NOT_FOUND,
      "User not found with this ID."
    );
  }

  const photoUrl = `uploads/photos/${req.file.filename}`;
  const photoUploaded = await userService.uploadPhoto(user.id, photoUrl);

  res.status(HttpStatusCodes.OK).json({
    success: true,
    data: photoUploaded,
  });
}

function logout(req: Request, res: Response) {
  res
    .clearCookie("refreshToken", {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    })
    .status(HttpStatusCodes.OK)
    .end();
}

export { getProfile, updateProfile, uploadUserPhoto, logout };
