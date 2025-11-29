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
    nom: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    contact: { type: DataTypes.STRING },
  },
  {
    tableName: "fournisseurs",
    timestamps: true,
  }
);

export default Fournisseur;
