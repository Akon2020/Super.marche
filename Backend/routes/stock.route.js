import { Router } from "express";
import {
  createStockEntry,
  createStockExit,
  stockHistory,
} from "../controllers/stock.controller.js";
import {
  authMiddlware,
  authorizeRoles,
} from "../middlewares/auth.middleware.js";

const stockRouter = Router();

stockRouter.get(
  "/history",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  stockHistory
);

stockRouter.post(
  "/entry",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  createStockEntry
);
stockRouter.post(
  "/exit",
  authMiddlware,
  authorizeRoles("admin", "manager"),
  createStockExit
);

export default stockRouter;
