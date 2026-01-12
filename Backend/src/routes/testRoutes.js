import express from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middlewares/authMiddleware.js';
import { applyForTest, getTestById, listTests, myTests } from '../controllers/testController.js';

const router = express.Router();

/**
 * @openapi
 * /api/tests:
 *   get:
 *     summary: List available tests
 *     tags: [Tests]
 *     responses:
 *       200: { description: OK }
 */
router.get('/', listTests);

/**
 * @openapi
 * /api/tests/apply:
 *   post:
 *     security: [{ bearerAuth: [] }]
 *     summary: Apply for a test
 *     tags: [Tests]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [testId]
 *             properties:
 *               testId: { type: string }
 *     responses:
 *       201: { description: Created }
 */
router.post('/apply', authenticate, [body('testId').isUUID()], applyForTest);

/**
 * @openapi
 * /api/tests/my-tests:
 *   get:
 *     security: [{ bearerAuth: [] }]
 *     summary: Get tests applied by current user
 *     tags: [Tests]
 *     responses:
 *       200: { description: OK }
 */
router.get('/my-tests', authenticate, myTests);

router.get('/:id', getTestById);

export default router;

