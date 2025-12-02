import { Fournisseur } from "../models/index.model.js";
import { Op } from "sequelize";

export const getAllFournisseurs = async (_, res, next) => {
  try {
    const fournisseurs = await Fournisseur.findAll();
    return res.status(200).json({ nombre: fournisseurs.length, fournisseurs });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};

export const getSingleFournisseur = async (req, res, next) => {
  try {
    const { id } = req.params;
    const fournisseur = await Fournisseur.findByPk(id);
    if (!fournisseur) {
      return res.status(404).json({ message: "Fournisseur non trouvé" });
    }
    return res.status(200).json({ fournisseur });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};

export const getFournisseurByName = async (req, res, next) => {
  try {
    const { nom } = req.params;
    const fournisseur = await Fournisseur.findOne({
      where: { nomComplet: nom },
    });

    if (!fournisseur) {
      return res.status(404).json({ message: "Fournisseur non trouvé" });
    }

    return res.status(200).json({ fournisseur });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};

export const createFournisseur = async (req, res, next) => {
  try {
    const { nomComplet, telephone, email, adresse } = req.body;

    if (!nomComplet || !adresse) {
      return res.status(400).json({
        message: "Le nom et l'adresse du fournisseur sont requis",
      });
    }

    const fournisseurExist = await Fournisseur.findOne({
      where: {
        [Op.or]: [{ nomComplet }, { email }],
      },
    });

    if (fournisseurExist) {
      return res.status(400).json({
        message: "Ce fournisseur existe déjà",
      });
    }

    const newFournisseur = await Fournisseur.create({
      nomComplet,
      telephone,
      email,
      adresse,
      createdAt: new Date(),
    });

    return res.status(201).json({
      message: `Le fournisseur ${nomComplet} a été créé avec succès`,
      data: newFournisseur,
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};

export const updateFournisseur = async (req, res, next) => {
  try {
    const { id } = req.params;

    const fournisseur = await Fournisseur.findByPk(id);

    if (!fournisseur) {
      return res.status(404).json({ message: "Fournisseur non trouvée" });
    }

    const champsModifiables = [
      "nomComplet",
      "telephone",
      "email",
      "adresse",
      "updatedAt",
    ];
    const donneesAMettreAJour = {};

    champsModifiables.forEach((champ) => {
      if (req.body[champ] !== undefined) {
        donneesAMettreAJour[champ] = req.body[champ];
      }
    });

    donneesAMettreAJour.updatedAt = new Date();

    const fournisseurModifie = await Fournisseur.update(donneesAMettreAJour);

    return res.status(200).json({
      message: `Les données du fournisseur ${fournisseur.nomComplet} ont été modifiées avec succès`,
      data: fournisseurModifie,
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};

export const deleteFournisseur = async (req, res, next) => {
  try {
    const { id } = req.params;

    const fournisseurExist = await Fournisseur.findByPk(id);

    if (!fournisseurExist) {
      return res
        .status(404)
        .json({ message: "Ce fournisseur n'exite pas dans notre système" });
    }

    await fournisseurExist.destroy();

    return res.status(200).json({
      message: `Le fournisseur ${fournisseurExist.nom} a été supprimé avec succès`,
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur" });
    next(error);
  }
};
