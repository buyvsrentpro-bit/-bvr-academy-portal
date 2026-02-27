import React, { useState, useEffect, useMemo } from 'react';
import {
    GraduationCap,
    MessageSquare,
    ChevronRight,
    CheckCircle,
    TrendingUp,
    Layout,
    ArrowLeft,
    Calculator,
    Search,
    Home,
    FileText,
    ShieldAlert,
    Zap,
    Menu,
    X
} from 'lucide-react';
import AcademyClassroom from './AcademyClassroom';
import BunkerOrbs from './BunkerOrbs';
import { useDashboardState } from '../hooks/useDashboardState';
import { Tile, DashboardSection } from './FirstTimeHomeBuyerDashboard/Components';
import TileDetailModal from './FirstTimeHomeBuyerDashboard/TileDetailModal';

// Tools
import BudgetCalculatorTool from './FirstTimeHomeBuyerDashboard/BudgetCalculatorTool';
import CreditScoreTool from './FirstTimeHomeBuyerDashboard/CreditScoreTool';
import DownPaymentStrategyTool from './FirstTimeHomeBuyerDashboard/DownPaymentStrategyTool';
import MortgagePreCheckTool from './FirstTimeHomeBuyerDashboard/MortgagePreCheckTool';
import MarketAreaResearchTool from './FirstTimeHomeBuyerDashboard/MarketAreaResearchTool';
import LoanOptionsTool from './FirstTimeHomeBuyerDashboard/LoanOptionsTool';
import RateShoppingTool from './FirstTimeHomeBuyerDashboard/RateShoppingTool';
import AgentSelectionTool from './FirstTimeHomeBuyerDashboard/AgentSelectionTool';
import PropertySearchTool from './FirstTimeHomeBuyerDashboard/PropertySearchTool';
import OfferStrategyTool from './FirstTimeHomeBuyerDashboard/OfferStrategyTool';
import HomeInspectionTool from './FirstTimeHomeBuyerDashboard/HomeInspectionTool';
import AppraisalProcessTool from './FirstTimeHomeBuyerDashboard/AppraisalProcessTool';
import FinalLoanApprovalTool from './FirstTimeHomeBuyerDashboard/FinalLoanApprovalTool';
import ClosingPreparationTool from './FirstTimeHomeBuyerDashboard/ClosingPreparationTool';
import FinalWalkthroughTool from './FirstTimeHomeBuyerDashboard/FinalWalkthroughTool';
import ClosingDayTool from './FirstTimeHomeBuyerDashboard/ClosingDayTool';

type ViewState = 'ROADMAP' | 'FOCUS';

const UnifiedWealthBunker = () => {
    const { isAdmin, toggleAdmin, getTileStatus, completeTile, processAgentOutput, agentOutputs } = useDashboardState();
    const [view, setView] = useState<ViewState>('ROADMAP');
    const [activeModuleId, setActiveModuleId] = useState<string>('');
    const [activeLessonId, setActiveLessonId] = useState<string>('l1-1');
    const [selectedTile, setSelectedTile] = useState<string | null>(null);
    const user = { first_name: 'Alexis' }; // Mock Supabase Session User
    const [stressTestCompleted, setStressTestCompleted] = useState(false);
    const [marketLight, setMarketLight] = useState<'RED' | 'YELLOW' | 'GREEN'>('GREEN');
    const [alphaOverride, setAlphaOverride] = useState<number>(0);
    const [progressOverride, setProgressOverride] = useState<number>(0);
    const [messages, setMessages] = useState([
        { type: 'ai', text: "Alexis, the Mindset is set. Now let's engineer your credit engine. Watch the Node 1.2 briefing to understand how the 0.5% Rate Delta math generates $60,120 in interest savings." }
    ]);
    const [modules, setModules] = useState<any[]>([]);
    const [auditData, setAuditData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [inputValue, setInputValue] = useState('');
    const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

    useEffect(() => {
        if (modules.length > 0 && !activeModuleId) {
            // Entry Point: Financial Foundation
            const foundationMod = modules.find(m => m.title === 'Financial Foundation');
            const targetMod = foundationMod || modules[0];

            console.log("UnifiedBunker: Auto-assigning initial module:", targetMod.title);
            setActiveModuleId(targetMod.id);
            if (targetMod.lessons && targetMod.lessons.length > 0) {
                setActiveLessonId(targetMod.lessons[0].id);
            }
        }
    }, [modules, activeModuleId]);

    useEffect(() => {
        const fetchBunkerData = async () => {
            setIsLoading(true);
            try {
                const [auditRes, modulesRes] = await Promise.all([
                    fetch('/api/audit'),
                    fetch('/api/modules')
                ]);

                if (auditRes.ok) {
                    const audit = await auditRes.json();
                    setAuditData(audit);
                }

                if (modulesRes.ok) {
                    const mods = await modulesRes.json();
                    setModules(mods);
                    // Initial assignment handled by the new useEffect above to cover all cases
                }
            } catch (error) {
                console.error("Error connecting to Wealth Vault:", error);
            } finally {
                // Keep the loading state long enough for the user to see the "Masterpiece" brand transition
                setTimeout(() => setIsLoading(false), 2000);
            }
        };

        fetchBunkerData();
    }, []);

    const tilesData: any = {
        'Budget Calculator': {
            section: 'Financial Foundation',
            description: 'Determine your max purchase price based on DTI.',
            icon: '💰',
            cta: 'Run Numbers',
            dependencies: [],
            component: (onCalc: any, onDone?: () => void) => <BudgetCalculatorTool onCalculate={onCalc} onComplete={() => {
                if (onDone) onDone();
                setProgressOverride(25); // Demo Jump: Immediate 25% Coverage
            }} />
        },
        'Credit Score Check': {
            section: 'Financial Foundation',
            description: 'Audit your mortgage-ready credit profile.',
            icon: '📊',
            cta: 'Verify Credit',
            dependencies: [],
            component: (onCalc: any, onDone?: () => void) => <CreditScoreTool onCalculate={onCalc} onComplete={onDone} />
        },
        'Down Payment Strategy': {
            section: 'Financial Foundation',
            description: 'Optimize cash reserves vs. leverage.',
            icon: '🏦',
            cta: 'Map Capital',
            dependencies: ['Budget Calculator'],
            component: (onCalc: any, onDone?: () => void) => <DownPaymentStrategyTool onCalculate={onCalc} onComplete={onDone} />
        },
        'Mortgage Pre-Check': {
            section: 'Financial Foundation',
            description: 'Run automated underwriting simulation.',
            icon: '✅',
            cta: 'Get Pre-Check',
            dependencies: ['Budget Calculator', 'Credit Score Check'],
            component: (onCalc: any, onDone?: () => void) => <MortgagePreCheckTool onCalculate={onCalc} onComplete={onDone} />
        },
        'Market Area Research': {
            section: 'Market Research',
            description: 'Identify Buy-vs-Rent density arbitrage areas.',
            icon: '🗺️',
            cta: 'Scout Areas',
            dependencies: ['Budget Calculator'],
            isLocked: false, // Node 02 Unlocked by Director of Market Intelligence
            component: (onCalc: any, onDone?: () => void) => <MarketAreaResearchTool onCalculate={onCalc} onComplete={onDone} />
        },
        'Loan Options Research': {
            section: 'Market Research',
            description: 'Compare Conv vs FHA vs VA cost of capital.',
            icon: '📋',
            cta: 'Compare Models',
            dependencies: ['Credit Score Check'],
            component: (onCalc: any, onDone?: () => void) => <LoanOptionsTool onCalculate={onCalc} onComplete={onDone} />
        },
        'Rate Shopping': {
            section: 'Market Research',
            description: 'Benchmark lender APRs for true cost.',
            icon: '🔍',
            cta: 'Shop APRs',
            dependencies: ['Credit Score Check', 'Mortgage Pre-Check'],
            component: (onCalc: any, onDone?: () => void) => <RateShoppingTool onCalculate={onCalc} onComplete={onDone} />
        },
        'Agent Selection': {
            section: 'Market Research',
            description: 'Vet high-performance buyer agents.',
            icon: '🤝',
            cta: 'Select Partner',
            dependencies: ['Market Area Research'],
            component: (onCalc: any, onDone?: () => void) => <AgentSelectionTool onCalculate={onCalc} onComplete={onDone} />
        },
        'Property Search': {
            section: 'Property Evaluation',
            description: 'Direct MLS access for institutional listings.',
            icon: '🏠',
            cta: 'Filter Deck',
            dependencies: ['Market Area Research', 'Agent Selection'],
            component: (onCalc: any, onDone?: () => void) => <PropertySearchTool onCalculate={onCalc} onComplete={onDone} />
        },
        'Offer Strategy': {
            section: 'Property Evaluation',
            description: 'Simulate winning bids with gap coverage.',
            icon: '📝',
            cta: 'Build Bid',
            dependencies: ['Property Search'],
            component: (onCalc: any, onDone?: () => void) => <OfferStrategyTool onCalculate={onCalc} onComplete={onDone} />
        },
        'Home Inspection': {
            section: 'Property Evaluation',
            description: 'Audit structural and mechanical integrity.',
            icon: '🔍',
            cta: 'Run Audit',
            dependencies: ['Offer Strategy'],
            component: (onCalc: any, onDone?: () => void) => <HomeInspectionTool onCalculate={onCalc} onComplete={onDone} />
        },
        'Appraisal Process': {
            section: 'Property Evaluation',
            description: 'Analyze value-to-loan parity risks.',
            icon: '📏',
            cta: 'Audit Value',
            dependencies: ['Offer Strategy'],
            component: (onCalc: any, onDone?: () => void) => <AppraisalProcessTool onCalculate={onCalc} onComplete={onDone} />
        },
        'Final Loan Approval': {
            section: 'Closing Process',
            description: 'Target Clear-to-Close (CTC) milestone.',
            icon: '📄',
            cta: 'Clear Closing',
            dependencies: ['Home Inspection', 'Appraisal Process'],
            component: (onCalc: any, onDone?: () => void) => <FinalLoanApprovalTool onCalculate={onCalc} onComplete={onDone} />
        },
        'Closing Preparation': {
            section: 'Closing Process',
            description: 'Review final CD for Section C fee errors.',
            icon: '📋',
            cta: 'Audit CD',
            dependencies: ['Final Loan Approval'],
            component: (onCalc: any, onDone?: () => void) => <ClosingPreparationTool onCalculate={onCalc} onComplete={onDone} />
        },
        'Final Walkthrough': {
            section: 'Closing Process',
            description: 'Final asset condition verification.',
            icon: '👀',
            cta: 'Verify Asset',
            dependencies: ['Closing Preparation'],
            component: (onCalc: any, onDone?: () => void) => <FinalWalkthroughTool onCalculate={onCalc} onComplete={onDone} />
        },
        'Closing Day': {
            section: 'Closing Process',
            description: 'Execute wealth transfer and receive keys.',
            icon: '🔑',
            cta: 'Execute Closing',
            dependencies: ['Final Walkthrough'],
            component: (onCalc: any, onDone?: () => void) => <ClosingDayTool onCalculate={onCalc} onComplete={onDone} />
        }
    };

    const sections = [
        { name: 'Financial Foundation', icon: <Calculator className="w-5 h-5" /> },
        { name: 'Market Research', icon: <Search className="w-5 h-5" /> },
        { name: 'Property Evaluation', icon: <Home className="w-5 h-5" /> },
        { name: 'Closing Process', icon: <FileText className="w-5 h-5" /> }
    ].map((s, idx) => ({
        ...s,
        id: modules.find(m => m.title === s.name)?.id || '' // Only use real ID if found
    }));

    const getSectionProgress = (sectionName: string) => {
        const sectionTiles = Object.entries(tilesData).filter(([_, tile]: any) => tile.section === sectionName);
        const completed = sectionTiles.filter(([title, _]: any) => getTileStatus(title, tilesData[title].dependencies) === 'completed');
        return { completed: completed.length, total: sectionTiles.length };
    };

    const totalProgress = useMemo(() => {
        if (progressOverride > 0) return progressOverride;
        const total = Object.keys(tilesData).length;
        const completed = Object.keys(tilesData).filter(title => getTileStatus(title, tilesData[title].dependencies) === 'completed').length;

        // Pillar 1 100% completion = 25% global progress
        const pillar1Tiles = Object.entries(tilesData).filter(([_, tile]: any) => tile.section === 'Financial Foundation');
        const pillar1Completed = pillar1Tiles.filter(([title, _]: any) => getTileStatus(title, tilesData[title].dependencies) === 'completed').length;
        if (pillar1Completed === pillar1Tiles.length) return Math.max(25, Math.round((completed / total) * 100));

        return Math.round((completed / total) * 100);
    }, [getTileStatus, progressOverride, tilesData]);

    const totalAlpha = useMemo(() => {
        if (alphaOverride > 0) return alphaOverride;
        if (auditData?.potentialSavings) return auditData.potentialSavings;
        return 0; // Default if no audit data
    }, [auditData, alphaOverride]);

    const isTuitionRecovered = totalAlpha > 997;

    const handleTileClick = (title: string) => {
        setSelectedTile(title);
        // Map the tile to a module for the classroom context
        const tile = tilesData[title];

        // Find the module that matches the tile's section using dynamic UUID
        const targetModule = modules.find(m => m.title === tile.section);

        if (targetModule) {
            setActiveModuleId(targetModule.id);
            // In a real deal, we might want to map specific tiles to specific lessons,
            // but for now we'll just activate the module context.
        }

        setView('FOCUS');
    };

    const handleModuleEnter = (moduleId: string) => {
        setActiveModuleId(moduleId);
        // Ensure we find the first lesson of this module to activate
        const module = modules.find(m => m.id === moduleId);
        if (module && module.lessons.length > 0) {
            setActiveLessonId(module.lessons[0].id);
        }
        setIsMobileSidebarOpen(false); // Close mobile menu on navigation
        setView('FOCUS');
    };


    const triggerSanFranciscoDemo = () => {
        // Direct State Override: Immediate Transformation
        setAlphaOverride(74000); // Trigger Gold Glow & Sync with Target
        setProgressOverride(22);  // Boost Progress
        setAuditData({
            propertyName: "San Francisco Distress Asset",
            offerPrice: 1150000,
            walkAwayNumber: 1037600,
            strategyScore: 3.2,
            debtDrag: 3400,
            potentialSavings: 74000,
            isEliteAlpha: true
        });
        setView('FOCUS'); // Forces view to Classroom

        // Schedule Messages
        setTimeout(() => {
            setMessages(prev => [...prev, { type: 'ai', text: "SEARCHING DATABASE... Found 1230 Market St. Price: $1,150,000. Rent: $4,200. Rate: 7.1%. Running logic engine..." }]);

            setTimeout(() => {
                setMessages(prev => [...prev, { type: 'ai', text: "⚠️ INSTITUTIONAL ALERT: 1230 Market St is a Net Worth Destruction trap. Wealth Gap: $3,400/mo." }]);
            }, 1500);

            setTimeout(() => {
                setMessages(prev => [...prev, { type: 'ai', text: "Arbitrage detected in neighboring ZIP 94608. Switch targets?" }]);
            }, 3000);
        }, 500);
    };

    const handleSendMessage = () => {
        if (!inputValue.trim()) return;

        const userMsg = inputValue;
        setMessages(prev => [...prev, { type: 'user', text: userMsg }]);
        setInputValue('');

        if (userMsg.toLowerCase().includes('san francisco')) {
            triggerSanFranciscoDemo();
        }
    };

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-[#030712] relative overflow-hidden">
                <BunkerOrbs />
                <div className="relative z-10 flex flex-col items-center">
                    <div className="w-24 h-24 mb-8 relative">
                        <div className="absolute inset-0 rounded-full border-2 border-[#eab308]/20 animate-pulse" />
                        <div className="absolute inset-0 rounded-full border-t-2 border-[#eab308] animate-spin" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Zap className="w-8 h-8 text-[#eab308]" />
                        </div>
                    </div>
                    <h2 className="text-white font-montserrat font-black text-xs uppercase tracking-[0.5em] mb-3 animate-pulse">
                        Connecting to the Wealth Vault...
                    </h2>
                    <p className="text-slate-600 text-[10px] uppercase font-bold tracking-widest italic">Decrypting Alpha Protocols</p>
                </div>
            </div>
        );
    }

    return (
        <div className={`flex h-screen bg-[#030712] text-slate-300 font-inter overflow-hidden overflow-x-hidden relative transition-all duration-1000 ${isAdmin ? 'ring-[3px] ring-inset-[#030712] ring-[#eab308]/30' : ''}`}>
            {/* Mobile Backdrop Overlay */}
            {isMobileSidebarOpen && (
                <div
                    className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setIsMobileSidebarOpen(false)}
                />
            )}

            {isAdmin && (
                <div className="absolute inset-0 pointer-events-none z-50">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#eab308]/5 via-transparent to-transparent opacity-50" />
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#eab308]/20 to-transparent shadow-[0_0_15px_rgba(234,179,8,0.5)]" />
                </div>
            )}
            <BunkerOrbs />

            {/* Left Nav Sidebar — w-56 for maximum single-screen density, drawer on mobile */}
            <aside className={`fixed lg:static inset-y-0 left-0 w-56 flex-shrink-0 flex flex-col border-r border-white/5 bunker-glass backdrop-blur-2xl z-50 lg:z-20 transform transition-transform duration-300 ease-in-out ${isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
                <div className="p-5 border-b border-white/5">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                            <div className="bg-[#eab308]/10 p-2.5 rounded-2xl border border-[#eab308]/20 shadow-[0_0_15px_rgba(234,179,8,0.1)]">
                                <GraduationCap className="text-[#eab308] w-6 h-6" />
                            </div>
                            <div>
                                <h1 className="font-montserrat font-black text-white text-xl tracking-tighter uppercase leading-none">Wealth</h1>
                                <p className="text-[10px] text-[#eab308] font-bold tracking-[0.4em] uppercase mt-1.5">Academy</p>
                            </div>
                        </div>
                        {/* Mobile Close Button */}
                        <button onClick={() => setIsMobileSidebarOpen(false)} className="lg:hidden p-2 text-slate-400 hover:text-white">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Alpha Widget — Dual-Metric System */}
                    <div className={`p-4 rounded-[2rem] border transition-all duration-1000 ${totalAlpha >= 997
                        ? 'bg-[#eab308]/5 border-[#eab308]/30 shadow-[0_0_50px_rgba(234,179,8,0.1)]'
                        : 'bg-slate-900/50 border-white/5'
                        }`}>
                        <p className="text-[9px] uppercase tracking-[0.25em] font-black text-slate-500 mb-3">Institutional Alpha Generated</p>
                        <div className="flex items-baseline gap-2">
                            <span className={`text-2xl font-montserrat font-black tracking-tighter ${totalAlpha >= 997 ? 'text-[#eab308]' : 'text-white'}`}>
                                ${totalAlpha.toLocaleString()}
                            </span>
                        </div>

                        {/* Secondary Metric: Tuition Recovery */}
                        <div className={`mt-4 flex items-center gap-2 px-3 py-1.5 rounded-full border w-fit transition-all ${totalAlpha >= 997
                            ? 'bg-[#eab308]/10 border-[#eab308]/25 text-[#eab308] shadow-[0_0_15px_rgba(234,179,8,0.4)] animate-pulse'
                            : 'bg-slate-800/50 border-white/5 text-slate-500'
                            }`}>
                            <CheckCircle className={`w-3.5 h-3.5 ${totalAlpha >= 997 ? 'text-[#eab308]' : 'text-slate-600'}`} />
                            <span className="text-[10px] font-black uppercase tracking-widest">
                                {totalAlpha >= 997
                                    ? `Tuition Recovered ${(totalAlpha / 997).toFixed(0)}x`
                                    : "Tuition Recovery in Progress"}
                            </span>
                        </div>
                    </div>

                    {/* Overall Progress */}
                    <div className="mt-6">
                        <div className="flex justify-between items-end mb-3">
                            <p className="text-[10px] uppercase tracking-[0.2em] font-black text-slate-600">
                                {totalProgress === 0 ? "Bunker Initialized. Awaiting first execution node." : "Global Coverage"}
                            </p>
                            <p className="text-sm font-black text-white">{totalProgress}%</p>
                        </div>
                        <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                            <div
                                className="h-full bg-gradient-to-r from-[#eab308] to-yellow-600 transition-all duration-1000"
                                style={{ width: `${totalProgress}%` }}
                            />
                        </div>
                    </div>
                </div>

                <nav className="flex-grow overflow-y-auto p-3 space-y-2 py-6 custom-scrollbar">
                    <p className="px-3 text-[10px] font-black text-slate-700 uppercase tracking-[0.4em] mb-4">Execution Nodes</p>
                    {sections.map((s, idx) => (
                        <button
                            key={s.id || idx}
                            onClick={() => s.id && handleModuleEnter(s.id)}
                            className={`w-full group text-left p-5 rounded-[2rem] flex items-center justify-between transition-all duration-500 bunker-glass backdrop-blur-xl ${activeModuleId === s.id && view === 'FOCUS'
                                ? 'bg-[#eab308]/10 border-[#eab308]/20 ring-1 ring-[#eab308]/10 shadow-[0_0_30px_rgba(234,179,8,0.1)]'
                                : 'hover:bg-white/5 border-transparent'
                                }`}
                        >
                            <div className="flex items-center gap-5">
                                <div className={`p-3 rounded-2xl transition-all duration-500 ${activeModuleId === s.id && view === 'FOCUS' ? 'bg-[#eab308] text-[#0b1120] scale-110' : 'bg-slate-900 text-slate-600 group-hover:scale-105 group-hover:text-slate-300'}`}>
                                    {s.icon}
                                </div>
                                <div>
                                    <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${activeModuleId === s.id && view === 'FOCUS' ? 'text-[#eab308]' : 'text-slate-200/50 group-hover:text-slate-200'}`}>Node 0{idx + 1}</p>
                                    <p className={`text-xs font-black uppercase tracking-wide mt-0.5 ${activeModuleId === s.id && view === 'FOCUS' ? 'text-white' : 'text-white/80 group-hover:text-white'}`}>{s.name}</p>
                                </div>
                            </div>
                            <ChevronRight className={`w-4 h-4 transition-all duration-500 ${activeModuleId === s.id && view === 'FOCUS' ? 'text-[#eab308] translate-x-1' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`} />
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/5">
                    <button
                        onClick={() => setView('ROADMAP')}
                        className={`w-full py-5 rounded-[2rem] flex items-center justify-center gap-3 border-2 transition-all duration-500 font-black uppercase tracking-[0.2em] text-[10px] ${view === 'ROADMAP' ? 'bg-[#eab308] text-[#0b1120] border-[#eab308] shadow-[0_15px_30px_rgba(234,179,8,0.2)]' : 'text-slate-600 border-white/5 hover:border-white/20 hover:text-white'}`}
                    >
                        <Layout className="w-4 h-4" />
                        Command Overview
                    </button>
                </div>
            </aside>

            {/* Main Area — fills full width when advisor is closed */}
            <main className="flex-grow relative overflow-hidden flex flex-col h-full z-10 min-w-0">

                {/* Mobile Header */}
                <header className="lg:hidden flex items-center justify-between p-4 border-b border-white/5 bunker-glass relative z-30">
                    <button onClick={() => setIsMobileSidebarOpen(true)} className="p-2 bg-white/5 rounded-xl border border-white/10 text-slate-400">
                        <Menu className="w-5 h-5" />
                    </button>
                    <div className="flex items-center gap-2">
                        <GraduationCap className="text-[#eab308] w-5 h-5" />
                        <span className="font-montserrat font-black text-white text-sm uppercase tracking-tighter">Bunker</span>
                    </div>
                    <button onClick={() => setIsAdvisorOpen(prev => !prev)} className={`p-2 rounded-xl border transition-all ${isAdvisorOpen ? 'bg-[#eab308]/10 border-[#eab308]/40 text-[#eab308]' : 'bg-white/5 border-white/10 text-slate-400'}`}>
                        <MessageSquare className="w-5 h-5" />
                    </button>
                </header>

                {/* Desktop Floating Advisor Toggle Button */}
                <button
                    onClick={() => setIsAdvisorOpen(prev => !prev)}
                    className={`hidden lg:flex absolute top-5 right-4 z-40 lg:z-30 items-center gap-2 px-3 py-2 rounded-2xl border transition-all duration-300 shadow-xl backdrop-blur-xl ${isAdvisorOpen
                        ? 'bg-[#eab308]/10 border-[#eab308]/40 text-[#eab308]'
                        : 'bg-slate-900/80 border-white/10 text-slate-400 hover:border-[#eab308]/30 hover:text-[#eab308]'
                        }`}
                    title="Toggle System Advisor"
                >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span className="text-[9px] font-black uppercase tracking-[0.2em]">Advisor</span>
                    {messages.length > 1 && !isAdvisorOpen && (
                        <span className="flex items-center justify-center w-4 h-4 bg-[#eab308] text-[#0b1120] rounded-full text-[8px] font-black">
                            {messages.length}
                        </span>
                    )}
                    <ChevronRight className={`w-3 h-3 transition-transform duration-300 ${isAdvisorOpen ? 'rotate-0' : 'rotate-180'}`} />
                </button>
                {view === 'ROADMAP' ? (
                    <div className="flex-grow p-6 lg:p-20 overflow-y-auto animate-in fade-in slide-in-from-bottom-6 duration-1000 ease-out custom-scrollbar">
                        <header className="mb-10 lg:mb-20">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#eab308]/5 border border-[#eab308]/20 text-[#eab308] text-[9px] font-black uppercase tracking-widest mb-6">
                                <Zap className="w-3.5 h-3.5 fill-current" /> Institutional Grade
                            </div>
                            <h2 className="text-3xl lg:text-6xl font-montserrat font-black text-white tracking-tighter mb-6 uppercase leading-[0.9]">Masterpiece <br className="hidden lg:block" /><span className="text-[#eab308]">Unified Bunker</span></h2>
                            <p className="text-slate-500 font-medium max-w-2xl text-base lg:text-lg leading-relaxed">
                                Deploy your capital with the precision of a family office. Complete the 16 diagnostic nodes to finalize your acquisition strategy.
                            </p>
                        </header>

                        <div className="space-y-16">
                            {sections.map(section => {
                                const progress = getSectionProgress(section.name);
                                const sectionTiles = Object.entries(tilesData).filter(([_, tile]: any) => tile.section === section.name);
                                const isSectionGold = progress.completed === progress.total && progress.total > 0;

                                return (
                                    <div key={section.name} className={`transition-all duration-1000 ${isSectionGold ? 'p-8 rounded-[3rem] bg-[#eab308]/5 border border-[#eab308]/20 shadow-[0_0_50px_rgba(234,179,8,0.05)]' : ''}`}>
                                        <DashboardSection
                                            title={section.name}
                                            icon={section.icon}
                                            completedCount={progress.completed}
                                            totalCount={progress.total}
                                        >
                                            {sectionTiles.map(([title, tile]: any) => {
                                                const baseStatus = getTileStatus(title, tile.dependencies);

                                                // Node 01 completion unlocks Node 02
                                                const pillar1Progress = getSectionProgress('Financial Foundation');
                                                const isPillar1Complete = pillar1Progress.completed === pillar1Progress.total;

                                                const finalStatus = (tile.section === 'Market Research' && !isPillar1Complete && !stressTestCompleted)
                                                    ? 'locked'
                                                    : baseStatus;

                                                return (
                                                    <Tile
                                                        key={title}
                                                        title={title}
                                                        description={tile.description}
                                                        icon={tile.icon}
                                                        cta={tile.cta}
                                                        dependencies={tile.dependencies}
                                                        diagnosticStatus={finalStatus}
                                                        onClick={() => handleTileClick(title)}
                                                    />
                                                );
                                            })}
                                        </DashboardSection>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Agent Activity Log */}
                        {agentOutputs.length > 0 && (
                            <div className="mt-20 p-10 bunker-glass rounded-[3rem]">
                                <h3 className="text-[10px] font-black text-[#eab308] uppercase tracking-[0.4em] mb-8 flex items-center gap-3">
                                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" /> Agent Execution Log
                                </h3>
                                <div className="space-y-4">
                                    {agentOutputs.slice(-4).map((output, idx) => (
                                        <div key={idx} className="font-mono text-[11px] text-slate-500 flex gap-4 py-3 border-b border-white/5 last:border-0 hover:text-slate-300 transition-colors">
                                            <span className="text-slate-700">[{14 + idx}:2{idx}:{(idx * 17) % 60}]</span>
                                            <span className="text-emerald-500/80">EXEC_CORE_THINK:</span>
                                            <span>{output}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="flex-grow animate-in slide-in-from-right-[5%] fade-in duration-1000 ease-out overflow-hidden h-full">
                        <AcademyClassroom
                            activeModuleId={activeModuleId}
                            activeLessonId={activeLessonId}
                            onBack={() => setView('ROADMAP')}
                            onLessonSelect={(lessonId) => {
                                setActiveLessonId(lessonId);
                                // Immediate Advisor Context Switch
                                const activeMod = modules.find(m => m.id === activeModuleId);
                                let contextMsg = "";

                                if (activeMod?.title === 'Financial Foundation') {
                                    if (lessonId.includes('1-1')) contextMsg = "Analyzing Sunk Costs. Alexis, do you know how much Alpha you lose every month in rent?";
                                    if (lessonId.includes('1-2')) contextMsg = "Initiating Credit Engineering. We are scrubbing your profile for institutional rates.";
                                    if (lessonId.includes('1-3')) contextMsg = "TCJA 2026 Protocol. Tax benefits are expiring, we must act now.";
                                    if (lessonId.includes('1-4')) contextMsg = "Alexis, we have reached the Hard Floor. Let’s audit your readiness. If you don’t clear the buffer, we stay in the Bunker until your math is bulletproof.";
                                } else {
                                    contextMsg = `📡 Activating Market Research Protocol for San Francisco, CA...`;
                                }
                                if (contextMsg) {
                                    setMessages(prev => [...prev, { type: 'ai', text: contextMsg }]);
                                }
                            }}
                            modules={modules as any}
                            auditData={auditData}
                            isLoading={isLoading}
                            isAdmin={isAdmin}
                            onLaunchTool={handleTileClick}
                        />
                    </div>
                )}
            </main>

            {/* System Advisor Drawer — slides in/out from right, full width on mobile */}
            <aside
                className={`fixed lg:static inset-y-0 right-0 z-50 lg:z-20 flex-shrink-0 border-l border-white/5 bunker-glass flex flex-col overflow-hidden transition-all duration-500 ease-in-out ${isAdvisorOpen ? 'w-full sm:w-80 lg:w-64 opacity-100 translate-x-0' : 'w-0 opacity-0 translate-x-full lg:translate-x-0'
                    }`}
            >
                {/* Inner wrapper prevents content from wrapping during animation on desktop */}
                <div className="w-full sm:w-80 lg:w-64 flex flex-col h-full relative">
                    {/* Mobile Close Button for Advisor */}
                    <button onClick={() => setIsAdvisorOpen(false)} className="lg:hidden absolute top-5 right-5 z-20 p-2 bg-white/5 rounded-full border border-white/10">
                        <X className="w-4 h-4 text-slate-400" />
                    </button>
                    <div className="p-5 border-b border-white/5 bg-slate-900/10">
                        <div className="flex items-center gap-6">
                            <div className="relative">
                                <div className="w-16 h-16 bg-[#eab308]/5 rounded-[1.5rem] flex items-center justify-center border border-[#eab308]/20 shadow-2xl bunker-glass">
                                    <MessageSquare className="text-[#eab308] w-8 h-8" />
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 border-4 border-slate-950 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.5)]" />
                            </div>
                            <div className="flex-grow">
                                <p className="text-xs font-black text-white uppercase tracking-[0.2em]">SYSTEM ADVISOR</p>
                                <p className="text-[10px] text-emerald-500 font-bold tracking-[0.3em] uppercase mt-1 animate-pulse">ENCRYPTION ACTIVE</p>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Admin Mode</span>
                                <button
                                    onClick={toggleAdmin}
                                    className={`w-12 h-6 rounded-full transition-all duration-500 p-1 flex items-center ${isAdmin ? 'bg-[#eab308] justify-end shadow-[0_0_15px_rgba(234,179,8,0.4)]' : 'bg-slate-800 justify-start'}`}
                                >
                                    <div className={`w-4 h-4 rounded-full bg-white shadow-md transition-transform duration-500 ${isAdmin ? 'scale-90' : 'scale-75 opacity-50'}`} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="flex-grow p-5 overflow-y-auto space-y-5 custom-scrollbar">
                        {messages.map((m, i) => (
                            <div key={i} className={`flex flex-col ${m.type === 'ai' ? 'items-start' : 'items-end'} animate-in slide-in-from-bottom-2`}>
                                <div className={`p-4 max-w-[95%] text-xs leading-relaxed font-medium ${m.type === 'ai'
                                    ? 'bg-slate-900/50 border border-white/5 text-slate-300 rounded-[2rem] rounded-tl-none shadow-xl'
                                    : 'bg-[#eab308] text-[#0b1120] font-black rounded-[2rem] rounded-tr-none shadow-xl shadow-[#eab308]/10'
                                    }`}>
                                    {m.text}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-5 mb-4 px-5">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-[#eab308]/30 to-transparent rounded-[2rem] blur opacity-0 group-focus-within:opacity-100 transition-duration-500" />
                            <div className="relative">
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    placeholder="Query the mainframe..."
                                    className="w-full bg-slate-900/50 border border-white/10 rounded-[2rem] py-5 px-8 text-xs font-bold focus:ring-1 focus:ring-[#eab308] outline-none transition-all placeholder:text-slate-600 focus:border-[#eab308]/50 text-white"
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            handleSendMessage();
                                        }
                                    }}
                                />
                                <button
                                    onClick={handleSendMessage}
                                    className="absolute right-6 top-1/2 -translate-y-1/2 text-[#eab308] font-black text-[10px] uppercase tracking-[0.3em] hover:text-white transition-colors"
                                >
                                    ENTER
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* High Performance Modal Wrapper */}
            <TileDetailModal
                isOpen={!!selectedTile}
                onClose={() => setSelectedTile(null)}
                title={selectedTile || ''}
                icon={selectedTile ? tilesData[selectedTile].icon : ''}
                isComplete={selectedTile ? getTileStatus(selectedTile, tilesData[selectedTile].dependencies) === 'completed' : false}
                onComplete={() => selectedTile && completeTile(selectedTile)}
            >
                {selectedTile && tilesData[selectedTile].component(
                    (msg: string) => processAgentOutput(msg),
                    () => completeTile(selectedTile)
                )}
            </TileDetailModal>

            <style jsx global>{`
                @font-face {
                    font-family: 'Montserrat';
                    src: url('https://fonts.googleapis.com/css2?family=Montserrat:wght@900&display=swap');
                }
                .custom-scrollbar::-webkit-scrollbar {
                    width: 4px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: rgba(234, 179, 8, 0.1);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: rgba(234, 179, 8, 0.3);
                }
            `}</style>
        </div>
    );
};

export default UnifiedWealthBunker;
