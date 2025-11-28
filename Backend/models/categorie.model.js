import { DataTypes } from "sequelize";
import db from "../database/db.js";

const Categorie = db.define(
  "Categorie",
  {
    idCategorie: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nom: { type: DataTypes.STRING, allowNull: false, unique: true },
  },
  {
    tableName: "categories",
    timestamps: true,
  }
);

export default Categorie;
