import { DataTypes } from "sequelize";
import db from "../database/db.js";

const Fournisseur = db.define(
  "Fournisseur",
  {
    idFournisseur: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nomComplet: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    telephone: { type: DataTypes.JSON },
    email: { type: DataTypes.JSON },
    adresse: { type: DataTypes.STRING },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    tableName: "fournisseurs",
    timestamps: true,
  }
);

export default Fournisseur;
