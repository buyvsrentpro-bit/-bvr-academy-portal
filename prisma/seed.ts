import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
    // 0. Create/Upsert Demo User
    const user = await prisma.user.upsert({
        where: { email: 'alexis@wealth.academy' },
        update: {},
        create: {
            email: 'alexis@wealth.academy',
            name: 'Alexis AI',
        },
    })

    // 0.1 Create/Reset Default Audit — San Francisco Case Study (Lesson 01.1 Benchmark)
    await prisma.homeAudit.deleteMany({ where: { userId: user.id } });
    await prisma.homeAudit.create({
        data: {
            propertyName: "San Francisco Case Study",
            offerPrice: 1250000,
            walkAwayNumber: 1175000,
            strategyScore: 8,
            debtDrag: 340,
            potentialSavings: 74000,
            verdict: "CONDITIONAL BUY - High Debt-Drag, strong appreciation upside",
            userId: user.id
        }
    })

    // ----------------------------------------------------
    // 1. MODULE 01: Financial Foundation
    // ----------------------------------------------------
    const module01 = await prisma.module.upsert({
        where: { order: 1 },
        update: {
            title: 'Financial Foundation',
            description: 'The Asset Manager Mindset'
        },
        create: {
            title: 'Financial Foundation',
            description: 'The Asset Manager Mindset',
            order: 1,
        },
    })

    // ----------------------------------------------------
    // 2. MODULE 02: Market Research
    // ----------------------------------------------------
    const module02 = await prisma.module.upsert({
        where: { order: 2 },
        update: {
            title: 'Market Research',
            description: 'ZIP Code Arbitrage & The Logic Engine'
        },
        create: {
            title: 'Market Research',
            description: 'ZIP Code Arbitrage & The Logic Engine',
            order: 2,
        },
    })

    // ----------------------------------------------------
    // 3. MODULE 03: Mortgage Matrix
    // ----------------------------------------------------
    const module03 = await prisma.module.upsert({
        where: { order: 3 },
        update: {
            title: 'Property Evaluation',
            description: 'Loan Estimate Audits & Junk Fee Elimination'
        },
        create: {
            title: 'Property Evaluation',
            description: 'Loan Estimate Audits & Junk Fee Elimination',
            order: 3,
        },
    })

    // ----------------------------------------------------
    // 4. MODULE 04: Closing & Wealth
    // ----------------------------------------------------
    const module04 = await prisma.module.upsert({
        where: { order: 4 },
        update: {
            title: 'Closing Process',
            description: 'Algorithmic Negotiation & Portfolio Scaling'
        },
        create: {
            title: 'Closing Process',
            description: 'Algorithmic Negotiation & Portfolio Scaling',
            order: 4,
        },
    })

    // ----------------------------------------------------
    // LESSONS for Module 01: Financial Foundation
    // ----------------------------------------------------
    console.log('Seed: Clearing old lessons for Module 01...');
    await prisma.lesson.deleteMany({ where: { moduleId: module01.id } });

    const lessonsM1 = [
        {
            title: '1.1: The Asset Manager Mindset',
            video_url: 'https://www.loom.com/embed/04d606a697c24328a0021785fde6f4a1?hide_share=true&hide_title=true&hide_owner=true&hideEmbedTopBar=true',
            pdf_url: 'Mindset_Audit.pdf',
            content: `## Strategic Briefing: The Asset Manager Protocol
**Duration: 01:48 | Focus: Capital Velocity & Opportunity Cost**

### Key Tactical Pillars:
1. **The Emotion Disadvantage:** Traditional buying focuses on 'dream homes'; Institutional buying focuses on '30-year debt contracts.'
2. **Asset Velocity:** Amateurs see Equity; we see **Liquidity.** Do not fire your capital from your wealth engine.
3. **The $1M Loss:** Quantifying the opportunity cost of a $100k down payment @ 8% CAGR over 30 years (~$1,006,265).
4. **The Debt Drag:** Identifying the PITI weight that traps capital in bricks instead of the market.

### Execution Orders:
* **Download:** The Mindset Audit PDF (01.1-A).
* **Analyze:** Your 'Million Dollar Fire' using the formula provided.
* **Execute:** Move to Node 01.2 (Budget Calculator) only after your Mindset Audit is signed.`,
            isLocked: false,
            orderIndex: 0
        },
        {
            title: '1.2: Credit Engineering & Debt Architecture',
            video_url: 'https://www.loom.com/embed/77eb1456acfa43dba67ba8915ac3ddf6?hide_share=true&hide_title=true&hide_owner=true&hideEmbedTopBar=true',
            pdf_url: 'Credit_Tier_Roadmap.pdf',
            content: "## Tier 1 Protocol\n\nBanks are retailers; we adopt the wholesaler's strategy. We teach you to present your file with the same mathematical precision that wholesale brokers use to secure institutional pricing. We utilize our custom 'Credit Score Simulator' to bridge the gap between 'Good' (700) and 'Elite' (760). \n\n**The 0.5% Rate Delta:** A 0.5% difference in your mortgage rate on a $500k loan saves you **$60,120** in interest over the life of the loan. This lesson covers the exact architectural steps to perform Credit Profile Optimization and hit the 760 threshold for institutional pricing.",
            isLocked: false,
            orderIndex: 1
        },
        {
            title: '1.3: The 2026 Tax Recovery Protocol',
            video_url: 'https://www.loom.com/embed/827c618f083843e8bf989f3dec57454c?hide_share=true&hide_title=true&hide_owner=true&hideEmbedTopBar=true',
            pdf_url: '2026_Recovery_Blueprint.pdf',
            content: "## The 2026 Tax Recovery Protocol\n**Focus: Reclaiming your 2025 tax bill through strategic 2026 debt placement.**\n\n### Strategic Briefing:\nThe 2017 Tax Cuts and Jobs Act (TCJA) has already sunset. The standard deduction has dropped, and your primary tax shield is under attack. Amateurs are panicking; we are pivoting. \n\nWe don't just 'buy houses'—we place debt strategically to offset the 2026 tax liability. This protocol analyzes how to leverage mortgage interest and SALT deductions to reclaim your 2025 tax bill through institutional-grade structuring. If you are not maximizing your 2026 tax offset math, you are leaking wealth.",
            isLocked: false,
            orderIndex: 2
        },
        {
            title: '1.4: Green Light Protocol: The Walk-Away Number',
            video_url: 'https://www.loom.com/embed/80001126191040bf87fabf3f3c979d06?hide_share=true&hide_title=true&hide_owner=true&hideEmbedTopBar=true',
            pdf_url: 'Final_Readiness_Checklist.pdf',
            content: `## The Hard Floor Protocol

Emotion is the enemy of ROI. In the 'Green Light' phase, the Logic Engine enforces a **MANDATORY HOLD** order if:
1. Your Debt-to-Income (DTI) ratio exceeds **36%**.
2. Your Cash Reserves are less than **6 months** of projected PITI.

Amateurs negotiate with hope; we negotiate with a Hard Floor. If the math doesn't clear the buffer, we walk. No exceptions.`,
            isLocked: true,
            orderIndex: 3
        },
    ]

    for (const lesson of lessonsM1) {
        await prisma.lesson.create({
            data: { ...lesson, moduleId: module01.id },
        })
    }

    // ----------------------------------------------------
    // LESSONS for Module 02: Market Research
    // ----------------------------------------------------
    if (module02) {
        console.log('Seed: Clearing old lessons for Module 02...');
        await prisma.lesson.deleteMany({ where: { moduleId: module02.id } });

        const lessonsM2 = [
            {
                title: '2.1: Asset Selection Algorithm',
                video_url: 'asset-selection.mp4',
                pdf_url: 'Selection_Filter_Matrix.xlsx',
                content: "## Algorithmic Selection\n\nFiltering 10,000 listings down to the 3 that actually meet institutional standards. We use the **Vulnerability Matrix** to find motivated sellers and mispriced assets. If it's not a 'distress' or 'arbitrage' play, it doesn't enter our pipeline.",
                isLocked: true,
                orderIndex: 0
            },
            {
                title: '2.2: ZIP Code Arbitrage (Rent-to-Price)',
                video_url: 'zip-arbitrage.mp4',
                pdf_url: 'Arbitrage_Density_Report.pdf',
                content: "## ZIP Arbitrage\n\nReal estate is local, but arbitrage is mathematical. We identify ZIP codes where the **Rent-to-Price Ratio** is disconnected from historical norms. This is how we generate 'Instant Equity' on the buy side, ensuring you are underpaying for the cash flow potential.",
                isLocked: true,
                orderIndex: 1
            },
            {
                title: '2.3: Fear Cycle Identification',
                video_url: 'fear-cycle.mp4',
                pdf_url: 'Market_Cycle_Analysis.pdf',
                content: "## Timing the Fear\n\nRetail buyers wait for the 'Green Light' from the media; institutional players buy when the media is screaming 'Crash'. We teach you to read the **Sentiment Delta** and the **Inventory Stagnation Index** to buy at the absolute bottom of local fear cycles.",
                isLocked: true,
                orderIndex: 2
            },
            {
                title: '2.4: Activating Lead Hunter Pro',
                video_url: 'lead-hunter.mp4',
                pdf_url: 'Hunter_Bot_Instructions.json',
                content: "## Lead Hunter Automation\n\nStop scrolling manually. We activate the **Lead Hunter Bot** to scrape off-market data and 'Pocket Listings'. This protocol identifies assets before they hit the retail MLS, giving you a 48-hour head start on every high-alpha deal in your target ZIP.",
                isLocked: true,
                orderIndex: 3
            },
        ]

        for (const lesson of lessonsM2) {
            await prisma.lesson.create({
                data: { ...lesson, moduleId: module02.id },
            })
        }
    }

    // ----------------------------------------------------
    // LESSONS for Module 03: Mortgage Matrix
    // ----------------------------------------------------
    if (module03) {
        console.log('Seed: Clearing old lessons for Module 03...');
        await prisma.lesson.deleteMany({ where: { moduleId: module03.id } });

        const lessonsM3 = [
            {
                title: '3.1: Section C Audit (Junk Fee Extraction)',
                video_url: 'section-c-audit.mp4',
                pdf_url: 'Junk_Fee_Checklist.json',
                content: "## The Section C Audit\n\nLenders hide their profit in the 'Third Party' fees. We perform a forensic audit of the **Loan Estimate (LE)**. Learn to identify 'Doc Prep', 'Admin', and 'Underwriting' markups that are purely negotiable. This lesson saves you an average of $2,400 per closing.",
                isLocked: true,
                orderIndex: 0
            },
            {
                title: '3.2: Points vs. Liquidity Mathematics',
                video_url: 'points-liquidity.mp4',
                pdf_url: 'Points_Breakeven_Calculator.xlsx',
                content: "## The Math of Points\n\nIs a 0.5% rate reduction worth $6,000 in cash? Usually, the answer is no. We calculate the **Liquidity Breakeven Point**. Learn when to pay for 'Discount Points' and when to hoard your cash for Asset #2. Most retail buyers get tricked into buying points that take 8 years to pay off.",
                isLocked: true,
                orderIndex: 1
            },
            {
                title: '3.3: The Anti-Bank Script',
                video_url: 'anti-bank-script.mp4',
                pdf_url: 'Lender_Negotiation_Script.pdf',
                content: "## The Anti-Bank Script\n\nWords carry weight. We provide the exact **Institutional Negotiation Scripts** used to pit lenders against each other. If you don't make the Loan Officer nervous about losing the deal, you're paying too much. This is how we force 'Tier 1' pricing on retail profiles.",
                isLocked: true,
                orderIndex: 2
            },
            {
                title: '3.4: Final Loan Estimate Validation',
                video_url: 'le-validation.mp4',
                pdf_url: 'Final_Audit_Protocol.pdf',
                content: "## Final Validation\n\nThe LE must match the CD (Closing Disclosure) exactly. Any 'drift' in the numbers is a red flag for last-minute lender profit-taking. We run the **Final Parity Audit** to ensure your cash-to-close is within $1 of the initial strategy.",
                isLocked: true,
                orderIndex: 3
            },
        ]

        for (const lesson of lessonsM3) {
            await prisma.lesson.create({
                data: { ...lesson, moduleId: module03.id },
            })
        }
    }

    // ----------------------------------------------------
    // LESSONS for Module 04: Closing & Wealth
    // ----------------------------------------------------
    if (module04) {
        console.log('Seed: Clearing old lessons for Module 04...');
        await prisma.lesson.deleteMany({ where: { moduleId: module04.id } });

        const lessonsM4 = [
            {
                title: '4.1: Algorithmic Negotiation',
                video_url: 'algo-negotiation.mp4',
                pdf_url: 'Counter_Offer_Logic.pdf',
                content: "## Data-Driven Bidding\n\nEmotion is the enemy of ROI. We use the **Logic Engine Output** as our bidding shield. If the seller wants $900k but the math says $845k is the max yield point, we don't budge. Learn to use the 'Repair Credit' as a tactical weapon to extract more alpha after the contract is signed.",
                isLocked: true,
                orderIndex: 0
            },
            {
                title: '4.2: The Art of Retreat (Walk-Away No.)',
                video_url: 'walk-away.mp4',
                pdf_url: 'Deal_Kill_Checklist.json',
                content: "## Tactical Retreat\n\nYour greatest power is your willingness to leave. We establish the **Walk-Away Protocol**. If the 'Modernization Credit' or 'Inspection Gap' exceeds our risk threshold, we kill the deal instantly. We show you how to walk away without losing your EMD.",
                isLocked: true,
                orderIndex: 1
            },
            {
                title: '4.3: Tax Shield Maximization (Cost Seg)',
                video_url: 'tax-shield.mp4',
                pdf_url: 'Cost_Seg_Matrix.xlsx',
                content: "## Accelerating Wealth\n\nMost homeowners wait 27.5 years to depreciate. Institutional players use **Cost Segregation** to accelerate that into Year 1. We show you how to wipe out your tax liability by reclassifying lighting fixtures, flooring, and landscaping as 5-year assets. This is the engine of wealth.",
                isLocked: true,
                orderIndex: 2
            },
            {
                title: '4.4: Scaling to Asset #2',
                video_url: 'scaling-asset-2.mp4',
                pdf_url: 'Portfolio_Scaling_Roadmap.pdf',
                content: "## The Velocity of Capital\n\nAsset #1 is just the base camp. We analyze the **Portfolio Velocity Protocol**—using the forced equity and tax savings from Deal 1 to buy Deal 2 within 18 months. This is how you build a real estate empire starting from a single primary residence.",
                isLocked: true,
                orderIndex: 3
            },
        ]

        for (const lesson of lessonsM4) {
            await prisma.lesson.create({
                data: { ...lesson, moduleId: module04.id },
            })
        }
    }

    console.log('Seed: User, Audit, 4 Pillars and 16 ANGLO-MARKET Lessons created/verified successfully.')
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
