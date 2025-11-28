import db from "../database/db.js";
import Article from "./article.model.js";
import Audit from "./audit.model.js";
import CartItem from "./cartItem.model.js";
import Categorie from "./categorie.model.js";
import Fournisseur from "./fournisseur.model.js";
import Sale from "./sale.model.js";
import SaleItem from "./saleItem.model.js";
import SaleReturn from "./saleReturn.model.js";
import StockMouvement from "./stockMouvenement.model.js";
import User from "./user.model.js";

// ==================== ASSOCIATIONS ====================

// Article → Categorie
Categorie.hasMany(Article, { foreignKey: "idCategorie" });
Article.belongsTo(Categorie, { foreignKey: "idCategorie" });

// Mouvements de stock
Article.hasMany(StockMouvement, { foreignKey: "idArticle" });
StockMouvement.belongsTo(Article, { foreignKey: "idArticle" });

User.hasMany(StockMouvement, { foreignKey: "idUser" });
StockMouvement.belongsTo(User, { foreignKey: "idUser" });

Fournisseur.hasMany(StockMouvement, { foreignKey: "idFournisseur" });
StockMouvement.belongsTo(Fournisseur, { foreignKey: "idFournisseur" });

// Panier
User.hasMany(CartItem, { foreignKey: "idUser" });
CartItem.belongsTo(User, { foreignKey: "idUser" });

Article.hasMany(CartItem, { foreignKey: "idArticle" });
CartItem.belongsTo(Article, { foreignKey: "idArticle" });

// Ventes
User.hasMany(Sale, { foreignKey: "idUser" });
Sale.belongsTo(User, { foreignKey: "idUser" });

Sale.hasMany(SaleItem, { foreignKey: "idSale" });
SaleItem.belongsTo(Sale, { foreignKey: "idSale" });

Article.hasMany(SaleItem, { foreignKey: "idArticle" });
SaleItem.belongsTo(Article, { foreignKey: "idArticle" });

// Retours
Sale.hasMany(SaleReturn, { foreignKey: "idSale" });
SaleReturn.belongsTo(Sale, { foreignKey: "idSale" });

SaleItem.hasMany(SaleReturn, { foreignKey: "idSaleItem" });
SaleReturn.belongsTo(SaleItem, { foreignKey: "idSaleItem" });

// Audit Logs
User.hasMany(Audit, { foreignKey: "idUser" });
Audit.belongsTo(User, { foreignKey: "idUser" });

// ==================== SYNCHRONISATION ====================

const syncModels = async () => {
  try {
    await db.sync({ alter: false });
    console.log("Modèles synchronisés avec succès");
  } catch (error) {
    console.error("Erreur lors de la synchronisation des modèles:", error);
    throw error;
  }
};

export {
  User,
  Categorie,
  Article,
  Fournisseur,
  StockMouvement,
  CartItem,
  Sale,
  SaleItem,
  SaleReturn,
  Audit,
  syncModels,
};
