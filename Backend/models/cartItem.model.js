import { DataTypes } from "sequelize";
import db from "../database/db.js";

const CartItem = db.define(
  "CartItem",
  {
    idCartItem: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    quantite: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    reductionPourcent: {
      type: DataTypes.DECIMAL(5, 2),
      defaultValue: 0,
    },
    reductionFixe: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0,
    },
  },
  {
    tableName: "cartItems",
    timestamps: true,
  }
);

export default CartItem;
