import express from 'express';
import { body } from 'express-validator';
import { authenticate, authorizeRoles } from '../middlewares/authMiddleware.js';
import { uploadDocOrImage } from '../middlewares/uploadMiddleware.js';
import { deleteMark, getMarkSheet, listMarkSheets, rejectMarks,  uploadMarkSheet,updateMarkSheet,
 verifyMarks } from '../controllers/markController.js';

const router = express.Router();

/**
 * @openapi
 * /api/marks/upload:
 *   post:
 *     security: [{ bearerAuth: [] }]
 *     summary: Upload mark sheet (PDF or image) after payment approval
 *     tags: [Marks]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               testId: { type: integer }
 *               file: { type: string, format: binary }
 *     responses:
 *       201: { description: Created }
 */
router.post(
  '/upload',
  authenticate,
  uploadDocOrImage.single('file'),
  [body('testId').isUUID()],
  uploadMarkSheet
);

router.get('/', authenticate, authorizeRoles('ADMIN'), listMarkSheets);

/**
 * @openapi
 * /api/marks/{id}:
 *   get:
 *     security: [{ bearerAuth: [] }]
 *     summary: Get mark sheet by id
 *     tags: [Marks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: OK }
 */
router.get('/:id', authenticate, getMarkSheet);



router.put(
  "/:id/verify",
  authenticate,
  authorizeRoles("ADMIN"),
  [body("score").optional().isNumeric()],
  verifyMarks
)

// =======================
// Admin: Reject marks
// =======================
router.put(
  "/:id/reject",
  authenticate,
  authorizeRoles("ADMIN"),
  rejectMarks
)

/**
 * @openapi
 * /api/marks/{id}:
 *   put:
 *     security: [{ bearerAuth: [] }]
 *     summary: Update mark sheet score/verification (admin only)
 *     tags: [Marks]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               score: { type: number }
 *               verifiedByAdmin: { type: integer }
 *     responses:
 *       200: { description: OK }
 */
router.put(
  '/:id',
  authenticate,
  authorizeRoles('ADMIN'),
  [body('score').optional().isNumeric(), body('verifiedByAdmin').optional().isUUID()],
  updateMarkSheet
);

/**
 * /marks/{id}:
    delete:
      tags:
        - Marks
      summary: Delete a mark sheet (Admin only)
      description: Delete a mark sheet by ID. Only admins can perform this action.
      security:
        - bearerAuth: []
      parameters:
        - name: id
          in: path
          required: true
          description: The ID of the mark sheet to delete
          schema:
            type: string
      responses:
        '200':
          description: Mark deleted successfully
          content:
            application/json:
              schema:
                type: object
                properties:
                  message:
                    type: string
                    example: Mark deleted successfully
        '404':
          description: Mark sheet not found
          content:
            application/json:
              schema:
                type: object
                properties:
                  message:
                    type: string
                    example: Mark sheet not found
        '401':
          description: Unauthorized
        '403':
          description: Forbidden - Only admins can delete

components:
  securitySchemes:
    bearerAuth:
      type: http
      scheme: bearer
      bearerFormat: JWT
 */ 
router.delete('/:id', authenticate, authorizeRoles('ADMIN'), deleteMark);
export default router;

