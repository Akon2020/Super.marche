import { DataTypes } from "sequelize";
import db from "../database/db.js";

const StockMouvement = db.define(
  "StockMouvement",
  {
    idMouvement: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    type: {
      type: DataTypes.ENUM("ENTREE", "SORTIE"),
      allowNull: false,
    },
    quantite: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    motif: {
      type: DataTypes.STRING,
      allowNull: false,
    }, // obligatoire pour sortie
    fichierFacture: { type: DataTypes.STRING },
  },
  {
    tableName: "stockMouvements",
    timestamps: true,
  }
);

export default StockMouvement;
