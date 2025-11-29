import { Categorie } from "../models/index.model.js";

export const getAllCategories = async (_, res, next) => {
  try {
    const categories = await Categorie.findAll();
    return res.status(200).json({ nombre: categories.length, categories });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};

export const getSingleCategorie = async (req, res, next) => {
  try {
    const { id } = req.params;
    const categorie = await Categorie.findByPk(id);
    if (!categorie) {
      return res.status(404).json({ message: "Categorie non trouvée" });
    }
    return res.status(200).json({ categorie });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};

export const getCategorieByName = async (req, res, next) => {
  try {
    const { nom } = req.params;
    const categorie = await Categorie.findOne({ where: { nom } });

    if (!categorie) {
      return res.status(404).json({ message: "Categorie non trouvé" });
    }

    return res.status(200).json({ categorie });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};

export const createCategorie = async (req, res, next) => {
  try {
    const { nom } = req.body;

    if (!nom) {
      return res.status(400).json({
        message: "Le nom de la categorie est requis",
      });
    }

    const catExist = await Categorie.findOne({ where: { nom } });

    if (catExist) {
      return res.status(400).json({
        message: "Cette categorie existe déjà",
      });
    }

    const newCat = await Categorie.create({
      nom,
      createdAt: new Date(),
    });

    return res.status(201).json({
      message: `La catégorie ${nom} a été créé avec succès`,
      data: newCat,
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};

export const updateCategorie = async (req, res, next) => {
  try {
    const { id } = req.params;

    const categorie = await Categorie.findByPk(id);

    if (!categorie) {
      return res.status(404).json({ message: "Categorie non trouvée" });
    }

    const champsModifiables = ["nom", "updatedAt"];
    const donneesAMettreAJour = {};

    champsModifiables.forEach((champ) => {
      if (req.body[champ] !== undefined) {
        donneesAMettreAJour[champ] = req.body[champ];
      }
    });

    donneesAMettreAJour.updatedAt = new Date();

    const catModifie = await Categorie.update(donneesAMettreAJour);

    return res.status(200).json({
      message: `Les données de la catégorie ${categorie.nom} ont été modifiées avec succès`,
      data: catModifie,
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};

export const deleteCategorie = async (req, res, next) => {
  try {
    const { id } = req.params;

    const catExist = await Categorie.findByPk(id);

    if (!catExist) {
      return res
        .status(404)
        .json({ message: "Cette catégorie n'exite pas dans notre système" });
    }

    await catExist.destroy();

    return res.status(200).json({
      message: `La catégorie ${catExist.nom} a été supprimé avec succès`,
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};
