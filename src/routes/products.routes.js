import { Router } from 'express';
import { ProductsController } from '../controllers/products.controller.js';
import { validateToken } from '../middlewares/auth.middleware.js';

const router = Router();

// Endpoints públicos
router.get('/', ProductsController.getAll);
router.get('/:id', ProductsController.getById);

// Endpoints protegidos
router.post('/create', validateToken, ProductsController.create);
router.delete('/:id', validateToken, ProductsController.delete);
router.put('/:id', validateToken, ProductsController.update);

export default router;