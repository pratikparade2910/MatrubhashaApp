import express from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middlewares/authMiddleware.js';
import { uploadImage } from '../middlewares/uploadMiddleware.js';
import { uploadProof, myPayments } from '../controllers/paymentController.js';

const router = express.Router();

/**
 * @openapi
 * /api/payments/upload-proof:
 *   post:
 *     security: [{ bearerAuth: [] }]
 *     summary: Upload payment screenshot for a test
 *     tags: [Payments]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               testId: { type: integer }
 *               screenshot: { type: string, format: binary }
 *     responses:
 *       201: { description: Created }
 */
router.post(
  '/upload-proof',
  authenticate,
  uploadImage.single('screenshot'),
  [body('testId').isUUID()],
  uploadProof
);

/**
 * @openapi
 * /api/payments/my-payments:
 *   get:
 *     security: [{ bearerAuth: [] }]
 *     summary: List payment proofs of current user
 *     tags: [Payments]
 *     responses:
 *       200: { description: OK }
 */
router.get('/my-payments', authenticate, myPayments);

export default router;

