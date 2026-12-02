// src/middlewares/validator.middleware.js
import { body, param, validationResult } from 'express-validator';

// Transforme les erreurs de validation en erreur 400 gérée par errorHandler
const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const error = new Error(errors.array().map((e) => e.msg).join(' '));
    error.status = 400;
    return next(error);
  }
  next();
};

export const validateId = [
  param('id')
    .isInt({ min: 1 })
    .withMessage("L'identifiant doit être un entier positif.")
    .toInt(),
  handleValidation
];

export const validateProduct = [
  body('name')
    .isString().withMessage('Le nom doit être une chaîne de caractères.')
    .bail()
    .trim()
    .notEmpty().withMessage('Le nom du produit ne peut pas être vide.'),
  body('price')
    .isFloat({ min: 0 }).withMessage('Le prix doit être un nombre supérieur ou égal à 0.')
    .bail()
    .toFloat(),
  body('stock')
    .isInt({ min: 0 }).withMessage('Le stock doit être un entier supérieur ou égal à 0.')
    .bail()
    .toInt(),
  handleValidation
];

export const validateProductPatch = [
  body().custom((value) => {
    const fields = ['name', 'price', 'stock'];
    if (!value || !fields.some((f) => f in value)) {
      throw new Error('Fournissez au moins un champ : name, price ou stock.');
    }
    return true;
  }),
  body('name')
    .optional()
    .isString().withMessage('Le nom doit être une chaîne de caractères.')
    .bail()
    .trim()
    .notEmpty().withMessage('Le nom du produit ne peut pas être vide.'),
  body('price')
    .optional()
    .isFloat({ min: 0 }).withMessage('Le prix doit être un nombre supérieur ou égal à 0.')
    .bail()
    .toFloat(),
  body('stock')
    .optional()
    .isInt({ min: 0 }).withMessage('Le stock doit être un entier supérieur ou égal à 0.')
    .bail()
    .toInt(),
  handleValidation
];