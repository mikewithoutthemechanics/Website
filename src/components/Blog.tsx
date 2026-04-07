import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Calendar, Clock } from 'lucide-react';

const ease = [0.16, 1, 0.3, 1] as const;

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: string;
  content: string;
}

const posts: Post[] = [
  {
    slug: "ai-is-making-junior-developers-dangerous",
    title: "AI Is Making Junior Developers Dangerous (And That's a Problem)",
    excerpt: "AI code completion means junior devs can ship more — but it also means they can ship garbage faster than ever. Here's why the real skill is knowing what's wrong.",
    date: "7 April 2026",
    readTime: "5 min",
    tag: "Software Development",
    content: `We hired a junior developer last year. Good fundamentals, solid understanding of React, decent at problem-solving. Six months ago, they'd have been happy to get a code review every few days.

Now? They ship code that looks like it was written by a senior. Clean syntax. Proper patterns. Even some TypeScript generics.

The problem? They don't understand half of what they're shipping.

AI code completion tools — Cursor, GitHub Copilot, Windsurf — have compressed the gap between "can write code" and "understands code." A junior developer can now produce output that looks indistinguishable from something written by someone with 5 years of experience.

That's the danger.

The value of a senior developer was never about writing code. It was about knowing when code is wrong, why it's wrong, and what to do instead. The senior developer catches the edge cases, the security flaws, the performance bottlenecks, the architectural decisions that bite you in 6 months.

Now junior developers ship code that looks great but has:
- Subtle security vulnerabilities the AI didn't flag
- Performance issues that won't show up until you're at scale
- Architectural decisions that make future changes painful
- Dependencies that will break in 6 months without anyone noticing

The AI doesn't know your codebase's quirks. It doesn't know your team's conventions. It doesn't know the business logic that makes your app behave differently from a generic example.

The developers who thrive with AI aren't the ones who use it most. They're the ones who can review what AI produces — who can spot the subtly wrong code, ask the right questions, and guide the AI toward better solutions.

That's the skill that's becoming rare. Not "can you write code." Can you judge code?

The junior developers who learn this will skip ahead of their peers. The ones who just trust the AI will produce a lot of impressive-looking output that costs more to fix than it did to build.

AI made developers more productive. It also made it harder to tell the good ones from the dangerous ones.`
  },
  {
  {
    slug: "ai-overwhelm-smes-real-talk",
    title: "The AI Overwhelm Is Real — And Most 'Experts' Aren't Helping",
    excerpt: "Every week someone tells an SME owner they 'need AI.' Nobody explains what that actually means. Here's the honest conversation most people are too afraid to have.",
    date: "6 April 2026",
    readTime: "5 min",
    tag: "SME & AI",
    content: `Every SME owner we've talked to in the last six months has the same look when AI comes up. Not excitement. Not fear. Exhaustion.

"Everyone keeps telling me I need AI. Nobody tells me what for."

That's the problem. The AI industry has convinced itself that every business needs AI, without bothering to explain which problems AI actually solves. The result? SME owners feel behind, confused, and wisely skeptical.

Let's be honest about what AI actually does well for most SMEs:

It automates stuff that's repetitive. Not "exciting" work — the stuff that's boring enough that your team makes mistakes doing it. Parsing invoices, responding to common questions, scheduling, data entry. That's where AI earns its keep.

It analyses data you already have. Most SMEs have data scattered across QuickBooks, their CRM, WhatsApp, and half a dozen spreadsheets. AI can make sense of it. But only if the data exists and is somewhat organized.

It handles customer queries at scale. Not "complex" queries — the ones that are the same question asked 50 times a day. "Where's my order?" "What are your hours?" "Do you have this in stock?"

What AI doesn't do:

It doesn't fix a broken business model. If your fundamentals are wrong, AI just automulates your failure faster.

It doesn't replace human judgment on important decisions. AI can suggest, but the owner still decides.

It doesn't work without structure. If your processes are chaos, AI will just automate chaos with extra steps.

Here's the uncomfortable truth: most SME owners don't need an AI strategy. They need to fix 2-3 operational problems that are costing them time and money. If AI helps with those, great. If not, don't force it.

The best SMEs we've worked with didn't adopt AI because it was trendy. They adopted it because they had a specific pain point — too much admin, too many missed follow-ups, too much data entry — and AI happened to solve it.

Start with the problem. Not the technology.`
  },
  {
    slug: "r5000-automation-beat-r500000-build",
    title: "The R5,000 Automation That Beat Our R500,000 Build",
    excerpt: "We spent half a million on custom software for a client. Then we built a R5,000 n8n workflow that did the same thing. Here's what we learned.",
    date: "5 April 2026",
    readTime: "6 min",
    tag: "Business & Automation",
    content: `We built a R500,000 custom software platform for a healthcare clinic in Johannesburg. Twelve months of development, three developers, two missed deadlines, and one client who eventually asked: "Can you just make it send WhatsApp reminders like my personal phone does?"

We could have told them it was more complex than that. Instead, we listened.

Within two weeks, we built an n8n workflow that:
- Pulled appointment data from their existing calendar
- Sent WhatsApp reminders 24 hours and 2 hours before each slot
- Handled confirmations and cancellations automatically
- Re-booked no-shows from a waiting list

Total cost: R5,000 (including our time to set it up).

The R500,000 platform still exists. It's great for reporting, inventory, billing, all the things custom software does well. But the feature that actually changed the clinic's daily operations — the thing that stopped 40% of their no-shows — cost 1% of the original build.

This isn't a story about choosing cheap over expensive. It's about choosing the right tool for the right problem.

The clinic didn't need a new system. They needed less friction in an existing workflow. That's what most SMEs need. Not another platform. Not another login. Just less manual work on the tools they already have.

The R500,000 build wasn't a waste. It handled what it needed to handle. But if we'd started with the R5,000 workflow, we'd have solved the immediate pain faster, proved value sooner, and built the bigger system around what actually mattered.

Start small. Solve real problems. Then build around the solution.`
  },
  {
    slug: "ai-search-engine-optimisation-ao",
    title: "AI Search Engine Optimisation: The New Rules Most SMEs Don't Know About",
    excerpt: "When users search on ChatGPT and Perplexity instead of Google, traditional SEO stops working. Here's how to get found in the AI era.",
    date: "4 April 2026",
    readTime: "5 min",
    tag: "AI & SEO",
    content: `Your SEO strategy probably looks like: keywords, backlinks, meta tags, page speed. All valid — but increasingly irrelevant for a growing chunk of your potential customers.

The shift is happening fast. "Where can I get a birthday cake in Cape Town?" is no longer just a Google search. It's a question asked to ChatGPT, Claude, Perplexity, Apple's AI, Google AI Overview, and dozens of others. Each answer is different. Each answer determines whether your business exists for that user.

Traditional SEO optimised for Googlebot. AI SEO optimises for AI agents.

Here's what matters now:

Clear, direct answers. Not keyword-stuffed paragraphs. If someone asks "what's the best accounting software for a small construction company," the AI reads your content and extracts an answer. Make that easy. Write the question, then write the answer directly below it.

Citations and authority. AI agents reference sources. If your content appears in industry publications, gets mentioned by other businesses, or appears in structured data — you're more likely to be quoted. Build mentions, not just links.

Structured content wins. FAQs, numbered lists, clear headings. The AI needs to find the specific answer inside your page. Don't hide it in a wall of text.

Location still matters — differently. Rather than "near me" searches, users ask AI "accountant in Durban who handles restaurants." Your Google Business profile, your service pages, your about page — they all get read as a package. Make sure they agree on what you do.

The SMEs that figure this out first will have a massive advantage. While competitors are still obsessing over meta descriptions, you'll be getting recommended by the AI your customers actually ask.`
  },
  {
    slug: "why-south-african-tech-matters",
    title: "Why South African Tech Companies Are About to Have a Moment",
    excerpt: "Global VCs are finally paying attention to SA startups. Here's why the next decade belongs to local tech.",
    date: "3 April 2026",
    readTime: "5 min",
    tag: "South Africa & Tech",
    content: `South Africa has always had the talent. The problem was the market — too small for global players to care about, too formal for local startups to access easily.

That's changing fast.

Stripe, Uber, Amazon, and Microsoft have all set up or expanded operations in Cape Town and Johannesburg over the past three years. Not as charity — because the talent pool is real, and the opportunity is real.

But here's what's more interesting: the problems South African businesses solve are increasingly universal. A fintech solution built for a township spaza shop has more in common with emerging markets across Africa than it does with a Silicon Valley startup solving parking meter problems.

The R&D tax incentive is pulling global companies to set up R&D centres locally. The remote work revolution means South African developers are now on global payrolls, building global products, from home. The rand's weakness makes local teams cost-effective without sacrificing quality.

We're seeing a new generation of SA founders who:
- Think globally from day one
- Build for African problems that have global parallels
- Use modern tools (AI, no-code, cloud) to move faster than legacy competitors
- Understand both corporate and township markets

The opportunity isn't about becoming the next "African Silicon Valley." It's about the fact that South African teams understand markets, languages, and infrastructures that the rest of the world is just starting to figure out.

The next wave of South African tech companies won't just be "good for South Africa." They'll be genuinely good. And the world is starting to notice.`
  },
  {
    slug: "custom-software-is-dead-long-live-custom-software",
    title: "Custom Software Is Dead. Long Live Custom Software.",
    excerpt: "The phrase 'custom software' means something different now than it did five years ago. Here's the new reality.",
    date: "2 April 2026",
    readTime: "5 min",
    tag: "Software Development",
    content: `When someone says "we need custom software," they usually mean one of three things:

1. "We need something that doesn't exist." (Usually wrong — it exists, they just haven't found it.)
2. "We need our existing tools to talk to each other." (Usually right, usually underestimating how much this matters.)
3. "We need to replace a broken process with something that actually works." (Almost always right, and almost always the real problem.)

The issue isn't that custom software is bad. It's that "custom software" has become code for "expensive, slow, and risky." And for most SMEs, the alternative — generic SaaS — is either too rigid, too expensive per user, or too much overhead for what they actually need.

The new sweet spot is composable: take existing tools, connect them with workflows, add AI where it helps, and build only what genuinely doesn't exist.

A logistics company doesn't need a custom fleet management system. They need their QuickBooks to talk to their WhatsApp, their GPS tracker to feed their invoices, and an AI to handle "where's my delivery" queries.

That's not a R2 million build. That's a R50,000 integration with some automation on top.

The best developers today aren't the ones who can build anything. They're the ones who know when not to build. Who can look at a business problem, identify the 10% that's actually unique, and solve that — while leveraging the 90% that already exists.

Custom software isn't dead. The idea that you need to build everything from scratch — that's what died.`
  },
  {
    slug: "ai-assistants-not-replacements",
    title: "AI Won't Replace Your Staff. The Staff Who Use AI Will Replace Those Who Don't.",
    excerpt: "The threat isn't unemployment. It's irrelevance. Here's why the AI revolution favour the curious.",
    date: "1 April 2026",
    readTime: "5 min",
    tag: "AI & Work",
    content: `Every technological revolution follows the same pattern: the people who adopt it get more productive, the people who resist get displaced, and everyone else spends time arguing about whether it's real.

We're in that argument phase with AI right now.

The difference with AI compared to previous tech shifts is speed. The printing press took centuries to change education. The internet took a decade to change retail. AI is changing both in months.

But here's what's often missed: AI isn't replacing jobs. It's replacing tasks. And the people who understand that — who can identify which parts of their work are repetitive, structured, and automatable — are already ahead.

A junior accountant who uses AI to draft reconciliation reports while they focus on exception handling is worth three of someone doing it manually. A salesperson using AI to research prospects before every call is beating the one who winges it. A developer using AI to scaffold code is shipping faster than the one who types everything from scratch.

This isn't about being "techy." It's about being curious. The staff member who asks "can AI help with this?" every week is already ahead of the one who thinks AI is either magic or a gimmick.

For SMEs, this is actually good news. You don't have the budget to hire more staff. But you can invest in making your existing staff better. One afternoon of AI training, combined with access to the right tools, can transform output more than any hiring decision.

The companies that thrive won't be the ones with the most AI. They'll be the ones whose people use AI the most effectively. And that starts with curiosity, not fear.`
  },
  {
    slug: "the-integration-economy",
    title: "The Integration Economy: Why Your Next R100K Should Go to Connecting Tools, Not Buying New Ones",
    excerpt: "Most SMEs have 10-15 tools that don't talk to each other. That's where the ROI is.",
    date: "31 March 2026",
    readTime: "5 min",
    tag: "Business & Automation",
    content: `QuickBooks, Salesforce, HubSpot, Mailchimp, Shopify, WhatsApp Business, Google Workspace, Xero, Pipedrive, Zoho, CRM, accounting, email, e-commerce, support — the average SME has tools scattered everywhere.

Each one solves a problem. None of them talk to each other.

The result: manual data entry, duplicated effort, sync errors, and decision-making based on incomplete data. Your sales team updates Salesforce while your accounts team lives in Xero, and your marketing team swears by different numbers from Mailchimp.

Here's the uncomfortable truth: you probably don't need another tool. You need your existing tools to share data.

An integration economy works like this:
- When a deal closes in your CRM, the invoice is auto-generated in your accounting software
- When a payment clears, the deal is marked as won and the customer is sent onboarding materials
- When a customer submits a support ticket, their full history (from sales, billing, and previous tickets) is available to the support agent instantly

None of this requires custom development. It requires understanding your tools, knowing what APIs and integrations exist, and building the bridges.

The ROI is immediate and measurable. Time saved on manual entry. Errors eliminated from duplicated data. Decisions made faster from real-time visibility.

The next R100K you spend on technology should go to connecting what you already have — not buying more things that will also become islands.`
  },
  {
    slug: "no-code-revolution-south-africa",
    title: "The No-Code Revolution Is Quietly Fixing South African Businesses",
    excerpt: "You don't need a developer to automate your business. You need to know which tools to use.",
    date: "30 March 2026",
    readTime: "5 min",
    tag: "No-Code & Automation",
    content: `There's a quiet revolution happening in SMEs across South Africa. It's not happening in boardrooms or tech conferences. It's happening in back offices, spaza shops, and agency owners' spare bedrooms — where someone discovered that they can build what they need without writing code.

Tools like Make (formerly Integromat), n8n, Zapier, Bubble, and Glide have changed the equation. The question is no longer "can we afford to build this?" It's "can we afford not to?"

A Cape Town marketing agency uses Glide to track client deliverables — no developer needed, R2,000/month instead of R20,000 for custom development. A Durban logistics company uses n8n to auto-process WhatsApp orders into their dispatch system, cutting order processing time from 45 minutes to 3 minutes. A Johannesburg consultancy uses Airtable to manage their entire pipeline, from lead to invoice, for the cost of a Netflix subscription.

The key isn't the tool. It's knowing which tool fits which problem.

- Automations (data moving between apps): Make, n8n, Zapier
- Internal tools (dashboards, tracking, simple databases): Glide, Airtable, Softr
- Customer-facing apps (portals, client areas): Bubble, FlutterFlow
- Workflow management (approvals, pipelines): Notion, ClickUp, Smartsheet

Most SMEs don't need a developer. They need someone who can look at their process, identify the bottlenecks, and map them to the right tool.

That's the real opportunity. Not teaching everyone to code — teaching them that they already have the power to solve their own problems.`
  },
  {
    slug: "your-next-customer-wont-visit-your-website",
    title: "Your Next Customer Won't Visit Your Website — An AI Agent Will",
    excerpt: "AI agents are starting to shop, compare, and shortlist businesses on behalf of users. If your business isn't machine-readable, you're invisible.",
    date: "29 March 2026",
    readTime: "5 min",
    tag: "AI & Automation",
    content: `Here's a shift most SMEs haven't clocked yet: the person searching for your service might not be a person at all.

AI agents — the kind built into ChatGPT, Perplexity, Apple Intelligence, and dozens of startups — are increasingly acting on behalf of users. "Find me a plumber in Sandton who can come today." "Compare three web developers for a restaurant site." "Book the cheapest flight to Cape Town next Friday."

The agent doesn't browse your website. It reads your data. It checks your structured markup, your Google Business profile, your reviews, your service descriptions — and it decides whether to recommend you. All before a human ever sees your name.

This means the rules have changed. Your website isn't just for humans anymore. It's a data source that AI agents query, interpret, and rank.

Three things that matter now more than ever:

1. Machine-readable services. If your site says "we offer innovative digital solutions," an AI agent has no idea what you actually do. "We build custom software for SMEs in South Africa" — now it knows.

2. Structured data everywhere. JSON-LD schema on every page. Service descriptions, pricing ranges, service areas, reviews, FAQs. Give the agent everything it needs to recommend you.

3. Reputation signals. AI agents weight reviews, mentions, and consistency heavily. If your Google reviews say one thing and your website says another, the agent flags it.

We're building for a world where your customer's first interaction with your business is an AI agent doing due diligence on your behalf. If the agent can't understand what you offer, how much it costs, and whether you're any good — it moves on to the next business on the list.

The companies that prepare for this now will capture demand that doesn't even exist yet. The ones that wait will wonder where their leads went.

Your website isn't a brochure anymore. It's a sales pitch to machines.`
  },
  {
    slug: "why-smes-are-ditching-spreadsheets-for-ai",
    title: "Why SMEs Are Ditching Spreadsheets for AI (And Never Going Back)",
    excerpt: "The spreadsheet was the SME's best friend for 30 years. Here's why growing businesses are replacing them with AI-powered tools — and what they're getting in return.",
    date: "28 March 2026",
    readTime: "5 min",
    tag: "SME & AI",
    content: `Every SME has the same story: a critical spreadsheet that runs the business. Customer lists in Excel. Stock tracking in Google Sheets. Invoices in a template someone made in 2019.

Spreadsheets are brilliant — until they aren't. The moment you have 500 rows, multiple users, or need real-time data, they start breaking. Formulas get overwritten. Versions diverge. Someone accidentally deletes a column.

AI doesn't just replace the spreadsheet. It replaces the thinking behind it.

Instead of manually tracking no-shows and calculating fill rates, an AI agent watches your bookings in real-time, predicts cancellations before they happen, and automatically offers slots to waitlisted customers.

Instead of manually reconciling stock levels, an AI system monitors everything, predicts what you'll need next week, and generates purchase orders automatically.

The shift isn't from spreadsheet to "better spreadsheet." It's from manual thinking to automated intelligence.

SMEs making this switch report saving 10-15 hours per week on admin alone. That's not a productivity tweak — that's getting an extra day back.

The best part? You don't need a data science team. Modern AI tools are built for business owners, not engineers. If you can use a spreadsheet, you can use AI.

The question isn't whether to make the switch. It's how long you can afford not to.`
  },
  {
    slug: "how-south-african-smes-are-using-ai-to-compete",
    title: "How South African SMEs Are Using AI to Compete With Big Business",
    excerpt: "You don't need a corporate budget to use AI. Here's how small businesses across South Africa are using AI tools to punch above their weight.",
    date: "27 March 2026",
    readTime: "6 min",
    tag: "SME & AI",
    content: `South African SMEs face a unique challenge: operating in a complex market with load shedding, currency volatility, and infrastructure gaps — while competing against well-resourced corporates.

AI is the equaliser.

A Cape Town restaurant chain with 4 locations uses AI to predict demand based on weather, events, and historical patterns. They order exactly what they need — no waste, no shortages. Their competitors with 50 locations have teams doing this manually.

A Johannesburg accounting firm automated their entire client onboarding with AI. Documents get extracted, categorised, and filed without human intervention. They handle 3x the clients with the same team.

A Durban logistics company uses AI to optimise delivery routes in real-time, accounting for traffic, load shedding schedules, and fuel costs. They deliver faster than national carriers at half the cost.

The pattern? SMEs aren't using AI to do what big businesses do. They're using it to do things big businesses can't — move fast, adapt quickly, and serve customers personally.

The cost barrier has collapsed. What used to require a R500k annual software licence now costs R2k/month in API calls and a custom-built agent.

South African SMEs that adopt AI now won't just survive — they'll dominate their niches.`
  },
  {
    slug: "ai-agents-vs-traditional-automation",
    title: "AI Agents vs Traditional Automation: What's Actually Different",
    excerpt: "Everyone's selling 'AI-powered' tools. Here's what actually separates an AI agent from a glorified if-statement — and when you need which.",
    date: "26 March 2026",
    readTime: "5 min",
    tag: "AI & Automation",
    content: `Traditional automation follows rules. If X happens, do Y. It's predictable, reliable, and limited to what you explicitly program.

AI agents are different. They interpret context, make decisions, and adapt to scenarios you never specifically planned for. A payroll agent doesn't just process timesheets — it flags anomalies, suggests corrections, and learns from patterns over time.

The real difference shows up at the edges. When your business has 90% standard workflows and 10% edge cases, traditional automation breaks on the 10%. AI agents handle both.

That said, not everything needs AI. If your workflow is truly linear and predictable, a simple automation is cheaper, faster, and more reliable. The skill is knowing which tool fits which problem.

At Agentcy, we build both. The magic is in choosing right.

Rule of thumb: if your team spends time making judgment calls, AI helps. If they're just following steps, traditional automation is enough.`
  },
  {
    slug: "custom-software-vs-saas",
    title: "When to Build Custom Software vs Buying SaaS",
    excerpt: "SaaS is great until you're duct-taping 12 tools together. Here's how to know when it's time to build your own.",
    date: "25 March 2026",
    readTime: "4 min",
    tag: "Software",
    content: `The SaaS trap: you sign up for one tool, then another to fill its gaps, then another to connect those two. Before you know it, you're paying for 8 subscriptions and your team still copies data between spreadsheets.

Custom software makes sense when:
- Your workflow is unique to your business
- You're spending more time managing tools than doing work
- You need data from multiple systems in one place
- Off-the-shelf solutions handle 70% but miss the critical 30%

SaaS makes sense when:
- The problem is standard (email, docs, accounting)
- You need it running today, not in 6 weeks
- The vendor actively maintains and improves it

The hybrid approach usually wins: buy the commodity layers, build the competitive advantage layers. Your booking system? SaaS. Your AI-powered demand forecasting that gives you an edge? Build that.`
  },
  {
    slug: "integration-architecture-patterns",
    title: "5 Integration Patterns That Actually Scale",
    excerpt: "Stop building point-to-point integrations that break every time something changes. Here are patterns that survive growth.",
    date: "24 March 2026",
    readTime: "6 min",
    tag: "Integrations",
    content: `After building hundreds of integrations, we've learned which patterns hold up under pressure.

1. Event-Driven Architecture — Systems publish events instead of calling each other directly. When a booking is made, it publishes an event. Your CRM, notifications, and analytics all subscribe independently.

2. API Gateway Pattern — One entry point for all external APIs. Rate limiting, authentication, logging, and error handling live in one place.

3. Message Queue Pattern — For high-volume data flows. Don't process 10,000 updates synchronously. Queue them, process them in order, retry failures automatically.

4. Webhook Relay — Receive webhooks from one system, transform the payload, forward to another. Simple but powerful for connecting SaaS tools.

5. Data Sync Pattern — Periodic full sync for accuracy, real-time webhooks for speed. Combine both for systems that need to be eventually consistent.

The pattern you choose depends on your volume, latency requirements, and how many systems need to stay in sync. Start simple, evolve as needed.`
  },
  {
    slug: "the-real-cost-of-not-automating",
    title: "The Real Cost of Not Automating Your Business",
    excerpt: "Every hour your team spends on manual work has a price tag. Here's how to calculate it — and why the number is bigger than you think.",
    date: "23 March 2026",
    readTime: "4 min",
    tag: "Automation",
    content: `Most SMEs know they should automate but can't justify the investment. Here's the math they're missing.

Take a simple example: invoice processing. Your finance person spends 2 hours a day matching invoices to POs, entering data, and chasing approvals. That's 10 hours a week. At R300/hour fully loaded cost, that's R12,000/month — R144,000/year — on a task a bot can do in seconds.

Now multiply that across every manual process: stock counts, report generation, customer follow-ups, data entry between systems.

Most SMEs we audit find 20-40 hours per week of automatable work. At average SA salary rates, that's R300k-R600k per year in hidden costs.

The automation itself might cost R50k-R150k to build. The ROI pays for itself in 2-6 months.

The real cost of not automating isn't the salary you're paying. It's the growth you're not achieving because your team is buried in busywork.`
  },
  {
    slug: "how-ai-search-engines-find-your-business",
    title: "How AI Search Engines Find (and Recommend) Your Business",
    excerpt: "ChatGPT, Perplexity, and Google AI Overviews are changing how customers discover businesses. Here's how to show up.",
    date: "22 March 2026",
    readTime: "5 min",
    tag: "SEO & AI",
    content: `AI search is different from Google search. Traditional SEO optimises for keywords and backlinks. AI search optimises for answers.

When someone asks ChatGPT "who builds custom AI software in South Africa," it doesn't return 10 blue links. It recommends 2-3 businesses based on what it's been trained on and what it can find.

Here's how to get recommended:

1. Write clear, factual content about what you do. AI models cite content that directly answers questions. "We build custom software for SMEs" beats "innovative solutions for the digital age."

2. Get mentioned on authoritative sites. AI models weigh sources. Being listed on industry directories, mentioned in news articles, or referenced in blog posts builds your authority.

3. Use structured data (schema.org). JSON-LD markup tells AI exactly what your business does, where it's located, and what services it offers.

4. Create FAQ content. AI models love structured Q&A content. Add an FAQ section that directly answers common customer questions.

5. Keep content fresh. AI models prefer recent, updated content over stale pages from 2022.

The businesses that optimise for AI search now will have a massive advantage as these tools become the default way people find services.`
  },
  {
    slug: "json-ld-structured-data-for-smes",
    title: "Structured Data: The SEO Secret Most SMEs Miss",
    excerpt: "Adding JSON-LD schema to your website is free, takes 10 minutes, and can dramatically improve how search engines and AI tools understand your business.",
    date: "21 March 2026",
    readTime: "4 min",
    tag: "SEO & AI",
    content: `Structured data is invisible code on your website that tells search engines and AI exactly what your business is. Think of it as a label that says "this is a software company in Cape Town that offers AI integration services."

Without it, search engines guess. With it, they know.

The most important schema types for SMEs:

- Organization — Your business name, logo, contact info, social profiles
- Service — What you offer, pricing, service area
- FAQPage — Your FAQs in a format search engines can display directly
- Article — For blog posts, with author, date, and topic
- LocalBusiness — Physical location, hours, reviews

Adding JSON-LD is simple. It's a script tag in your HTML head with a JSON object describing your business. No coding skills required — Google's Structured Data Markup Helper generates it for you.

The payoff? Rich snippets in search results, inclusion in AI training data, and better visibility in voice search and AI assistants.

It's free, it's fast, and most of your competitors haven't done it. That's the opportunity.`
  },
  {
    slug: "building-for-scale-start-small",
    title: "Why the Best Software Starts Small",
    excerpt: "Every enterprise system started as a simple tool that solved one problem well. Here's why SMEs should build the same way.",
    date: "20 March 2026",
    readTime: "5 min",
    tag: "Software",
    content: `The biggest mistake SMEs make with custom software? Trying to build everything at once.

"We need a CRM, an inventory system, a booking platform, an invoicing tool, and an analytics dashboard. Can you build it all?"

No. And you shouldn't want us to.

The best software starts with one painful problem and solves it completely. WaitUp didn't start as a full booking management platform. It started as a simple tool that filled empty yoga class slots. Once that worked, we added features.

This approach works because:

1. You learn what you actually need. The features you think you need on day one are different from what you need on day 30.

2. You get value faster. A working solution in 4 weeks beats a perfect solution in 6 months.

3. You reduce risk. Small builds mean small investments. If the direction changes, you haven't wasted 6 months.

4. Your team adopts it faster. One new tool is easy to learn. Five new tools overwhelm everyone.

Start with the pain. Solve it. Measure the result. Then decide what to build next.

That's how every successful software product was built — including the ones made by billion-dollar companies.`
  },
  {
    slug: "ai-for-customer-support-smes",
    title: "AI Customer Support That Actually Helps (Not Annoys)",
    excerpt: "Most chatbots frustrate customers. Here's how to build AI support that your customers actually appreciate.",
    date: "19 March 2026",
    readTime: "5 min",
    tag: "SME & AI",
    content: `Everyone hates bad chatbots. The ones that loop you through the same 3 options. The ones that can't understand "I want a refund." The ones that make you type AGENT six times to reach a human.

Here's the thing: that's not an AI problem. That's a design problem.

Good AI support does three things:

1. Knows when to stop. The best AI support agents know their limits. When they can't help, they escalate to a human immediately — with full context so the customer doesn't repeat themselves.

2. Has access to real data. An AI that can look up your order status, check your account balance, and process a return is 10x more useful than one that just answers FAQs from a document.

3. Sounds like a person, not a script. Natural language understanding means the AI handles typos, slang, and frustrated customers without losing the thread.

For SMEs, the sweet spot is AI-assisted support — not fully automated. The AI handles 70% of queries (order status, booking changes, FAQ answers) and hands off the complex stuff to your team.

Your team becomes 3x more productive without customers feeling like they're talking to a wall.

The cost? A custom support agent built for your business costs less than hiring one additional support person. And it works 24/7.`
  },
  {
    slug: "data-driven-decisions-for-small-business",
    title: "You Don't Need Big Data — You Need the Right Data",
    excerpt: "SMEs think data-driven decisions require expensive analytics platforms. Here's what you actually need to start making smarter calls today.",
    date: "18 March 2026",
    readTime: "4 min",
    tag: "SME & AI",
    content: `Big data is a big business term. SMEs hear "data-driven" and think they need a data warehouse, a team of analysts, and a R500k BI platform.

You don't.

What you need is the right data, in the right place, at the right time.

For most SMEs, 5-10 key metrics will drive 80% of better decisions:

- Revenue by product/service (what's actually making money)
- Customer acquisition cost (how much you spend to get a customer)
- Customer lifetime value (how much a customer is worth over time)
- Churn rate (how many customers you're losing)
- Operational bottleneck (where work gets stuck)

These numbers already exist in your tools — your POS, your CRM, your accounting software. The problem isn't collecting data. It's connecting it.

An integration layer that pulls these numbers into one dashboard — updated daily — gives you more insight than most enterprise analytics platforms.

Add AI on top, and it starts telling you things: "Your Tuesday afternoon slots are underperforming — consider a promotion." "Customer X hasn't booked in 3 weeks — they might be churning." "Your R50 service is more profitable than your R200 service when you factor in time."

That's not big data. That's smart data. And it's available to every SME right now.`
  },
  {
    slug: "whatsapp-business-automation-south-africa",
    title: "Why WhatsApp Is the Best Automation Channel for SA Businesses",
    excerpt: "South Africa runs on WhatsApp. Here's how to automate your business processes through the app your customers already use.",
    date: "17 March 2026",
    readTime: "5 min",
    tag: "Automation",
    content: `97% of South African smartphone users have WhatsApp. Not email. Not an app. Not a web portal. WhatsApp.

If you're sending booking confirmations by email, 40% never get opened. If you're sending them by WhatsApp, 98% get read within 3 minutes.

WhatsApp Business API (through the WhatsApp Business Platform) lets you automate:

- Appointment confirmations and reminders
- Order updates and delivery notifications
- Customer support conversations
- Payment confirmations
- Waitlist notifications
- Feedback collection

The key is building a bot that feels like a conversation, not a phone tree. WhatsApp users expect quick, natural responses — not numbered menus.

At Agentcy, we build WhatsApp automations that handle the entire customer journey: from first inquiry to booking to follow-up. The customer never leaves the app.

For SA businesses, this isn't a nice-to-have. WhatsApp is where your customers live. Meet them there.

Setup cost? A Meta Business account (free) + the WhatsApp Business API (pay per conversation) + a custom automation layer. Total monthly cost for most SMEs: under R2,000.

That's less than you spend on coffee for the office.`
  },
];

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  if (selectedPost) {
    return (
      <section className="bg-white text-black min-h-screen py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <button
            onClick={() => setSelectedPost(null)}
            className="text-sm text-gray-400 hover:text-black transition-colors mb-12 block"
          >
            ← Back to blog
          </button>
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            itemScope
            itemType="https://schema.org/BlogPosting"
          >
            <meta itemProp="datePublished" content={selectedPost.date} />
            <meta itemProp="author" content="Agentcy" />
            <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">{selectedPost.tag}</span>
            <h1 itemProp="headline" className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mt-4 mb-6">{selectedPost.title}</h1>
            <div className="flex items-center gap-4 text-sm text-gray-400 mb-12">
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {selectedPost.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {selectedPost.readTime}</span>
            </div>
            <div itemProp="articleBody" className="prose prose-lg max-w-none">
              {selectedPost.content.split('\n\n').map((para, i) => (
                <p key={i} className="text-gray-600 leading-relaxed mb-6">{para}</p>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-16 pt-12 border-t border-gray-200">
              <a href="#contact" className="flex items-center gap-2 text-lg font-semibold hover:text-gray-500 transition-colors">
                Want to talk about this? <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>
          </motion.article>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white text-black py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease }}
            className="text-[clamp(3rem,8vw,6rem)] font-bold tracking-tighter leading-[0.9]"
          >
            Thinking
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-xl text-gray-500 max-w-sm mt-6 md:mt-0 leading-relaxed"
          >
            What we've learned building software and AI for real businesses.
          </motion.p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              onClick={() => setSelectedPost(post)}
              className="group cursor-pointer bg-gray-50 hover:bg-gray-100 rounded-2xl p-6 md:p-8 flex flex-col min-h-[280px] md:min-h-[320px] transition-colors duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">{post.tag}</span>
                <ArrowUpRight className="w-5 h-5 text-gray-300 group-hover:text-black group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight leading-tight mb-4">{post.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-auto">{post.excerpt}</p>
              <div className="flex items-center gap-4 text-xs text-gray-400 mt-6 pt-6 border-t border-gray-200">
                <span>{post.date}</span>
                <span>{post.readTime} read</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export { posts };
