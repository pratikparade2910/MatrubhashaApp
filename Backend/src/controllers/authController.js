import bcrypt from 'bcrypt';
import { validationResult } from 'express-validator';
import { transporter } from '../Utils/mailConfig.js';
import { signToken, verifyToken} from '../config/jwt.js'
import prisma from '../config/db.js';

// initial route to register admin
export const adminRegister=async(req,res,next)=>{
  try{
    const {name,email,password}=req.body
    const existing=await prisma.user.findUnique({where:{email}})
    if(existing) return res.status(400).json({message:"Email already registered"})
    const hashed=await bcrypt.hash(password,10)
    const user=await prisma.user.create({data:{name,email,password:hashed,role:"ADMIN",profession:"TEACHER"}})
    return res.status(201).json({user,message:"Admin registered successfully"}) 
   
  } catch (err) {
    return next(err);
  }
};

export const register = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { name, email, password, profession } = req.body;
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already registered' });
    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, password: hashed, role: 'USER', profession },
      select: { id: true, name: true, email: true, role: true, profession: true },
    });
    return res.status(201).json({ user });
  } catch (err) {
    return next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });

    const token = signToken({ id: user.id, role: user.role });
    return res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role, profession: user.profession },
    });
  } catch (err) {
    return next(err);
  }
};

export const forgotPassword = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { email } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const resetToken = signToken({ id: user.id, type: 'reset' }, '1h'); // token valid for 1 hour
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
    const resetUrl = `${frontendUrl}/auth/reset?token=${resetToken}`;

    await transporter.sendMail({
      from: `"Support" <${process.env.EMAIL_USER}>`,
      to: user.email,
      subject: 'Password Reset Request',
      html: `
        <p>Hello ${user.fullName || user.email},</p>
        <p>You requested a password reset. Click the link below to reset your password:</p>
        <a href="${resetUrl}">${resetUrl}</a>
        <p>This link will expire in 1 hour.</p>
        <p>If you did not request this, please ignore this email.</p>
      `,
    });

    return res.json({ message: 'Password reset email sent' });
  } catch (err) {
    return next(err);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    const { token, newPassword } = req.body;
    let payload;
    try {
      payload = verifyToken(token);
    } catch {
      return res.status(400).json({ message: 'Invalid or expired token' });
    }

    if (!payload?.id || payload.type !== 'reset')
      return res.status(400).json({ message: 'Invalid token' });

    const hashed = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
      where: { id: payload.id },
      data: { password: hashed },
    });

    return res.json({ message: 'Password updated successfully' });
  } catch (err) {
    return next(err);
  }
};

export const me = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { id: true, name: true, email: true, role: true, profession: true, createdAt: true },
    });
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.json({ user });
  } catch (err) {
    return next(err);
  }
};