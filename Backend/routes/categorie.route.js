import { Router } from "express";
import {
  authMiddlware,
  authorizeRoles,
} from "../middlewares/auth.middleware.js";
import {
  createCategorie,
  deleteCategorie,
  getAllCategories,
  getCategorieByName,
  getSingleCategorie,
  updateCategorie,
} from "../controllers/categorie.controller.js";

const categorieRouter = Router();

categorieRouter.get(
  "/",
  authMiddlware,
  authorizeRoles("admin", "manager", "caissier"),
  getAllCategories
);
categorieRouter.get(
  "/:id",
  authMiddlware,
  authorizeRoles("admin", "manager", "caissier"),
  getSingleCategorie
);
categorieRouter.get(
  "/name/:nom",
  authMiddlware,
  authorizeRoles("admin", "manager", "caissier"),
  getCategorieByName
);

categorieRouter.post(
  "/add",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  createCategorie
);

categorieRouter.patch(
  "/update/:id",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  updateCategorie
);

categorieRouter.delete(
  "/delete/:id",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  deleteCategorie
);

export default categorieRouter;
