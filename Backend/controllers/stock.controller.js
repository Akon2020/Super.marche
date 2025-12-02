import db from "../database/db.js";
import { Op } from "sequelize";
import {
  StockMouvement,
  Article,
  Fournisseur,
  Audit,
} from "../models/index.model.js";

/**
 * Ajout d'un mouvement d'entrée (approvisionnement) avec plusieurs articles possible
 * Body: { fournisseurId (opt), items: [{ idArticle, quantite, prixAchat? }], factureFile (opt) }
 */
export const createStockEntry = async (req, res, next) => {
  const t = await db.transaction();
  try {
    const { fournisseurId, items = [], factureFile } = req.body;
    if (!items.length) {
      await t.rollback();
      return res.status(400).json({ message: "Aucun article fourni" });
    }

    // Optionnel: vérifier fournisseur
    if (fournisseurId) {
      const f = await Fournisseur.findByPk(fournisseurId, { transaction: t });
      if (!f) {
        await t.rollback();
        return res.status(404).json({ message: "Fournisseur introuvable" });
      }
    }

    // Pour chaque item, créer StockMouvement et incrémenter stockActuel
    const mouvements = [];
    for (const it of items) {
      const { idArticle, quantite, prixAchat } = it;
      if (!idArticle || !quantite || quantite <= 0) {
        await t.rollback();
        return res.status(400).json({ message: "Données item invalides" });
      }
      const article = await Article.findByPk(idArticle, { transaction: t });
      if (!article) {
        await t.rollback();
        return res.status(404).json({ message: `Article ${idArticle} introuvable` });
      }

      // créer mouvement
      const mov = await StockMouvement.create(
        {
          type: "ENTREE",
          quantite,
          motif: "Approvisionnement",
          fichierFacture: factureFile || null,
          idArticle,
          idUser: req.user?.idUser || null,
          idFournisseur: fournisseurId || null,
        },
        { transaction: t }
      );

      // incrémenter le stock
      article.stockActuel = parseInt(article.stockActuel, 10) + parseInt(quantite, 10);
      if (prixAchat !== undefined) article.prixAchat = prixAchat;
      await article.save({ transaction: t });

      mouvements.push(mov);
    }

    await Audit.create(
      {
        action: "STOCK_ENTREE",
        details: `Entrée stock par user ${req.user?.idUser || "system"} - items: ${items.length}`,
        idUser: req.user?.idUser || null,
      },
      { transaction: t }
    );

    await t.commit();
    return res.status(201).json({ message: "Entrée de stock enregistrée", mouvements });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

/**
 * Sortie de stock (perte / correction / expiration). motif obligatoire.
 * Body: { items: [{ idArticle, quantite, motif }] }
 */
export const createStockExit = async (req, res, next) => {
  const t = await db.transaction();
  try {
    const { items = [] } = req.body;
    if (!items.length) {
      await t.rollback();
      return res.status(400).json({ message: "Aucun article fourni" });
    }

    const mouvements = [];
    for (const it of items) {
      const { idArticle, quantite, motif } = it;
      if (!idArticle || !quantite || quantite <= 0 || !motif) {
        await t.rollback();
        return res.status(400).json({ message: "Données item invalides (motif requis)" });
      }

      const article = await Article.findByPk(idArticle, { transaction: t });
      if (!article) {
        await t.rollback();
        return res.status(404).json({ message: `Article ${idArticle} introuvable` });
      }

      if (article.stockActuel < quantite) {
        await t.rollback();
        return res.status(400).json({ message: `Stock insuffisant pour ${article.nom}` });
      }

      const mov = await StockMouvement.create(
        {
          type: "SORTIE",
          quantite,
          motif,
          idArticle,
          idUser: req.user?.idUser || null,
        },
        { transaction: t }
      );

      article.stockActuel = parseInt(article.stockActuel, 10) - parseInt(quantite, 10);
      await article.save({ transaction: t });

      mouvements.push(mov);
    }

    await Audit.create(
      {
        action: "STOCK_SORTIE",
        details: `Sortie stock par user ${req.user?.idUser || "system"} - items: ${items.length}`,
        idUser: req.user?.idUser || null,
      },
      { transaction: t }
    );

    await t.commit();
    return res.status(201).json({ message: "Sortie de stock enregistrée", mouvements });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

/**
 * Historique (filtre simple)
 * Query: ?type=ENTREE|SORTIE &?dateFrom=&?dateTo=&?userId=
 */
export const stockHistory = async (req, res, next) => {
  try {
    const { type, dateFrom, dateTo, userId } = req.query;
    const where = {};
    if (type) where.type = type;
    if (userId) where.idUser = userId;
    if (dateFrom || dateTo) where.createdAt = {};
    if (dateFrom) where.createdAt[Op.gte] = new Date(dateFrom);
    if (dateTo) where.createdAt[Op.lte] = new Date(dateTo);

    const mouvements = await StockMouvement.findAll({ where, order: [["createdAt", "DESC"]] });
    return res.status(200).json({ nombre: mouvements.length, mouvements });
  } catch (error) {
    next(error);
  }
};
