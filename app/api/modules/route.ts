import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

export async function GET() {
    try {
        const modules = await prisma.module.findMany({
            include: {
                lessons: {
                    orderBy: { title: 'asc' }
                }
            },
            orderBy: { order: 'asc' }
        });

        // Map to the format expected by the UI
        const formattedModules = modules.map(m => ({
            id: m.id, // Using the real UUID from DB
            title: m.title,
            description: 'Asset allocation and the opportunity cost framework.', // Or add description to DB
            lessons: m.lessons.map(l => ({
                id: l.id,
                title: l.title,
                video_url: l.video_url,
                pdf_url: l.pdf_url,
                isCompleted: false, // Progress would be fetched separately
                isLocked: false // Admin mode override or progress-based logic
            }))
        }));

        return NextResponse.json(formattedModules);
    } catch (error) {
        console.error('Error fetching modules:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
