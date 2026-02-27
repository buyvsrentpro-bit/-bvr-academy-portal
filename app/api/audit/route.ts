import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

export async function GET() {
    try {
        // Fetching the user we created in the seed
        const user = await prisma.user.findFirst({
            where: { email: 'alexis@wealth.academy' }
        });

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const audit = await prisma.homeAudit.findFirst({
            where: { userId: user.id },
            orderBy: { createdAt: 'desc' },
        });

        if (!audit) {
            return NextResponse.json({ error: 'No audits found' }, { status: 404 });
        }

        return NextResponse.json(audit);
    } catch (error) {
        console.error('Error fetching audit data:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
