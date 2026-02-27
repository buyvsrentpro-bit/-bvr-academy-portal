import React, { useState } from 'react';
import { Plus, Trash2, TrendingDown } from 'lucide-react';

interface Quote {
    id: number;
    lender: string;
    rate: number;
    apr: number;
    fees: number;
}

interface Props {
    onCalculate: (result: string) => void;
    onComplete?: () => void;
}

const RateShoppingTool: React.FC<Props> = ({ onCalculate, onComplete }) => {
    const [quotes, setQuotes] = useState<Quote[]>([
        { id: 1, lender: 'Big Bank Corp', rate: 6.875, apr: 7.02, fees: 4500 },
        { id: 2, lender: 'Local Credit Union', rate: 6.5, apr: 6.65, fees: 3200 }
    ]);

    const [newLender, setNewLender] = useState('');
    const [newRate, setNewRate] = useState('');
    const [newApr, setNewApr] = useState('');
    const [newFees, setNewFees] = useState('');

    const addQuote = () => {
        if (!newLender || !newRate) return;
        const quote: Quote = {
            id: Date.now(),
            lender: newLender,
            rate: parseFloat(newRate),
            apr: parseFloat(newApr) || parseFloat(newRate),
            fees: parseFloat(newFees) || 0
        };
        const updatedQuotes = [...quotes, quote];
        setQuotes(updatedQuotes);
        setNewLender('');
        setNewRate('');
        setNewApr('');
        setNewFees('');
        analyzeQuotes(updatedQuotes);
    };

    const removeQuote = (id: number) => {
        const updatedQuotes = quotes.filter(q => q.id !== id);
        setQuotes(updatedQuotes);
        analyzeQuotes(updatedQuotes);
    };

    const analyzeQuotes = (currentQuotes: Quote[]) => {
        if (currentQuotes.length < 2) return;
        const bestDeal = currentQuotes.reduce((prev, curr) => prev.apr < curr.apr ? prev : curr);
        const worstDeal = currentQuotes.reduce((prev, curr) => prev.apr > curr.apr ? prev : curr);
        const savings = ((worstDeal.rate - bestDeal.rate) * 400000 * 0.01).toFixed(0);

        onCalculate(`Rate Shopping: Comparing ${currentQuotes.length} quotes. Best offer from ${bestDeal.lender} at ${bestDeal.apr}% APR saves ~$${savings}/yr vs highest quote.`);
        onComplete?.();
    };

    const bestQuoteId = quotes.length > 0 ? quotes.reduce((prev, curr) => prev.apr < curr.apr ? prev : curr).id : -1;

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-bold text-white mb-2">Quote Tracker</h3>
                <p className="text-slate-400 text-sm mb-6">Enter Loan Estimates (LE) from different lenders to compare "True Cost". Focus on APR.</p>

                <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 bg-slate-800 p-4 rounded-xl border border-slate-700 mb-6 items-end">
                    <div className="sm:col-span-2 space-y-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase">Lender Name</label>
                        <input type="text" placeholder="e.g. Rocket Mtg" value={newLender} onChange={e => setNewLender(e.target.value)} className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2 text-white text-sm outline-none focus:border-blue-500" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase">Rate (%)</label>
                        <input type="number" step="0.125" placeholder="6.5" value={newRate} onChange={e => setNewRate(e.target.value)} className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2 text-white text-sm outline-none focus:border-blue-500" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase">APR (%)</label>
                        <input type="number" step="0.001" placeholder="6.7" value={newApr} onChange={e => setNewApr(e.target.value)} className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2 text-white text-sm outline-none focus:border-blue-500" />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-semibold text-slate-500 uppercase">Fees ($)</label>
                        <input type="number" step="100" placeholder="2500" value={newFees} onChange={e => setNewFees(e.target.value)} className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2 text-white text-sm outline-none focus:border-blue-500" />
                    </div>
                    <div className="sm:col-span-5 flex justify-end mt-2">
                        <button onClick={addQuote} disabled={!newLender || !newRate} className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold px-4 py-2 rounded-lg flex items-center gap-1 disabled:opacity-50 transition-colors">
                            <Plus className="w-4 h-4" /> Add Quote
                        </button>
                    </div>
                </div>

                <div className="space-y-3">
                    {quotes.map((quote) => {
                        const isBest = quote.id === bestQuoteId && quotes.length > 1;
                        return (
                            <div key={quote.id} className={`flex flex-col sm:flex-row items-center justify-between p-4 rounded-xl border transition-all ${isBest ? 'bg-emerald-900/10 border-emerald-500/50 shadow-lg shadow-emerald-900/20' : 'bg-slate-800 border-slate-700'}`}>
                                <div className="flex items-center gap-4 w-full sm:w-auto">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${isBest ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
                                        {quote.lender.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className={`font-bold ${isBest ? 'text-white' : 'text-slate-200'}`}>{quote.lender}</h4>
                                        {isBest && <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded uppercase font-bold tracking-wider">Best Value</span>}
                                    </div>
                                </div>
                                <div className="flex items-center gap-6 my-4 sm:my-0 w-full sm:w-auto justify-between sm:justify-end">
                                    <div className="text-center">
                                        <div className="text-[10px] text-slate-500 uppercase font-bold">Int. Rate</div>
                                        <div className="text-lg font-mono text-slate-300">{quote.rate.toFixed(3)}%</div>
                                    </div>
                                    <div className="text-center">
                                        <div className="text-[10px] text-slate-500 uppercase font-bold">APR</div>
                                        <div className={`text-lg font-mono font-bold ${isBest ? 'text-emerald-400' : 'text-slate-300'}`}>{quote.apr.toFixed(3)}%</div>
                                    </div>
                                    <div className="text-center hidden sm:block">
                                        <div className="text-[10px] text-slate-500 uppercase font-bold">Fees</div>
                                        <div className="text-sm font-mono text-slate-400">${quote.fees.toLocaleString()}</div>
                                    </div>
                                </div>
                                <button onClick={() => removeQuote(quote.id)} className="p-2 text-slate-600 hover:text-rose-400 transition-colors">
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        );
                    })}
                </div>

                {quotes.length >= 2 && bestQuoteId !== -1 && (
                    <div className="mt-6 p-4 bg-emerald-900/20 border border-emerald-500/20 rounded-xl flex items-start gap-4">
                        <TrendingDown className="w-6 h-6 text-emerald-400 shrink-0" />
                        <div>
                            <h4 className="font-bold text-emerald-400 text-sm">Shopping Analysis</h4>
                            <p className="text-emerald-200/70 text-xs">
                                Offer from <strong>{quotes.find(q => q.id === bestQuoteId)?.lender}</strong> has the lowest APR.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RateShoppingTool;
