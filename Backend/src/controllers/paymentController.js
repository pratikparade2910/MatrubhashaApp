import { validationResult } from 'express-validator';
import prisma from '../config/db.js';
import { transporter } from '../Utils/mailConfig.js';
import { adminActionRequiredEmail } from '../EmailServices/notifyAdmin.js';

export const uploadProof = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    if (!req.file) return res.status(400).json({ message: 'Screenshot file is required' });

    const { testId } = req.body;
    const testExists = await prisma.test.findUnique({ where: { id: testId } });
    if (!testExists) return res.status(404).json({ message: 'Test not found' });
    const application = await prisma.testApplication.findUnique({
      where: { userId_testId: { userId: req.user.id, testId } },
    });
    if (!application) return res.status(400).json({ message: 'Apply for test before uploading payment' });

    const proof = await prisma.paymentProof.create({
      data: {
        userId: req.user.id,
        testId,
        screenshotUrl: `/uploads/${req.file.filename}`,
      },
    }); 
    // ensure application marked pending
    await prisma.testApplication.update({
      where: { id: application.id },
      data: { paymentStatus: 'PENDING' },
    });

    const admins = await prisma.user.findMany({
  where: { role: 'ADMIN' },
  select: { email: true, name: true },
})

for (const admin of admins) {
  transporter.sendMail({
    to: admin.email,
    subject: 'New Payment Proof Submitted',
    html: adminActionRequiredEmail({
      adminName: admin.name,
      type: 'Payment Proof',
      user: req.user,
      test: testExists,
    }),
  }).catch(console.error)
}
    return res.status(201).json({ proof });
  } catch (err) {
    return next(err);
  }
};

export const myPayments = async (req, res, next) => {
  try {
    const payments = await prisma.paymentProof.findMany({
      where: { userId: req.user.id },
      include: { test: true },
      orderBy: { createdAt: 'desc' },
    });
    return res.json({ payments });
  } catch (err) {
    return next(err);
  }
};

