const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function check() {
  try {
    const tableInfo = await prisma.$queryRaw`PRAGMA table_info(DutyStatus)`;
    console.log(JSON.stringify(tableInfo, (key, value) => typeof value === 'bigint' ? value.toString() : value, 2));
  } catch (e) {
    console.error(e);
  } finally {
    await prisma.$disconnect();
  }
}

check();
