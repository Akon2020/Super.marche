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
  },
  {
    tableName: "auditLogs",
    timestamps: true,
  }
);

export default Audit;
