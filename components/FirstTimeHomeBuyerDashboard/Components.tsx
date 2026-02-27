import React from 'react';
import { ChevronRight, Lock, CheckCircle } from 'lucide-react';

interface TileProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    cta: string;
    dependencies?: string[];
    diagnosticStatus: 'locked' | 'unlocked' | 'completed';
    onClick?: () => void;
}

export const Tile: React.FC<TileProps> = ({
    title,
    description,
    icon,
    cta,
    dependencies = [],
    diagnosticStatus,
    onClick
}) => {
    const getStatusStyles = () => {
        const baseStyles = "relative overflow-hidden transition-all duration-300 transform hover:scale-105 active:scale-95";
        switch (diagnosticStatus) {
            case 'locked':
                return `${baseStyles} bg-slate-900/50 border-2 border-slate-800 opacity-60 grayscale`;
            case 'unlocked':
                return `${baseStyles} bunker-glass hover:ring-2 hover:ring-blue-500/30`;
            case 'completed':
                return `${baseStyles} bg-emerald-950/20 border-2 border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.2)]`;
            default:
                return `${baseStyles} bg-slate-800 border-2 border-slate-700`;
        }
    };

    return (
        <div
            className={`${getStatusStyles()} rounded-2xl p-5 cursor-pointer min-h-[160px] flex flex-col justify-between group`}
            onClick={() => diagnosticStatus !== 'locked' && onClick && onClick()}
        >
            <div className="flex items-start justify-between mb-4">
                <div className={`text-3xl filter drop-shadow-md group-hover:scale-110 transition-transform ${diagnosticStatus === 'completed' ? 'grayscale-0' : 'grayscale-[0.5]'}`}>
                    {diagnosticStatus === 'completed' ? <span className="text-[#eab308]">{icon}</span> : icon}
                </div>
                <div className="flex-shrink-0">
                    {diagnosticStatus === 'locked' && <Lock className="w-4 h-4 text-slate-600" />}
                    {diagnosticStatus === 'completed' && <CheckCircle className="w-5 h-5 text-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />}
                </div>
            </div>

            <div className="flex-grow">
                <h3 className="font-montserrat font-black text-white text-sm mb-1.5 leading-tight uppercase tracking-tight">
                    {title}
                </h3>
                <p className="font-inter text-white/80 text-[10px] leading-relaxed mb-4 font-medium tracking-wide italic">
                    {description}
                </p>
            </div>

            {diagnosticStatus !== 'locked' && (
                <div className="flex items-center justify-between mt-auto">
                    <span className="font-montserrat text-yellow-500 text-[10px] font-black uppercase tracking-widest">
                        {diagnosticStatus === 'completed' ? 'Analyze Results' : cta}
                    </span>
                    <ChevronRight className="w-4 h-4 text-yellow-500 group-hover:translate-x-1 transition-transform" />
                </div>
            )}

            {diagnosticStatus === 'locked' && dependencies.length > 0 && (
                <div className="mt-2 pt-2 border-t border-white/5">
                    <p className="font-inter text-white/50 text-[9px] font-bold uppercase tracking-widest">
                        Unlock: {dependencies.slice(0, 1).join("")}...
                    </p>
                </div>
            )}
        </div>
    );
};

interface SectionProps {
    title: string;
    icon: React.ReactNode;
    children: React.ReactNode;
    completedCount: number;
    totalCount: number;
}

export const DashboardSection: React.FC<SectionProps> = ({ title, icon, children, completedCount, totalCount }) => (
    <div className="mb-12">
        <div className="flex items-center mb-6 px-2">
            <div className="bg-[#eab308]/10 p-2.5 rounded-xl border border-[#eab308]/20 text-[#eab308] mr-4 shadow-lg">
                {icon}
            </div>
            <div className="flex-grow">
                <h2 className="font-montserrat font-black text-white text-xl uppercase tracking-tighter italic">
                    {title}
                </h2>
                <div className="flex items-center mt-2 gap-4">
                    <div className="bg-slate-900 rounded-full h-1.5 w-48 overflow-hidden border border-white/5">
                        <div
                            className="bg-gradient-to-r from-[#eab308] to-yellow-600 h-full rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(234,179,8,0.3)]"
                            style={{ width: `${(completedCount / totalCount) * 100}%` }}
                        ></div>
                    </div>
                    <span className="font-montserrat text-slate-500 text-[10px] font-black uppercase tracking-widest">
                        {completedCount}/{totalCount} Completed
                    </span>
                </div>
            </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {children}
        </div>
    </div>
);
