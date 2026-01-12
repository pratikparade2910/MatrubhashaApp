import express from 'express';
import authRoutes from './authRoutes.js';
import userRoutes from './userRoutes.js';
import testRoutes from './testRoutes.js';
import paymentRoutes from './paymentRoutes.js';
import markRoutes from './markRoutes.js';
import adminRoutes from './adminRoutes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/tests', testRoutes);
router.use('/payments', paymentRoutes);
router.use('/marks', markRoutes);
router.use('/admin', adminRoutes);

export default router;

