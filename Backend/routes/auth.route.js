import { Router } from "express";
import {
  login,
  logout,
  resetPassword,
  updatePassword,
} from "../controllers/auth.controller.js";
import {
  authMiddlware,
  checkAuthStatus,
} from "../middlewares/auth.middleware.js";

const authRouter = Router();

authRouter.get("/status", authMiddlware, checkAuthStatus);

authRouter.get("/profile", authMiddlware, (req, res) => {
  res.json({ user: req.user });
});

authRouter.post("/login", login);
authRouter.post("/resetpassword", resetPassword);
authRouter.post("/updatepassword", updatePassword);
authRouter.post("/logout", logout);

export default authRouter;
