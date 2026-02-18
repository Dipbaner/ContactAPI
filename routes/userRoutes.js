import express from 'express';
import { signup, login } from '../controllers/userController.js';
import { isAuthenticate } from '../middleware/Auth.js';

const router = express.Router();

router.post('/login', login);

router.post('/signup', signup);

export const userRoutes  = router;