import express from 'express';
import { body } from 'express-validator';
import {
  addTopStudent,
  approvePayment,
  createTest,
  deleteTest,
  deleteTopStudent,
  listPayments,
  listUsers,
  reports,
  rejectPayment,
  top10,
  updateSelf,
  updateTest,
  updateTopStudent,
  deletePayment,

} from '../controllers/adminController.js';
import { authenticate, authorizeRoles } from '../middlewares/authMiddleware.js';
import { adminRegister } from '../controllers/authController.js';
import { uploadDocOrImage } from '../middlewares/uploadMiddleware.js';
import { extractAndListTopStudents } from '../controllers/adminController.js';

const router = express.Router();

// swagger doc for admin
/**
 * @openapi
 * /api/admin/register:
 *   post:
 *     summary: Register a new admin
*     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               email: { type: string, format: email }
 *               password: { type: string }
 *     responses:
 *       201: { description: Created }
 */
router.post('/register',adminRegister)


router.use(authenticate, authorizeRoles('ADMIN'));

/**
* @openapi
* /api/admin/users:
*   get:
*     security: [{ bearerAuth: [] }]
*     summary: List all users
*     tags: [Admin]
*     responses:
*       200:
*         description: List of all users
*         content:
*           application/json:
*             schema:
*               type: object
*               properties:
*                 users:
*                   type: array
*                   items:
*                     type: object
*                     properties:
*                       id:
*                         type: string
*                       name:
*                         type: string
*                       email:
*                         type: string
*                       role:
*                         type: string
*                       profession:
*                         type: string
*                       createdAt:
*                         type: string
*                         format: date-time
*       401:
*         description: Unauthorized
*       403:
*         description: Forbidden
*/
router.get('/users', listUsers);

// router.get('/users', listUsers);

/**
 * @openapi
 * /api/admin/self:
 *   put:
 *     security:
 *       - bearerAuth: []
 *     summary: Update admin profile (name, email, password)
 *     tags: [Admin]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "Admin Name"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "admin@example.com"
 *               password:
 *                 type: string
 *                 format: password
 *                 example: "newStrongPassword123"
 *     responses:
 *       200:
 *         description: Profile updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 user:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                       example: 1
 *                     name:
 *                       type: string
 *                       example: "Admin Name"
 *                     email:
 *                       type: string
 *                       example: "admin@example.com"
 *                     role:
 *                       type: string
 *                       example: "ADMIN"
 *                     password:
 *                       type: string
 *                       example: "$2b$10$hashedPasswordHere"
 *       400:
 *         description: Validation errors
 */

router.put('/self', [body('name').notEmpty()], updateSelf);

/**
* @openapi
* /api/admin/tests:
*   post:
*     security:
*       - bearerAuth: []
*     summary: Create a new test
*     tags: [Admin]
*     requestBody:
*       required: true
*       content:
*         application/json:
*           schema:
*             type: object
*             properties:
*               title:
*                 type: string
*                 example: "Mathematics Final Exam"
*               description:
*                 type: string
*                 example: "Final exam for 12th grade mathematics"
*               fee:
*                 type: number
*                 example: 200
*               date:
*                 type: string
*                 format: date-time
*                 example: "2025-12-20T10:00:00.000Z"
*               
*               link:
*                 type: string
*                 example: "https://www.google.com"
*     responses:
*       201:
*         description: Test created successfully
*         content:
*           application/json:
*             schema:
*               type: object
*               properties:
*                 test:
*                   $ref: '#/components/schemas/Test'
*       400:
*         description: Validation errors
*/

router.post(
  '/tests',
  [body('title').notEmpty(), body('fee').isNumeric(), body('date').notEmpty(), body('link').notEmpty()  ],
  createTest
);

/**
* @openapi
* /api/admin/test/{id}:
*   put:
*     security:
*       - bearerAuth: []
*     summary: Update a test by ID
*     tags: [Admin]
*     parameters:
*       - name: id
*         in: path
*         required: true
*         schema:
*           type: string
*         description: ID of the test to update
*     requestBody:
*       required: true
*       content:
*         application/json:
*           schema:
*             type: object
*             properties:
*               title:
*                 type: string
*                 example: "Mathematics Final Exam Updated"
*               description:
*                 type: string
*                 example: "Updated description for the test"
*               fee:
*                 type: number
*                 example: 250
*               date:
*                 type: string
*                 format: date-time
*                 example: "2025-12-22T10:00:00.000Z"
*              
*               link:
*                 type: string
*                 format: uri
*                 example: "https://example.com/test-link"
*     responses:
*       200:
*         description: Test updated successfully
*         content:
*           application/json:
*             schema:
*               type: object
*               properties:
*                 test:
*                   $ref: '#/components/schemas/Test'
*       400:
*         description: Validation errors
*       404:
*         description: Test not found
*/

router.put('/test/:id', [body('title').optional(), body('fee').optional().isNumeric()], updateTest);
/**
 * @openapi
 * /api/admin/test/{id}:
 *   delete:
 *     security:
 *       - bearerAuth: []
 *     summary: Delete a test by ID
 *     tags: [Admin]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema: 
 *           type: string
 *         description: ID of the test to delete
 *     responses:
 *       200:
 *         description: Test deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Test deleted successfully"
 *       400:
 *         description: Validation error or invalid ID
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Invalid test ID"
 *       404:
 *         description: Test not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Test not found"
 */
router.delete('/test/:id', deleteTest);

/**
 * @openapi
 * /api/admin/payments:
 *   get:
 *     security: [{ bearerAuth: [] }]
 *     summary: List all payment proofs
 *     tags: [Admin]
 */
router.get('/payments', listPayments);
/**
 * @openapi
 * /api/admin/payments/{id}/approve:
 *   put:
 *     security:
 *       - bearerAuth: []
 *     summary: Approve a payment proof
 *     tags: [Admin]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the payment proof to approve
 *     responses:
 *       200:
 *         description: Payment approved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 proof:
 *                   $ref: '#/components/schemas/PaymentProof'
 *       400:
 *         description: Invalid ID
 */

router.put('/payments/:id/approve', approvePayment);

/**
* @openapi
* /api/admin/payments/{id}/reject:
*   put:
*     security:
*       - bearerAuth: []
*     summary: Reject a payment proof
*     tags: [Admin]
*     parameters:
*       - name: id
*         in: path
*         required: true
*         schema:
*           type: string
*         description: ID of the payment proof to reject
*     responses:
*       200:
*         description: Payment rejected successfully
*         content:
*           application/json:
*             schema:
*               type: object
*               properties:
*                 proof:
*                   $ref: '#/components/schemas/PaymentProof'
*       400:
*         description: Invalid ID
*/
router.put('/payments/:id/reject', rejectPayment);


/**
 * paths:
  /payments/{id}:
    delete:
      tags:
        - Payments
      summary: Delete a payment proof (Admin only)
      description: Delete a payment proof by ID. Only admins can perform this action.
      security:
        - bearerAuth: []
      parameters:
        - name: id
          in: path
          required: true
          description: The ID of the payment to delete
          schema:
            type: string
      responses:
        '200':
          description: Payment deleted successfully
          content:
            application/json:
              schema:
                type: object
                properties:
                  message:
                    type: string
                    example: Payment deleted successfully
        '404':
          description: Payment not found
          content:
            application/json:
              schema:
                type: object
                properties:
                  message:
                    type: string
                    example: Payment not found
        '401':
          description: Unauthorized
        '403':
          description: Forbidden - Only admins can delete
 */ 
router.delete('/payments/:id', deletePayment);
        
/**
 * @openapi
 * /api/admin/top10:
 *   get:
 *     security: [{ bearerAuth: [] }]
 *     summary: Get top 10 students for a test
 *     tags: [Admin]
 */
router.get('/top10', top10);

// Extract top students from uploaded PDF/image or file path
router.post('/extractTopstudents', uploadDocOrImage.single('file'), extractAndListTopStudents);

/**
 * @openapi
 * /api/admin/students:
 *   post:
 *     security:
 *       - bearerAuth: []
 *     summary: Add a top student
 *     tags: [Admin]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               testId:
 *                 type: string
 *                 example: "f47ac10b-58cc-4372-a567-0e02b2c3d479"
 *               userId:
 *                 type: string
 *                 example: "f47ac10b-58cc-4372-a567-0e02b2c3d479"
 *               score:
 *                 type: number
 *                 example: 95
 *               rank:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Top student created
 */

router.post(
  '/students',
  [body('testId').isUUID(), body('userId').isUUID(), body('score').isNumeric(), body('rank').isInt()],
  addTopStudent
);
/**
 * @openapi
 * /api/admin/students/{id}:
 *   put:
 *     security:
 *       - bearerAuth: []
 *     summary: Update top student information
 *     tags: [Admin]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the top student entry to update
 *         example: "f47ac10b-58cc-4372-a567-0e02b2c3d479"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               score:
 *                 type: number
 *                 description: Updated score of the student
 *                 example: 95.5
 *               rank:
 *                 type: integer
 *                 description: Updated rank of the student
 *                 example: 1
 *     responses:
 *       200:
 *         description: Top student updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 topStudent:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                       example: "f47ac10b-58cc-4372-a567-0e02b2c3d479"
 *                     testId:
 *                       type: string
 *                       example: "f47ac10b-58cc-4372-a567-0e02b2c3d479"
 *                     userId:
 *                       type: string
 *                       example: "f47ac10b-58cc-4372-a567-0e02b2c3d479"
 *                     score:
 *                       type: number
 *                       example: 95.5
 *                     rank:
 *                       type: integer
 *                       example: 1
 *       400:
 *         description: Validation errors or missing fields
 */
router.put(
  '/students/:id',
  [body('score').optional().isNumeric(), body('rank').optional().isInt()],
  updateTopStudent
);

/**
 * @openapi
 * /api/admin/students/{id}:
 *   delete:
 *     security:
 *       - bearerAuth: []
 *     summary: Delete a top student entry
 *     tags: [Admin]
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the top student entry to delete
 *         example: "f47ac10b-58cc-4372-a567-0e02b2c3d479"
 *     responses:
 *       200:
 *         description: Top student deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Deleted
 *       400:
 *         description: Validation error or invalid ID
 */
router.delete('/students/:id', deleteTopStudent);


/**
 * @openapi
 * /api/admin/reports:
 *   get:
 *     security: [{ bearerAuth: [] }]
 *     summary: Platform stats report
 *     tags: [Admin]
 */
router.get('/reports', reports);

export default router;

