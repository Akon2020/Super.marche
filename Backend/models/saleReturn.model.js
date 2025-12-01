import { DataTypes } from "sequelize";
import db from "../database/db.js";

const SaleReturn = db.define(
  "SaleReturn",
  {
    idReturn: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    numeroFacture: {
      type: DataTypes.INTEGER,
      unique: true,
      allowNull: true,
    },
    quantite: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    motif: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "saleReturns",
    timestamps: true,
  }
);

export default SaleReturn;
