import { validationResult } from 'express-validator';
import prisma from '../config/db.js';

export const getProfile = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { id: true, name: true, email: true, role: true, profession: true, isVerified: true, createdAt: true },
    });
    return res.json({ user });
  } catch (err) {
    return next(err);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { name, profession ,email} = req.body;
    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: { name, profession,email },
      select: { id: true, name: true, email: true, role: true, profession: true },
    });
    return res.json({ user: updated });
  } catch (err) {
    return next(err);
  }
};

