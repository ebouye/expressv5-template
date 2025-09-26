import { Router } from "express";
import {
  getProfile,
  logout,
  updateProfile,
  uploadUserPhoto,
} from "../controllers/user.controller";
import { uploadPhoto } from "../middleware/upload.middleware";

const userRoute = Router();

userRoute.get("/profile", getProfile);
userRoute.put("/profile", updateProfile);
userRoute.post("/upload/photo", uploadPhoto, uploadUserPhoto);
userRoute.post("/logout", logout);

export default userRoute;
