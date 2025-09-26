import multer, { FileFilterCallback } from "multer";
import { dirname, join, extname } from "path";
import { Request } from "express";
import userService from "../services/user.service";
import { HttpError } from "../utils/http-error";
import HttpStatusCodes from "../utils/http-status-codes";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
export const rootDir = dirname(__filename);

const storage = multer.diskStorage({
  destination: (
    _req: Request,
    _file: Express.Multer.File,
    cb: (error: Error | null, distination: string) => void
  ) => {
    cb(null, join(rootDir, "../uploads/photos"));
  },

  filename: async (
    req: Request,
    file: Express.Multer.File,
    cb: (error: Error | null, distination: string) => void
  ) => {
    const ext = extname(file.originalname);
    const userId = req.user?.id;
    const user = await userService.findUserById(userId);

    if (!user) {
      throw new HttpError(
        HttpStatusCodes.NOT_FOUND,
        "User not found with this ID!"
      );
    }

    cb(
      null,
      `${user.name.replace(/\s/g, "").toLocaleLowerCase()}_${Date.now()}${ext}`
    );
  },
});

const fileFilter = (
  _req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback
) => {
  const allowed = ["image/jpeg", "image/png"];
  if (allowed.includes(file.mimetype)) cb(null, true);
  else
    cb(
      new HttpError(
        HttpStatusCodes.BAD_REQUEST,
        "Only JPEG, PNG are authorized"
      )
    );
};

export const uploadPhoto = multer({
  storage,
  limits: { fileSize: 1024 * 1024 }, // 1 Mo
  fileFilter,
}).single("photo");
