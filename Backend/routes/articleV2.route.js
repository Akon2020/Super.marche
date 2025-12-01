import { Router } from "express";
import {
  createArticle,
  updateArticle,
  getArticleByBarcode,
} from "../controllers/articleV2.controller.js";
import {
  authMiddlware,
  authorizeRoles,
} from "../middlewares/auth.middleware.js";

const articleV2Router = Router();

articleV2Router.post(
  "/add",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  createArticle
);
articleV2Router.patch(
  "/update/:id",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  updateArticle
);
articleV2Router.get(
  "/scan/:barcode",
  authMiddlware,
  authorizeRoles("admin", "manager", "caissier"),
  getArticleByBarcode
);

export default articleV2Router;
