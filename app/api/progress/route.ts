import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

export async function POST(request: Request) {
    try {
        const { userId, lessonId, completed, score, metadata } = await request.json();

        if (!userId || !lessonId) {
            return NextResponse.json({ error: 'Missing userId or lessonId' }, { status: 400 });
        }

        const progress = await prisma.userProgress.upsert({
            where: {
                userId_lessonId: {
                    userId,
                    lessonId,
                },
            },
            update: {
                completed,
                score,
                metadata,
            },
            create: {
                userId,
                lessonId,
                completed,
                score,
                metadata,
            },
        });

        return NextResponse.json(progress);
    } catch (error) {
        console.error('Error in progress API:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
