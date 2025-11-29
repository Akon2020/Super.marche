import { Router } from "express";
import {
  authMiddlware,
  authorizeRoles,
} from "../middlewares/auth.middleware.js";
import {
  createFournisseur,
  deleteFournisseur,
  getAllFournisseurs,
  getFournisseurByName,
  getSingleFournisseur,
  updateFournisseur,
} from "../controllers/fournisseur.controller.js";

const fournisseurRouter = Router();

fournisseurRouter.get(
  "/",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  getAllFournisseurs
);
fournisseurRouter.get(
  "/:id",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  getSingleFournisseur
);
fournisseurRouter.get(
  "/name/:nom",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  getFournisseurByName
);

fournisseurRouter.post(
  "/add",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  createFournisseur
);

fournisseurRouter.patch(
  "/update/:id",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  updateFournisseur
);

fournisseurRouter.delete(
  "/delete/:id",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  deleteFournisseur
);

export default fournisseurRouter;
