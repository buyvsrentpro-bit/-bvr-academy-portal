import { prisma } from '../prisma';

/**
 * Fetches the latest HomeAudit for a given user.
 * @param userId - The ID of the student.
 */
export async function getLatestAudit(userId: string) {
    try {
        const audit = await prisma.homeAudit.findFirst({
            where: { userId },
            orderBy: { createdAt: 'desc' },
        });
        return audit;
    } catch (error) {
        console.error('Error fetching audit data:', error);
        return null;
    }
}
