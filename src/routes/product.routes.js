import { Router } from 'express';
import { productController } from '../controllers/product.controller.js';
import {
  validateId,
  validateProduct,
  validateProductPatch
} from '../middlewares/validator.middleware.js';

const router = Router();

router.get('/', productController.getAll);
router.get('/:id', validateId, productController.getById);
router.post('/', validateProduct, productController.create);
router.put('/:id', validateId, validateProduct, productController.update);
router.patch('/:id', validateId, validateProductPatch, productController.patch);
router.delete('/:id', validateId, productController.remove);

export default router;