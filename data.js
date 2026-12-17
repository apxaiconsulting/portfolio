/* ============================================================
   data.js  —  EVERYTHING ON THE SITE IS EDITED HERE.
   You should never need to touch index.html, styles.css or app.js
   to change wording, add a project, or update your experience.

   Quick guide:
     profile    -> name, title, intro, contact links
     approach   -> the three "how I work" cards
     projects   -> project cards (add a new object to the list)
     skills     -> skill groups
     experience -> job history

   Project fields:
     title    required
     org      who it was built for, shown in small caps on the card.
              Companies are deliberately NOT named here — see the note
              above `projects` below.
     group    which filter chip it sits under
     status   "Shipped" | "Live" | "Live demo" | "In development" | ""
     summary  one line, shown on the card
     problem  the business problem
     solution what you built
     tools    list of tools/tech
     link     live URL, or "" for no link (internal tools: leave empty)
   ============================================================ */

const CONTENT = {

  profile: {
    name: "Joaquin Pimentel",
    title: "AI Systems Specialist",
    tagline:
      "I build AI-assisted systems for real businesses: research workflows, internal tools, CRMs, and operations dashboards.",
    intro:
      "I start with the operational problem, design something practical, implement it, then test it against real work and keep improving it.",
    meta: ["Remote · UTC+8", "Available for AI systems & AI operations roles"],
    email: "joaquinrpimentel@gmail.com",
    phone: "+63 910 537 6899",
    phoneHref: "+639105376899",
    linkedin: "https://linkedin.com/in/joaquinpimentel",
    linkedinLabel: "linkedin.com/in/joaquinpimentel",
    // HELD BACK: resume.pdf still carries the old joaquinm… email address.
    // Regenerate it with the current address, drop it in as resume.pdf,
    // remove the line from .gitignore, and set this back to "resume.pdf".
    resume: "",

    // the small "currently" card next to the hero
    glance: [
      { label: "Role", value: "AI Systems Specialist, US real estate investment company" },
      { label: "Also", value: "Operations & Asset Manager, hospitality business (PH)" },
      { label: "Building", value: "Research workflows, internal CRMs, ops dashboards" },
      { label: "Working with", value: "Claude · Claude Code · Claude API · SQLite" },
    ],
  },

  about: [
    "I'm an AI Systems Specialist. Most of what I build is internal: the tools a team actually uses to get through its day. Research workflows, lead qualification, CRMs, reporting dashboards.",
    "I currently work with a US-based real estate investment company, where I design AI-assisted property research workflows and build the internal applications the research and acquisitions side runs on, using Claude, Claude Code, custom GPTs, the Claude API, and SQLite.",
    "Before that, and still today, I run operations for a hospitality business in the Philippines. That's where I learned to look at a business as a set of processes first and tools second, which is still how I approach every system I build.",
  ],

  approach: [
    {
      title: "Start with the bottleneck",
      body: "Before anything gets built, I want to know what the team does by hand today, how long it takes, and where it breaks down. The tool comes after that answer.",
    },
    {
      title: "Ship the smallest working version",
      body: "Something people can use this week beats a bigger system nobody adopts. I get a working version in front of the team, then improve it against how they actually use it.",
    },
    {
      title: "Test against real work",
      body: "Research tools get checked against real records. When a wrong answer is expensive, safeguards and verification matter more than features.",
    },
  ],

  /* ------------------------------------------------------------
     NOTE ON COMPANY NAMES
     Client and employer names are intentionally left off these
     cards — each one says what kind of business it was built for
     instead. If you ever want a name shown, just put it in `org`.
     ------------------------------------------------------------ */

  projects: [
    {
      title: "Messy Title CRM",
      org: "US real estate investment company",
      group: "Business systems",
      status: "In development",
      summary:
        "Internal CRM for messy-title property research and lead qualification.",
      problem:
        "Property research on titles with defects produces a lot of loose information: owners, potential heirs, parcels, notes, mailing status. Spreadsheets stop holding up once the records pile up and nobody can tell which lead is actually ready to work.",
      solution:
        "An internal CRM that keeps research records structured and moves a property through qualification, so the acquisitions and mailing processes work from one source instead of several disconnected files.",
      tools: ["SQLite", "Claude Code", "Claude"],
      link: "",
    },
    {
      title: "Redline",
      org: "Independent build",
      group: "Independent builds",
      status: "Live",
      summary:
        "An AI testing workbench for finding and fixing chatbot failures.",
      problem:
        "A chatbot can handle a routine sales question and still invent a discount or reveal information when a customer pushes back. Teams need a way to repeat those tests after changing a prompt.",
      solution:
        "I built a workbench that runs and scores tests for data leaks, hallucinations and responses that break business rules. Try the sample car sales bot, review the failures, then revise its instructions and run the tests again.",
      tools: ["JavaScript", "AI red teaming", "Prompt evaluation"],
      link: "https://apxaiconsulting.github.io/redline/",
    },
    {
      title: "Tax Deed Reader",
      org: "US real estate investment company",
      group: "Business systems",
      status: "",
      summary:
        "AI-assisted research system for reading county tax and deed records.",
      problem:
        "County tax and deed records arrive in a different format from every county, and attaching the wrong deed to a property is an expensive mistake to make downstream.",
      solution:
        "An AI-assisted reader that parses county records and pulls out what the research team needs, built county by county, with safeguards that flag a mismatch instead of guessing. I developed and tested the county-specific behaviour and improved parsing accuracy as new counties came online.",
      tools: ["Claude", "Claude Code", "Document parsing"],
      link: "",
    },
    {
      title: "Investment Intelligence",
      org: "Independent build",
      group: "Independent builds",
      status: "Live",
      summary:
        "Turn a financial filing or property offering into a research note with page citations.",
      problem:
        "Checking a deal means tracking figures across pages, rebuilding ratios and testing assumptions. A summary alone makes it hard to trace a surprising number back to its source.",
      solution:
        "I built a tool that checks extracted quotes against the document and calculates ratios in the browser. In the sample property deal, you can change the exit cap rate and compare the projected return with the sponsor’s estimate.",
      tools: ["JavaScript", "Document analysis", "Financial modeling"],
      link: "https://apxaiconsulting.github.io/investment-intelligence/",
    },
    {
      title: "AI Operations Dashboard",
      org: "US real estate investment company",
      group: "Business systems",
      status: "Shipped",
      summary:
        "Internal dashboard for KPI tracking and operational visibility.",
      problem:
        "There was no single place to see research and workflow activity, so status came from asking people one at a time.",
      solution:
        "An internal dashboard that tracks the KPIs the team is measured on and shows what's moving, what's stalled, and how the systems themselves are performing. It also tightened up internal reporting, which used to be assembled by hand.",
      tools: ["Claude Code", "Airtable", "Google Sheets"],
      link: "",
    },
    {
      title: "Resort Booking & Revenue CRM",
      org: "Independent build · adapted for two businesses",
      group: "Independent builds",
      status: "Live demo",
      summary:
        "Phone-first booking and money app for small resorts, cabins and guesthouses.",
      problem:
        "Small hospitality businesses run their bookings out of a shared spreadsheet. It allows double bookings, it doesn't tell anyone what's still owed, and it's unusable from a phone, which is where the person taking the booking actually is.",
      solution:
        "A booking and money app that replaces the sheet: a week board across every unit where tapping an empty night creates a booking, guest search across months, and income, commission, expenses and cash surplus worked out per unit per month. The same unit can't be booked twice on one night. It runs as a browser demo on sample data and goes live for a business by pointing it at a Supabase project. All the business-specific detail sits in one config file, so fitting it to a different business takes an afternoon — I've done it twice, once for a cabin business and once restyled for a vacation rental company.",
      tools: ["Claude Code", "Supabase", "GitHub Pages", "PWA"],
      link: "https://apxaiconsulting.github.io/resort-crm-demo/",
    },
    {
      title: "StudyForge",
      org: "Independent build",
      group: "Independent builds",
      status: "Live",
      summary:
        "AI study tool that turns notes into study guides, flashcards, mock exams and a tutor.",
      problem:
        "Students paste their notes into a chatbot and get a wall of text back. What they need is structured material they can actually revise from, without having to manage an API key to get it.",
      solution:
        "A web app that takes notes or photos and produces organised study notes, flashcards, mock exams, and a tutor that answers from the material. The model calls go through a Cloudflare Worker I wrote that holds the API key, so a visitor never needs one. It falls back across several models, gives each upstream call its own timeout so a slow model can't hang the request, and rate-limits per visitor. When one model was retired, the fallback chain meant the app kept working.",
      tools: ["Claude Code", "Gemini API", "Cloudflare Workers", "PWA"],
      link: "https://apxaiconsulting.github.io/studyforge/",
    },
    {
      title: "AI-Assisted Property Research",
      org: "US real estate investment company",
      group: "Business systems",
      status: "",
      summary:
        "Repeatable workflows for researching delinquent tax properties and qualifying leads.",
      problem:
        "Researching delinquent tax properties, identifying potential heirs, and verifying what's actually true took hours per property, and the result varied depending on who did the work.",
      solution:
        "A set of AI-assisted workflows that make the research steps consistent: defined inputs, structured prompts, explicit verification checks, and a repeatable path from raw county data to a qualified lead.",
      tools: ["Claude", "Claude Code", "Custom GPTs"],
      link: "",
    },
    {
      title: "Cabin Booking CRM",
      org: "Hospitality business (Philippines)",
      group: "Business systems",
      status: "Shipped",
      summary: "The booking and money system a real cabin business runs on.",
      problem:
        "A working short-term rental business running on memory, chat threads and a spreadsheet, with no single record of bookings, balances owed, or what each cabin actually earned.",
      solution:
        "A CRM that holds bookings, guests, commissions and expenses in one place, with the month's income and occupancy worked out straight from the bookings. Built around how this business actually runs rather than a generic template, on a shared team database so everyone sees the same numbers. In daily use by the business.",
      tools: ["Claude Code", "Supabase", "PWA"],
      link: "",
    },
    {
      title: "Fiveday",
      org: "Independent build",
      group: "Independent builds",
      status: "Live",
      summary:
        "Paste an email or task list, get a planned week and an end-of-day report.",
      problem:
        "Work arrives as prose: emails, chat messages, meeting notes. Turning that into a plan, and then reporting back on what moved at the end of the day, is manual work that gets skipped.",
      solution:
        "Paste anything in and it pulls out the action items — stripping greetings, signatures and quoted replies, scoring each remaining line on whether it's really a task, and guessing the responsibility area, due date and priority from the wording. Low-confidence lines are kept visible rather than silently dropped. The work lays out across five days, and at the end of the day it writes a report that separates what's finished from what's in progress.",
      tools: ["Claude Code", "Cloudflare Workers", "PWA"],
      link: "https://apxaiconsulting.github.io/fiveday/",
    },
    {
      title: "EOD Generator",
      org: "Independent build",
      group: "Independent builds",
      status: "Live",
      summary:
        "Turn rough work notes into an end-of-day report tailored to a role.",
      problem:
        "At the end of a shift, the details are in my notes, but I still have to sort them into the categories my team uses for reporting.",
      solution:
        "I built a report generator that sends the notes and editable role instructions to Gemini through a Cloudflare Worker. The browser keeps the report history, so I can revisit earlier updates or export a backup.",
      tools: ["Gemini", "Cloudflare Workers", "JavaScript"],
      link: "https://apxaiconsulting.github.io/eod-generator/",
    },
    {
      title: "Leave Ledger",
      org: "Independent build",
      group: "Independent builds",
      status: "Live",
      summary:
        "PTO and paid-holiday tracker that applies an accrual policy automatically.",
      problem:
        "Leave policies are full of rules that are easy to get wrong: accrual tiers by years of service, a ninety-day cliff in the first year, weekend rules that shift an observed holiday, worked holidays that bank as extra days. People track this in a spreadsheet, and the spreadsheet is usually wrong.",
      solution:
        "A tracker that works the accrual tier out from the employment start date, resets each January while keeping the closed years, applies the weekend rules to the holiday calendar, and banks a worked holiday as an extra usable day. Everything stays in the browser, with a backup and restore box for moving between devices.",
      tools: ["Claude Code", "PWA"],
      link: "https://apxaiconsulting.github.io/leave-ledger/",
    },
    {
      title: "Land Listing Assistant",
      org: "US real estate investment company",
      group: "Business systems",
      status: "",
      summary: "AI assistant for drafting and improving property listings.",
      problem:
        "Listing copy for land takes time to write and comes out inconsistent across whoever happens to write it.",
      solution:
        "An assistant that drafts and improves property listing content, so marketing starts from a usable draft in a consistent voice instead of a blank page.",
      tools: ["Custom GPTs", "Claude"],
      link: "",
    },
    {
      title: "Tax Sale Deal Calculator",
      org: "US real estate investment company",
      group: "Business systems",
      status: "",
      summary: "Tool for evaluating tax-sale property opportunities.",
      problem:
        "Evaluating a tax-sale property means running the same arithmetic every time, by hand, under a deadline before the sale date.",
      solution:
        "An AI-assisted calculator that works through the numbers on a tax-sale opportunity so properties can be compared on the same basis instead of case by case.",
      tools: ["Claude", "Google Sheets"],
      link: "",
    },
    {
      title: "Case Brief Assistant",
      org: "Independent build",
      group: "Independent builds",
      status: "",
      summary: "Claude API assistant that helps prepare case briefs.",
      problem:
        "Reading a case and turning it into a usable brief is slow, repetitive work with a predictable structure.",
      solution:
        "An assistant built on the Claude API that takes source material and helps produce a case brief. It's also where I got most of my hands-on time with the API directly rather than through a chat interface.",
      tools: ["Claude API"],
      link: "",
    },
    {
      title: "Cove — Personal Finance App",
      org: "Independent build",
      group: "Independent builds",
      status: "Shipped",
      summary: "Personal finance app for tracking accounts, budgets and spend.",
      problem:
        "Most budgeting apps assume a US bank and a US salary, which made them awkward for tracking my own money.",
      solution:
        "A personal finance web app I built and deployed for my own use: accounts, budgets and spend tracking, with exact amounts rather than rounded summaries, behind a login on a shared database.",
      tools: ["Claude Code", "Supabase"],
      link: "",
    },
  ],

  skills: [
    {
      group: "AI platforms",
      items: ["Claude", "Claude Code", "Claude API", "ChatGPT", "Custom GPTs"],
    },
    {
      group: "Systems & data",
      items: ["SQLite", "Supabase", "Airtable", "Podio", "Google Sheets", "AWS EC2"],
    },
    {
      group: "Core capabilities",
      items: [
        "AI workflow design",
        "AI implementation",
        "Business process automation",
        "CRM development",
        "AI-assisted research",
        "Internal business tools",
        "KPI dashboards & reporting",
        "Workflow optimization",
        "Testing & troubleshooting",
        "Systems integration",
      ],
    },
  ],

  skillsNote:
    "My deepest hands-on experience is with Claude and Claude Code — that's what I build with daily. The rest are tools I've used to get specific jobs done.",

  experience: [
    {
      company: "Generation Family Properties LLC",
      role: "AI Systems Specialist",
      period: "Nov 2025 — Present",
      context: "US-based real estate investment company",
      featured: true,
      bullets: [
        "Build and improve AI-assisted property research workflows used by the research team.",
        "Develop and refine the Tax Deed Reader for county tax and deed research, including county-specific support and accuracy safeguards.",
        "Develop the Messy Title CRM on SQLite to structure research records and lead qualification.",
        "Build AI assistants for research, property listings, deal calculations, and lead qualification.",
        "Develop an AI Operations Dashboard and KPI monitoring for operational visibility.",
        "Improve internal workflows using Claude and Claude Code, and work across Podio, Airtable, APIs, Google Sheets, and AWS EC2.",
        "Identify operational bottlenecks and implement practical AI solutions against them.",
      ],
    },
    {
      company: "Pinewoods Cabin",
      role: "Operations & Asset Manager",
      period: "Jun 2019 — Present",
      context: "Hospitality and short-term rental business, Davao, Philippines",
      featured: true,
      bullets: [
        "Manage day-to-day business operations and assets.",
        "Built the CRM the business uses to organise its information and operational workflows.",
        "Apply systems thinking to tighten up business processes.",
      ],
    },
    {
      company: "Double 8 Realty",
      role: "Real Estate Agent",
      period: "Jun 2020 — Mar 2025",
      context: "",
      featured: false,
      bullets: [],
    },
    {
      company: "Alium Finance",
      role: "Community Support / Business Development",
      period: "Sep 2022 — Oct 2023",
      context: "",
      featured: false,
      bullets: [],
    },
    {
      company: "NOUS Systems",
      role: "Business Development / Community Agent",
      period: "Mar 2022 — Sep 2022",
      context: "",
      featured: false,
      bullets: [],
    },
  ],

  contact: {
    heading: "Let's talk",
    body: "I'm open to AI Systems Specialist, AI operations, and AI automation roles, and to building practical AI systems for businesses that have a process problem worth solving.",
  },
};
