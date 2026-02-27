import React, { useState, useEffect } from 'react';
import { Play, ChevronLeft, Lock, CheckCircle, BookOpen, Zap, ArrowLeft, Loader2, Menu, X, ChevronRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import AuditSummaryCard from './AuditSummaryCard';

interface Lesson {
    id: string;
    title: string;
    video_url?: string;
    pdf_url?: string;
    isCompleted: boolean;
    isLocked: boolean;
    content?: string;
}

interface Module {
    id: string;
    title: string;
    lessons: Lesson[];
}

interface AcademyClassroomProps {
    activeModuleId: string;
    activeLessonId: string;
    onBack: () => void;
    onLessonSelect: (lessonId: string) => void;
    modules: Module[];
    auditData: any;
    isLoading: boolean;
    isAdmin?: boolean;
    onLaunchTool?: (toolName: string) => void;
}

const AcademyClassroom: React.FC<AcademyClassroomProps> = ({
    activeModuleId,
    activeLessonId,
    onBack,
    onLessonSelect,
    modules: initialModules,
    auditData,
    isLoading: isParentLoading,
    isAdmin = false,
    onLaunchTool
}) => {
    const [isLoomModalOpen, setIsLoomModalOpen] = useState(false);
    const [lessons, setLessons] = useState<Lesson[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [iframeLoaded, setIframeLoaded] = useState(false);
    const [isSyllabusOpen, setIsSyllabusOpen] = useState(false);

    // Detect Loom embed URLs
    const isLoomUrl = (url?: string) => !!(url && url.includes('loom.com/embed'));

    // Stealth Protocol: Suppress "Copy Link", "Watch on Loom", and Brand elements
    const sanitizeLoomUrl = (url?: string) => {
        if (!url || !isLoomUrl(url)) return url;
        const baseParams = "hide_share=true&hide_title=true&hide_owner=true&hideEmbedTopBar=true";
        const separator = url.includes('?') ? '&' : '?';
        return `${url}${separator}${baseParams}`;
    };

    // Fetch lessons for the current module
    useEffect(() => {
        // Guard: Only fetch if we have a valid UUID (length check is a simple heuristic)
        if (!activeModuleId || activeModuleId.length < 20) {
            console.warn("AcademyClassroom: Skipping fetch for invalid Module ID:", activeModuleId);
            setIsLoading(false);
            return;
        }

        const fetchLessons = async () => {
            setIsLoading(true);
            try {
                const res = await fetch(`/api/lessons?moduleId=${activeModuleId}`);
                if (res.ok) {
                    const data = await res.json();
                    setLessons(data.map((l: any) => ({
                        ...l,
                        isCompleted: false, // In a real app, join with progress
                        isLocked: false
                    })));
                } else {
                    console.error("Failed to fetch lessons. Status:", res.status);
                    setLessons([]); // Clear lessons on error to trigger debug UI
                }
            } catch (err) {
                console.error("Failed to fetch lessons:", err);
                setLessons([]);
            } finally {
                setIsLoading(false);
            }
        };

        fetchLessons();
    }, [activeModuleId]);

    // Reset iframe loading state whenever the active lesson changes
    useEffect(() => {
        setIframeLoaded(false);
    }, [activeLessonId]);

    // Find active data
    const currentModule = initialModules.find(m => m.id === activeModuleId);
    const currentLesson = lessons.find(l => l.id === activeLessonId) || lessons[0];

    return (
        <div className="flex h-full w-full relative overflow-hidden bg-[#0b1120]/50">
            {/* Mobile Syllabus Backdrop */}
            {isSyllabusOpen && (
                <div
                    className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
                    onClick={() => setIsSyllabusOpen(false)}
                />
            )}

            {/* Syllabus Sidebar — compact width, drawer on mobile */}
            <aside className={`fixed lg:static inset-y-0 left-0 w-64 lg:w-48 h-full border-r border-white/5 bunker-glass flex flex-col shrink-0 overflow-y-auto custom-scrollbar z-50 lg:z-20 transform transition-transform duration-300 ease-in-out ${isSyllabusOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
                <div className="p-4 border-b border-white/5">
                    <div className="flex items-center justify-between mb-6">
                        <button
                            onClick={onBack}
                            className="flex items-center gap-2 text-slate-400 hover:text-[#eab308] transition-colors group"
                        >
                            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                            <span className="text-[10px] font-black uppercase tracking-[0.2em]">Roadmap</span>
                        </button>
                        {/* Mobile Close */}
                        <button onClick={() => setIsSyllabusOpen(false)} className="lg:hidden p-2 text-slate-400">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-2">Pillar Syllabus</h3>
                    <h4 className="text-sm font-montserrat font-black text-[#eab308] uppercase leading-tight">{currentModule?.title}</h4>
                </div>

                <div className="flex-grow">
                    {isLoading || !activeModuleId || activeModuleId.length < 20 ? (
                        // Skeleton Loading for Sidebar
                        <div className="space-y-4 px-6 py-4 animate-pulse">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="w-8 h-8 rounded bg-white/5" />
                                    <div className="flex-grow space-y-2">
                                        <div className="h-2 w-3/4 bg-white/5 rounded" />
                                        <div className="h-2 w-1/2 bg-white/5 rounded" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        lessons.map((lesson, idx) => {
                            const isSelected = lesson.id === activeLessonId;
                            const isLocked = isAdmin ? false : (lesson.isLocked && idx > 0 && !lessons[idx - 1].isCompleted);

                            return (
                                <div
                                    key={lesson.id}
                                    onClick={() => {
                                        if (!isLocked) {
                                            onLessonSelect(lesson.id);
                                            setIsSyllabusOpen(false);
                                        }
                                    }}
                                    className={`p-6 border-b border-white/5 cursor-pointer transition-all flex items-start gap-4 ${isSelected ? 'bg-[#eab308]/10' : 'hover:bg-white/5'}`}
                                >
                                    <div className={`text-[11px] font-black font-mono w-8 ${isSelected ? 'text-[#eab308]' : 'text-slate-500'}`}>
                                        0{initialModules.findIndex(m => m.id === activeModuleId) + 1}.{idx + 1}
                                    </div>
                                    <div className="flex-grow">
                                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-200/50 group-hover:text-slate-200">Node 0{initialModules.findIndex(m => m.id === activeModuleId) + 1}</p>
                                        <p className={`text-[11px] font-bold uppercase tracking-tight leading-tight ${isSelected ? 'text-white' : 'text-slate-400'}`}>
                                            {lesson.title.split(': ').length > 1 ? lesson.title.split(': ')[1] : lesson.title}
                                        </p>
                                        {lesson.isCompleted && (
                                            <div className="mt-2 flex items-center gap-1.5">
                                                <CheckCircle className="w-3 h-3 text-emerald-500" />
                                                <span className="text-[9px] font-black text-emerald-500/80 uppercase tracking-widest">Mastered</span>
                                            </div>
                                        )}
                                    </div>
                                    {isLocked && <Lock className="w-3.5 h-3.5 text-slate-700" />}
                                </div>
                            );
                        })
                    )}
                </div>

                <div className="p-5 mt-auto">
                    <div className="p-6 bg-slate-900/60 rounded-2xl border border-white/5">
                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Module Progress</p>
                        <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-[#eab308] transition-all duration-1000"
                                style={{ width: `${(lessons.filter(l => l.isCompleted).length || 0) / (lessons.length || 1) * 100}%` }}
                            />
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Classroom Area */}
            <div className="flex-grow flex flex-col relative overflow-y-auto h-full custom-scrollbar">

                {/* Mobile Dash Header */}
                <header className="lg:hidden flex items-center justify-between p-4 border-b border-white/5 bg-[#0b1120]/80 backdrop-blur-md sticky top-0 z-30">
                    <button
                        onClick={() => setIsSyllabusOpen(true)}
                        className="p-2 bg-white/5 rounded-xl border border-white/10 text-[#eab308]"
                    >
                        <Menu className="w-5 h-5" />
                    </button>
                    <div className="text-center truncate px-2">
                        <p className="text-[7px] text-[#eab308] font-black uppercase tracking-[0.3em] mb-0.5">Tactical Briefing</p>
                        <p className="text-[10px] text-white font-black uppercase tracking-widest truncate">
                            {currentLesson?.title.split(': ').length > 1 ? currentLesson.title.split(': ')[1] : currentLesson?.title}
                        </p>
                    </div>
                    <div className="w-10" />
                </header>

                <div className="p-4 lg:p-6 max-w-5xl mx-auto w-full space-y-3 lg:space-y-5 pb-6 lg:pb-12">
                    {/* Lesson Header */}
                    <div className="animate-in fade-in slide-in-from-top-4 duration-700">
                        {isLoading || !activeModuleId || activeModuleId.length < 20 ? (
                            <div className="p-6 bg-[#eab308]/5 border border-[#eab308]/10 rounded-2xl mb-8 animate-pulse flex items-center gap-4">
                                <div className="relative w-4 h-4">
                                    <div className="absolute inset-0 bg-[#eab308] rounded-full animate-ping opacity-75" />
                                    <div className="relative w-4 h-4 bg-[#eab308] rounded-full" />
                                </div>
                                <div>
                                    <h3 className="text-[#eab308] font-black uppercase tracking-[0.2em] text-xs mb-1">
                                        Syncing with Wealth Vault...
                                    </h3>
                                    <p className="text-[#eab308]/60 text-[10px] font-mono uppercase tracking-widest">Establishing secure link</p>
                                </div>
                            </div>
                        ) : lessons.length === 0 ? (
                            <div className="p-10 bg-slate-900/60 border border-white/5 rounded-[2.5rem] flex flex-col items-center justify-center text-center space-y-4">
                                <div className="p-4 bg-[#eab308]/10 rounded-2xl border border-[#eab308]/20">
                                    <BookOpen className="w-8 h-8 text-[#eab308]" />
                                </div>
                                <div>
                                    <h3 className="text-white font-montserrat font-black text-lg uppercase tracking-wider mb-2">Select an Execution Pillar</h3>
                                    <p className="text-slate-500 text-xs max-w-sm mx-auto leading-relaxed uppercase tracking-widest">
                                        The Wealth vault requires an active node selection to decrypt local market lessons.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3 mb-4">
                                <span className="px-3 py-1 rounded bg-[#eab308]/10 text-[#eab308] text-[9px] font-black uppercase tracking-[0.25em] border border-[#eab308]/20">
                                    Active Protocol
                                </span>
                                <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">
                                    Lesson 0{initialModules.findIndex(m => m.id === activeModuleId) + 1}.{lessons.findIndex(l => l.id === activeLessonId) + 1}
                                </span>
                            </div>
                        )}
                        <h2 className="text-2xl font-montserrat font-black text-white uppercase tracking-tighter leading-tight">
                            {isLoading || !activeModuleId || activeModuleId.length < 20
                                ? "Loading Bunker..."
                                : lessons.length > 0 && currentLesson
                                    ? (currentLesson.title.split(': ').length > 1 ? currentLesson.title.split(': ')[1] : currentLesson.title)
                                    : "Data Error"}
                        </h2>
                    </div>

                    {/* Video Player — viewport-aware height so Audit Card stays visible at 100% zoom */}
                    <div className="w-full h-[32vh] max-h-[300px] min-h-[180px] bg-slate-950/80 rounded-[2rem] border border-white/5 shadow-2xl relative overflow-hidden transition-all hover:border-[#eab308]/20">

                        {isLoomUrl(currentLesson?.video_url) ? (
                            <>
                                {/* Gold Pulse Loading Overlay — fades out on iframe load */}
                                {!iframeLoaded && (
                                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-[#0b1120]/95 animate-pulse">
                                        <div className="relative">
                                            <div className="absolute inset-0 rounded-full bg-[#eab308] blur-xl opacity-30 animate-ping" />
                                            <div className="relative p-5 rounded-full bg-[#eab308]/10 border border-[#eab308]/30">
                                                <Loader2 className="w-8 h-8 text-[#eab308] animate-spin" />
                                            </div>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-[#eab308] font-black text-xs uppercase tracking-[0.3em] mb-1">STREAM INITIALIZING...</p>
                                            <p className="text-slate-600 font-mono text-[9px] uppercase tracking-widest">UHD Institutional Feed • Secure Channel</p>
                                        </div>
                                    </div>
                                )}

                                {/* Live Loom Embed */}
                                <iframe
                                    src={sanitizeLoomUrl(currentLesson!.video_url)}
                                    allowFullScreen
                                    allow="autoplay; fullscreen"
                                    className="absolute inset-0 w-full h-full"
                                    style={{ border: 'none', borderRadius: '2rem' }}
                                    onLoad={() => setIframeLoaded(true)}
                                />

                                {/* Stream Status Badge */}
                                <div className="absolute top-6 left-6 flex items-center gap-2.5 px-4 py-2 bg-black/60 backdrop-blur-md rounded-full border border-white/10 z-20 pointer-events-none">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="text-[9px] font-black text-white uppercase tracking-widest">UHD Institutional Stream</span>
                                </div>
                            </>
                        ) : currentLesson?.video_url ? (
                            /* Non-Loom asset — keep the play-icon placeholder */
                            <div className="absolute inset-0 flex items-center justify-center group cursor-pointer">
                                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent opacity-50" />
                                <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/5 overflow-hidden">
                                    <div className="h-full bg-[#eab308] w-1/3 opacity-80" />
                                </div>
                                <div className="p-8 bg-[#eab308] rounded-full shadow-[0_0_50px_rgba(234,179,8,0.3)] group-hover:scale-110 transition-transform z-10">
                                    <Play className="w-8 h-8 text-[#0b1120] fill-[#0b1120]" />
                                </div>
                                <div className="absolute top-8 left-8 flex items-center gap-3 px-4 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/5">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="text-[9px] font-black text-white uppercase tracking-widest">UHD Institutional Stream</span>
                                </div>
                            </div>
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center text-center">
                                <div>
                                    <Zap className="w-12 h-12 text-slate-700 mb-4 mx-auto animate-pulse" />
                                    <h3 className="text-slate-500 font-montserrat font-black text-xs uppercase tracking-[0.3em]">EXECUTION MODULE INITIALIZING...</h3>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Dynamic Unlock Button (Only for 1.4) */}
                    {initialModules.findIndex(m => m.id === activeModuleId) === 0 && lessons.findIndex(l => l.id === activeLessonId) === 3 && (
                        <div className="flex justify-center py-4 animate-in zoom-in-95 duration-500">
                            <button className="px-12 py-5 bg-[#eab308] text-[#0b1120] font-black rounded-2xl uppercase tracking-[0.3em] text-xs shadow-[0_20px_40px_rgba(234,179,8,0.3)] hover:scale-[1.05] transition-all">
                                Unlock Protocol: Stress Test
                            </button>
                        </div>
                    )}

                    {/* 2-Column Density Grid: Strategic Briefing (scrollable) + Masterpiece Resources */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">

                        {/* LEFT: Strategic Briefing — capped + scrollable */}
                        <div className="p-4 bg-slate-900/40 rounded-2xl border border-white/5">
                            <div className="flex items-center gap-2 mb-2">
                                <Zap className="w-3.5 h-3.5 text-[#eab308] shrink-0" />
                                <span className="text-[9px] font-black text-[#eab308] uppercase tracking-[0.3em]">Strategic Briefing</span>
                            </div>
                            {isLoading ? (
                                <div className="flex items-center justify-center py-8 animate-pulse">
                                    <Loader2 className="w-6 h-6 text-[#eab308] animate-spin" />
                                </div>
                            ) : currentLesson?.content ? (
                                <div className="max-h-[200px] overflow-y-auto custom-scrollbar pr-2">
                                    <div className="text-slate-300 font-medium text-xs leading-relaxed">
                                        <ReactMarkdown
                                            components={{
                                                h2: ({ node, ...props }) => <h2 className="text-sm font-black text-white uppercase tracking-tighter mb-3 mt-5 first:mt-0" {...props} />,
                                                h3: ({ node, ...props }) => <h3 className="text-xs font-black text-[#eab308]/80 uppercase tracking-widest mb-2 mt-4" {...props} />,
                                                strong: ({ node, ...props }) => <strong className="text-[#eab308] font-black" {...props} />,
                                                p: ({ node, ...props }) => <p className="mb-3 leading-relaxed" {...props} />,
                                                ul: ({ node, ...props }) => <ul className="space-y-1.5 mb-3 list-none" {...props} />,
                                                ol: ({ node, ...props }) => <ol className="space-y-1.5 mb-3 list-none" {...props} />,
                                                li: ({ node, ...props }) => (
                                                    <li className="flex items-start gap-2" {...props}>
                                                        <div className="w-1 h-1 bg-[#eab308] rounded-full mt-1.5 shrink-0" />
                                                        <span>{props.children}</span>
                                                    </li>
                                                )
                                            }}
                                        >
                                            {currentLesson.content}
                                        </ReactMarkdown>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-center justify-center py-8">
                                    <p className="text-slate-600 font-black uppercase tracking-widest text-[9px]">Awaiting Decryption</p>
                                </div>
                            )}
                        </div>

                        {/* RIGHT: Masterpiece Resources */}
                        <div className="p-4 bg-slate-900/40 rounded-2xl border border-white/5">
                            <div className="flex items-center justify-between mb-2">
                                <h4 className="flex items-center gap-2 text-white font-bold text-[10px] uppercase tracking-widest">
                                    <BookOpen className="w-3.5 h-3.5 text-[#eab308]" />
                                    Masterpiece Resources
                                </h4>
                                <span className="text-[9px] bg-white/5 px-2 py-0.5 rounded text-slate-500 font-bold tracking-widest uppercase border border-white/5">Verified</span>
                            </div>
                            <div className="space-y-2">
                                {currentLesson?.pdf_url ? (
                                    <div
                                        className="group p-4 bg-[#0b1120] rounded-xl border border-[#eab308]/30 cursor-pointer hover:border-[#eab308] transition-all"
                                        onClick={() => {
                                            const href = currentLesson.pdf_url!.startsWith('/')
                                                ? currentLesson.pdf_url!
                                                : `/resources/${currentLesson.pdf_url}`;
                                            window.open(href, '_blank');
                                        }}
                                    >
                                        <p className="text-xs font-bold text-[#eab308] mb-1 uppercase tracking-tighter">
                                            ↓ {currentLesson.pdf_url!.split('/').pop()}
                                        </p>
                                        <p className="text-[9px] text-slate-500 italic uppercase tracking-widest font-bold">Execution Protocol Active</p>
                                    </div>
                                ) : (
                                    <div className="p-4 bg-[#0b1120] rounded-xl border border-white/5 opacity-50">
                                        <p className="text-xs font-bold text-slate-500 mb-1 uppercase tracking-tighter">Documentation Pending</p>
                                        <p className="text-[9px] text-slate-600 italic">Audit matrix being finalized.</p>
                                    </div>
                                )}

                                {/* Execution Action: Link to Tactical Tools */}
                                {onLaunchTool && currentLesson?.title.includes('1.1') && (
                                    <div
                                        className="group p-4 bg-[#eab308]/10 rounded-xl border border-[#eab308]/40 cursor-pointer hover:bg-[#eab308]/20 transition-all shadow-[0_0_20px_rgba(234,179,8,0.05)]"
                                        onClick={() => onLaunchTool('Budget Calculator')}
                                    >
                                        <div className="flex items-center gap-2 mb-1">
                                            <Zap className="w-3 h-3 text-[#eab308] fill-[#eab308]" />
                                            <p className="text-xs font-black text-white uppercase tracking-tighter">
                                                Activate: Budget Calculator
                                            </p>
                                        </div>
                                        <p className="text-[9px] text-[#eab308]/80 italic uppercase tracking-widest font-bold">Bridge to Execution Phase</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Active Audit File — Second Hero, always visible at 100% zoom */}
                    <div className="border-t border-white/5 pt-3">
                        <div className="flex items-center gap-2 mb-2">
                            <Zap className="w-3.5 h-3.5 text-[#eab308]" />
                            <h4 className="text-white font-black uppercase tracking-[0.3em] text-[10px]">Active Audit File</h4>
                            <span className="ml-auto text-[9px] text-slate-600 font-mono uppercase tracking-widest">San Francisco Case Study</span>
                        </div>

                        {auditData ? (
                            <AuditSummaryCard
                                data={{
                                    ...auditData,
                                    onVideoClick: () => setIsLoomModalOpen(true)
                                }}
                            />
                        ) : (
                            <div className="h-24 bg-white/5 rounded-2xl animate-pulse border border-white/5" />
                        )}
                    </div>

                    {/* Legal Disclaimer Footer */}
                    <footer className="mt-8 pt-6 border-t border-white/5 pb-10">
                        <div className="p-5 bg-slate-900/40 rounded-2xl border border-white/5">
                            <p className="text-[9px] text-slate-500 leading-relaxed uppercase tracking-widest text-center">
                                <strong>Legal Disclaimer:</strong> BuyVsRentPro is an educational platform. We are not a licensed credit repair organization, attorneys, or tax advisors. All ROI models and financial projections are simulations based on provided data and hypothetical market conditions. Educational Financial Modeling is provided for informational purposes only.
                            </p>
                        </div>
                    </footer>
                </div>
            </div >

            {/* Loom Script Preview Modal */}
            {
                isLoomModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <div className="absolute inset-0 bg-[#020617]/95 backdrop-blur-xl" onClick={() => setIsLoomModalOpen(false)} />
                        <div className="relative bg-[#0b1120] border border-[#eab308]/20 w-full max-w-2xl rounded-[3.5rem] shadow-[0_0_80px_rgba(234,179,8,0.1)] overflow-hidden animate-in zoom-in-95 duration-300">
                            <div className="p-10">
                                <div className="flex justify-between items-start mb-8">
                                    <div>
                                        <h3 className="font-montserrat font-black text-[#eab308] text-2xl tracking-tighter uppercase mb-2">Consulting Preview</h3>
                                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none">Powered by fthb-loom-expert • Alexis AI</p>
                                    </div>
                                    <button onClick={() => setIsLoomModalOpen(false)} className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
                                        <ArrowLeft className="w-5 h-5 rotate-180 text-white" />
                                    </button>
                                </div>

                                <div className="bg-slate-900/60 rounded-3xl p-8 border border-white/5 max-h-[50vh] overflow-y-auto font-inter">
                                    <div className="space-y-8">
                                        <div className="border-l-4 border-[#eab308] pl-6 py-2">
                                            <p className="text-[10px] text-[#eab308] font-black uppercase tracking-[0.2em] mb-3">The Brutal Hook (0:00 - 0:45)</p>
                                            <p className="text-lg text-white font-medium italic leading-relaxed">
                                                "Alexis here. The deal for ${auditData?.offerPrice ? (auditData.offerPrice / 1000).toFixed(0) + 'k' : '---k'} looks spectacular, but you have a maintenance trap buried in your cashflow."
                                            </p>
                                        </div>
                                        <div className="bg-[#eab308]/5 border border-[#eab308]/10 p-6 rounded-2xl">
                                            <p className="text-[10px] text-[#eab308] font-black uppercase tracking-[0.2em] mb-3">Institutional Play</p>
                                            <p className="text-sm text-[#eab308] font-bold leading-relaxed">
                                                "Execute the 'Modernization Credit' clause. If the seller doesn't budge, Debt Drag will deduct 4 years of financial freedom."
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setIsLoomModalOpen(false)}
                                    className="w-full mt-10 bg-[#eab308] text-[#0b1120] font-black py-5 rounded-2xl uppercase tracking-[0.2em] text-sm shadow-[0_10px_30px_rgba(234,179,8,0.2)] hover:scale-[1.02] transition-all"
                                >
                                    Confirm and Generate Script
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }
        </div >
    );
};

export default AcademyClassroom;
