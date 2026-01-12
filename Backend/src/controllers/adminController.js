import bcrypt from 'bcrypt'
import prisma from '../config/db.js';
import { validationResult } from 'express-validator';
import { getPagination } from '../Utils/pagination.js';
import extractTextFromImage from '../Utils/tesserect.js'
import { testCreatedEmail } from '../EmailServices/testmail.js';
import { transporter } from '../Utils/mailConfig.js';
import { testUpdatedEmail } from '../EmailServices/updateTest.js';
import { approvalStatusEmail } from '../EmailServices/approvalMails.js';

export const listUsers = async (_req, res, next) => {
  try {
    const { page, limit, skip } = getPagination(_req)
    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where: { role: "USER" },
        skip,
        take: limit,
        select: { id: true, name: true, email: true, role: true, profession: true, createdAt: true },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.user.count({ where: { role: "USER" } }),
    ]);
    return res.json({
      success: true,
      data: users,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      message: "Users fetched successfully",
    });
  } catch (err) {
    console.log(err);
    return next(err);
  }
};

export const updateSelf = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { name, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10)
    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: { name, email, password: hashed },
      select: { id: true, name: true, email: true, role: true, password: true },
    });
    return res.json({ user: updated });
  } catch (err) {
    return next(err);
  }
};

export const createTest = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { title, description, fee, date, link } = req.body;
    const test = await prisma.test.create({
      data: { title, description, fee: Number(fee), date: new Date(date), createdBy: req.user.id, link },
    });

    // send mails about test
    const users = await prisma.user.findMany({
      where: { role: "USER" },
      select: { email: true, name: true },
    });


    for (const user of users) {
      await transporter.sendMail({
        to: user.email,
        subject: `New Test Available: ${test.title}`,
        html: testCreatedEmail({ name: user.name, test }),
      }).catch(console.error);
    }

    return res.status(201).json({ test });
  } catch (err) {
    console.log(err)
    return next(err);
  }
};

export const updateTest = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const id = String(req.params.id);
    const { title, description, fee, date, link } = req.body;
    const test = await prisma.test.update({
      where: { id },
      data: { title, description, fee: fee ? Number(fee) : undefined, date: date ? new Date(date) : undefined, link: link ? link : undefined },
    });

    //  Notify all students by mail 
    const users = await prisma.user.findMany({
      where: { role: "USER" },
      select: { email: true, name: true },
    })

    for (const user of users) {
      transporter.sendMail({
        to: user.email,
        subject: `Updated Test: ${test.title}`,
        html: testUpdatedEmail({ name: user.name, test }),
      }).catch(console.error)
    }


    return res.json({ test });
  } catch (err) {
    return next(err);
  }
};

export const deleteTest = async (req, res, next) => {
  try {
    const id = req.params.id

    const test = await prisma.test.findUnique({
      where: { id },
      select: { date: true }
    })

    if (!test) {
      return res.status(404).json({ message: "Test not found" })
    }

    const now = new Date()

    if (new Date(test.date) > now) {
      return res.status(400).json({
        message: "Cannot delete a future test"
      })
    }

    // continue…
    await prisma.$transaction([
      prisma.testApplication.deleteMany({
        where: { testId: id }
      }),
      prisma.paymentProof.deleteMany({
        where: { testId: id }
      }),
      prisma.markSheet.deleteMany({
        where: { testId: id }
      }),
      prisma.topStudent.deleteMany({
        where: { testId: id }
      }),
      prisma.test.delete({
        where: { id }
      })
    ])
    return res.json({ message: "Past test deleted successfully" })
  } catch (err) {
    next(err)
  }
}


export const listPayments = async (_req, res, next) => {
  try {
    const { page, skip, limit } = getPagination(_req);

    const [payments, total] = await Promise.all([
      prisma.paymentProof.findMany({
        skip,
        take: limit,
        include: {
          user: { select: { id: true, name: true, email: true } },
          test: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.paymentProof.count(),
    ]);
    return res.json({
      data: payments,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
      message: "Payments fetched successfully"
    });
  } catch (err) {
    return next(err);
  }
};

const updatePaymentStatus = async (id, status, adminId) => {
  const proof = await prisma.paymentProof.update({
    where: { id },
    data: { status, reviewedByAdmin: adminId },
    include: { test: true }
  });
  await prisma.testApplication.updateMany({
    where: { userId: proof.userId, testId: proof.testId },
    data: { paymentStatus: status },
  });
  return proof;
};

export const approvePayment = async (req, res, next) => {
  try {
    const id = req.params.id;

    const proof = await updatePaymentStatus(
      id,
      "APPROVED",
      req.user.id
    );

    const user = await prisma.user.findUnique({
      where: { id: proof.userId },
      select: { email: true, name: true },
    });

    if (user) {
      await transporter.sendMail({
        to: user.email,
        subject: "✅ Payment Approved",
        html: approvalStatusEmail({
          name: user.name,
          type: "PAYMENT",
          status: "APPROVED",
          testTitle: proof.test.title,
        }),
      });
    }

    return res.json({ success: true, proof });
  } catch (err) {
    return next(err);
  }
};

export const rejectPayment = async (req, res, next) => {
  try {
    const id = req.params.id;

    const proof = await updatePaymentStatus(
      id,
      "REJECTED",
      req.user.id
    );

    const user = await prisma.user.findUnique({
      where: { id: proof.userId },
      select: { email: true, name: true },
    });

    if (user) {
      await transporter.sendMail({
        to: user.email,
        subject: "❌ Payment Rejected",
        html: approvalStatusEmail({
          name: user.name,
          type: "PAYMENT",
          status: "REJECTED",
          testTitle: proof.test.title,
          reason: "Payment proof was unclear or invalid",
        }),
      });
    }

    return res.json({ success: true, proof });
  } catch (err) {
    return next(err);
  }
};


export const deletePayment = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Delete the payment proof safely
    const deleted = await prisma.paymentProof.deleteMany({
      where: { id },
    });

    if (deleted.count === 0) {
      return res.status(404).json({ message: "Payment not found" });
    }

    // Optionally update related testApplication payment status
    await prisma.testApplication.updateMany({
      where: { testId: id },
      data: { paymentStatus: 'PENDING' }, // reset or your default
    });

    return res.json({ message: "Payment deleted successfully" });
  } catch (err) {
    return next(err);
  }
};


// list top 10  students automatically based on extracted marks
export const extractAndListTopStudents = async (req, res, next) => {
  try {

    const { testId, imagePath } = req.body;
    if (!testId) return res.status(400).json({ message: 'testId is required' });
    const test = await prisma.test.findUnique({ where: { id: testId } });
    if (!test) return res.status(404).json({ message: 'Test not found' });

    // Support file upload (multer) via req.file or a provided imagePath
    const sourcePath = req.file ? `/uploads/${req.file.filename}` : imagePath;
    if (!sourcePath) return res.status(400).json({ message: 'file or imagePath is required' });

    const extracted = await extractTextFromImage(sourcePath);

    // Find all numeric scores in the text (0-100), allow patterns like "Score: 95", "95/100", or standalone numbers
    const scoreMatches = [];
    const lines = extracted.split('\n');
    for (const line of lines) {
      const m1 = line.match(/(?:Score|Marks?)[:\s]*([0-9]{1,3})(?:\/[0-9]{1,3})?/i);
      if (m1) scoreMatches.push(Number(m1[1]));
      else {
        const m2 = line.match(/([0-9]{1,3})\s*\/\s*[0-9]{1,3}/);
        if (m2) scoreMatches.push(Number(m2[1]));
        else {
          const m3 = line.match(/\b([0-9]{1,3})\b/);
          if (m3) scoreMatches.push(Number(m3[1]));
        }
      }
    }

    // Filter valid scores and sort desc
    const scores = scoreMatches.filter(n => !Number.isNaN(n) && n >= 0 && n <= 100);
    scores.sort((a, b) => b - a);
    console.log(scores)
    const top10 = scores.slice(0, 10).map((s) => ({ score: s }));

    return res.json({ top: top10, message: 'Top students extracted successfully' });





  } catch (err) {
    console.log(err)
    return next(err)
  }
}


export const top10 = async (req, res, next) => {
  try {
    const testId = (req.query.testId);
    const where = testId ? { testId } : {};
    const top = await prisma.topStudent.findMany({
        where: testId ? { testId } : undefined,
      orderBy: { score: "desc" },
      take: 10,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        test: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    })

    return res.json({ top });
  } catch (err) {
    return next(err);
  }
};

export const addTopStudent = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const { testId, userId, score, rank } = req.body;
    const entry = await prisma.topStudent.create({
      data: { testId: (testId), userId: (userId), score: Number(score), rank: Number(rank) },
    });
    return res.status(201).json({ topStudent: entry });
  } catch (err) {
    return next(err);
  }
};

export const updateTopStudent = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { score, rank } = req.body;

    // Check if record exists
    const existing = await prisma.topStudent.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ message: "Top student not found" });
    }

    const entry = await prisma.topStudent.update({
      where: { id },
      data: {
        score: score !== undefined ? Number(score) : undefined,
        rank: rank !== undefined ? Number(rank) : undefined,
      },
    });

    return res.json({ topStudent: entry });
  } catch (err) {
    return next(err);
  }
};


export const deleteTopStudent = async (req, res, next) => {
  try {
    const { id } = req.params; // get id from URL
    await prisma.topStudent.delete({ where: { id } });
    return res.json({ message: 'Deleted' });
  } catch (err) {
    return next(err);
  }
};


export const reports = async (_req, res, next) => {
  try {
    const [users, tests, applications, payments, marks, pendingPayments, approvedPayments] = await Promise.all([
      prisma.user.count(),
      prisma.test.count(),
      prisma.testApplication.count(),
      prisma.paymentProof.count(),
      prisma.markSheet.count(),
      prisma.paymentProof.count({ where: { status: 'PENDING' } }),
      prisma.paymentProof.count({ where: { status: 'APPROVED' } }),
    ]);

    return res.json({
      stats: {
        users,
        tests,
        applications,
        payments,
        marks,
        pendingPayments,
        approvedPayments,
      },
    });
  } catch (err) {
    return next(err);
  }
};

