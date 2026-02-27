import React from 'react';
import { X, CheckCircle } from 'lucide-react';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    icon: React.ReactNode;
    children: React.ReactNode;
    isComplete: boolean;
    onComplete: () => void;
}

const TileDetailModal: React.FC<Props> = ({
    isOpen,
    onClose,
    title,
    icon,
    children,
    isComplete,
    onComplete
}) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <div
                className="absolute inset-0 bg-[#020617]/90 backdrop-blur-md animate-in fade-in duration-300"
                onClick={onClose}
            />

            <div className="relative bg-[#0b1120] border border-white/10 w-full max-w-2xl rounded-[2rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="p-6 border-b border-white/5 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-2xl shadow-inner uppercase">
                            {icon}
                        </div>
                        <div>
                            <h3 className="font-montserrat font-black text-white text-xl tracking-tight">{title}</h3>
                            <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${isComplete ? 'bg-emerald-500' : 'bg-blue-500 animate-pulse'}`} />
                                <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500">
                                    {isComplete ? 'Completed' : 'In Progress'}
                                </span>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/5 rounded-full text-slate-500 hover:text-white transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-8 overflow-y-auto custom-scrollbar">
                    {children}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-white/5 bg-slate-900/50 shrink-0">
                    <button
                        onClick={() => {
                            if (!isComplete) {
                                onComplete();
                                onClose();
                            } else {
                                onClose();
                            }
                        }}
                        className={`w-full py-4 rounded-xl font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-2 ${isComplete
                            ? 'bg-[#eab308]/20 text-[#eab308] border border-[#eab308]/40 shadow-[0_0_20px_rgba(234,179,8,0.1)] hover:bg-[#eab308]/30 cursor-pointer scale-[0.99] active:scale-[0.97]'
                            : 'bg-emerald-500 text-slate-900 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20 active:scale-[0.98]'
                            }`}
                    >
                        {isComplete ? (
                            <>
                                <CheckCircle className="w-4 h-4" />
                                Mission Accomplished
                            </>
                        ) : (
                            <>
                                Mark as Complete
                                <span className="text-lg leading-none">›</span>
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TileDetailModal;
