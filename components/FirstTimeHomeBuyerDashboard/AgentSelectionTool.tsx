import React, { useState } from 'react';
import { UserCheck, MessageSquare, Map, Star, Shield } from 'lucide-react';

interface Props {
    onCalculate: (result: string) => void;
    onComplete?: () => void;
}

const AgentSelectionTool: React.FC<Props> = ({ onCalculate, onComplete }) => {
    const [agentName, setAgentName] = useState('');
    const [scores, setScores] = useState({
        experience: 0,
        localKnowledge: 0,
        responsiveness: 0,
        negotiation: 0
    });
    const [isLogged, setIsLogged] = useState(false);
    const [evaluations, setEvaluations] = useState<Array<{ name: string, score: number, verdict: string, date: string }>>([]);

    const handleScore = (category: keyof typeof scores, value: number) => {
        setScores(prev => ({ ...prev, [category]: value }));
    };

    const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
    const maxScore = 20;
    const percentage = Math.round((totalScore / maxScore) * 100);

    const handleConfirm = () => {
        let verdict = "Keep Looking";
        if (percentage > 85) verdict = "Highly Recommended";
        else if (percentage > 70) verdict = "Strong Candidate";
        else if (percentage > 50) verdict = "Potential Backup";

        const newEval = {
            name: agentName || 'Candidate',
            score: percentage,
            verdict,
            date: new Date().toLocaleDateString()
        };

        setEvaluations([...evaluations, newEval]);
        onCalculate(`Agent Selection: Evaluated ${newEval.name} - Score: ${percentage}% (${verdict})`);
        setIsLogged(true);
        setTimeout(() => setIsLogged(false), 3000);
        setAgentName('');
        setScores({ experience: 0, localKnowledge: 0, responsiveness: 0, negotiation: 0 });
        onComplete?.();
    };

    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-lg font-bold text-white mb-2">Agent Vetter</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                    <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                        <h4 className="flex items-center gap-2 text-blue-400 font-bold mb-4">
                            <MessageSquare className="w-5 h-5" /> Interview Questions
                        </h4>
                        <ul className="space-y-3 text-sm text-slate-300 list-disc pl-4">
                            <li>"How many first-time buyers have you helped here?"</li>
                            <li>"How do you help win multiple-offer wars?"</li>
                            <li>"Inspector/Lender recommendations?"</li>
                            <li>"Weekend availability?"</li>
                        </ul>
                    </div>
                    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                        <div className="mb-6">
                            <label className="text-xs font-semibold text-slate-500 uppercase">Agent Name</label>
                            <input type="text" value={agentName} onChange={(e) => setAgentName(e.target.value)} className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2 text-white mt-1 focus:border-blue-500 outline-none" />
                        </div>
                        <div className="space-y-4 mb-6">
                            <ScoreRow label="Experience" value={scores.experience} onChange={(v) => handleScore('experience', v)} icon={<Shield className="w-4 h-4" />} />
                            <ScoreRow label="Knowledge" value={scores.localKnowledge} onChange={(v) => handleScore('localKnowledge', v)} icon={<Map className="w-4 h-4" />} />
                            <ScoreRow label="Speed" value={scores.responsiveness} onChange={(v) => handleScore('responsiveness', v)} icon={<MessageSquare className="w-4 h-4" />} />
                            <ScoreRow label="Strategy" value={scores.negotiation} onChange={(v) => handleScore('negotiation', v)} icon={<UserCheck className="w-4 h-4" />} />
                        </div>
                        <button onClick={handleConfirm} disabled={!agentName || totalScore === 0} className={`w-full py-3 font-bold rounded-xl transition-all ${isLogged ? 'bg-emerald-600 text-white' : 'bg-blue-600 hover:bg-blue-500 text-white'}`}>
                            {isLogged ? "Saved" : "Log Evaluation"}
                        </button>
                    </div>
                </div>
                {evaluations.length > 0 && (
                    <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-slate-900 text-slate-400 uppercase text-xs text-center">
                                <tr><th className="px-6 py-3">Agent</th><th className="px-6 py-3">Score</th><th className="px-6 py-3">Verdict</th></tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700 text-center">
                                {evaluations.map((ev, i) => (
                                    <tr key={i}><td className="px-6 py-4 text-white">{ev.name}</td><td className={`px-6 py-4 font-bold ${ev.score > 80 ? 'text-emerald-400' : 'text-yellow-400'}`}>{ev.score}%</td><td className="px-6 py-4 text-slate-300">{ev.verdict}</td></tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

const ScoreRow = ({ label, value, onChange, icon }: { label: string, value: number, onChange: (v: number) => void, icon: React.ReactNode }) => (
    <div>
        <div className="flex items-center gap-2 mb-2 text-sm text-slate-300">
            {icon}<span>{label}</span>
        </div>
        <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <button key={star} onClick={() => onChange(star)} className={`p-1 rounded transition-all ${value >= star ? 'text-yellow-400 scale-110' : 'text-slate-600'}`}>
                    <Star className={`w-5 h-5 ${value >= star ? 'fill-current' : ''}`} />
                </button>
            ))}
        </div>
    </div>
);

export default AgentSelectionTool;
