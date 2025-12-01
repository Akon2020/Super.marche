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
    methodePaiement: {
      type: DataTypes.ENUM("CASH", "MAISON", "CARTE", "CREDIT"),
      defaultValue: "CASH",
      allowNull: false,
    },
    madeBy: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "idUser",
      },
    },
  },
  {
    tableName: "sales",
    timestamps: true,
  }
);

export default Sale;
