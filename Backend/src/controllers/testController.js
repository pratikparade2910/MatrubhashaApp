import { validationResult } from 'express-validator';
import prisma from '../config/db.js';
import { getPagination } from '../Utils/pagination.js';



export const listTests = async (req, res, next) => {
  try {
    const { page, limit, skip } = getPagination(req)

    const [tests, total] = await Promise.all([
      prisma.test.findMany({
        skip,
        take: limit,
        include: {
          admin: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
        },
        orderBy: { date: "asc" },
      }),
      prisma.test.count(),
    ])

    return res.json({
      data: tests,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      message: "Tests fetched successfully",
    })
  } catch (err) {
    next(err)
  }
}


export const applyForTest = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { testId } = req.body;
    const testExists = await prisma.test.findUnique({ where: { id: testId } });
    if (!testExists) return res.status(404).json({ message: 'Test not found' });
    const existing = await prisma.testApplication.findUnique({
      where: { userId_testId: { userId: req.user.id, testId } },
    });
    if (existing) return res.status(400).json({ message: 'Already applied for this test' });

    const application = await prisma.testApplication.create({
      data: { userId: req.user.id, testId },
    });
    return res.status(201).json({ application });
  } catch (err) {
    return next(err);
  }
};

export const myTests = async (req, res, next) => {
  try {
    const applications = await prisma.testApplication.findMany({
      where: { userId: req.user.id },
      include: { test: true },
      orderBy: { appliedAt: 'desc' },
    });
    return res.json({ applications });
  } catch (err) {
    return next(err);
  }
};

export const getTestById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const test = await prisma.test.findUnique({
      where: { id },
      include: { admin: { select: { id: true, name: true, email: true } } },
    });
    if (!test) return res.status(404).json({ message: 'Test not found' });
    return res.json({ test });
  } catch (err) {
    return next(err);
  }
};

