import { PrismaClient } from '@prisma/client';

// Single Prisma client instance across app
const prisma = new PrismaClient();

export default prisma;

