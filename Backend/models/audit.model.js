import { DataTypes } from "sequelize";
import db from "../database/db.js";

const Audit = db.define(
  "Audit",
  {
    idAudit: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    action: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    details: { type: DataTypes.TEXT },
    idUser: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "users",
        key: "idUser",
      },
      onUpdate: "CASCADE",
      onDelete: "SET NULL",
    },
  },
  {
    tableName: "auditLogs",
    timestamps: true,
  }
);

export default Audit;
