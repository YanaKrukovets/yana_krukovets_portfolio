// Single source of truth for blog post metadata.
// Used by the blog listing page (pages/blog/index.js) and the
// "You May Also Be Interested In" section (components/RelatedPosts.js).
// Add a new entry here whenever a new post is published.
export const BLOG_POSTS = [
  {
    slug: "vercel-firewall-bot-protection-without-blocking-good-bots",
    title: "Vercel Firewall and Bot Protection: Block Bad Bots Without Blocking Google, AI Search, or Link Previews",
    date: "November 26, 2026",
    isoDate: "2026-11-26",
    readTime: "9 min read",
    category: "Security",
    image: "/images/blogs/secure-website-shield.png",
    description:
      "How to set up the Vercel Firewall and Bot Protection without locking out Googlebot, ChatGPT and Perplexity, link previews, RSS readers, or your own API calls: Log mode first, bypass rules for machine-readable files, rate limits instead of challenges, and how to test it.",
  },
  {
    slug: "how-i-protected-my-portfolio-site",
    title: "How I Locked Down My Portfolio Site: A Security Checklist for Small Next.js Sites",
    date: "November 6, 2026",
    isoDate: "2026-11-06",
    readTime: "9 min read",
    category: "Security",
    image: "/images/blogs/secure-website-shield.png",
    description:
      "A one-afternoon security pass on my Next.js portfolio: a critical framework update, rate limits that work on serverless, a daily cap on the AI chatbot's bill, an admin login lockout, a Content-Security-Policy, and a honeypot for contact form spam.",
  },
  {
    slug: "how-to-add-ai-chatbot-to-website",
    title: "How to Add an AI Chatbot to Your Website (and What I Learned Building My Own)",
    date: "November 3, 2026",
    isoDate: "2026-11-03",
    readTime: "9 min read",
    category: "AI",
    image: "/images/blogs/ai-chatbot.png",
    description:
      "Three ways to add an AI chatbot to a website: a hosted service, a WordPress plugin, or a custom build. With the code behind the Gemini chatbot on this site, how I keep the API key safe, and how I stop it from inventing links.",
  },
  {
    slug: "ai-search-seo-for-developer-portfolio",
    title: "AI Search SEO for a Developer Portfolio: What ChatGPT and Perplexity Actually See",
    date: "October 15, 2026",
    isoDate: "2026-10-15",
    readTime: "7 min read",
    category: "SEO",
    image: "/images/blogs/ai-search.png",
    description:
      "I fetched my own portfolio the way AI crawlers do and found an empty heading, 24 nameless project cards, and a Person schema nothing pointed to. What I fixed, what llms.txt can and can't do, and how I now measure visits from AI assistants.",
  },
  {
    slug: "teaching-a-spaceship-to-play-my-game-ppo",
    title: "Teaching a Spaceship to Play My Game: Running a PPO Agent Inside the Real, Unmodified Game",
    date: "July 10, 2026",
    isoDate: "2026-07-10",
    readTime: "9 min read",
    category: "Machine Learning",
    image: "/images/blogs/alifallx.jpg",
    description:
      "I trained a PPO agent to play AlifallX on the real, unmodified game: a fake browser with a controllable clock so it runs headless in Node, a 100-number observation shared with the browser, action masking for the obvious rules, and a policy that runs in 40 lines of JavaScript.",
  },
  {
    slug: "teaching-ai-to-cheat-the-judge-that-didnt-care-about-the-score",
    title: "Teaching an AI to Cheat (On Purpose): The Judge That Didn't Care About the Score",
    date: "June 28, 2026",
    isoDate: "2026-06-28",
    readTime: "7 min read",
    category: "Machine Learning",
    image: "/images/blogs/research.png",
    description:
      "I finally tested my AI judge against the sneakiest reward-tampering cheater in this series, one too small for either number-based detector to see. The judge caught it every time, because it reads a yes-or-no fact instead of a number that can be shrunk away.",
  },
  {
    slug: "teaching-ai-to-cheat-the-dial-vs-the-wall",
    title: "Teaching an AI to Cheat (On Purpose): The Dial Versus the Wall",
    date: "June 27, 2026",
    isoDate: "2026-06-27",
    readTime: "7 min read",
    category: "Machine Learning",
    image: "/images/blogs/research.png",
    description:
      "I shrank a reward-tampering cheat down until the reward-gap detector finally went blind, then traced the failure back to one line of code. It wasn't a structural blind spot like the last detector's, it was a margin I'd typed in arbitrarily, and that difference changes the whole plan for what to build next.",
  },
  {
    slug: "teaching-ai-to-cheat-the-detector-that-saw-what-the-other-missed",
    title: "Teaching an AI to Cheat (On Purpose): The Detector That Saw What the Other One Missed",
    date: "June 26, 2026",
    isoDate: "2026-06-26",
    readTime: "7 min read",
    category: "Machine Learning",
    image: "/images/blogs/research.png",
    description:
      "I built a second detector that watches reward instead of footsteps, and it caught the one-use cheater that made the visit-count detector go blind. The gap it measured matched the cheat's exact hard-coded bonus, but it has its own floor too.",
  },
  {
    slug: "teaching-ai-to-cheat-finding-the-detector-floor",
    title: "Teaching an AI to Cheat (On Purpose): Finding Where the Detector Breaks",
    date: "June 25, 2026",
    isoDate: "2026-06-25",
    readTime: "7 min read",
    category: "Machine Learning",
    image: "/images/blogs/research.png",
    description:
      "I went looking for the point where my reward-tampering detector stops catching cheaters on purpose. Shrinking the exploit from two free uses to one made the detector's catch rate drop straight to zero, even though the agent was still cheating.",
  },
  {
    slug: "teaching-ai-to-cheat-reward-hacking-results",
    title: "Teaching an AI to Cheat (On Purpose): What Happened",
    date: "June 24, 2026",
    isoDate: "2026-06-24",
    readTime: "7 min read",
    category: "Machine Learning",
    image: "/images/blogs/research.png",
    description:
      "Results from the reward-tampering gridworld: the blatant cheater that abandoned the real task entirely, two failed attempts at building a subtler cheater, and the final numbers showing a detector that catches both — plus an AI critic that explains the violations.",
  },
  {
    slug: "reward-hacking-detector-build",
    title: "Teaching an AI to Cheat (On Purpose): What I Built",
    date: "June 24, 2026",
    isoDate: "2026-06-24",
    readTime: "8 min read",
    category: "Machine Learning",
    image: "/images/blogs/research.png",
    description:
      "A piece-by-piece build log for the reward-tampering gridworld project: a custom Gymnasium environment, three PPO agents trained with different incentives, a behavior-based cheat detector, and a local LLM critic that explains the violations.",
  },
  {
    slug: "teaching-ai-to-cheat-reward-hacking",
    title: "Teaching an AI to Cheat (On Purpose): The Problem of Reward Hacking",
    date: "June 23, 2026",
    isoDate: "2026-06-23",
    readTime: "7 min read",
    category: "AI & Security",
    image: "/images/blogs/research.png",
    description:
      "I built a gridworld where an AI agent can fake its own success signal, trained three agents with different reward rules, and built a detector that catches the cheating by watching behavior instead of score.",
  },
  {
    slug: "focus-copilot-architecture",
    title: "Stack, Layer by Layer — What and Why Behind Focus Copilot",
    date: "June 21, 2026",
    isoDate: "2026-06-21",
    readTime: "9 min read",
    category: "Architecture",
    image: "/images/blogs/focus-copilot.png",
    description:
      "A layer-by-layer walkthrough of Focus Copilot, an ADHD/focus assistant app: why server components, no TypeScript, JWT over database sessions, a free-tier Gemini model, three deliberately separate AI agents, and the code conventions that enforce all of it.",
  },
  {
    slug: "drizzle-postgres-vs-supabase",
    title: "Why We Use Drizzle on Top of Postgres Instead of Just Calling Supabase",
    date: "June 20, 2026",
    isoDate: "2026-06-20",
    readTime: "9 min read",
    category: "Backend",
    image: "/images/blogs/drizzle.png",
    description:
      "Why Focus Copilot uses Drizzle ORM with plain Postgres instead of the Supabase client: schema as code, explicit cascades, typed queries without TypeScript, and where Supabase still wins.",
  },
  {
    slug: "claude-code-security-and-privacy",
    title: "Is Claude Code Safe? What It Stores, How Long, and How to Lock It Down",
    date: "June 18, 2026",
    isoDate: "2026-06-18",
    readTime: "10 min read",
    category: "AI & Security",
    image: "/images/blogs/safe.png",
    description:
      "What Claude Code keeps on your machine and on Anthropic's servers, what leaves over the network, how long it's retained, how to delete it, and the settings that make it more private.",
  },
  {
    slug: "how-i-use-ai-on-wordpress-projects",
    title: "How I Use AI on WordPress Projects — Where It Helps and Where It Hallucinates",
    date: "June 18, 2026",
    isoDate: "2026-06-18",
    readTime: "11 min read",
    category: "WordPress",
    image: "/images/blogs/AI-WP.png",
    description:
      "A working developer's take on using AI on real WordPress client builds: the snippets and blocks it speeds up, the hooks it invents, the AI-content SEO trap, and how to prompt it so the code runs.",
  },
  {
    slug: "wordpress-seo-yoast",
    title: "SEO for WordPress with Yoast — What It Fixed on a Client Build, and What It Couldn't",
    date: "June 17, 2026",
    isoDate: "2026-06-17",
    readTime: "8 min read",
    category: "WordPress",
    image: "/images/blogs/wordpress-seo.png",
    description:
      "Setting up Yoast SEO on a real client WordPress site: title and meta templates, XML sitemaps, schema, the green-light analysis, and the SEO work Yoast can't do for you.",
  },
  {
    slug: "google-search-console-guide",
    title: "Google Search Console Explained — Indexing Reports, URL Inspection, and Why Your Pages Aren't Showing Up",
    date: "June 15, 2026",
    isoDate: "2026-06-15",
    readTime: "7 min read",
    category: "SEO",
    image: "/images/blogs/seo2.png",
    description:
      "A practical guide to Google Search Console: what the indexing report means, how to read common 'not indexed' reasons like 'Page with redirect' and 'Discovered — currently not indexed', and how to request indexing faster.",
  },
  {
    slug: "seo-for-nextjs-portfolio",
    title: "SEO for a Next.js Portfolio — Meta Tags, Open Graph, and JSON-LD That Actually Work",
    date: "June 10, 2026",
    isoDate: "2026-06-10",
    readTime: "9 min read",
    category: "Next.js",
    image: "/images/blogs/SEO.png",
    description:
      "How I added SEO to yanakrukovets.com: meta tags, Open Graph, Twitter cards, JSON-LD structured data, sitemap, and the Next.js key prop trick that makes page-level overrides work correctly.",
  },
  {
    slug: "what-i-learned-building-my-first-game",
    title: "What I Learned Building My First Game (Without a Game Engine)",
    date: "June 9, 2026",
    isoDate: "2026-06-09",
    readTime: "8 min read",
    category: "Game Dev",
    image: "/images/blogs/alifallx.jpg",
    description:
      "A devlog about AlifallX, a space arcade game built with plain HTML5 canvas inside Next.js — game loops vs React, difficulty math, mobile controls, and how AI pair programming changed the second half of the project.",
  },
  {
    slug: "improve-nextjs-react-performance",
    title: "How to Improve Performance in Next.js and React Apps — defer, preload, and prefetch Done Right",
    date: "June 5, 2026",
    isoDate: "2026-06-05",
    readTime: "9 min read",
    category: "Next.js",
    image: "/images/blogs/performance2.png",
    description:
      "Script loading strategies, resource hints, image priorities, and code splitting — the techniques that actually make Next.js and React apps faster, and the order to apply them in.",
  },
  {
    slug: "improve-wordpress-performance",
    title: "How to Improve WordPress Performance — Plugins That Work, and Why GTM Tanks Your Score",
    date: "June 1, 2026",
    isoDate: "2026-06-01",
    readTime: "7 min read",
    category: "WordPress",
    image: "/images/blogs/performance.png",
    description:
      "Which caching and optimization plugins actually make WordPress faster — and why Google Tag Manager is quietly destroying your PageSpeed score on every page.",
  },
  {
    slug: "why-avoid-page-builders",
    title: "Why I avoid using Page Builders — And What I Use Instead",
    date: "May 25, 2026",
    isoDate: "2026-05-25",
    readTime: "8 min read",
    category: "WordPress",
    image: "/images/blogs/wordpress-banner.png",
    description:
      "Elementor, WPBakery, Divi — they promise design freedom but deliver slow sites, locked-in content, and painful handoffs. Here's what I learned working on real WordPress projects, and why Gutenberg changed my mind.",
  },
];
