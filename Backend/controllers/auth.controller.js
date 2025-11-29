import {
  generateToken,
  getUserWithoutPassword,
  valideEmail,
} from "../utils/user.utils.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/index.model.js";
import { DEFAULT_PASSWD, EMAIL, HOST_URL, JWT_SECRET } from "../config/env.js";
import { resetPasswordEmailTemplate } from "../utils/email.template.js";
import transporter from "../config/nodemailer.js";

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "L'Email et mot de passe sont requis." });
    }
    if (!valideEmail(email)) {
      return res.status(401).json({
        message: "Entrer une Email valide s'il vous plait",
      });
    }
    const user = await User.findOne({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        message: "Email ou Mot de passe incorrect",
      });
    }
    const isdefault = await bcrypt.compare(DEFAULT_PASSWD, user.password);
    if (isdefault)
      return res.status(401).json({
        message:
          "Vous avez le mot de passe par defaut. Veuillez le modifier pour continuer.",
        requireschange: true,
      });
    user.lastconnection = new Date();
    await user.save();
    const logintoken = generateToken(user);
    res.cookie("loginToken", logintoken, { httpOnly: true, secure: true });

    const userWithoutPassword = getUserWithoutPassword(user);
    res.status(200).json({
      message: `Bienvenue ${userWithoutPassword.nomComplet}`,
      data: { token: logintoken, userInfo: userWithoutPassword },
    });
  } catch (error) {
    res.status(500).json({ message: "Erreur sur serveur" });
    next(error);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "L'email est requis" });
    }

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(400).json({
        message:
          "Cet email n'est attaché à aucun compte! Veuillez vérifier votre email",
      });
    }
    const resetToken = generateToken(user);
    const mailOptions = {
      from: `"POS" <${EMAIL}>`,
      to: email,
      subject: "Réinitialisation du mot de passe",
      html: resetPasswordEmailTemplate(
        user.nomComplet,
        email,
        HOST_URL,
        resetToken
      ),
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({
      message:
        "Un email de réinitialisation vous a été envoyé! Consultez votre boîte mail",
      dev: {
        resetUrl: `${HOST_URL}/auth/resetpassword?token=${resetToken}`,
      },
    });
  } catch (error) {
    res.status(500).json({
      message:
        "Erreur lors de l'envoi de l'email de réinitialisation! Réessayez plus tard",
    });
    next(error);
  }
};

export const updatePassword = async (req, res, next) => {
  try {
    const { token } = req.query;
    const { newPassword } = req.body;

    if (!token || !newPassword) {
      return res
        .status(400)
        .json({ message: "Token et nouveau mot de passe requis" });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    if (!decoded || !decoded.email) {
      return res.status(400).json({ message: "Token invalide ou expiré" });
    }

    const user = await User.findOne({ where: { email: decoded.email } });
    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    await User.update(
      { password: hashedPassword },
      { where: { idUser: user.idUser } }
    );

    res.status(200).json({
      message:
        "Mot de passe réinitialisé avec succès! Connectez-vous maintenant",
    });
  } catch (error) {
    console.error(
      "Erreur lors de la réinitialisation du mot de passe :",
      error
    );
    res
      .status(500)
      .json({ message: "Erreur lors de la réinitialisation du mot de passe" });
    next(error);
  }
};

export const logout = (_, res) => {
  try {
    res.clearCookie("loginToken", {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });

    return res.status(200).json({
      success: true,
      message: "Déconnexion réussie",
    });
  } catch (error) {
    console.error("Erreur lors de la déconnexion:", error);
    return res.status(500).json({
      success: false,
      message: "Erreur lors de la déconnexion",
    });
  }
};
