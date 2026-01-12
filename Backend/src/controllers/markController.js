import { validationResult } from 'express-validator';
import prisma from '../config/db.js';
import { getPagination } from '../Utils/pagination.js';
import Tesseract from 'tesseract.js';
import extractTextFromImage from '../Utils/tesserect.js';
import { extractMarksAi } from '../Utils/routes.js';
import { transporter } from '../Utils/mailConfig.js';
import { adminActionRequiredEmail } from '../EmailServices/notifyAdmin.js';
import { approvalStatusEmail } from '../EmailServices/approvalMails.js';

// export const uploadMarkSheet = async (req, res, next) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ message: "Mark sheet file is required" });
//     }

//     const { testId, score } = req.body

// const numericScore =
//   score === undefined || score === null || score === ""
//     ? null
//     : Number(score)

// if (numericScore !== null && Number.isNaN(numericScore)) {
//   return res.status(400).json({ message: "Invalid score value" })
// }

//     // ensure test exists
//     const testExists = await prisma.test.findUnique({ where: { id: testId } });
//     if (!testExists) return res.status(404).json({ message: 'Test not found' });

//     const mark = await prisma.markSheet.create({
//       data: {
//         userId: req.user.id,
//         testId,
//         score: numericScore,
//         fileUrl: `/uploads/${req.file.filename}`,
//       },
//     });

    // //  OCR STEP (support images and PDFs)
    // let extractedText = null;
    // if (req.file && (req.file.mimetype.startsWith('image/') || req.file.mimetype === 'application/pdf')) {
    //   const imageurl=process.env.BASE_URL+`/uploads/${req.file.filename}`;
    //   extractedText = await extractMarksAi(imageurl);
    // }

    // // Optional: store extracted text
    // if (extractedText) {
    //   await prisma.markSheet.update({
    //     where: { id: mark.id },
    //     data: {
    //       extractedText, // add this field in Prisma
    //     },
    //   });
    // }

    // Try to parse a numeric score from the extracted text and update TopStudent
    // try {
    //   if (extractedText) {
    //     // Look for common patterns: "Score: 95", "Marks: 85/100", "95/100", standalone number like "95"
    //     const scoreMatch = (
    //       extractedText.match(/(?:Score|Marks?)[:\s]*([0-9]{1,3})(?:\/[0-9]{1,3})?/i) ||
    //       extractedText.match(/([0-9]{1,3})\s*\/\s*[0-9]{1,3}/) ||
    //       extractedText.match(/\b([0-9]{1,3})\b/)
    //     );
    //     if (scoreMatch) {
    //       const score = Number(scoreMatch[1]);
    //       if (!Number.isNaN(score)) {
    //         // save parsed score to the marksheet record
    //         await prisma.markSheet.update({ where: { id: mark.id }, data: { score: Number(score) } });
    //         // upsert topStudent record for this user and test (create or update score)
    //         const existing = await prisma.topStudent.findFirst({ where: { testId, userId: req.user.id } });
    //         if (existing) {
    //           await prisma.topStudent.update({ where: { id: existing.id }, data: { score: Number(score) } });
    //         } else {
    //           // create with temporary rank; will recompute ranks below
    //           await prisma.topStudent.create({ data: { testId, userId: req.user.id, score: Number(score), rank: 9999 } });
    //         }

    //         // Recompute ranks for this test based on score desc
    //         const all = await prisma.topStudent.findMany({ where: { testId }, orderBy: { score: 'desc' } });
    //         const updates = all.map((entry, index) => ({ where: { id: entry.id }, data: { rank: index + 1 } }));
    //         // apply updates in a transaction
    //         if (updates.length > 0) {
    //           const tx = updates.map(u => prisma.topStudent.update(u));
    //           await prisma.$transaction(tx);
    //         }
    //       }
    //     }
    //   }
    // } catch (e) {
    //   // Non-fatal: log and continue
    //   console.error('Error parsing score or updating top students:', e);
    // }
//  console.log(extractedText);

//     return res.status(201).json({
//       success: true,
//       mark,
//       score: mark.score,
//       // extractedText,
//     });
   

//   } catch (err) {
//     return next(err);
//   }
// };


export const uploadMarkSheet = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Marksheet is required" })
    }

    const { testId, score } = req.body

    if (!score) {
      return res.status(400).json({ message: "Score is required" })
    }

    const testExists = await prisma.test.findUnique({ where: { id: testId } })
    if (!testExists) return res.status(404).json({ message: "Test not found" })

    const application = await prisma.testApplication.findUnique({
      where: { userId_testId: { userId: req.user.id, testId } },
    })
    if (!application) {
      return res.status(400).json({ message: "Apply for test before uploading marks" })
    }

    const mark = await prisma.markSheet.create({
      data: {
        userId: req.user.id,
        testId,
        score: Number(score),
        fileUrl: `/uploads/${req.file.filename}`,
        status: "PENDING",
      },
    })


    const admins = await prisma.user.findMany({
  where: { role: 'ADMIN' },
  select: { email: true, name: true },
})

for (const admin of admins) {
  transporter.sendMail({
    to: admin.email,
    subject: 'New Marksheet Submitted',
    html: adminActionRequiredEmail({
      adminName: admin.name,
      type: 'Marksheet',
      user: req.user,
      test: testExists,
    }),
  }).catch(console.error)
}

    return res.status(201).json({ mark })
  } catch (err) {
    next(err)
  }
}

export const getMarkSheet = async (req, res, next) => {
  try {
    const id = req.params.id;
    const mark = await prisma.markSheet.findUnique({
      where: { id },
      include: { test: true, user: { select: { id: true, name: true, email: true } } },
    });
    if (!mark) return res.status(404).json({ message: 'Mark sheet not found' });
    if (req.user.role !== 'ADMIN' && mark.userId !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    return res.json({ mark });
  } catch (err) {
    return next(err);
  }
};

export const updateMarkSheet = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const id = req.params.id;
    const { score, verifiedByAdmin } = req.body;
    const updated = await prisma.markSheet.update({
      where: { id },
      data: {
        score: score !== undefined ? Number(score) : undefined,
        verifiedByAdmin: verifiedByAdmin ? verifiedByAdmin : req.user.id,
      },
    });
    return res.json({ mark: updated });
  } catch (err) {
    return next(err);
  }
};

// // to update marksheet status and sync the appplication 
const updateMarkStatus = async (id, status, adminId) => {
  const mark = await prisma.markSheet.update({
    where: { id },
    data: {
      status,
      verifiedByAdmin: adminId,
    
    },
    include: {
      user: { select: { id: true, name: true, email: true } },
      test: { select: { id: true, title: true } },
    },
  });

  return mark;
};

export const verifyMarks = async (req, res, next) => {
  try {
    const { id } = req.params;
    const mark = await updateMarkStatus(id, 'VERIFIED', req.user.id);

    //  Guard: must have score to rank
    if (mark.score === null || mark.score === undefined) {
      return res.status(400).json({
        message: "Cannot verify marks without score",
      });
    }

    /* -----------------------------
        UPSERT INTO TOP STUDENTS
    --------------------------------*/
    const existing = await prisma.topStudent.findFirst({
      where: {
        userId: mark.userId,
        testId: mark.testId,
      },
    });

    if (existing) {
      await prisma.topStudent.update({
        where: { id: existing.id },
        data: { score: mark.score },
      });
    } else {
      await prisma.topStudent.create({
        data: {
          userId: mark.userId,
          testId: mark.testId,
          score: mark.score,
          rank: 9999, // temporary rank
        },
      });
    }


    // Send email to user - don't block on this
    if (mark.user?.email && mark.test?.title) {
      transporter.sendMail({
        to: mark.user.email,
        subject: "Marks Verified",
        html: approvalStatusEmail({
          name: mark.user.name,
          type: "MARKS",
          status: "APPROVED",
          testTitle: mark.test.title,
          score: mark.score,
        }),
      }).then(() => {
        console.log("✅ Marks approval email sent to", mark.user.email);
      }).catch((err) => {
        console.error("❌ Mail error:", err.message);
      });
    }

    return res.json({ mark });
  } catch (err) {
    return next(err);
  }
};

export const rejectMarks = async (req, res, next) => {
  try {
    const { id } = req.params;
    const mark = await updateMarkStatus(id, 'REJECTED', req.user.id);

    // Send email to user - don't block on this
    if (mark.user?.email && mark.test?.title) {
      transporter.sendMail({
        to: mark.user.email,
        subject: "Marks Rejected",
        html: approvalStatusEmail({
          name: mark.user.name,
          type: "MARKS",
          status: "REJECTED",
          testTitle: mark.test.title,
          score: mark.score,
          reason: "Please upload valid marks"
        }),
      }).then(() => {
        console.log("✅ Marks rejection email sent to", mark.user.email);
      }).catch((err) => {
        console.error("❌ Mail error:", err.message);
      });
    }

    return res.json({ mark });
  } catch (err) {
    return next(err);
  }
};


export const listMarkSheets = async (_req, res, next) => {
  try {
    const { page, limit, skip } = getPagination(_req);
    const [marks, total] = await Promise.all([
      prisma.markSheet.findMany({
        skip,
        take: limit,
          orderBy: { uploadedAt: 'desc' },
        include: {
          test: true,
          user: { select: { id: true, name: true, email: true } },
        },
      }),
      prisma.markSheet.count(),
    ]);
    return res.json({
      success:true,
      data: marks,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    
      message:"Mark sheets fetched successfully"
    });
  } catch (err) {
    return next(err);
  }
};
    
export const deleteMark = async (req, res, next) => {
  try {
    const { id } = req.params;

    const deleted = await prisma.markSheet.delete({
      where: { id },
    });

    if (!deleted) {
      return res.status(404).json({ message: "Mark sheet not found" });
    }

    return res.json({ message: "Mark deleted successfully" });
  } catch (err) {
    return next(err);
  }
};



