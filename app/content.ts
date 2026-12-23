export const profile = {
  name: "Fenil Shah",
  role: "Frontend-focused full-stack engineer",
  location: "Ahmedabad, India",
  email: "fenilshah23398@gmail.com",
  // Set NEXT_PUBLIC_SITE_URL to your domain once deployed.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  tagline: "Builder, trader, startup enthusiast.",
  intro:
    "I love taking products from 0 to 1. I build end to end, from the first commit to scale, and helped grow one product past $2B in assets.",
  // Keyword-rich summary for search engines and resume parsers.
  summary:
    "Frontend-focused full-stack engineer with 6+ years of experience building trading, DeFi and fintech products with React, Next.js and TypeScript, backed by Node.js and MongoDB. As the founding frontend engineer at KernelDAO, I architected the frontends of Kelp, Kernel and GAIN, which grew from zero to more than $2B in assets. I ship production interfaces across EVM chains, L2s and Solana: swap and bridge flows, wallet integrations, design systems and real-time market data over WebSockets. I also trade actively, which shapes how I design trading interfaces.",
  links: [
    { label: "Email", href: "mailto:fenilshah23398@gmail.com" },
    // Hidden for now: { label: "Kaliber on X", href: "https://x.com/play_kaliber" },
    { label: "LinkedIn", href: "https://linkedin.com/in/fenil-shah-928609171" },
    { label: "GitHub", href: "https://github.com/fenil233" },
    // Hidden for now: { label: "Resume", href: "/fenil-shah-resume.pdf" },
  ],
};

export const venture = {
  name: "Kaliber",
  role: "Solo builder, product and engineering",
  kind: "Independent project",
  start: "07/26",
  end: "Present",
  from: "2026-07",
  href: "https://www.kaliber.fun/",
  x: "https://x.com/play_kaliber",
  handle: "@play_kaliber",
  oneLiner: "A peer-to-peer price prediction platform on Base, where the closest calls win.",
  // Only work that exists in the codebase today.
  built: [
    "Building the product from 0 to 1 on my own, owning product design, frontend architecture, backend services and smart contracts.",
    "Designed prediction rooms, entry and lock flows, ranking with tie-breaks, and a floor-and-decay payout model that guarantees every winner a profit.",
    "Building the Next.js app with live room rankings over WebSockets and wallet onboarding through Privy, wagmi and viem.",
    "Building TypeScript backend services on PostgreSQL: a Fastify API, a Socket.io gateway, an on-chain event indexer and settlement workers.",
    "Writing Solidity contracts for room escrow, a test stablecoin and a faucet, tested with Foundry, settled by Chainlink prices with Merkle-verified payouts.",
    "Building an admin panel for rooms, wallets and metrics, with a payout simulator.",
  ],
  next: "Public testnet on Base Sepolia with free test USDC and points, then growth campaigns and sports predictions.",
};

export type Job = {
  company: string;
  href: string;
  title: string;
  location: string;
  start: string;
  end: string;
  from: string; // YYYY-MM
  to: string | null; // null means present
  about: string;
  points: string[];
};

export const jobs: Job[] = [
  {
    company: "KernelDAO",
    href: "https://kerneldao.com/",
    title: "Senior Software Engineer, Full Stack",
    location: "Remote",
    start: "12/23",
    end: "06/26",
    from: "2023-12",
    to: "2026-06",
    about:
      "Restaking platform behind Kelp, Kernel and GAIN.",
    points: [
      "Joined as the first frontend engineer and architected the frontend for every major product, taking Kelp, Kernel and GAIN from launch to more than $2B in assets under management.",
      "Designed and developed Node.js and MongoDB REST APIs for returns, assets under management and integrations, with standardized responses and CMS-driven content.",
      "Built the Kelp restaking app in Next.js and TypeScript, using TanStack Query for server state and showing yield and asset data across multiple networks.",
      "Shipped swap and bridge interfaces for Kelp's liquid restaking token across EVM chains and L2s, with wallet connection, authentication and transaction flows built on ethers.js, wagmi and Privy.",
      "Led GAIN, a yield product, from first design to production launch.",
      "Created the Kernel design system and component library in Storybook, adopted as the UI standard across the company.",
      "Integrated 6+ external networks into the products, extending their reach.",
          ],
  },
  {
    company: "Stader Labs",
    href: "https://www.staderlabs.com/",
    title: "Software Engineer, Full Stack",
    location: "Remote",
    start: "07/22",
    end: "12/23",
    from: "2022-07",
    to: "2023-12",
    about:
      "Multi-chain staking and yield platform with a global user base.",
    points: [
      "Architected the frontend for multiple staking platforms, surfacing real-time on-chain data and backend services.",
      "Built Cabbage, a Solana memecoin trading app with real-time token discovery and live price feeds over WebSockets, using @solana/web3.js, Solana Wallet Adapter and SPL Token.",
      "Raised PageSpeed from grade C to grade A with code splitting, lazy loading and render-path optimization, improving organic search rankings.",
      "Integrated a headless CMS across all staking platforms so content teams could publish without engineers.",
      "Built the Node.js and MongoDB services behind the staking dashboards, serving returns, assets under management and partner integration data.",
      "Introduced coding standards, code reviews and unit test coverage across all products.",
    ],
  },
  {
    company: "Tekion",
    href: "https://www.tekion.com/",
    title: "Software Engineer, Frontend",
    location: "Bangalore, India",
    start: "10/21",
    end: "06/22",
    from: "2021-10",
    to: "2022-06",
    about:
      "AI-powered retail platform for automotive dealerships across North America.",
    points: [
      "Built data-heavy UI components for the Dealer Management System (DMS) in React and Redux, presenting large datasets with statistical insights.",
      "Improved page performance by 20% by removing unnecessary re-renders, applying memoization and tightening component lifecycles.",
    ],
  },
  {
    company: "Pirimid Fintech",
    href: "https://pirimid.com/",
    title: "Software Engineer, Full Stack",
    location: "Ahmedabad, India",
    start: "05/20",
    end: "10/21",
    from: "2020-05",
    to: "2021-10",
    about:
      "Professional trading and portfolio management tools.",
    points: [
      "Developed the frontend of Blackstar's portfolio management platform with React, Redux and Ant Design.",
      "Integrated new crypto exchanges into Quadency, a professional digital asset trading terminal, and built unified Node.js exchange APIs.",
      "Built interactive AI model prototypes for client-facing fintech proofs of concept.",
    ],
  },
];

export const note = {
  label: "currently:",
  lines: ["building Kaliber from 0 to 1,", "owning the product, engineering", "and everything in between"],
};

export type Domain = { name: string; text: string; where: string };

export const domains: { group: string; items: Domain[] }[] = [
  {
    group: "Software and product engineering",
    items: [
      { name: "Fintech", text: "Trading, portfolio and investment products for professional and retail users.", where: "Pirimid Fintech, Stader Labs, KernelDAO" },
      { name: "Trading platforms", text: "A multi-exchange trading terminal with unified Node.js exchange APIs, plus trading interfaces and bots.", where: "Pirimid Fintech, side projects" },
      { name: "SaaS", text: "Dealer management system screens handling large datasets for dealerships across North America.", where: "Tekion" },
      { name: "Portfolio management", text: "Holdings and performance views for a portfolio management platform.", where: "Pirimid Fintech" },
      { name: "Real-time applications", text: "Live prices, rankings and market data streamed over WebSockets.", where: "Stader Labs, Kaliber, side projects" },
      { name: "Performance and SEO", text: "Code splitting, lazy loading and render tuning: PageSpeed C to A, and 20% faster pages.", where: "Stader Labs, Tekion" },
      { name: "Design systems", text: "Component libraries and standards in Storybook, adopted across the company.", where: "KernelDAO" },
    ],
  },
  {
    group: "Web3 and blockchain",
    items: [
      { name: "DeFi", text: "Swap, bridge, deposit and withdrawal flows for yield products.", where: "KernelDAO, Stader Labs" },
      { name: "Liquid staking", text: "Staking dashboards showing returns and assets under management in real time.", where: "Stader Labs" },
      { name: "Restaking", text: "Restaked token accounting and yield across multiple networks.", where: "KernelDAO" },
      { name: "Wallet integrations", text: "Wallet connection, authentication and transaction flows with ethers.js, wagmi, Privy and Solana Wallet Adapter.", where: "KernelDAO, Stader Labs, Kaliber" },
      { name: "Multichain applications", text: "Products spanning EVM chains, L2s and Solana, with 6+ networks integrated.", where: "KernelDAO, Stader Labs" },
      { name: "Prediction markets", text: "Pari-mutuel rooms, oracle settlement, payouts and live rankings.", where: "Kaliber" },
    ],
  },
];

export const projects: { name: string; href: string; display: string; repo?: string; description: string; shows: string }[] = [
  {
    name: "Trading UI",
    href: "https://trading-ui-theta.vercel.app/",
    display: "trading-ui-theta.vercel.app",
    // Add a repo link here once the code is public: repo: "https://github.com/...",
    description: "Real-time trading interface with live Binance market data over WebSockets and a virtual order book.",
    shows: "Frontend architecture, real-time data",
  },
  {
    name: "Crypto trading bot",
    href: "https://crypto-bot-trading-theta.vercel.app/",
    display: "crypto-bot-trading-theta.vercel.app",
    description: "Indicator-based automated trading on Aster, with API integration, strategy execution, backtesting and live monitoring.",
    shows: "Backend logic, automation, integrations",
  },
  {
    name: "Lemon UI",
    href: "https://lemon-ui.vercel.app/web3-animated/perps",
    display: "lemon-ui.vercel.app",
    description: "Reusable, animated React component library for Web3 apps, with customizable themes and drop-in components.",
    shows: "Component architecture, design systems",
  },
];
export const skills = [
  {
    group: "Frontend",
    items:
      "React, Next.js, TypeScript, JavaScript, Redux, Zustand, TanStack Query, Tailwind CSS, shadcn/ui, Storybook, Ant Design",
  },
  {
    group: "Backend",
    items: "Node.js, Fastify, MongoDB, PostgreSQL, REST APIs, WebSockets, Socket.io, headless CMS",
  },
  { group: "Languages", items: "TypeScript, JavaScript (ES2022+), Solidity, HTML5, CSS3" },
  {
    group: "Web3",
    items:
      "EVM, L2s, ethers.js, viem, wagmi, Privy, Foundry, Chainlink, Solana, @solana/web3.js, Solana Wallet Adapter, wallet integrations",
  },
  {
    group: "Engineering",
    items:
      "System design, frontend architecture, performance optimization, API design, design systems, code reviews, unit testing",
  },
];
