import { Article } from "../models/index.model.js";
import { Op } from "sequelize";

export const getAllArticles = async (_, res, next) => {
  try {
    const articles = await Article.findAll();
    return res.status(200).json({ nombre: articles.length, articles });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};

export const getsingleArticle = async (req, res, next) => {
  try {
    const { id } = req.params;
    const article = await Article.findByPk(id);
    if (!article) {
      return res.status(404).json({ message: "L'article n'existe pas encore" });
    }
    return res.status(200).json({ article });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};

export const getArticleByName = async (req, res, next) => {
  try {
    const { nom } = req.params;
    const article = await Article.findOne({ where: { nom } });
    if (!article) {
      return res.status(404).json({ message: "L'article n'existe pas encore" });
    }
    return res.status(200).json({ article });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};

export const getArticleByBarcorde = async (req, res, next) => {
  try {
    const { code } = req.params;
    const article = await Article.findOne({ where: { codeBarre: code } });
    if (!article) {
      return res.status(404).json({ message: "L'article n'existe pas encore" });
    }
    return res.status(200).json({ article });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};

export const createArticle = async (req, res, next) => {
  try {
    const {
      nom,
      codeBarre,
      prixAchat,
      prixUnitaire,
      tva,
      stockActuel,
      stockMinimum,
    } = req.body;
    const image = req.file ? req.file.path : null;

    if (!nom || !prixAchat || !tva || !stockActuel || !stockMinimum) {
      return res.status(400).json({
        message:
          "Le nom, le prix d'achat, la tva, le stock actuel  et minimum de l'article sont requis",
      });
    }

    const articleExist = await Article.findOne({
      where: {
        [Op.or]: [{ nom }, { codeBarre }],
      },
    });

    if (articleExist) {
      return res.status(400).json({
        message: "Cet article existe déjà",
      });
    }

    const newArticle = await Article.create({
      nom,
      codeBarre,
      prixAchat,
      prixUnitaire,
      tva,
      stockActuel,
      stockMinimum,
      image,
      updateAt: null,
      createdAt: new Date(),
    });

    return res.status(201).json({
      message: `La catégorie ${nom} a été créé avec succès`,
      data: newArticle,
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};

export const updateArticle = async (req, res, next) => {
  try {
    const { id } = req.params;

    const article = await Article.findByPk(id);

    if (!article) {
      return res.status(404).json({ msg: " Article non trouvé" });
    }

    const champModifiable = [
      "nom",
      "codeBarre",
      "prixAchat",
      "prixUnitaire",
      "tva",
      "stockActuel",
      "stockMinimum",
    ];
    const donneesAMettreAJour = {};

    champModifiable.forEach((champ) => {
      if (req.body[champ] !== undefined) {
        donneesAMettreAJour[champ] = req.body[champ];
      }
    });

    donneesAMettreAJour.updatedAt = new Date();

    const articleModifie = await Article.update(donneesAMettreAJour);

    return res.status(200).json({
      message: `Les données de l'article ${article.nom} ont été modifiées avec succès`,
      data: articleModifie,
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};

export const deleteArticle = async (req, res, next) => {
  try {
    const { id } = req.params;

    const articleExist = await Article.findByPk(id);

    if (!articleExist) {
      return res
        .status(404)
        .json({ message: "Cet article n'exite pas dans notre système" });
    }

    await articleExist.destroy();

    return res.status(200).json({
      message: `L'article ${articleExist.nom} a été supprimé avec succès`,
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};
