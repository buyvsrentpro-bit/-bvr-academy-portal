import { prisma } from '../prisma';

/**
 * Fetches all lessons for a specific module, ordered by their sequence.
 * @param moduleId - The UUID of the module.
 */
export async function getLessonsByModule(moduleId: string) {
    try {
        const lessons = await prisma.lesson.findMany({
            where: { moduleId },
            orderBy: {
                title: 'asc', // Assuming title starts with "1.1", "1.2" etc.
            },
            include: {
                progress: true,
            }
        });

        return lessons.map(lesson => ({
            id: lesson.id,
            title: lesson.title,
            video_url: lesson.video_url,
            content: lesson.content,
            isCompleted: lesson.progress.some(p => p.completed),
            isLocked: false, // Logic will be handled in the component for sequentiality
        }));
    } catch (error) {
        console.error('Error fetching lessons:', error);
        return [];
    }
}
