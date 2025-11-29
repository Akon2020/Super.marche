import { DataTypes } from "sequelize";
import db from "../database/db.js";

const Sale = db.define(
  "Sale",
  {
    idSale: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    numeroFacture: {
      type: DataTypes.STRING,
      unique: true,
    },
    totalHT: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    totalTVA: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    totalTTC: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
  },
  {
    tableName: "sales",
    timestamps: true,
  }
);

export default Sale;
