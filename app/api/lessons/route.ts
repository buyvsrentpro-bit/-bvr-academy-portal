import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const moduleId = searchParams.get('moduleId');

    if (!moduleId) {
        return NextResponse.json({ message: 'Esperando señal de módulo', data: [] }, { status: 200 });
    }

    try {
        const lessons = await prisma.lesson.findMany({
            where: { moduleId },
            orderBy: { title: 'asc' }, // Sequence based on title "1.1", "1.2"
        });

        return NextResponse.json(lessons);
    } catch (error) {
        console.error('Error in lessons API:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
