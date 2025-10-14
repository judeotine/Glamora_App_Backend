import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const hashedPassword = await bcrypt.hash('password123', 10);

  const user1 = await prisma.user.upsert({
    where: { email: 'test@glamora.com' },
    update: {},
    create: {
      email: 'test@glamora.com',
      name: 'Test User',
      password: hashedPassword,
      role: 'USER',
      isVerified: true,
    },
  });

  const designer1 = await prisma.user.upsert({
    where: { email: 'anya@glamora.com' },
    update: {},
    create: {
      email: 'anya@glamora.com',
      name: 'Jewelry by Anya',
      password: hashedPassword,
      role: 'DESIGNER',
      isVerified: true,
      bio: 'Award-winning jewelry designer specializing in modern pieces',
    },
  });

  const products = await Promise.all([
    prisma.product.create({
      data: {
        name: 'Celestial Diamond Necklace',
        description:
          'Exquisite 18K white gold necklace featuring brilliant-cut diamonds',
        price: 2499,
        material: '18K White Gold',
        gemstone: 'Diamond (0.5ct)',
        imageUrls: [
          'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800',
        ],
        category: 'Necklaces',
        isAvailable: true,
        stock: 5,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Pearl Elegance Bracelet',
        description: 'Classic pearl bracelet with sterling silver clasp',
        price: 799,
        material: 'Sterling Silver',
        gemstone: 'Freshwater Pearls',
        imageUrls: [
          'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800',
        ],
        category: 'Bracelets',
        isAvailable: true,
        stock: 12,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Sapphire Stud Earrings',
        description: 'Brilliant blue sapphires set in 14K yellow gold',
        price: 1299,
        material: '14K Yellow Gold',
        gemstone: 'Blue Sapphire',
        imageUrls: [
          'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?w=800',
        ],
        category: 'Earrings',
        isAvailable: true,
        stock: 8,
      },
    }),
  ]);

  const design1 = await prisma.design.create({
    data: {
      userId: user1.id,
      type: 'NECKLACE',
      style: 'Modern',
      description: 'Minimalist geometric pendant',
      imageUrl:
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800',
      prompt: 'Modern minimalist necklace with geometric shapes',
      isPublic: true,
    },
  });

  const notification1 = await prisma.notification.create({
    data: {
      userId: user1.id,
      type: 'SYSTEM',
      title: 'Welcome to Glamora!',
      message: 'Start creating your dream jewelry with AI',
      read: false,
    },
  });

  console.log('Database seeded successfully!');
  console.log({
    users: [user1.email, designer1.email],
    products: products.length,
    designs: 1,
    notifications: 1,
  });
}

main()
  .catch(e => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

