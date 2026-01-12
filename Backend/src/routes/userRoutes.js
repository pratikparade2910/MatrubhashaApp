import express from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middlewares/authMiddleware.js';
import { getProfile, updateProfile } from '../controllers/userController.js';

const router = express.Router();

/**
 * @openapi
 * /api/users/profile:
 *   get:
 *     security: [{ bearerAuth: [] }]
 *     summary: Get logged-in user profile
 *     tags: [Users]
 *     responses:
 *       200: { description: OK }
 */
router.get('/profile', authenticate, getProfile);

/**
 * @openapi
 * /api/users/profile:
 *   put:
 *     security: [{ bearerAuth: [] }]
 *     summary: Update logged-in user profile
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, profession]
 *             properties:
 *               name: { type: string }
 *               profession: { type: string, enum: [STUDENT, TEACHER] }
 *     responses:
 *       200: { description: OK }
 */
router.put(
  '/profile',
  authenticate,
  [body('name').notEmpty(), body('profession').isIn(['STUDENT', 'TEACHER'])],
  updateProfile
);

export default router;

