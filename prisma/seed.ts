import { PrismaClient, Role } from '../src/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';
dotenv.config();

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🌱 Starting seeding...');

  // 1. Create Campus
  const campus = await prisma.campus.upsert({
    where: { emailDomain: 'carsu.edu.ph' },
    update: {},
    create: { name: 'CSU Main Campus', emailDomain: 'carsu.edu.ph' },
  });

  // 2. Create Categories
  const catBooks = await prisma.category.upsert({
    where: { name: 'Books' },
    update: {},
    create: { name: 'Books' },
  });
  const catFood = await prisma.category.upsert({
    where: { name: 'Food & Snacks' },
    update: {},
    create: { name: 'Food & Snacks' },
  });

  // 3. Create Admin User (Auto-Verified)
  const adminPassword = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@carsu.edu.ph' },
    update: { isVerified: true },
    create: {
      email: 'admin@carsu.edu.ph',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      studentNumber: 'ADMIN-001',
      role: Role.ADMIN,
      campusId: campus.id,
      isVerified: true, // <-- ADDED
    },
  });

  // 4. Create a Demo Seller & Store (Auto-Verified)
  const sellerPassword = await bcrypt.hash('seller123', 10);
  const seller = await prisma.user.upsert({
    where: { email: 'seller@carsu.edu.ph' },
    update: { isVerified: true },
    create: {
      email: 'seller@carsu.edu.ph',
      password: sellerPassword,
      firstName: 'Juan',
      lastName: 'Dela Cruz',
      studentNumber: 'SELLER-001',
      role: Role.SELLER,
      campusId: campus.id,
      isVerified: true, 
    },
  });

  const store = await prisma.store.upsert({
    where: { ownerId: seller.id },
    update: {},
    create: {
      name: 'Juan\'s Campus Store',
      ownerId: seller.id,
      campusId: campus.id,
    },
  });

  // 5. Create a Demo Product
  await prisma.product.create({
    data: {
      name: 'Math Notebook',
      description: 'Brand new notebook for math classes.',
      price: 50.00,
      stock: 20,
      storeId: store.id,
      categoryId: catBooks.id,
    },
  });

  console.log('✅ Seeding finished.');
  console.log('Admin: admin@carsu.edu.ph / admin123');
  console.log('Seller: seller@carsu.edu.ph / seller123');
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });