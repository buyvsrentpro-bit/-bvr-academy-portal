import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
    // 1. Get or Create Module 02: Market Research
    const module02 = await prisma.module.upsert({
        where: { order: 2 },
        update: {},
        create: {
            title: 'Market Research',
            order: 2,
        },
    })

    const lessons = [
        {
            title: '2.1: Identificación de Áreas de Arbitraje',
            video_url: 'v2.1',
            content: 'Cómo detectar donde la renta sube y el precio se estanca.',
        },
        {
            title: '2.2: El Algoritmo de Selección de Barrio',
            video_url: 'v2.2',
            content: 'Factores institucionales vs. matemáticas de flujo de caja.',
        },
        {
            title: '2.3: Análisis de Micro-Tendencias',
            video_url: 'v2.3',
            content: 'Uso de datos históricos para predecir el Appreciation Alpha.',
        },
        {
            title: '2.4: El Semáforo de Compra',
            video_url: 'v2.4',
            content: 'Definición de zonas Verdes, Amarillas y Rojas.',
        },
    ]

    for (const lesson of lessons) {
        await prisma.lesson.create({
            data: {
                title: lesson.title,
                video_url: lesson.video_url,
                content: lesson.content,
                moduleId: module02.id,
            },
        })
    }

    console.log('Seed Node 02: Module 02 and 4 lessons created successfully.')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
