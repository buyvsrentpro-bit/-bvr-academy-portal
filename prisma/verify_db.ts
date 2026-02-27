
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const modules = await prisma.module.findMany({
        include: { lessons: true }
    });

    console.log(`Found ${modules.length} modules.`);
    modules.forEach(m => {
        console.log(`Module: ${m.title} (${m.id}) - Lessons: ${m.lessons.length}`);
        m.lessons.forEach(l => console.log(`  - ${l.title}`));
    });
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
