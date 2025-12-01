import { DataTypes } from "sequelize";
import db from "../database/db.js";

const Article = db.define(
  "Article",
  {
    idArticle: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nom: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    codeBarre: {
      type: DataTypes.STRING,
      unique: true,
    },
    prixAchat: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    prixUnitaire: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    }, // HT
    tva: {
      type: DataTypes.DECIMAL(5, 2),
      defaultValue: 0,
    }, // % TVA
    stockActuel: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    stockMinimum: {
      type: DataTypes.INTEGER,
      defaultValue: 5,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    idCategorie: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "categories",
        key: "idCategorie",
      },
      onUpdate: "CASCADE",
      onDelete: "SET NULL",
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    tableName: "articles",
    timestamps: true,
  }
);

export default Article;
