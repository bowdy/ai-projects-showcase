export interface Project {
  name: string;
  description: string;
  codeSnippet: string;
  tags: string[];
  screenshot?: string;
  url?: string;
}

export interface Category {
  title: string;
  projects: Project[];
}

export const categories: Category[] = [
  {
    title: "Web Apps",
    projects: [
      {
        name: "Discovery Call Prep",
        description: "Multi-tenant SaaS frontend for the discovery call preparation pipeline. Manage bookings, view research results, and access prep documents.",
        codeSnippet: ``,
        tags: ["Next.js", "TypeScript", "Vercel"],
        screenshot: "/screenshots/discovery-call-prep.png",
        url: "https://frontend-nine-mu-23.vercel.app/",
      },
      {
        name: "SFC Schools Heatmap",
        description: "Interactive UK heatmap of Smartphone Free Childhood Parent Pact sign-ups by school. Built with Leaflet.js and deployed to Vercel.",
        codeSnippet: ``,
        tags: ["Leaflet.js", "HTML", "Python", "Vercel"],
        screenshot: "/screenshots/sfc-schools-heatmap.png",
        url: "https://sfc-schools-heatmap.vercel.app/",
      },
      {
        name: "Digital Creator Club",
        description: "Creator community platform built with Next.js. Features member profiles, content sharing, and community engagement tools with Manyforce branding.",
        codeSnippet: ``,
        tags: ["Next.js", "TypeScript", "Tailwind", "Vercel"],
        screenshot: "/screenshots/digital-creator-club.png",
        url: "https://manyforce-creator-club.vercel.app/",
      },
      {
        name: "Palantir Clone",
        description: "Data analytics and visualization dashboard with geospatial mapping. Dark tactical theme with neon accents, built with React and TypeScript.",
        codeSnippet: ``,
        tags: ["React", "TypeScript", "Vite", "Tailwind", "Vercel"],
        screenshot: "/screenshots/ai-agencies-directory.png",
        url: "https://ai-agencies-directory-on1brce5c-rich-bowdlers-projects.vercel.app/",
      },
      {
        name: "SEO SaaS Tool",
        description: "Next.js frontend for the SEO agent suite. Modern UI with shadcn/ui components, light/dark mode, and Oklch color system.",
        codeSnippet: ``,
        tags: ["Next.js", "shadcn/ui", "Tailwind", "Vercel"],
        screenshot: "/screenshots/seo-saas.png",
        url: "https://seo-saas-pearl.vercel.app/",
      },
      {
        name: "AEO Tool",
        description: "Frontend for Answer Engine Optimization analysis. Users submit their URL and receive a complete AEO audit with actionable deliverables.",
        codeSnippet: ``,
        tags: ["Next.js", "TypeScript", "Tailwind", "Vercel"],
        screenshot: "/screenshots/aeo-tool.png",
        url: "https://aeo-tool-five.vercel.app/",
      },
      {
        name: "Cold Email Calculator",
        description: "Next.js pricing and ROI calculator for cold email campaigns. Helps prospects understand the value proposition with interactive inputs.",
        codeSnippet: ``,
        tags: ["Next.js", "TypeScript", "Vercel"],
        screenshot: "/screenshots/cold-email-calculator.png",
        url: "https://cold-email-calculator.vercel.app/",
      },
      {
        name: "Reddit Leads App",
        description: "Reddit lead generation at scale with a Vercel-deployed frontend. Scrapes, filters, and exports qualified leads from targeted subreddits.",
        codeSnippet: ``,
        tags: ["Next.js", "Vercel", "Web Scraping"],
        screenshot: "/screenshots/reddit-lead-finder.png",
        url: "https://reddit-lead-finder-tool.vercel.app/",
      },
      {
        name: "Claude Choo Choo",
        description: "Landing page for a custom notification sound that alerts Claude Code users when the AI is waiting for input. Includes audio preview and setup instructions.",
        codeSnippet: ``,
        tags: ["HTML", "CSS", "JavaScript", "Vercel"],
        screenshot: "/screenshots/claude-choo-choo.png",
        url: "https://claude-choo-choo.vercel.app/",
      },
      {
        name: "Coffee Quiz",
        description: "Interactive personality quiz that matches users to their perfect coffee type through 7 lifestyle questions. Displays ranked results with personalised recommendations.",
        codeSnippet: ``,
        tags: ["Next.js", "React", "TypeScript", "Tailwind", "Vercel"],
        screenshot: "/screenshots/quiz-project.png",
        url: "https://quiz-project-sigma-two.vercel.app/",
      },
    ],
  },
  {
    title: "API Endpoints",
    projects: [
      {
        name: "Cold Email Reply Classifier",
        description: "Classifies inbound cold email replies by sentiment and generates draft responses automatically. Handles positive interest, objections, referrals, and unsubscribes.",
        codeSnippet: `<span class="code-keyword">POST</span> /classify-reply
<span class="code-comment">// Response:</span>
{
  <span class="code-string">"sentiment"</span>: <span class="code-string">"positive_interest"</span>,
  <span class="code-string">"confidence"</span>: 0.95,
  <span class="code-string">"draft_reply"</span>: <span class="code-string">"Hey John..."</span>
}`,
        tags: ["Modal", "Claude API", "FastAPI", "n8n"],
      },
      {
        name: "SmartLead Reply Classifier",
        description: "Multi-layer email filtering with OOO detection, self-reply protection across 30 domains, dedup caching, and booking-focused reply generation.",
        codeSnippet: `<span class="code-comment"># Multi-layer filtering</span>
<span class="code-keyword">if</span> is_own_domain(email):
    <span class="code-keyword">return</span> skip
<span class="code-keyword">if</span> is_ooo(body):
    <span class="code-keyword">return</span> <span class="code-string">"automated_ooo"</span>
<span class="code-keyword">if</span> is_duplicate(lead, 24h):
    <span class="code-keyword">return</span> skip`,
        tags: ["Modal", "Claude API", "SmartLead", "n8n"],
      },
      {
        name: "Discovery Call Prep",
        description: "Multi-tenant SaaS that pulls cal.com bookings, researches attendees via web scraping, generates Word prep docs, and posts summaries to Slack. Includes Stripe billing.",
        codeSnippet: `<span class="code-keyword">POST</span> /api
{<span class="code-string">"action"</span>: <span class="code-string">"trigger"</span>}

<span class="code-comment">// Pipeline:</span>
Cal.com → Research → Word Doc → Slack
<span class="code-comment">// Cron: hourly on weekdays</span>`,
        tags: ["Modal", "Claude API", "Slack", "Cal.com", "Stripe"],
      },
      {
        name: "AEO Domination",
        description: "Full Answer Engine Optimization package: website analysis, press releases, FAQ content, JSON-LD schema, AI crawler directives, directory submissions, and monitoring kit.",
        codeSnippet: `<span class="code-comment">// 7 deliverables in one call:</span>
→ Press release (400-700 words)
→ FAQ + FAQPage schema
→ JSON-LD (Org, Product, HowTo)
→ robots.txt for AI crawlers
→ llms.txt specification
→ Directory copy
→ Monitoring prompts`,
        tags: ["Modal", "Claude API", "SEO", "Schema.org"],
      },
      {
        name: "SEO Agent Suite",
        description: "End-to-end SEO automation: keyword research, content calendar planning, AI article generation, and direct WordPress publishing. Fully autonomous pipeline.",
        codeSnippet: `<span class="code-keyword">POST</span> /api
{<span class="code-string">"action"</span>: <span class="code-string">"run_pipeline"</span>}

<span class="code-comment">// Autonomous flow:</span>
Keywords → Plan → Generate → Publish
<span class="code-comment">// Direct to WordPress</span>`,
        tags: ["Modal", "Claude API", "WordPress", "SEO"],
      },
      {
        name: "Newsletter Suite",
        description: "Four interconnected apps that source, curate, generate, and publish newsletters across 7 channels: Medium, Substack, LinkedIn, Twitter, Instagram, email (Buttondown), and print (Lulu).",
        codeSnippet: `<span class="code-comment"># 4 apps × 7 channels</span>
newsletter-source   → Aggregate
newsletter-curate   → Filter
newsletter-generate → Write + Images
newsletter-publish  → <span class="code-string">7 platforms</span>`,
        tags: ["Modal", "Claude API", "Medium", "Substack", "Buttondown"],
      },
      {
        name: "Content Pipeline",
        description: "Generate platform-specific content from a single idea. Outputs tailored posts for LinkedIn, Twitter threads, and Beehiiv newsletters with appropriate formatting for each.",
        codeSnippet: `<span class="code-keyword">POST</span> /generate-content
{<span class="code-string">"idea"</span>: <span class="code-string">"AI is transforming..."</span>}

<span class="code-comment">// Returns:</span>
→ LinkedIn post (150-300 words)
→ Twitter thread (5-7 tweets)
→ Beehiiv HTML newsletter`,
        tags: ["Modal", "Claude API", "LinkedIn", "Twitter", "Beehiiv"],
      },
      {
        name: "Supabase Leads Database",
        description: "Upload leads with intelligent column mapping across 30+ aliases, automatic phone/email normalization, and CSV/Excel parsing. Central lead management system.",
        codeSnippet: `<span class="code-comment"># Smart column mapping</span>
<span class="code-string">"email_address"</span> → email
<span class="code-string">"phone_number"</span> → phone
<span class="code-string">"company"</span>     → company_name
<span class="code-comment"># 30+ aliases auto-mapped</span>`,
        tags: ["Modal", "Supabase", "pandas", "FastAPI"],
      },
      {
        name: "Proposal Generator",
        description: "Generate proposals from Fathom call recordings. Lists recent meetings, analyses transcripts, and creates formatted Google Docs proposals that are auto-shared.",
        codeSnippet: `<span class="code-keyword">POST</span> /generate-proposal
<span class="code-comment">// Pipeline:</span>
Fathom Call → Transcript
  → Claude Analysis
  → Google Docs
  → Auto-share link`,
        tags: ["Modal", "Claude API", "Fathom", "Google Docs"],
      },
      {
        name: "AI Audit System",
        description: "Record AI interaction transcripts via webhook, capture frontend sessions, trigger Claude analysis pipeline, and serve structured audit results via API.",
        codeSnippet: `<span class="code-keyword">POST</span> /webhook  <span class="code-comment"># LOGIN|CHAT|LOGOUT</span>
<span class="code-keyword">POST</span> /transcript-sync
<span class="code-keyword">POST</span> /analyze   <span class="code-comment"># Claude pipeline</span>
<span class="code-keyword">GET</span>  /results   <span class="code-comment"># Fetch analysis</span>`,
        tags: ["Modal", "Claude API", "FastAPI", "Webhooks"],
      },
    ],
  },
  {
    title: "Marketing & Strategy",
    projects: [
      {
        name: "Manyforce Marketing Plan",
        description: "Full B2B marketing strategy for Manyforce AI consultancy. Includes persona development, content planning, channel strategy, and campaign frameworks.",
        codeSnippet: `<span class="code-comment"># WAT Framework</span>
workflows/
  → persona-research.md
  → content-calendar.md
  → campaign-launch.md
tools/
  → competitor_analysis.py`,
        tags: ["WAT Framework", "Marketing", "Claude Code"],
      },
      {
        name: "Voop Marketing",
        description: "B2C marketing strategy for Voop, a family phone network product. Parent-focused positioning, campaign development, and multi-channel content planning.",
        codeSnippet: `<span class="code-comment"># B2C Marketing</span>
Target: Parents
Channels:
  → Social (Instagram, FB)
  → Content Marketing
  → Community Building`,
        tags: ["WAT Framework", "B2C", "Marketing"],
      },
      {
        name: "Cold Email Infrastructure",
        description: "End-to-end cold email automation setup. Domain rotation, mailbox warming, sequence management, and reply handling infrastructure.",
        codeSnippet: `<span class="code-comment"># Infrastructure stack</span>
Domains → Warm-up → Sequences
  → Send → Track → Classify
  → Auto-reply / Escalate`,
        tags: ["SmartLead", "Modal", "Automation"],
      },
      {
        name: "Reddit Lead Generation",
        description: "Scrape Reddit for qualified leads at scale. Identifies buying signals in posts and comments, scores leads, and exports to the CRM pipeline.",
        codeSnippet: `<span class="code-comment"># Lead scoring</span>
<span class="code-keyword">for</span> post <span class="code-keyword">in</span> subreddit.search():
    score = intent_score(post)
    <span class="code-keyword">if</span> score > threshold:
        leads.append(post.author)`,
        tags: ["Python", "Web Scraping", "Apify", "Supabase"],
      },
      {
        name: "Signal-Based Outreach",
        description: "Trigger personalised outreach based on buying signals. Monitors events like job postings, funding rounds, and tech stack changes to time outreach perfectly.",
        codeSnippet: `<span class="code-comment"># Signal triggers</span>
→ New job posting (hiring)
→ Funding round announced
→ Tech stack change detected
→ <span class="code-keyword">Auto-trigger</span> outreach`,
        tags: ["Automation", "n8n", "Claude API"],
      },
    ],
  },
  {
    title: "Content & Media",
    projects: [
      {
        name: "YouTube → Podcast Syndication",
        description: "Repurpose YouTube content as podcasts with auto-generated artwork. Extracts audio, generates cover art, and publishes to podcast directories.",
        codeSnippet: `<span class="code-comment"># Pipeline</span>
YouTube video
  → Extract audio
  → Generate artwork (Modal)
  → RSS feed
  → Podcast directories`,
        tags: ["Modal", "Python", "Pillow", "RSS"],
      },
      {
        name: "Riverside → YouTube",
        description: "Convert Riverside.fm recordings to YouTube-ready content. Handles video processing, thumbnail generation, and metadata formatting.",
        codeSnippet: `<span class="code-comment"># Recording pipeline</span>
Riverside.fm export
  → Process video
  → Generate thumbnail
  → Format metadata
  → Upload to YouTube`,
        tags: ["Python", "Video Processing", "YouTube API"],
      },
      {
        name: "YouTube → Book",
        description: "Convert YouTube content into book format. Transcribes videos, structures content into chapters, and generates a formatted manuscript.",
        codeSnippet: `<span class="code-comment"># Content transformation</span>
Videos → Transcribe
  → Structure chapters
  → Edit & format
  → Generate manuscript`,
        tags: ["Claude API", "Python", "Content"],
      },
      {
        name: "Social Media Engine",
        description: "Multi-platform social content automation. Create once, distribute everywhere with platform-specific formatting and scheduling.",
        codeSnippet: `<span class="code-comment"># One idea → many platforms</span>
idea = <span class="code-string">"AI automation tip"</span>
→ LinkedIn (long-form)
→ Twitter (thread)
→ Instagram (carousel)
→ Newsletter (deep-dive)`,
        tags: ["Automation", "Blotato", "Typefully"],
      },
      {
        name: "Podcast Guest Outreach",
        description: "Automated podcast booking workflows. Research shows, craft personalised pitches, manage follow-ups, and track booking status.",
        codeSnippet: `<span class="code-comment"># Outreach flow</span>
Research podcasts
  → Score relevance
  → Craft pitch (Claude)
  → Send & follow up
  → Track bookings`,
        tags: ["Automation", "Claude API", "n8n"],
      },
    ],
  },
  {
    title: "Client Projects",
    projects: [
      {
        name: "Marygrove",
        description: "Video script generation, revision, and validation with credit tracking. Complete content production pipeline for the Marygrove client with usage monitoring.",
        codeSnippet: `<span class="code-comment"># 4 Modal endpoints</span>
marygrove-script-gen
marygrove-script-revise
marygrove-validate-video
marygrove-credit-tracker`,
        tags: ["Modal", "Claude API", "Video", "Client"],
      },
      {
        name: "Mustin LinkedIn",
        description: "LinkedIn content strategy and automation for the Mustin client. Content creation, scheduling, and engagement tracking tailored to their industry.",
        codeSnippet: `<span class="code-comment"># LinkedIn automation</span>
Content calendar
  → Generate posts (Claude)
  → Schedule publishing
  → Track engagement`,
        tags: ["LinkedIn", "Claude API", "Client"],
      },
      {
        name: "Brett Mal Ads Agency",
        description: "Ads agency automation workflows. Campaign management, creative generation, and performance reporting for the Brett Mal agency.",
        codeSnippet: `<span class="code-comment"># Agency automation</span>
Campaign setup
  → Creative generation
  → A/B test variants
  → Performance reports`,
        tags: ["Advertising", "Automation", "Client"],
      },
    ],
  },
  {
    title: "Tools & Integrations",
    projects: [
      {
        name: "Apple Notes MCP",
        description: "Model Context Protocol server for Apple Notes. Bridges Apple Notes with Claude Code, enabling AI-powered note management and content generation.",
        codeSnippet: `<span class="code-comment"># MCP Server</span>
<span class="code-keyword">@mcp.tool</span>()
<span class="code-keyword">def</span> read_notes():
    <span class="code-comment"># Bridge Apple Notes → Claude</span>
    <span class="code-keyword">return</span> apple_notes.fetch()`,
        tags: ["MCP", "Python", "Apple Notes"],
      },
      {
        name: "Obsidian + Claude Code",
        description: "Obsidian knowledge base integration with Claude Code. Connect your PKM system to AI workflows for research, writing, and knowledge synthesis.",
        codeSnippet: `<span class="code-comment"># Knowledge bridge</span>
Obsidian vault
  → Claude Code context
  → Research & synthesise
  → Write back to vault`,
        tags: ["Obsidian", "Claude Code", "PKM"],
      },
      {
        name: "Telegram Connection",
        description: "Telegram bot integration for workflow notifications and commands. Send alerts, receive instructions, and trigger automations via Telegram.",
        codeSnippet: `<span class="code-comment"># Telegram bot</span>
<span class="code-keyword">@bot</span>.command(<span class="code-string">"trigger"</span>)
<span class="code-keyword">async def</span> handle(msg):
    result = run_workflow()
    <span class="code-keyword">await</span> bot.send(result)`,
        tags: ["Telegram", "Python", "Bot"],
      },
      {
        name: "AI Landscape Tracker",
        description: "Track AI tools and industry developments. Monitors new releases, funding rounds, and trend shifts across the AI ecosystem.",
        codeSnippet: `<span class="code-comment"># Track AI ecosystem</span>
Sources:
  → Product Hunt launches
  → GitHub trending
  → Funding announcements
  → Research papers`,
        tags: ["Web Scraping", "Claude API", "Research"],
      },
      {
        name: "LiGo (LinkedIn)",
        description: "LinkedIn automation tool for connection management, content distribution, and engagement tracking at scale.",
        codeSnippet: `<span class="code-comment"># LinkedIn automation</span>
Connect → Engage → Convert
  → Profile visits
  → Content likes
  → DM sequences`,
        tags: ["LinkedIn", "Automation", "Python"],
      },
    ],
  },
  {
    title: "Teaching & Templates",
    projects: [
      {
        name: "Claude Code for Everyone",
        description: "Educational course on Claude Code fundamentals. Covers file exploration, agents, custom sub-agents, and CLAUDE.md patterns through a hands-on coffee shop case study.",
        codeSnippet: `<span class="code-comment"># Course modules</span>
Module 1: Foundations
Module 2: Agents & Tools
<span class="code-comment">// Case study:</span>
Basecamp Coffee loyalty program`,
        tags: ["Education", "Claude Code", "Course"],
      },
      {
        name: "Claude Code for Marketers",
        description: "Interactive marketing course with hands-on projects. Teaches marketers to use Claude Code for content, strategy, and automation through guided exercises.",
        codeSnippet: `<span class="code-comment"># Slash commands</span>
/prime    → Set up workspace
/create-plan → Strategy doc
/implement  → Execute tasks
<span class="code-comment"># Learn by doing</span>`,
        tags: ["Education", "Marketing", "Claude Code"],
      },
      {
        name: "Workspace Template",
        description: "Reusable Claude Code workspace template with pre-built slash commands, WAT framework structure, and best practices baked in.",
        codeSnippet: `<span class="code-comment"># Template structure</span>
CLAUDE.md        <span class="code-comment"># Instructions</span>
workflows/       <span class="code-comment"># SOPs</span>
tools/           <span class="code-comment"># Python scripts</span>
.claude/commands <span class="code-comment"># Slash cmds</span>`,
        tags: ["Template", "WAT Framework", "Claude Code"],
      },
      {
        name: "Ross & Mike Workflows",
        description: "Planning techniques lesson covering Ask User Question patterns, slop-in/slop-out methodology, and proposal generation from call recordings.",
        codeSnippet: `<span class="code-comment"># Key patterns taught</span>
1. Ask User Question → Align
2. Slop in / Slop out
3. Fathom → Proposal pipeline
<span class="code-comment"># Live demo workflow</span>`,
        tags: ["Education", "Workshops", "Claude Code"],
      },
    ],
  },
  {
    title: "Business Systems",
    projects: [
      {
        name: "Automated AI Agency",
        description: "Fully automated agency operations with email copywriter, niche scorer, and reply classifier. Three Modal endpoints working together as an autonomous sales machine.",
        codeSnippet: `<span class="code-comment"># 3 autonomous endpoints</span>
reply-classifier  → Triage
email-copywriter  → Personalise
niche-scorer      → Prioritise
<span class="code-comment"># = Autonomous sales</span>`,
        tags: ["Modal", "Claude API", "Agency", "Automation"],
      },
      {
        name: "Niche Selection Tool",
        description: "Research and score business niches for opportunity. Evaluates market size, competition, AI readiness, and monetisation potential to find the best targets.",
        codeSnippet: `<span class="code-comment"># Scoring criteria</span>
market_size      × 0.25
competition      × 0.20
ai_readiness     × 0.30
monetisation     × 0.25
<span class="code-comment"># → Ranked opportunities</span>`,
        tags: ["Claude API", "Research", "Strategy"],
      },
      {
        name: "Bertie Website",
        description: "Website build for the Bertie brand. Frontend design and development with responsive layouts and brand-consistent styling.",
        codeSnippet: `<span class="code-comment">&lt;!-- Bertie brand site --&gt;</span>
&lt;<span class="code-keyword">header</span>&gt;
  &lt;<span class="code-keyword">nav</span>&gt;...&lt;/<span class="code-keyword">nav</span>&gt;
  &lt;<span class="code-keyword">hero</span>&gt;...&lt;/<span class="code-keyword">hero</span>&gt;
&lt;/<span class="code-keyword">header</span>&gt;`,
        tags: ["HTML", "CSS", "Frontend"],
      },
      {
        name: "Bertie TTRS Promo Video",
        description: "Promotional video generation for Bertie/TTRS. AI-assisted script writing, storyboarding, and video production pipeline.",
        codeSnippet: `<span class="code-comment"># Video pipeline</span>
Script (Claude)
  → Storyboard
  → Generate scenes
  → Assemble promo`,
        tags: ["Video", "Claude API", "HeyGen"],
      },
      {
        name: "Voop 90-Day Plan",
        description: "Growth strategy and planning for Voop. Covers product milestones, marketing sprints, user acquisition targets, and KPIs across a 90-day horizon.",
        codeSnippet: `<span class="code-comment"># 90-day roadmap</span>
Days 1-30:  Foundation
Days 31-60: Growth
Days 61-90: Scale
<span class="code-comment"># KPIs tracked weekly</span>`,
        tags: ["Strategy", "Planning", "Growth"],
      },
    ],
  },
];
