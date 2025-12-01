import { DataTypes } from "sequelize";
import db from "../database/db.js";

const SaleItem = db.define(
  "SaleItem",
  {
    idSaleItem: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    idSale: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "sales",
        key: "idSale",
      },
    },
    quantite: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    prixHT: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    tva: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: false,
    },
    prixTTC: {
      type: DataTypes.DECIMAL(10, 2),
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
    tableName: "saleItems",
    timestamps: true,
  }
);

export default SaleItem;
