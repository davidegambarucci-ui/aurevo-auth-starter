import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient();

async function main() {
  const pass1 = await bcrypt.hash('demo123', 10);
  const pass2 = await bcrypt.hash('aurevo123', 10);

  await prisma.user.upsert({
    where: { email: 'demo@aurevo.app' },
    update: {},
    create: { email: 'demo@aurevo.app', password: pass1, role: 'CLIENTE', phone: '+41000000001' }
  });

  await prisma.user.upsert({
    where: { email: 'consulente@aurevo.app' },
    update: {},
    create: { email: 'consulente@aurevo.app', password: pass2, role: 'CONSULENTE', phone: '+41000000002' }
  });

  console.log('Seeded users.');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
