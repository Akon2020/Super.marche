import { Router } from "express";
import {
  authMiddlware,
  authorizeRoles,
} from "../middlewares/auth.middleware.js";
import {
  createArticle,
  deleteArticle,
  getAllArticles,
  getArticleByBarcorde,
  getArticleByName,
  getsingleArticle,
  updateArticle,
} from "../controllers/article.controller.js";
import upload from "../middlewares/upload.middleware.js";
import { normalizeUploadPaths } from "../utils/normalizeUploadPaths.js";

const articleRouter = Router();

articleRouter.get(
  "/",
  authMiddlware,
  authorizeRoles("admin", "manager", "caissier"),
  getAllArticles
);
articleRouter.get(
  "/:id",
  authMiddlware,
  authorizeRoles("admin", "manager", "caissier"),
  getsingleArticle
);
articleRouter.get(
  "/name/:nom",
  authMiddlware,
  authorizeRoles("admin", "manager", "caissier"),
  getArticleByName
);
articleRouter.get(
  "/barcode/:code",
  authMiddlware,
  authorizeRoles("admin", "manager", "caissier"),
  getArticleByBarcorde
);

articleRouter.post(
  "/add",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  upload.single("image"),
  normalizeUploadPaths,
  createArticle
);

articleRouter.patch(
  "/update/:id",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  upload.single("image"),
  normalizeUploadPaths,
  updateArticle
);

articleRouter.delete(
  "/update/:id",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  upload.single("image"),
  normalizeUploadPaths,
  deleteArticle
);

export default articleRouter;
