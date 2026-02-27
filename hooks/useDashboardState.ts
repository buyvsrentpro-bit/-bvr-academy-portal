import { useState, useCallback } from 'react';

export const useDashboardState = () => {
    const [isAdmin, setIsAdmin] = useState(false);
    const [completedTiles, setCompletedTiles] = useState<string[]>([]);
    const [agentOutputs, setAgentOutputs] = useState<string[]>([]);

    const toggleAdmin = useCallback(() => {
        setIsAdmin(prev => !prev);
    }, []);

    const processAgentOutput = useCallback((output: string) => {
        setAgentOutputs(prev => [...prev, output]);
    }, []);

    const completeTile = useCallback(async (tileTitle: string, lessonId?: string, score?: number, metadata?: any) => {
        setCompletedTiles(prev => {
            if (prev.includes(tileTitle)) return prev;
            return [...prev, tileTitle];
        });

        if (lessonId) {
            try {
                // In a real app, we'd get userId from session
                const userId = '1a2f082d-72a2-b281-0081-8b9cad0e1f20'; // Placeholder or from context
                await fetch('/api/progress', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ userId, lessonId, completed: true, score, metadata })
                });
            } catch (err) {
                console.error("Failed to save progress:", err);
            }
        }
    }, []);

    const getTileStatus = useCallback((tileTitle: string, dependencies: string[] = []): 'locked' | 'unlocked' | 'completed' => {
        if (completedTiles.includes(tileTitle)) {
            return 'completed';
        }

        if (isAdmin) {
            return 'unlocked';
        }

        const areDependenciesMet = dependencies.every(dep => completedTiles.includes(dep));
        return areDependenciesMet ? 'unlocked' : 'locked';
    }, [completedTiles, isAdmin]);

    const adminUnlockAll = useCallback(() => {
        const allTiles = [
            'Budget Calculator', 'Credit Score Check', 'Down Payment Strategy', 'Mortgage Pre-Check',
            'Market Area Research', 'Loan Options Research', 'Rate Shopping', 'Agent Selection',
            'Property Search', 'Offer Strategy', 'Home Inspection', 'Appraisal Process',
            'Final Loan Approval', 'Closing Preparation', 'Final Walkthrough', 'Closing Day'
        ];
        setCompletedTiles(allTiles);
    }, []);

    return {
        isAdmin,
        toggleAdmin,
        completedTiles,
        agentOutputs,
        getTileStatus,
        completeTile,
        processAgentOutput,
        adminUnlockAll
    };
};
