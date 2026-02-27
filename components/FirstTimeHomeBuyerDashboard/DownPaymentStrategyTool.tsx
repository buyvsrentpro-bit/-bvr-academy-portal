import React, { useState, useEffect } from 'react';
import { PiggyBank, Calendar, TrendingUp, AlertCircle } from 'lucide-react';

interface Props {
    onCalculate: (result: string) => void;
    onComplete?: () => void;
}

const DownPaymentStrategyTool: React.FC<Props> = ({ onCalculate, onComplete }) => {
    const [targetPrice, setTargetPrice] = useState(450000);
    const [targetPercent, setTargetPercent] = useState(20);
    const [currentSavings, setCurrentSavings] = useState(15000);
    const [monthlyContribution, setMonthlyContribution] = useState(1200);

    const [monthsToGoal, setMonthsToGoal] = useState(0);
    const [targetAmount, setTargetAmount] = useState(0);
    const [pmiCost, setPmiCost] = useState(0);

    useEffect(() => {
        const goalAmount = targetPrice * (targetPercent / 100);
        setTargetAmount(goalAmount);

        if (targetPercent < 20) {
            const loanAmount = targetPrice - goalAmount;
            setPmiCost((loanAmount * 0.008) / 12);
        } else {
            setPmiCost(0);
        }

        const remaining = goalAmount - currentSavings;
        if (remaining <= 0) {
            setMonthsToGoal(0);
        } else {
            if (monthlyContribution > 0) {
                setMonthsToGoal(Math.ceil(remaining / monthlyContribution));
            } else {
                setMonthsToGoal(999);
            }
        }
    }, [targetPrice, targetPercent, currentSavings, monthlyContribution]);

    useEffect(() => {
        if (monthsToGoal === 0) {
            onCalculate(`Down Payment Strategy: Ready! You have enough for a ${targetPercent}% down payment on a $${targetPrice.toLocaleString()} home.`);
        } else {
            onCalculate(`Down Payment Strategy: ${monthsToGoal} months to reach ${targetPercent}% down payment goal.`);
        }
    }, [monthsToGoal, targetPercent, targetPrice, onCalculate]);

    const formatCurrency = (val: number) =>
        new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-lg font-bold text-white mb-2">Savings Trajectory</h3>
                <p className="text-slate-400 text-sm mb-6">Plan your path to a down payment. See how different percentages affect your timeline and monthly costs.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Target Home Price</label>
                        <input
                            type="number"
                            value={targetPrice}
                            onChange={(e) => setTargetPrice(Number(e.target.value))}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none transition-colors"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Target Down Payment (%)</label>
                        <div className="flex items-center gap-4">
                            <input
                                type="range"
                                min="3"
                                max="30"
                                step="0.5"
                                value={targetPercent}
                                onChange={(e) => setTargetPercent(Number(e.target.value))}
                                className="flex-grow h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                            />
                            <span className="font-mono text-blue-400 font-bold w-12 text-right">{targetPercent}%</span>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Current Savings</label>
                        <input
                            type="number"
                            value={currentSavings}
                            onChange={(e) => setCurrentSavings(Number(e.target.value))}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none transition-colors"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Monthly Contribution</label>
                        <input
                            type="number"
                            value={monthlyContribution}
                            onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:border-blue-500 outline-none transition-colors"
                        />
                    </div>
                </div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 flex flex-col sm:flex-row items-stretch gap-6">
                <div className="flex-1 flex flex-col justify-center items-center p-6 bg-slate-800/50 rounded-xl border border-slate-700/50 text-center">
                    <div className="mb-2 p-3 bg-blue-500/10 rounded-full text-blue-400">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1">Target Goal</div>
                    <div className="text-3xl font-black text-white">{formatCurrency(targetAmount)}</div>
                    <div className="text-slate-500 text-xs mt-2">
                        {formatCurrency(Math.max(0, targetAmount - currentSavings))} more to go
                    </div>
                </div>

                <div className="flex-1 flex flex-col justify-center items-center p-6 bg-slate-800/50 rounded-xl border border-slate-700/50 text-center relative overflow-hidden">
                    {monthsToGoal === 0 ? (
                        <>
                            <div className="absolute inset-0 bg-emerald-500/10"></div>
                            <div className="mb-2 p-3 bg-emerald-500/20 rounded-full text-emerald-400 relative z-10">
                                <PiggyBank className="w-6 h-6" />
                            </div>
                            <div className="text-emerald-400 text-xs uppercase tracking-wider font-bold mb-1 relative z-10">You're Ready!</div>
                            <div className="text-2xl font-black text-white relative z-10">Goal Reached</div>
                        </>
                    ) : (
                        <>
                            <div className="mb-2 p-3 bg-indigo-500/10 rounded-full text-indigo-400">
                                <Calendar className="w-6 h-6" />
                            </div>
                            <div className="text-slate-400 text-xs uppercase tracking-wider font-semibold mb-1">Estimated Timeline</div>
                            <div className="text-3xl font-black text-white">{monthsToGoal} <span className="text-lg font-medium text-slate-500">Months</span></div>
                            <div className="text-slate-500 text-xs mt-2">
                                Approx. {(monthsToGoal / 12).toFixed(1)} Years
                            </div>
                        </>
                    )}
                </div>
            </div>

            {targetPercent < 20 && (
                <div className="bg-yellow-900/10 border border-yellow-600/20 rounded-xl p-4 flex items-start gap-4">
                    <AlertCircle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                    <div>
                        <h4 className="text-yellow-500 font-bold text-sm mb-1">Low Down Payment Trade-off</h4>
                        <p className="text-yellow-200/80 text-xs leading-relaxed">
                            Putting down only {targetPercent}% means you will likely have to pay <strong>Private Mortgage Insurance (PMI)</strong>.
                            This could add approximately <strong>{formatCurrency(pmiCost)}/mo</strong> to your payment until you reach 20% equity.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DownPaymentStrategyTool;
