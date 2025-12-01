import db from "../database/db.js";
import {
  Article,
  Categorie,
  StockMouvement,
  Audit,
} from "../models/index.model.js";

/**
 * Créer un article et l'associer à une catégorie (existante ou nouvelle)
 * Body: { nom, codeBarre, prixAchat, prixUnitaire, tva, stockInitial, stockMinimum, image, categoryName }
 */
export const createArticle = async (req, res, next) => {
  const t = await db.transaction();
  try {
    const {
      nom,
      codeBarre,
      prixAchat,
      prixUnitaire,
      tva = 0,
      stockInitial = 0,
      stockMinimum = 5,
      image,
      categoryName,
    } = req.body;

    if (!nom || !prixUnitaire) {
      await t.rollback();
      return res.status(400).json({ message: "Nom et prix unitaire requis" });
    }

    // trouver ou créer catégorie
    let categorie = null;
    if (categoryName) {
      categorie = await Categorie.findOne({
        where: { nom: categoryName },
        transaction: t,
      });
      if (!categorie) {
        categorie = await Categorie.create(
          { nom: categoryName },
          { transaction: t }
        );
      }
    }

    const article = await Article.create(
      {
        nom,
        codeBarre,
        prixAchat,
        prixUnitaire,
        tva,
        stockActuel: stockInitial,
        stockMinimum,
        image,
        idCategorie: categorie ? categorie.idCategorie : null,
      },
      { transaction: t }
    );

    // Si stockInitial > 0, créer un mouvement d'entrée historique
    if (stockInitial > 0) {
      await StockMouvement.create(
        {
          type: "ENTREE",
          quantite: stockInitial,
          motif: "Stock initial",
          idArticle: article.idArticle,
          idUser: req.user?.idUser || null,
        },
        { transaction: t }
      );
    }

    // Audit
    await Audit.create(
      {
        action: "CREATE_ARTICLE",
        details: `Article ${article.nom} créé par user ${
          req.user?.idUser || "system"
        }`,
        idUser: req.user?.idUser || null,
      },
      { transaction: t }
    );

    await t.commit();
    return res.status(201).json({ message: "Article créé", article });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

/**
 * Mettre à jour un article et possibilité de changer/associer catégorie
 * Params: :id
 * Body: champs modifiables + categoryName (optionnel)
 */
export const updateArticle = async (req, res, next) => {
  const t = await db.transaction();
  try {
    const { id } = req.params;
    const updatable = [
      "nom",
      "codeBarre",
      "prixAchat",
      "prixUnitaire",
      "tva",
      "stockMinimum",
      "image",
    ];
    const article = await Article.findByPk(id, { transaction: t });
    if (!article) {
      await t.rollback();
      return res.status(404).json({ message: "Article non trouvé" });
    }

    const payload = {};
    updatable.forEach((k) => {
      if (req.body[k] !== undefined) payload[k] = req.body[k];
    });

    // Gestion catégorie
    if (req.body.categoryName !== undefined) {
      const categoryName = req.body.categoryName;
      let categorie = null;
      if (categoryName) {
        categorie = await Categorie.findOne({
          where: { nom: categoryName },
          transaction: t,
        });
        if (!categorie) {
          categorie = await Categorie.create(
            { nom: categoryName },
            { transaction: t }
          );
        }
        payload.idCategorie = categorie.idCategorie;
      } else {
        payload.idCategorie = null; // dissocier
      }
    }

    payload.updatedAt = new Date();
    await article.update(payload, { transaction: t });

    await Audit.create(
      {
        action: "UPDATE_ARTICLE",
        details: `Article ${article.nom} modifié par user ${
          req.user?.idUser || "system"
        }`,
        idUser: req.user?.idUser || null,
      },
      { transaction: t }
    );

    await t.commit();
    return res.status(200).json({ message: "Article mis à jour", article });
  } catch (error) {
    await t.rollback();
    next(error);
  }
};

/**
 * Récupérer article par code barre / id / filtre
 */
export const getArticleByBarcode = async (req, res, next) => {
  try {
    const { barcode } = req.params;
    const article = await Article.findOne({ where: { codeBarre: barcode } });
    if (!article)
      return res.status(404).json({ message: "Article non trouvé" });
    return res.status(200).json({ article });
  } catch (error) {
    next(error);
  }
};
