import React, { useState } from 'react';
import { DoorOpen, CheckCircle } from 'lucide-react';

interface Props {
    onCalculate: (result: string) => void;
    onComplete?: () => void;
}

const FinalWalkthroughTool: React.FC<Props> = ({ onCalculate, onComplete }) => {
    const [rooms, setRooms] = useState([
        { id: 1, name: 'Living/Kitchen', checked: false },
        { id: 2, name: 'Plumbing/Bath', checked: false },
        { id: 3, name: 'HVAC/Systems', checked: false },
    ]);

    const handleConfirm = () => {
        onCalculate("Final Walkthrough: Property verified. No new issues.");
        onComplete?.();
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 gap-3">
                {rooms.map(room => (
                    <div key={room.id} onClick={() => setRooms(p => p.map(r => r.id === room.id ? { ...r, checked: !r.checked } : r))} className={`p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${room.checked ? 'bg-emerald-900/20 border-emerald-500/50' : 'bg-slate-800 border-slate-700'}`}>
                        <span className="text-xs text-white">{room.name}</span>
                        {room.checked ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <div className="w-4 h-4 rounded-full border border-slate-600" />}
                    </div>
                ))}
            </div>
            <button disabled={!rooms.every(r => r.checked)} onClick={handleConfirm} className="w-full py-4 bg-blue-600 disabled:opacity-30 text-white text-xs font-black uppercase rounded-xl flex items-center justify-center gap-2">
                <DoorOpen className="w-4 h-4" /> Confirm Property Condition
            </button>
        </div>
    );
};

export default FinalWalkthroughTool;
