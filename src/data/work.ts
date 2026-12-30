// Content for /work/ and /resume/, taken from Reuben's resume draft.
// Keep both pages in sync by editing this file, not the pages.

// Resume summary, used on /resume/.
export const pitch =
  "Hands-on engineering leader with more than 13 years building software for people who aren’t engineers: newsroom editors, agency clients and, before that, a legislative team. I work out what users need, ship the smallest useful version across existing systems, and improve it once it’s in use. Recent work includes an AI drafting tool used by 12 newsletter editors and a reader Q&A feature tested with evals.";

// Intro for /work/: the same story as the resume summary, told less formally.
export const workIntro =
  "For more than 13 years I’ve built software for people who don’t write code: newsroom editors at Business Insider, agency clients and, before that, a legislative team. I start by working out what people actually need, ship the smallest version that helps, and keep improving it once it’s in use. Lately that’s meant AI, including a newsletter drafting tool for 12 editors and a reader Q&A feature we tested with evals.";

// Shared by the Open to Work box on /work/ and the expandable banner on every page.
export const lookingFor =
  "I’m looking for Forward Deployed Engineer, engineering leadership or product engineering roles, in New York City or remote.";

export const contactLinks: { href: string; label: string; external?: boolean }[] = [
  { href: "/resume/", label: "Resume" },
  { href: "mailto:hello@reubeningber.com", label: "Email Me" },
  { href: "https://linkedin.com/in/reubeningber", label: "LinkedIn", external: true },
];

export interface WorkItem {
  id: string;
  title: string;
  context: string; // who it was for, and the year
  result: string; // one line with the outcome, shown in bold
  description: string;
  link?: { href: string; label: string };
}

export const selectedWork: WorkItem[] = [
  {
    id: "ai-newsletter-drafting-tool",
    title: "AI newsletter drafting tool",
    context: "Business Insider, 2026",
    result: "12 editors, an estimated 1–2 hours saved each per newsletter day",
    description:
      "I built a system that picks five new articles for a newsletter and drafts its introduction, guided by 50–100 examples chosen by editors, article metrics and recency. It grew from six newsletters to 10, and 12 editors used it, saving an estimated one to two hours each per newsletter day. As we refined the prompt, their changes fell from a few articles to about one a week across all newsletters.",
  },
  {
    id: "ai-question-and-answer-feature",
    title: "AI question-and-answer feature for readers",
    context: "Business Insider, 2026",
    result: "About 200 articles evaluated for accuracy before launch",
    description:
      "I led the team that launched a feature that generates questions from a new story, then answers the one a reader clicks using Business Insider content. Editors, engineers and product managers evaluated about 200 articles for accuracy, relevance and voice over two sprints before launch, and we kept evaluating it while the feature was live. The evals caught outdated job titles for public figures, so we added a check against more recent data, which fixed the problem. We measured engagement through clicks to a second story and scroll depth. The feature has since been deprecated.",
  },
  {
    id: "searchable-data-tables",
    title: "Searchable data tables for the newsroom",
    context: "Business Insider, 2025",
    result: "Shipped in about 1.5 sprints, and used on a second story first",
    description:
      "Product had a high-value opportunity, a short deadline and no native support. I led the technical design, set a data contract so two teams could build in parallel, and built the CMS editing tool myself. It shipped in about 1.5 sprints, and the newsroom used it on another story before the original one ran.",
  },
  {
    id: "image-checker",
    title: "Image checker for email producers",
    context: "Business Insider, 2025",
    result: "Broken images caught before they reach a campaign",
    description:
      "Gmail was clipping oversized newsletters, and editors were fixing image URLs by hand. I built a web tool that validates, converts and previews images, and blocks broken ones before they reach a campaign.",
  },
  {
    id: "personal-style-assistant",
    title: "Personal style assistant",
    context: "Personal, 2026",
    result: "Plans outfits from more than 140 items I own",
    description:
      "I built a Claude skill that plans my outfits from a live Airtable database of more than 140 items I own. It weighs fit, season, occasion and what I’ve worn recently, logs what I choose, and checks past decisions before suggesting anything to buy.",
    link: { href: "/articles/2026-07-21-the-black-t-shirt-rut/", label: "Read the story behind it" },
  },
  {
    id: "weekly-briefing-agent",
    title: "Weekly briefing agent",
    context: "Personal, 2026",
    result: "Reports a menu item only when it can point to the source",
    description:
      "A scheduled Claude agent reads a public school menu, checks it against preferences in Airtable, adds calendar reminders and emails a summary. It reports a menu item only when it can point to source text for that date; otherwise it marks the day unavailable.",
    link: { href: "/articles/2026-09-16-the-zeke-and-judi-weekly-briefing/", label: "Read how it works" },
  },
];

export interface Role {
  title: string;
  dates?: string;
  bullets: string[];
}

export interface Employer {
  name: string;
  location: string;
  dates: string;
  roles: Role[];
}

export const experience: Employer[] = [
  {
    name: "Business Insider",
    location: "New York",
    dates: "April 2015 – January 2027",
    roles: [
      {
        title: "Engineering Manager",
        bullets: [
          "Managed a team of four engineers working across the website, CMS and content API, while continuing to ship code.",
          "Delivered a new slideshow format in 2026, coordinating data contracts and releases across the backend, editor and website.",
          "Traced a rejected multi-sprint project to missing early design review, then agreed a kickoff process with the CMS team’s manager.",
          "Broke an unclear accessibility project into five workstreams, then reset scope and deadline with product managers and stakeholders.",
          "Solved a component problem the team had been told was impossible in about an hour of debugging, making A/B tests more flexible.",
        ],
      },
      {
        title: "Software Engineer, most recently Software Engineer III",
        bullets: [
          "Built more than 100 components for Insider and Business Insider.",
          "Led development of modules for 2020 election and Covid-19 coverage.",
          "Was lead front-end developer for selecting and integrating the company’s video provider, JW Player.",
          "Helped build three new web properties, including Insider and Business Insider Deutschland.",
        ],
      },
    ],
  },
  {
    name: "Expand the Room",
    location: "New York",
    dates: "November 2013 – February 2015",
    roles: [
      {
        title: "Interactive Developer",
        bullets: [
          "Built custom web projects for clients including Rolling Stone, Us Magazine, Men’s Journal and Scholastic.",
          "Turned wireframes and designs into working websites and web applications.",
        ],
      },
    ],
  },
  {
    name: "American Israel Public Affairs Committee",
    location: "Washington, DC",
    dates: "June 2010 – June 2013",
    roles: [
      {
        title: "Senior Legislative Manager",
        bullets: [
          "Managed development and maintenance of a custom CRM for tracking political leaders.",
          "Ran an annual lobby day with meetings across all 535 House and Senate offices and more than 6,000 participants.",
          "Coordinated relationships between the board of directors and members of Congress.",
        ],
      },
    ],
  },
];

export const skills: { label: string; items: string }[] = [
  {
    label: "Engineering",
    items:
      "JavaScript, TypeScript, Node.js, React, Angular, HTML, CSS, Vue-based CMS development, Astro, GitHub Actions, web accessibility, A/B testing",
  },
  {
    label: "AI",
    items:
      "LLM product development, prompt design, evals, content-grounded Q&A, Claude Code, Codex, Copilot, custom Claude skills, scheduled agents, connecting agents to Airtable, Gmail and Google Calendar",
  },
  {
    label: "Delivery",
    items: "discovery, scoping, technical design, cross-team contracts, stakeholder management",
  },
];

export const education = [
  { school: "The George Washington University", detail: "Master’s, Political Management and Legislative Affairs, 2012" },
  { school: "University at Albany", detail: "BA, Political Science and Public Administration, 2010" },
];
