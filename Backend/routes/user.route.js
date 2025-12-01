import { Router } from "express";
import {
  authMiddlware,
  authorizeRoles,
} from "../middlewares/auth.middleware.js";
import {
  createUser,
  deleteUser,
  getAllUsers,
  getSingleUser,
  getUserByEmail,
  updateUser,
  updateUserPassword,
} from "../controllers/user.controller.js";
import upload from "../middlewares/upload.middleware.js";
import { normalizeUploadPaths } from "../utils/normalizeUploadPaths.js";

const userRouter = Router();

userRouter.get(
  "/",
  authMiddlware,
  authorizeRoles("admin"),
  getAllUsers
);
userRouter.get(
  "/:id",
  authMiddlware,
  authorizeRoles("admin"),
  getSingleUser
);
userRouter.get(
  "/user/:email",
  authMiddlware,
  authorizeRoles("admin"),
  getUserByEmail
);

userRouter.post(
  "/add",
  authMiddlware,
  authorizeRoles("admin"),
  upload.single("avatar"),
  normalizeUploadPaths,
  createUser
);

userRouter.patch(
  "/update/:id",
  authMiddlware,
  authorizeRoles("admin"),
  updateUser
);
userRouter.patch(
  "/update/:id/password",
  authMiddlware,
  authorizeRoles("admin", "manager", "caissier"),
  updateUserPassword
);

userRouter.delete(
  "/delete/:id",
  authMiddlware,
  authorizeRoles("admin"),
  deleteUser
);

export default userRouter;
