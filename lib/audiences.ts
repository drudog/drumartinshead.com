import type { CaseStudy } from "./case-studies";

// One entry per application. Each becomes an unlisted page at /for/[slug]
// that leads with the case studies most relevant to that role.
export type Audience = {
  slug: string;
  company: string;
  role: string;
  intro: string[];
  // What the posting asks for, and where on the site the evidence lives.
  matches: { need: string; evidence: string; slug?: CaseStudy["slug"] }[];
  // Shown first, in this order. Remaining main case studies follow.
  featured: CaseStudy["slug"][];
  resume: string;
};

export const audiences: Audience[] = [
  {
    slug: "safelyyou",
    company: "SafelyYou",
    role: "Senior UX Designer",
    intro: [
      "Your posting describes care staff who didn't choose to be technology users and need to get in, get their work done, and get out. That's who I design for. Most Lace Pro patients are older adults with hearing loss, and the clinicians who enroll them do it inside a normal appointment.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Embedded partner to engineering in B2B and enterprise",
        evidence:
          "Nine years designing B2B software alongside the engineers building it at SharpSpring and Constant Contact. I still prototype in code before handing work to a developer.",
        slug: "workflow-builder",
      },
      {
        need: "Simple, fast interfaces for people who didn't choose technology",
        evidence:
          "Providers enroll a patient during a normal visit with a name and phone number. Patients sign in with no password.",
        slug: "pro-portal",
      },
      {
        need: "Measurable improvement in key workflows",
        evidence:
          "Daily training went from 20 minutes to 15 by removing interaction points and stops. Adherence to our training runs 38% against about 30% for physical therapy.",
        slug: "evolution",
      },
      {
        need: "Alerts and notifications with the right timing and tone",
        evidence:
          "Notifications across push, text, and email, timed to the points where patients tend to drop out.",
        slug: "retention",
      },
      {
        need: "Usability research with care staff",
        evidence:
          "For Tinnitus Pro I interviewed audiologists and iterated working prototypes with clinicians as they used them.",
        slug: "tinnitus-pro",
      },
      {
        need: "A shared Figma library and UX standards",
        evidence:
          "I built Lace Pro's design system from scratch, with variables driving color, type, and sizing so it flexes for accessibility.",
        slug: "evolution",
      },
    ],
    featured: ["pro-portal", "evolution", "workflow-builder", "retention", "tinnitus-pro"],
    resume: "/resumes/dru-martin-resume-safelyyou.pdf",
  },
  {
    slug: "cvs-health",
    company: "CVS Health",
    role: "Senior Manager, UX Design",
    intro: [
      "Your posting asks for someone who connects customer needs, business goals, and technical realities, then frames the right problem before solving it. My clearest example is billing: we tested three models in a provider portal and landed on one that lets providers prescribe unlimited access to our software without patient billing concerns during the exam.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Frame problems in ambiguous spaces and connect business goals to technical constraints",
        evidence:
          "We tested three billing models in the Lace Pro provider portal and landed on one that lets providers prescribe unlimited access to our software without patient billing concerns during the exam.",
        slug: "pro-portal",
      },
      {
        need: "Break complex problems into the right size and sequence",
        evidence:
          "We rebuilt a 20-year-old platform in under six months: flows first, then a design system of several hundred components, then flows built from those components, with desktop following launch.",
        slug: "evolution",
      },
      {
        need: "Measure impact over time",
        evidence:
          "Daily training went from 20 minutes to 15. Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics.",
        slug: "retention",
      },
      {
        need: "Represent design in a cross-functional leadership team, facilitate workshops, partner with content design",
        evidence:
          "Head of UX at SharpSpring, then manager of designers, researchers, and content designers at Constant Contact through an acquisition and a reorg. I set up story mapping, structured user testing, and design reviews with product and engineering.",
        slug: "leadership",
      },
      {
        need: "Design for a broad, complex, technical domain",
        evidence:
          "SharpSpring's workflow builder turned dense marketing automation logic into a map people could read.",
        slug: "workflow-builder",
      },
      {
        need: "Complex, regulated environments",
        evidence:
          "Lace Pro shipped under FDA Class II, HIPAA, and GDPR. The voice cloning feature was mostly a consent problem: invite, disclosure, preview, and revocation.",
        slug: "voices",
      },
      {
        need: "Use AI tools like Claude every day, and know what can be delegated",
        evidence:
          "Claude Code is my primary working environment; I built this partner certification platform with it. When AI generated our lesson content, the facts were often wrong, so nothing ships until a person reviews and approves it.",
        slug: "certification-app",
      },
    ],
    featured: ["pro-portal", "evolution", "leadership", "retention", "workflow-builder", "voices"],
    resume: "/resumes/dru-martin-resume-cvs-health.pdf",
  },
  {
    slug: "drivecentric",
    company: "DriveCentric",
    role: "Senior Director of Product Design",
    intro: [
      "I've been in your situation twice: seven years designing a CRM and marketing automation platform that small businesses ran on, and leading the rebuild of a 20-year-old product into an AI-powered one now used in nearly 1,500 clinics.",
      "Your process asks for two deep case studies, one AI experience I shipped and one systems restructure. Both are below, along with the rest of what your posting asks for.",
    ],
    matches: [
      {
        need: "Shipped AI features in production, and what broke",
        evidence:
          "Lace Pro's adaptive engine picks each patient's next lesson and difficulty without asking, designed to be invisible. Our AI avatar's encouragement sounded robotic and repetitive at launch, so we wrote a dozen versions so it stopped sounding scripted.",
        slug: "evolution",
      },
      {
        need: "Restructured a mature product under live customers, with a migration path",
        evidence:
          "SharpSpring's new visual workflow builder replaced a form-based builder customers ran their businesses on. Both ran side by side with opt-in, new accounts went straight to the new one, and a sunset date came only after months of overlap.",
        slug: "workflow-builder",
      },
      {
        need: "Trust, transparency, and consent in AI",
        evidence:
          "AI voice cloning lets a patient train with a loved one's voice. Most of the design work was consent: invite, disclosure, preview, and revocation.",
        slug: "voices",
      },
      {
        need: "Personally build working prototypes with AI tooling",
        evidence:
          "Claude Code is my primary environment. I built this partner certification platform end to end in Next.js and TypeScript.",
        slug: "certification-app",
      },
      {
        need: "Internal tooling that lets partners produce on-brand work",
        evidence:
          "A system that turns structured content files into on-brand sales case studies, so the sales team makes new ones without design in the loop.",
        slug: "pdf-system",
      },
      {
        need: "Lead, coach, and grow a design team",
        evidence:
          "About five years managing designers, researchers, and content designers at SharpSpring and Constant Contact, through an acquisition and a reorg. An intern I hired now leads growth design at Noom.",
        slug: "leadership",
      },
    ],
    featured: ["evolution", "workflow-builder", "voices", "leadership", "pro-portal", "retention"],
    resume: "/resumes/dru-martin-resume-drivecentric.pdf",
  },
  {
    slug: "birdeye",
    company: "Birdeye",
    role: "Principal AI-Native Product Designer",
    intro: [
      "I've designed the kind of marketing automation your agents are replacing: seven years on SharpSpring's marketing automation platform, including its visual workflow builder. For the last two years I've designed production AI for a product used in nearly 1,500 clinics.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Make complex automation self-service for non-technical users",
        evidence:
          "SharpSpring's visual workflow builder turned rules buried in forms into a decision tree people could read. Customers told support they were setting up automations they had never tried before.",
        slug: "workflow-builder",
      },
      {
        need: "Knowing when AI should be visible and when it shouldn't",
        evidence:
          "Lace Pro's adaptive engine picks each patient's next lesson and difficulty as they train. The design job was to make it invisible: easy openers and an ease-out at the end of each session.",
        slug: "evolution",
      },
      {
        need: "Generative AI's limits: hallucination and output that feels false",
        evidence:
          "AI-generated lesson content came back fluent with the facts often wrong, so people review and approve it before it ships. Our avatar's encouragement sounded robotic at launch, so we wrote a dozen versions.",
        slug: "evolution",
      },
      {
        need: "Responsible AI and trust",
        evidence:
          "AI voice cloning lets a patient train with a loved one's voice. Most of the design work was consent: invite, disclosure, preview, and revocation.",
        slug: "voices",
      },
      {
        need: "Customer discovery and usability research",
        evidence:
          "For Tinnitus Pro I interviewed audiologists and iterated working prototypes with clinicians as they used them.",
        slug: "tinnitus-pro",
      },
      {
        need: "Functional prototypes with code and AI tools",
        evidence:
          "Claude Code is my primary environment. I built this partner certification platform end to end in Next.js and TypeScript.",
        slug: "certification-app",
      },
      {
        need: "Critique, mentorship, and influencing leaders",
        evidence:
          "Head of UX at SharpSpring, then manager of designers, researchers, and content designers at Constant Contact across a distributed team.",
        slug: "leadership",
      },
    ],
    featured: ["workflow-builder", "evolution", "voices", "tinnitus-pro", "leadership", "retention"],
    resume: "/resumes/dru-martin-resume-birdeye.pdf",
  },
  {
    slug: "ccc",
    company: "CCC",
    role: "Senior / Lead Product Designer",
    intro: [
      "Your posting asks for measurable business impact in a regulated, data-heavy domain, not just polished screens. For the last two years I've designed an FDA Class II product used in nearly 1,500 clinics, serving patients, clinicians, and the clinics that pay for it.",
      "Each case study below maps to something in your posting, with the outcomes stated where we measured them.",
    ],
    matches: [
      {
        need: "Measurable outcomes across multiple projects",
        evidence:
          "Daily training went from 20 minutes to 15. Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics.",
        slug: "retention",
      },
      {
        need: "Complex workflows for diverse personas, with ecosystem-level impact",
        evidence:
          "We tested three billing models in the Lace Pro provider portal and landed on one that lets providers prescribe unlimited access to our software without patient billing concerns during the exam.",
        slug: "pro-portal",
      },
      {
        need: "Engage directly with users and iterate quickly",
        evidence:
          "Tinnitus Pro went from nothing to launch in under four months through audiologist interviews and working prototypes iterated with clinicians. In the first outcomes look, 40% of patients with bothersome tinnitus reached clinically meaningful improvement.",
        slug: "tinnitus-pro",
      },
      {
        need: "End-to-end design of complex B2B workflows",
        evidence:
          "SharpSpring's visual workflow builder turned automation rules buried in forms into a decision tree people could read, rolled out beside the old builder so customers could switch on their own schedule.",
        slug: "workflow-builder",
      },
      {
        need: "Regulated, data-heavy environments",
        evidence:
          "Lace Pro shipped under FDA Class II, HIPAA, and GDPR, rebuilt from a 20-year-old platform in under six months.",
        slug: "evolution",
      },
      {
        need: "Workshops, stakeholder alignment, and presenting to executives",
        evidence:
          "Head of UX at SharpSpring, then design manager at Constant Contact. I set up story mapping, structured user testing, and design reviews with product and engineering.",
        slug: "leadership",
      },
      {
        need: "Use AI to accelerate discovery and prototyping",
        evidence:
          "Claude Code is my primary environment; I built this partner certification platform with it, and the first working version of our ROI calculator in code.",
        slug: "certification-app",
      },
    ],
    featured: ["retention", "pro-portal", "tinnitus-pro", "workflow-builder", "evolution", "leadership"],
    resume: "/resumes/dru-martin-resume-ccc.pdf",
  },
  {
    slug: "trm-labs",
    company: "TRM Labs",
    role: "Head of Product Design",
    intro: [
      "Your posting asks for a design leader who is still in the file. I managed design teams at SharpSpring and Constant Contact for about five years, hiring and developing designers while owning product areas of my own. For the last two years I've been Lead Product Designer at Neurotone AI, hands-on every day, with AI doing real production work in my process.",
      "Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Built a team, not inherited one, and developed designers as individuals",
        evidence:
          "At SharpSpring I grew the team by hiring directly. I brought in an intern from graphic design with no product experience; she now leads growth design at Noom. I've also let a designer go after three months of clear expectations, and changed my hiring loop because of it.",
        slug: "leadership",
      },
      {
        need: "AI that does load-bearing work in your own process, and a workflow you can demo",
        evidence:
          "Writers deliver case study copy to a spec, an agent fits it into a coded template, and a Puppeteer pipeline renders print-ready PDFs. The agent was rough at first; I refined it until the output held the design, then proved it on six more studies. The instructions live in a reusable Claude project.",
        slug: "pdf-system",
      },
      {
        need: "Automation that does real work on a user's behalf",
        evidence:
          "SharpSpring's visual workflow builder turned marketing automation rules buried in forms into a decision tree customers could read and check before it ran without them.",
        slug: "workflow-builder",
      },
      {
        need: "Defining how a human trusts an agent",
        evidence:
          "Familiar Voices clones a loved one's voice for training, so it needed invite, disclosure, preview, and revocation. Lace Pro's adaptive engine, by contrast, works silently. Knowing which an agent needs is the design call.",
        slug: "voices",
      },
      {
        need: "Player-coach: still shipping design work yourself",
        evidence:
          "Lace Pro went from a 20-year-old platform to a cross-platform AI product in under six months, and I'm still the hands-on design lead on it.",
        slug: "evolution",
      },
      {
        need: "Scrappy prototypes that settle decisions fast",
        evidence:
          "I built this partner certification platform in Next.js with Claude Code, and the first working version of our clinic ROI calculator in code before a developer polished it.",
        slug: "certification-app",
      },
    ],
    featured: ["leadership", "pdf-system", "workflow-builder", "voices", "evolution", "certification-app"],
    resume: "/resumes/dru-martin-resume-trm-labs.pdf",
  },
  {
    slug: "panorama",
    company: "Panorama Education",
    role: "Lead Product Designer",
    intro: [
      "Your posting asks for a designer who can turn complex data into clear next steps for people with very different levels of data literacy. For the last two years I've designed for audiologists and older patients who never chose to be technology users, in a product now used in nearly 1,500 clinics.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Turn complex data into clear, actionable insight across varying data literacy",
        evidence:
          "Patients follow their progress on a visual training map. Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics.",
        slug: "retention",
      },
      {
        need: "Experiences that connect educators with data and insight",
        evidence:
          "In the Lace Pro provider portal, clinicians enroll patients during a normal visit and see who's active. An ROI calculator turns a clinic's own numbers into a value case.",
        slug: "pro-portal",
      },
      {
        need: "Shipped AI-powered features and a point of view on AI",
        evidence:
          "Lace Pro's adaptive engine picks each patient's next lesson and difficulty as they train, designed to be invisible. Our AI avatar sounded robotic at launch, so we wrote a dozen versions until it stopped sounding scripted.",
        slug: "evolution",
      },
      {
        need: "Responsible AI and trust",
        evidence:
          "AI voice cloning lets a patient train with a loved one's voice. Most of the design work was consent: invite, disclosure, preview, and revocation.",
        slug: "voices",
      },
      {
        need: "Discovery and research with users",
        evidence:
          "For Tinnitus Pro I interviewed audiologists and iterated working prototypes with clinicians as they used them.",
        slug: "tinnitus-pro",
      },
      {
        need: "Mentor designers and raise the craft bar",
        evidence:
          "About five years managing designers, researchers, and content designers at SharpSpring and Constant Contact. An intern I hired now leads growth design at Noom.",
        slug: "leadership",
      },
      {
        need: "Prototyping and building with engineering",
        evidence:
          "Claude Code is my primary environment. I built this partner certification platform end to end in Next.js and TypeScript.",
        slug: "certification-app",
      },
    ],
    featured: ["retention", "pro-portal", "evolution", "voices", "tinnitus-pro", "leadership"],
    resume: "/resumes/dru-martin-resume-panorama.pdf",
  },
  {
    slug: "deel",
    company: "Deel",
    role: "Principal Designer",
    intro: [
      "Your posting asks for personalized, adaptive experiences built on infrastructure the designer doesn't own, and for someone who can take an undefined brief to a shipped experience. Both describe the last two years of my work on an AI product now used in nearly 1,500 clinics.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Personalized, adaptive experiences on infrastructure you don't own",
        evidence:
          "Lace Pro's adaptive engine picks each patient's next lesson and difficulty from how they're performing. I designed the experience around it, and the right answer was to make it invisible: easy openers and an ease-out at the end of each session.",
        slug: "evolution",
      },
      {
        need: "Designing with and for AI",
        evidence:
          "Voice cloning lets a patient train with a loved one's voice. Unlike the adaptive engine, it needed explicit disclosure, preview, consent, and revocation.",
        slug: "voices",
      },
      {
        need: "Undefined brief to shipped experience, and one experience across products",
        evidence:
          "Tinnitus Pro had no existing product to reference and shipped in under four months. It shares one app download and one login with Lace Pro, and each patient sees only the products they've bought.",
        slug: "tinnitus-pro",
      },
      {
        need: "AI in everyday design practice",
        evidence:
          "For a family of about twenty sales case studies, writers deliver copy to a spec and an agent fits it into a coded template I designed. Seven are done.",
        slug: "pdf-system",
      },
      {
        need: "Systems thinking across surfaces and boundaries",
        evidence:
          "We tested three billing models in the provider portal and landed on one that lets providers prescribe unlimited access to our software without patient billing concerns during the exam.",
        slug: "pro-portal",
      },
      {
        need: "Changing a live product without breaking it",
        evidence:
          "SharpSpring's visual workflow builder replaced automation logic buried in forms, rolled out beside the old builder so customers could switch on their own schedule.",
        slug: "workflow-builder",
      },
      {
        need: "Exceptional prototyping",
        evidence:
          "Claude Code is my primary environment. I built this partner certification platform end to end in Next.js and TypeScript.",
        slug: "certification-app",
      },
    ],
    featured: ["evolution", "voices", "tinnitus-pro", "pdf-system", "pro-portal", "workflow-builder"],
    resume: "/resumes/dru-martin-resume-deel.pdf",
  },
  {
    slug: "weave",
    company: "Weave",
    role: "Product Design Manager",
    intro: [
      "Weave builds for healthcare practices whose staff live in your software all day. I've designed communication tools for small businesses at SharpSpring and Constant Contact, and for the last two years I've led design for a product used in nearly 1,500 audiology practices. I managed distributed design teams for about five years.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Grow designers and build a team",
        evidence:
          "About five years managing designers, researchers, and content designers through an acquisition and a reorg. An intern I hired now leads growth design at Noom.",
        slug: "leadership",
      },
      {
        need: "Design around the real workflows of healthcare practices",
        evidence:
          "Lace Pro enrollment fits inside a normal visit: the provider enters a name and phone number, the patient gets a text and installs the app in the room, and login needs no password.",
        slug: "pro-portal",
      },
      {
        need: "Equal strategic partner to Product and Engineering",
        evidence:
          "We tested three billing models in the provider portal and landed on one that lets providers prescribe unlimited access to our software without patient billing concerns during the exam.",
        slug: "pro-portal",
      },
      {
        need: "Engagement that keeps people coming back",
        evidence:
          "Push, text, and email reminders timed to drop-off points, a progress map, and streaks. Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics.",
        slug: "retention",
      },
      {
        need: "Turn complex workflows into clear, scalable design",
        evidence:
          "SharpSpring's visual workflow builder turned automation logic buried in forms into a map, rolled out beside the old builder so customers could switch on their own schedule.",
        slug: "workflow-builder",
      },
      {
        need: "Systemic vision across surfaces",
        evidence:
          "I built Lace Pro's design system from scratch. Lace Pro and Tinnitus Pro now share one app and one login, and each patient sees only what they've bought.",
        slug: "evolution",
      },
      {
        need: "Research that validates opportunities",
        evidence:
          "For Tinnitus Pro I interviewed audiologists and iterated working prototypes with clinicians as they used them.",
        slug: "tinnitus-pro",
      },
    ],
    featured: ["leadership", "pro-portal", "retention", "workflow-builder", "evolution", "tinnitus-pro"],
    resume: "/resumes/dru-martin-resume-weave.pdf",
  },
  {
    slug: "linktree",
    company: "Linktree",
    role: "Staff Product Designer, Mobile",
    intro: [
      "Your posting asks for an app that feels like one product, not five. For the last two years I've led design for Lace Pro, a native iOS and Android app, plus desktop, used in nearly 1,500 audiology clinics, with a second product living in the same app on one shared design system.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Notifications and in-the-moment coaching",
        evidence:
          "Streaks, a training map, a leaderboard, and push, text, and email nudges timed to the moments people quit. Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics.",
        slug: "retention",
      },
      {
        need: "One coherent native product across surfaces",
        evidence:
          "Lace Pro runs on iOS, Android, and desktop, rebuilt from a 20-year-old platform in under six months on a design system of several hundred variable-driven components.",
        slug: "evolution",
      },
      {
        need: "Balance sophistication with everyday usability",
        evidence:
          "Most patients are older adults with hearing loss. Login is a phone number with no password, and daily training went from 20 minutes to 15 by removing interaction points and stops.",
        slug: "pro-portal",
      },
      {
        need: "A trusted, personal moment on mobile",
        evidence:
          "Familiar Voices lets a patient train with a loved one's cloned voice: invite, disclosure, preview, and revocation, compliant with HIPAA and GDPR.",
        slug: "voices",
      },
      {
        need: "Influence without authority",
        evidence:
          "At SharpSpring I ran design critique before I had the title, then became Head of UX. The only authority I had was whether my feedback made the work better.",
        slug: "leadership",
      },
      {
        need: "A second product, same app, same bar",
        evidence:
          "Tinnitus Pro went from nothing to launch in under four months and lives inside the Lace Pro app behind the same login.",
        slug: "tinnitus-pro",
      },
    ],
    featured: ["retention", "evolution", "voices", "pro-portal", "tinnitus-pro", "leadership"],
    resume: "/resumes/dru-martin-resume-linktree.pdf",
  },
  {
    slug: "roo",
    company: "Roo",
    role: "Design Lead",
    intro: [
      "Your posting describes a player-coach: lead a team of five, make design standards explicit, and still do real design work. I managed a team of designers, researchers, and content designers for about five years, and for the last two I've led design for a product used by nearly 1,500 small audiology clinics.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Lead, mentor, and grow a five-person design team",
        evidence:
          "About five years managing designers, researchers, and content designers through an acquisition and a reorg. An intern I hired now leads growth design at Noom.",
        slug: "leadership",
      },
      {
        need: "Make design competencies explicit and consistently applied",
        evidence:
          "At SharpSpring I wrote the standard down: a critique format, a review rhythm, and a hiring loop. It held through the acquisition and the reorg.",
        slug: "leadership",
      },
      {
        need: "A design system that AI tools can build from",
        evidence:
          "I built Lace Pro's design system from scratch, with color, type, and sizing driven by tokens, so prototypes build from real components.",
        slug: "evolution",
      },
      {
        need: "AI fluency, including where its work shouldn't ship",
        evidence:
          "An agent fits writers' content into a coded template I designed for our sales case studies; seven of about twenty are done. When AI drafted therapy lessons, the facts were often wrong, so people approve every lesson before it ships.",
        slug: "pdf-system",
      },
      {
        need: "Small practices as customers",
        evidence:
          "Lace Pro enrollment fits inside a normal clinic visit: the provider enters a name and phone number, the patient gets a text and installs the app in the room.",
        slug: "pro-portal",
      },
      {
        need: "Two-sided products and marketplace thinking",
        evidence:
          "Clinicians prescribe and patients have to keep showing up. Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics. At SharpSpring I made proof-of-concept designs for marketplace features.",
        slug: "retention",
      },
      {
        need: "Research with users",
        evidence:
          "For Tinnitus Pro I interviewed audiologists and iterated working prototypes with clinicians as they used them.",
        slug: "tinnitus-pro",
      },
    ],
    featured: ["leadership", "pro-portal", "retention", "evolution", "pdf-system", "tinnitus-pro"],
    resume: "/resumes/dru-martin-resume-roo.pdf",
  },
  {
    slug: "narmi",
    company: "Narmi",
    role: "Head of Design",
    intro: [
      "Your posting describes a player-coach: set one design vision across products, grow a team of three to five designers, and still do hands-on work. I built and managed a design team for about five years in B2B SaaS, and for the last two I've led design across connected products used by nearly 1,500 clinics.",
      "I'm based in Gainesville, Florida, and would work remotely with regular travel to New York. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Lead, mentor, and develop a team of 3 to 5 designers",
        evidence:
          "About five years building and managing designers, researchers, and content designers through an acquisition and a reorg. An intern I hired now leads growth design at Noom.",
        slug: "leadership",
      },
      {
        need: "A unified design vision across products",
        evidence:
          "Lace Pro and Tinnitus Pro share one app and one login, and each patient sees only the products they've bought. The patient app and the provider portal were designed as one system.",
        slug: "evolution",
      },
      {
        need: "Onboarding that works for real people",
        evidence:
          "Enrollment fits inside a normal clinic visit: the provider enters a name and phone number, the patient gets a text, installs the app in the room, and signs in with no password.",
        slug: "pro-portal",
      },
      {
        need: "Metric-driven SaaS",
        evidence:
          "Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics. At Constant Contact, daily active use was a metric my team designed against.",
        slug: "retention",
      },
      {
        need: "Design aligned with Sales, Marketing, and Customer Success",
        evidence:
          "I designed and built the first version of an ROI calculator our reps preconfigure for each clinic, and a system that turns structured content into on-brand sales case studies.",
        slug: "pdf-system",
      },
      {
        need: "Processes and design systems for scalable design",
        evidence:
          "I wrote down SharpSpring's design standard (critique, review rhythm, hiring loop) and built Lace Pro's token-driven design system from scratch.",
        slug: "workflow-builder",
      },
      {
        need: "User research",
        evidence:
          "For Tinnitus Pro I interviewed audiologists and iterated working prototypes with clinicians as they used them.",
        slug: "tinnitus-pro",
      },
    ],
    featured: ["leadership", "evolution", "pro-portal", "retention", "pdf-system", "workflow-builder"],
    resume: "/resumes/dru-martin-resume-narmi.pdf",
  },
  {
    slug: "samsara",
    company: "Samsara",
    role: "Staff Product Designer",
    intro: [
      "Fleet managers and dispatchers live in your dashboard all day, and drivers use your app in between real work. I've designed for both kinds of people: seven years on a CRM and automation platform small businesses ran their operations on, and two years leading design for a web portal and mobile app used in nearly 1,500 clinics.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Quantified impact across multiple product areas",
        evidence:
          "Daily training went from 20 minutes to 15. Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics.",
        slug: "retention",
      },
      {
        need: "Lead large, ambiguous initiatives from framing through launch",
        evidence:
          "I led the rebuild of a 20-year-old platform into Lace Pro in under six months, across a patient app on iOS, Android, and desktop and a provider portal.",
        slug: "evolution",
      },
      {
        need: "Define patterns other designers build on",
        evidence:
          "SharpSpring's visual workflow builder gave triggers, filters, and actions their own visual language, turning automation logic buried in forms into a map people could read.",
        slug: "workflow-builder",
      },
      {
        need: "Product decisions informed by customers and data",
        evidence:
          "We tested three billing models in the provider portal and landed on one that lets providers prescribe unlimited access to our software without patient billing concerns during the exam.",
        slug: "pro-portal",
      },
      {
        need: "Shipped work you can attribute to AI tools",
        evidence:
          "For a family of about twenty sales case studies, writers deliver copy to a spec and an agent fits it into a coded template I designed. Seven are done.",
        slug: "pdf-system",
      },
      {
        need: "Meet customers directly and iterate fast",
        evidence:
          "Tinnitus Pro went from nothing to launch in under four months through audiologist interviews and working prototypes iterated with clinicians.",
        slug: "tinnitus-pro",
      },
      {
        need: "Mentor designers",
        evidence:
          "About five years managing designers, researchers, and content designers. An intern I hired now leads growth design at Noom.",
        slug: "leadership",
      },
    ],
    featured: ["evolution", "workflow-builder", "retention", "pro-portal", "pdf-system", "tinnitus-pro"],
    resume: "/resumes/dru-martin-resume-samsara.pdf",
  },
  {
    slug: "kalepa",
    company: "Kalepa",
    role: "Lead Product Designer",
    intro: [
      "Underwriters need to find what matters in a lot of data and act on it with confidence. I've designed that kind of software for years: a CRM and automation platform small businesses ran on, and for the last two years an AI-powered product used in nearly 1,500 clinics.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Generalize an existing platform to new and expanding workflows",
        evidence:
          "Lace Pro replaced a 20-year-old platform in under six months. When Tinnitus Pro launched, it joined the same app and login, and each patient sees only the products they've bought.",
        slug: "evolution",
      },
      {
        need: "Data-dense workflows that help people act with confidence",
        evidence:
          "SharpSpring's visual workflow builder turned automation logic buried in forms into a map people could read, rolled out beside the old builder so customers moved on their own schedule.",
        slug: "workflow-builder",
      },
      {
        need: "How AI shows up, and keeping people in control",
        evidence:
          "Voice cloning lets a patient train with a loved one's voice. Most of the design was consent: disclosure, preview, and revocation.",
        slug: "voices",
      },
      {
        need: "Turn ambiguous problems into product direction with sales and client success",
        evidence:
          "We tested three billing models in the provider portal and landed on one that lets providers prescribe unlimited access to our software without patient billing concerns during the exam. I also built the first version of the ROI calculator our reps use.",
        slug: "pro-portal",
      },
      {
        need: "Move fast from idea to validated concept",
        evidence:
          "Tinnitus Pro went from nothing to launch in under four months through audiologist interviews and working prototypes iterated with clinicians.",
        slug: "tinnitus-pro",
      },
      {
        need: "Rapid prototyping with AI and code",
        evidence:
          "I prototype in React, Next.js, and TypeScript. I built this partner certification platform end to end.",
        slug: "certification-app",
      },
      {
        need: "Raise the design bar through critique and mentorship",
        evidence:
          "About five years managing designers, researchers, and content designers. An intern I hired now leads growth design at Noom.",
        slug: "leadership",
      },
    ],
    featured: ["evolution", "workflow-builder", "voices", "pro-portal", "tinnitus-pro", "leadership"],
    resume: "/resumes/dru-martin-resume-kalepa.pdf",
  },
  {
    slug: "cleerly",
    company: "Cleerly",
    role: "Senior Product Designer",
    intro: [
      "Cleerly turns complex cardiac data into decisions clinicians can act on, under FDA rules. For the last two years I've led design for FDA Class II software used in nearly 1,500 audiology clinics, working as much as a researcher and problem framer as a screen designer.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Deep discovery research and problem framing",
        evidence:
          "Tinnitus Pro had no product to reference. I front-loaded competitive research, clinical literature, and audiologist interviews, then iterated working prototypes with clinicians.",
        slug: "tinnitus-pro",
      },
      {
        need: "Quantifiable reduction in workflow friction",
        evidence:
          "Daily training went from 20 minutes to 15. Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics.",
        slug: "retention",
      },
      {
        need: "Complex multi-user clinical workflows",
        evidence:
          "Enrollment fits inside a normal visit: the provider enters a name and phone number, the patient gets a text and installs the app in the room. The billing model we landed on lets providers prescribe unlimited access to our software without patient billing concerns during the exam.",
        slug: "pro-portal",
      },
      {
        need: "Regulated medical software, end to end",
        evidence:
          "I led the rebuild of a 20-year-old platform into Lace Pro, FDA Class II software, in under six months, and built its design system from scratch.",
        slug: "evolution",
      },
      {
        need: "Complex B2B and reporting",
        evidence:
          "Seven years at SharpSpring on the CRM pipelines, automation builders, and reporting agencies ran their businesses on.",
        slug: "workflow-builder",
      },
      {
        need: "Rapid prototyping with AI",
        evidence:
          "I prototype in React, Next.js, and TypeScript. I built this partner certification platform end to end.",
        slug: "certification-app",
      },
    ],
    featured: ["tinnitus-pro", "retention", "pro-portal", "evolution", "workflow-builder", "voices"],
    resume: "/resumes/dru-martin-resume-cleerly.pdf",
  },
  {
    slug: "radiant",
    company: "Radiant",
    role: "Head of Design",
    intro: [
      "Your posting asks one person to own how Radiant looks and works across the brand and the product. That's my job today at Neurotone AI, where I design both an AI-powered product used in nearly 1,500 clinics and the brand around it.",
      "I'm based in Gainesville, Florida, in the US, and would work remotely. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Lead design across brand and product",
        evidence:
          "At Neurotone, brand and product are one job: identity, marketing site, print collateral, sales case studies, partner materials, and the product itself.",
        slug: "evolution",
      },
      {
        need: "Translate complex technical concepts into clear experiences",
        evidence:
          "SharpSpring's visual workflow builder turned automation logic buried in forms into a map people could read, rolled out beside the old builder so customers moved on their own schedule.",
        slug: "workflow-builder",
      },
      {
        need: "One design system spanning product and company design",
        evidence:
          "A code-based system turns structured content into on-brand sales case studies, so marketing and sales produce consistent assets without a designer in every loop.",
        slug: "pdf-system",
      },
      {
        need: "Work with marketing and commercial teams",
        evidence:
          "I designed and built the first version of the ROI calculator our reps preconfigure for each clinic, alongside three billing-model experiments in the provider portal.",
        slug: "pro-portal",
      },
      {
        need: "Build and grow a design function",
        evidence:
          "At SharpSpring I grew to Head of UX, hired directly to build the team, and carried it through the Constant Contact acquisition. An intern I hired now leads growth design at Noom.",
        slug: "leadership",
      },
      {
        need: "Research, prototyping, and testing",
        evidence:
          "For Tinnitus Pro I interviewed audiologists and iterated working prototypes with clinicians as they used them.",
        slug: "tinnitus-pro",
      },
    ],
    featured: ["evolution", "pdf-system", "workflow-builder", "pro-portal", "leadership", "voices"],
    resume: "/resumes/dru-martin-resume-radiant.pdf",
  },
  {
    slug: "helpscout",
    company: "Help Scout",
    role: "Director of Product Design",
    intro: [
      "Help Scout's customers pick it because it's easier to use and feels better to work in. I've spent most of my career on the tools small businesses use to talk to their customers, and I've led a distributed design team as a player-coach.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Lead a small team of experienced designers as a player-coach",
        evidence:
          "About five years managing designers, researchers, and content designers through an acquisition and a reorg. An intern I hired now leads growth design at Noom.",
        slug: "leadership",
      },
      {
        need: "A point of view on trustworthy AI",
        evidence:
          "Voice cloning lets a patient train with a loved one's voice, so it needed disclosure, preview, consent, and revocation. Our adaptive engine, by contrast, works invisibly.",
        slug: "voices",
      },
      {
        need: "AI that handles its own mistakes",
        evidence:
          "Our AI avatar's encouragement sounded robotic at launch, so we wrote a dozen versions. When AI drafted therapy content, the facts were often wrong, so people write it.",
        slug: "evolution",
      },
      {
        need: "Evolve how design gets done as AI accelerates delivery",
        evidence:
          "For about twenty sales case studies, writers deliver copy to a spec and an agent fits it into a coded template I designed. Seven are done.",
        slug: "pdf-system",
      },
      {
        need: "Make complex B2B software feel simple",
        evidence:
          "SharpSpring's visual workflow builder turned automation logic buried in forms into a map people could read, rolled out beside the old builder so customers switched on their own schedule.",
        slug: "workflow-builder",
      },
      {
        need: "Prototyping in code",
        evidence:
          "I built this partner certification platform end to end in Next.js and TypeScript.",
        slug: "certification-app",
      },
    ],
    featured: ["leadership", "voices", "workflow-builder", "pdf-system", "evolution", "pro-portal"],
    resume: "/resumes/dru-martin-resume-helpscout.pdf",
  },
  {
    slug: "beacon",
    company: "Beacon Biosignals",
    role: "Director of Product Design",
    intro: [
      "Beacon designs for patients using medical technology unsupervised at home, the clinicians who care for them, and the teams behind the scenes. For the last two years I've led design for FDA Class II software that older patients use at home and audiologists in nearly 1,500 clinics prescribe.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Patients using medical technology unsupervised at home",
        evidence:
          "Mostly older adults with hearing loss train at home. Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics.",
        slug: "retention",
      },
      {
        need: "Service and business-process design, not just interfaces",
        evidence:
          "Enrollment fits inside a standard clinic visit, and the billing model we landed on lets providers prescribe unlimited access to our software without patient billing concerns during the exam.",
        slug: "pro-portal",
      },
      {
        need: "Design across mobile, web, and print",
        evidence:
          "A code-based system turns structured content into on-brand, print-ready case studies, alongside the patient app and provider portal.",
        slug: "pdf-system",
      },
      {
        need: "Build and grow a design function",
        evidence:
          "At SharpSpring I grew to Head of UX, hired directly, and wrote down our standard. I managed a distributed team of designers, researchers, and content designers for about five years.",
        slug: "leadership",
      },
      {
        need: "Regulated medical products",
        evidence:
          "Lace Pro is FDA Class II software, rebuilt from a 20-year-old platform in under six months, with a design system built from scratch.",
        slug: "evolution",
      },
      {
        need: "Research with clinicians",
        evidence:
          "For Tinnitus Pro I interviewed audiologists and iterated working prototypes with clinicians as they used them.",
        slug: "tinnitus-pro",
      },
    ],
    featured: ["retention", "pro-portal", "evolution", "pdf-system", "leadership", "tinnitus-pro"],
    resume: "/resumes/dru-martin-resume-beacon.pdf",
  },
  {
    slug: "lumi",
    company: "Lumi",
    role: "Lead Product Designer",
    intro: [
      "Lumi serves a student who needs something closer to a consumer app, a teacher with a 45-minute period, and a district leader who needs evidence. I've designed for that same shape: a patient app people come back to daily, a portal clinicians use mid-visit, and the value a clinic needs to see, in a product used in nearly 1,500 clinics.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Consumer-grade design that earns a daily habit",
        evidence:
          "A training map, streaks, and reminders timed to drop-off points. Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics.",
        slug: "retention",
      },
      {
        need: "Workflow tools for busy professionals",
        evidence:
          "Enrollment fits inside a normal clinic visit: the provider enters a name and phone number, and the patient installs the app in the room.",
        slug: "pro-portal",
      },
      {
        need: "Complex multi-role workflows made readable",
        evidence:
          "SharpSpring's visual workflow builder turned rules buried in forms into a map people could read.",
        slug: "workflow-builder",
      },
      {
        need: "A product taken from early to mature, with a design system",
        evidence:
          "I took Lace Pro from a rebuild of a 20-year-old platform to a mature product as the only designer, and built its design system from scratch.",
        slug: "evolution",
      },
      {
        need: "Prototypes within days, from what you hear in the field",
        evidence:
          "For Tinnitus Pro I interviewed audiologists and iterated working prototypes with clinicians as they used them.",
        slug: "tinnitus-pro",
      },
      {
        need: "Build alongside founders and engineering",
        evidence:
          "I prototype in code. I built this partner certification platform end to end in Next.js and TypeScript.",
        slug: "certification-app",
      },
    ],
    featured: ["retention", "pro-portal", "evolution", "workflow-builder", "tinnitus-pro", "voices"],
    resume: "/resumes/dru-martin-resume-lumi.pdf",
  },
  {
    slug: "validity",
    company: "Validity",
    role: "AI Design Lead",
    intro: [
      "Engage sits in the category I've spent most of my career in: seven years on SharpSpring's CRM and marketing automation platform, then Constant Contact, one of the largest email marketing platforms in the world. Today I lead design at Neurotone AI, where I prototype in code with Claude Code and I'm setting up our monthly partner emails so Claude builds them directly in HubSpot through its CLI and MCP server, from our design system.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Complex B2B workflows for marketers doing multi-step work",
        evidence:
          "SharpSpring's visual workflow builder turned automation rules buried in forms into a map people could read, rolled out beside the legacy builder so customers could move on their own schedule.",
        slug: "workflow-builder",
      },
      {
        need: "Teach, mentor, and run a candid crit practice",
        evidence:
          "I ran critique at SharpSpring before I had formal authority, then managed designers there and designers, researchers, and content designers at Constant Contact.",
        slug: "leadership",
      },
      {
        need: "AI-native, code-centric, with judgment kept with people",
        evidence:
          "Writers deliver copy to a spec and an agent fits it into a coded template. I designed the template and the rules, and I decide what ships.",
        slug: "pdf-system",
      },
      {
        need: "Own the design direction for a whole product",
        evidence:
          "I took Lace Pro from a rebuild of a 20-year-old platform to a mature product used in nearly 1,500 clinics, as the only designer until June 2025.",
        slug: "evolution",
      },
      {
        need: "Design from firsthand time with customers",
        evidence:
          "Tinnitus Pro was shaped in working sessions with audiologists, iterating prototypes as they used them.",
        slug: "tinnitus-pro",
      },
      {
        need: "AI experiences people trust",
        evidence:
          "An AI voice-cloning system with invite, disclosure, preview, and revocation, so patients and families stay in control.",
        slug: "voices",
      },
    ],
    featured: ["workflow-builder", "leadership", "pdf-system", "evolution", "tinnitus-pro", "voices"],
    resume: "/resumes/dru-martin-resume-validity.pdf",
  },
  {
    slug: "docker",
    company: "Docker",
    role: "Director of Product Design",
    intro: [
      "You asked for a director who still makes things. I managed a team of designers, researchers, and content designers through an acquisition and a reorg, and for the last two and a half years I've been hands-on again: the only designer until June 2025 on a platform used in nearly 1,500 clinics, prototyping in React and TypeScript with Claude Code.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Lead and grow a design team through change",
        evidence:
          "I ran critique before I had formal authority, became the manager in 2019, carried the team through the Constant Contact acquisition, and took over a new team after the reorg. One intern I hired now leads growth design at Noom.",
        slug: "leadership",
      },
      {
        need: "Still makes things: recent work you can show",
        evidence:
          "I designed Tinnitus Pro from zero in under four months, from the first prototype down to the states and copy.",
        slug: "tinnitus-pro",
      },
      {
        need: "Technically complex systems made clear",
        evidence:
          "SharpSpring's visual workflow builder turned automation rules buried in forms into a map people could read.",
        slug: "workflow-builder",
      },
      {
        need: "AI tools in daily work, with human judgment leading",
        evidence:
          "Writers deliver copy to a spec and an agent fits it into a coded template. The first attempts were rough, so I kept refining the design and rules until the output held up.",
        slug: "pdf-system",
      },
      {
        need: "AI-powered products",
        evidence:
          "An AI voice-cloning system with invite, disclosure, preview, and revocation, so patients and families stay in control.",
        slug: "voices",
      },
      {
        need: "Prototype in front-end code",
        evidence:
          "I built this partner certification platform end to end in Next.js and TypeScript.",
        slug: "certification-app",
      },
    ],
    featured: ["leadership", "tinnitus-pro", "workflow-builder", "pdf-system", "voices", "evolution"],
    resume: "/resumes/dru-martin-resume-docker.pdf",
  },
  {
    slug: "apollo",
    company: "Apollo GraphQL",
    role: "Product Designer",
    intro: [
      "Your posting asks for the details that make technical products trustworthy: states, edge cases, errors, and permissions. I've spent most of my career on complex B2B software, from SharpSpring's CRM and automation builder to Lace Pro, used in nearly 1,500 clinics, where I built the design system from scratch and prototype in React and TypeScript with Claude Code.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Complex workflows, and migrating live surfaces without breaking them",
        evidence:
          "SharpSpring's visual workflow builder ran beside the legacy builder: new accounts started in it, existing customers opted in, then a sunset date with support-assisted migration.",
        slug: "workflow-builder",
      },
      {
        need: "States, edge cases, and permissions",
        evidence:
          "An AI voice-cloning system with invite, disclosure, preview, and revocation, so the people involved stay in control of their voice.",
        slug: "voices",
      },
      {
        need: "Scope a v1, ship it, iterate",
        evidence:
          "I led the rebuild of a 20-year-old platform to launch in under six months, as the only designer, and built its design system from scratch.",
        slug: "evolution",
      },
      {
        need: "Tie the work to outcomes",
        evidence:
          "Daily training went from 20 minutes to 15, and adherence to our training runs 38% against about 30% for physical therapy.",
        slug: "retention",
      },
      {
        need: "Prototype fast and test when the cost of being wrong is high",
        evidence:
          "For Tinnitus Pro I iterated working prototypes with audiologists as they used them, 0-to-1 in under four months.",
        slug: "tinnitus-pro",
      },
      {
        need: "Comfort working in code",
        evidence:
          "I built this partner certification platform end to end in Next.js and TypeScript.",
        slug: "certification-app",
      },
    ],
    featured: ["workflow-builder", "voices", "evolution", "retention", "tinnitus-pro", "certification-app"],
    resume: "/resumes/dru-martin-resume-apollo.pdf",
  },
  {
    slug: "honor",
    company: "Honor",
    role: "Sr Staff Product Designer",
    intro: [
      "Honor designs for the client and family choosing care, the Care Pro delivering it, and the operator keeping it running. I've spent the last two and a half years on that same shape: Lace Pro, used in nearly 1,500 clinics, serves mostly older patients training at home, audiologists using a portal mid-visit, and the clinics that pay for it.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Design the service, not just the screen",
        evidence:
          "Enrollment fits inside a normal clinic visit: the provider enters a name and phone number, and the patient installs the app in the room, with password-free login.",
        slug: "pro-portal",
      },
      {
        need: "Own outcomes through launch and iteration",
        evidence:
          "A training map, streaks, and reminders by push, text, and email timed to drop-off points. Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics.",
        slug: "retention",
      },
      {
        need: "Balance user needs, feasibility, and business goals",
        evidence:
          "I took Lace Pro from a rebuild of a 20-year-old platform to a mature product, through three billing models, as the only designer until June 2025.",
        slug: "evolution",
      },
      {
        need: "Ground strategy in evidence",
        evidence:
          "For Tinnitus Pro I interviewed audiologists and iterated working prototypes with them; 40% of patients with bothersome tinnitus reached clinically meaningful improvement in the first look.",
        slug: "tinnitus-pro",
      },
      {
        need: "Trust-sensitive AI for older adults and families",
        evidence:
          "An AI voice-cloning system with invite, disclosure, preview, and revocation, so patients train with the voice of someone they love and everyone stays in control.",
        slug: "voices",
      },
      {
        need: "Add to the team's patterns, prompts, and processes",
        evidence:
          "Writers deliver copy to a spec and an agent fits it into a coded template; the rules live in a Claude project a teammate can run.",
        slug: "pdf-system",
      },
    ],
    featured: ["pro-portal", "retention", "evolution", "tinnitus-pro", "voices", "pdf-system"],
    resume: "/resumes/dru-martin-resume-honor.pdf",
  },
  {
    slug: "foresight",
    company: "Foresight",
    role: "Lead Product Designer",
    intro: [
      "Your posting asks when software should act on its own and when it should ask a person. I've worked on that question for most of my career: seven years on SharpSpring's marketing automation platform, then as the only designer until June 2025 on Lace Pro, used in nearly 1,500 clinics, owning research, interaction, visual design, and the design system, and prototyping in code with Claude Code.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Design the human-agent loop",
        evidence:
          "SharpSpring's visual workflow builder turned automation rules that ran unattended, buried in forms, into a map people could read before they let it run.",
        slug: "workflow-builder",
      },
      {
        need: "Make AI trustworthy enough to act on",
        evidence:
          "An AI voice-cloning system that acts only after an invite, disclosure, and preview, and can be revoked.",
        slug: "voices",
      },
      {
        need: "Design for many parties at once",
        evidence:
          "Patients at home, audiologists mid-visit, and the clinics that pay. We tested three billing models and landed on one that lets providers prescribe unlimited access without patient billing concerns during the exam.",
        slug: "pro-portal",
      },
      {
        need: "Early or sole designer, building the foundation",
        evidence:
          "I took Lace Pro from a rebuild of a 20-year-old platform to a mature product as the only designer, and built its design system from scratch.",
        slug: "evolution",
      },
      {
        need: "Discovery with deep domain experts",
        evidence:
          "For Tinnitus Pro I interviewed audiologists and iterated working prototypes with them as they used them.",
        slug: "tinnitus-pro",
      },
      {
        need: "Prototype in code, with AI coding tools daily",
        evidence:
          "I built this partner certification platform end to end in Next.js and TypeScript.",
        slug: "certification-app",
      },
    ],
    featured: ["workflow-builder", "voices", "pro-portal", "evolution", "tinnitus-pro", "certification-app"],
    resume: "/resumes/dru-martin-resume-foresight.pdf",
  },
  {
    slug: "primary-care",
    company: "Primary Care",
    role: "Senior Product Designer",
    intro: [
      "Your clinicians run a practice and see patients on the same day. Mine do too. I lead design for Lace Pro, an FDA Class II hearing therapy used in over 1,500 audiology clinics, most of them small practices where the audiologist is also the owner. I design for the patient at home, the clinician mid-visit, and the clinic that pays, and I was the only designer until June 2025.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Understand clinicians' workflows and jobs to be done",
        evidence:
          "Enrollment fits inside a normal hearing appointment: the provider enters a name and phone number, and the patient installs the app in the room with password-free login. We tested three billing models and landed on one that lets providers prescribe unlimited access without patient billing concerns during the exam.",
        slug: "pro-portal",
      },
      {
        need: "Forecast and measure the impact on users",
        evidence:
          "I cut daily training from 20 to 15 minutes by removing interaction points and stops in the flow. Adherence to our training runs 38%, and 61% at our best clinics, against about 30% for physical therapy.",
        slug: "retention",
      },
      {
        need: "Balance AI with patient safety and accuracy",
        evidence:
          "A voice-cloning feature that uses a loved one's voice only after an invite, a disclosure, and a preview, and can be revoked. When AI generated our lesson content, I reviewed and corrected it for tone and accuracy before it reached patients.",
        slug: "voices",
      },
      {
        need: "Lead a range of research methods, from discovery to delivery",
        evidence:
          "For Tinnitus Pro I combined competitive research, clinical literature, and audiologist interviews, then iterated working prototypes with clinicians. Design took under four months; 40% of patients with bothersome tinnitus reached clinically meaningful improvement in the first look.",
        slug: "tinnitus-pro",
      },
      {
        need: "Shape interaction patterns and visual language",
        evidence:
          "I took Lace Pro from a rebuild of a 20-year-old platform to a mature product, and built its design system from scratch with color, type, and sizing driven by variables.",
        slug: "evolution",
      },
      {
        need: "Mentor designers and lead critique",
        evidence:
          "At SharpSpring and Constant Contact I ran critique before I had the title, then managed designers, researchers, and content designers.",
        slug: "leadership",
      },
    ],
    featured: ["pro-portal", "retention", "voices", "tinnitus-pro", "evolution", "leadership"],
    resume: "/resumes/dru-martin-resume-primary-care.pdf",
  },
  {
    slug: "home-design",
    company: "Home Design",
    role: "Lead Product Designer",
    intro: [
      "Your posting asks how to make an AI interior designer feel approachable to everyone. I've spent the last two years on a version of that problem: I lead design for Lace Pro, an AI-powered training app where most users are older and not confident with technology. I took it from a rebuild of a 20-year-old product to launch in under six months, and I was the only designer until June 2025, working directly with our CEO and engineers.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Make AI feel approachable to everyone",
        evidence:
          "Phone-number login with no password, one or two buttons per screen, and an adaptive engine that quietly picks each person's next lesson so they just keep training.",
        slug: "evolution",
      },
      {
        need: "Help people trust AI with something personal",
        evidence:
          "A voice-cloning feature that uses a loved one's voice only after an invite, a disclosure, and a preview, and can be revoked.",
        slug: "voices",
      },
      {
        need: "Design across consumer, retail, contractor, and in-store channels",
        evidence:
          "Users train at home, professionals sign them up in person, and the business pays. We tested three billing models and landed on one that lets providers prescribe unlimited access without patient billing concerns during the exam.",
        slug: "pro-portal",
      },
      {
        need: "Real 0 to 1 without a defined problem",
        evidence:
          "Tinnitus Pro had no existing product to reference. I went from competitive research and interviews to working prototypes, and design took under four months.",
        slug: "tinnitus-pro",
      },
      {
        need: "Complex, multi-step flows",
        evidence:
          "SharpSpring's visual workflow builder turned multi-step automation rules buried in forms into a map people could read.",
        slug: "workflow-builder",
      },
      {
        need: "AI-native habits, prototyping with founders and engineers",
        evidence:
          "I built this partner certification platform end to end in Next.js and TypeScript.",
        slug: "certification-app",
      },
    ],
    featured: ["evolution", "voices", "pro-portal", "tinnitus-pro", "workflow-builder", "certification-app"],
    resume: "/resumes/dru-martin-resume-home-design.pdf",
  },
  {
    slug: "babylist",
    company: "Babylist",
    role: "Principal Product Designer",
    intro: [
      "Personalization has run through most of my career. At SharpSpring I designed the contact segment builder and the dynamic email builder, which shows different content to each segment. Today I lead design for Lace Pro, a consumer app on iOS, Android, and desktop whose adaptive engine quietly picks each person's next lesson and difficulty, and I own what happens after launch.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Own personalization and its outcomes",
        evidence:
          "A training map, streaks, reminders timed to drop-off points, and celebration moments built into the answer reveal. Adherence to our training runs 38%, and 61% at our best clinics, against about 30% for physical therapy.",
        slug: "retention",
      },
      {
        need: "Shipped consumer craft on web and native mobile",
        evidence:
          "I took Lace Pro from a rebuild of a 20-year-old product to launch in under six months on iOS, Android, and desktop, with a design system built on variables for accessibility.",
        slug: "evolution",
      },
      {
        need: "Scale design democratization with AI workflows",
        evidence:
          "Writers deliver copy to a spec and an agent fits it into a coded template, with the rules packaged in a Claude project a teammate can run.",
        slug: "pdf-system",
      },
      {
        need: "Build when building is fastest",
        evidence:
          "I built this partner certification platform end to end in Next.js and TypeScript.",
        slug: "certification-app",
      },
      {
        need: "Systems thinking across complex flows",
        evidence:
          "SharpSpring's visual workflow builder turned multi-step automation rules buried in forms into a map people could read.",
        slug: "workflow-builder",
      },
      {
        need: "Mentor and multiply",
        evidence:
          "At SharpSpring and Constant Contact I ran critique, then managed designers, researchers, and content designers. One designer I brought in as an intern now leads growth design at Noom.",
        slug: "leadership",
      },
    ],
    featured: ["retention", "evolution", "pdf-system", "certification-app", "workflow-builder", "leadership"],
    resume: "/resumes/dru-martin-resume-babylist.pdf",
  },
  {
    slug: "via",
    company: "VIA",
    role: "Principal Product Designer",
    intro: [
      "I design complex, data-heavy products where who can see and change what is part of the design. At SharpSpring that meant agencies running client accounts with role-based permissions and teams editing the same email with version history. Today I lead design for Lace Pro, an FDA Class II AI platform under HIPAA and GDPR, where the most sensitive feature is built as a consent flow.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Permission-controlled data sharing, secure by default",
        evidence:
          "Familiar Voices clones a loved one's voice for training. I designed it as a permission flow: invite, plain disclosure, preview, and revocation at any time.",
        slug: "voices",
      },
      {
        need: "Cohesive workflows, not isolated screens",
        evidence:
          "SharpSpring's Visual Workflow Builder turned multi-step automation rules buried in forms into a map people could read, rolled out beside the legacy builder with opt-in and a sunset date.",
        slug: "workflow-builder",
      },
      {
        need: "Translate technical constraints into clear product concepts",
        evidence:
          "The provider portal had to fit enrollment inside a standard clinic visit: a name and a phone number, then a patient signing in with no password.",
        slug: "pro-portal",
      },
      {
        need: "Responsible, AI-first design process",
        evidence:
          "Writers deliver copy to a spec and an agent fits it into a coded template, with the rules packaged in a Claude project a teammate can run.",
        slug: "pdf-system",
      },
      {
        need: "Technical fluency with engineering",
        evidence:
          "I built this partner certification platform end to end in Next.js and TypeScript.",
        slug: "certification-app",
      },
      {
        need: "Design leadership and mentorship",
        evidence:
          "At SharpSpring and Constant Contact I ran critique, then managed designers, researchers, and content designers. One designer I brought in as an intern now leads growth design at Noom.",
        slug: "leadership",
      },
    ],
    featured: ["voices", "workflow-builder", "pro-portal", "pdf-system", "certification-app", "leadership"],
    resume: "/resumes/dru-martin-resume-via.pdf",
  },
  {
    slug: "samsara-lead",
    company: "Samsara",
    role: "Lead Product Designer",
    intro: [
      "Fleet managers and dispatchers live in your dashboard all day, and drivers use your app in between real work. I've designed software people work inside: seven years on a CRM and automation platform small businesses ran their operations on, where I also wrote production front-end code, and two years leading design for a web portal and mobile app used in nearly 1,500 clinics.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Lead large, ambiguous initiatives from framing through launch",
        evidence:
          "I led the rebuild of a 20-year-old platform into Lace Pro in under six months, across a patient app on iOS, Android, and desktop and a provider portal.",
        slug: "evolution",
      },
      {
        need: "Case studies that show what happened after you shipped",
        evidence:
          "Daily training went from 20 minutes to 15. Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics.",
        slug: "retention",
      },
      {
        need: "Shipped work you can attribute to AI tools",
        evidence:
          "For a family of about twenty sales case studies, writers deliver copy to a spec and an agent fits it into a coded template I designed. Seven are done.",
        slug: "pdf-system",
      },
      {
        need: "Ship code to production",
        evidence:
          "I wrote production front-end code for about two years at SharpSpring, and I built this partner certification platform end to end in Next.js and TypeScript.",
        slug: "certification-app",
      },
      {
        need: "Direct customer research that drives decisions",
        evidence:
          "Tinnitus Pro went from nothing to launch in under four months through audiologist interviews and working prototypes iterated with clinicians.",
        slug: "tinnitus-pro",
      },
      {
        need: "Judgment on established versus new patterns",
        evidence:
          "SharpSpring's visual workflow builder gave triggers, filters, and actions their own visual language, turning automation logic buried in forms into a map people could read.",
        slug: "workflow-builder",
      },
      {
        need: "Mentor designers",
        evidence:
          "About five years managing designers, researchers, and content designers. An intern I brought in now leads growth design at Noom.",
        slug: "leadership",
      },
    ],
    featured: ["evolution", "retention", "pdf-system", "certification-app", "tinnitus-pro", "workflow-builder"],
    resume: "/resumes/dru-martin-resume-samsara-lead.pdf",
  },
  {
    slug: "kamiwaza",
    company: "Kamiwaza",
    role: "Senior UX Designer",
    intro: [
      "I make complex software clear enough to trust. At SharpSpring that meant permissioned, multi-step workflows agencies ran for their clients. At Neurotone AI it means an FDA Class II platform where AI-generated content gets human review and the most sensitive AI feature is built as a consent flow.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "A complex workflow you simplified",
        evidence:
          "SharpSpring's Visual Workflow Builder turned automation logic buried in forms into a map people could read, rolled out beside the legacy builder with opt-in, a sunset date, and support-assisted migration.",
        slug: "workflow-builder",
      },
      {
        need: "AI experiences with user control over consequential actions",
        evidence:
          "Familiar Voices clones a loved one's voice for training. I designed it around control: invite, plain disclosure, preview, and revocation at any time.",
        slug: "voices",
      },
      {
        need: "A time user evidence changed your direction",
        evidence:
          "Our provider portal lets providers prescribe unlimited access without patient billing concerns during the exam. We got there because providers told us they would skip enrollment rather than have a charge show up on a patient's invoice.",
        slug: "pro-portal",
      },
      {
        need: "Brand standards balanced with accessibility",
        evidence:
          "I built Lace Pro's design system on variables so each clinic gets its own theme, and worked the variables until every theme met WCAG AAA contrast.",
        slug: "evolution",
      },
      {
        need: "How AI improved your process, and how you validated it",
        evidence:
          "Writers deliver copy to a spec and an agent fits it into a coded template; I refined the process until the output matched the design.",
        slug: "pdf-system",
      },
      {
        need: "Results after release",
        evidence:
          "Daily training went from 20 minutes to 15. Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics.",
        slug: "retention",
      },
    ],
    featured: ["workflow-builder", "voices", "pro-portal", "evolution", "pdf-system", "retention"],
    resume: "/resumes/dru-martin-resume-kamiwaza.pdf",
  },
  {
    slug: "digible",
    company: "Digible",
    role: "Senior Manager, Product Design",
    intro: [
      "I spent seven years designing marketing automation for agencies, including campaign reports, sales pipeline reports, and the lead record. I've built design functions from scratch, and today I'm the hands-on lead designer on an FDA Class II product, which is how I like to work.",
      "I put the most relevant work first. Each case study below maps to something in your posting. My primary-designer examples are the Visual Workflow Builder and Lace Pro.",
    ],
    matches: [
      {
        need: "Make dense data engaging and easy to act on",
        evidence:
          "I built the first clinic ROI calculator in code with Claude, turning a clinic's own numbers into a story a sales rep could walk through.",
        slug: "pro-portal",
      },
      {
        need: "Hands-on design across complex products",
        evidence:
          "SharpSpring's Visual Workflow Builder turned automation logic buried in forms into a map people could read. I was the primary designer.",
        slug: "workflow-builder",
      },
      {
        need: "Build design foundations from scratch",
        evidence:
          "I built Lace Pro's design system from scratch on variables, so each clinic gets its own theme, and worked it until every theme met WCAG AAA contrast.",
        slug: "evolution",
      },
      {
        need: "Define the practice: ladder, job descriptions, critique",
        evidence:
          "I ran critique before I had the title. After Constant Contact acquired SharpSpring, I helped design the new team structure and career ladder, wrote job descriptions, and created onboarding materials.",
        slug: "leadership",
      },
      {
        need: "AI-native design practice",
        evidence:
          "Writers deliver copy to a spec and an agent fits it into a coded template, with the rules packaged in a Claude project a teammate can run.",
        slug: "pdf-system",
      },
      {
        need: "Outcomes customers feel",
        evidence:
          "Daily training went from 20 minutes to 15. Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics.",
        slug: "retention",
      },
    ],
    featured: ["workflow-builder", "pro-portal", "evolution", "leadership", "pdf-system", "retention"],
    resume: "/resumes/dru-martin-resume-digible.pdf",
  },
  {
    slug: "bask-health",
    company: "Bask Health",
    role: "Senior Product Designer, Merchant Platform",
    intro: [
      "I spent seven years designing a multi-tenant platform that agencies and small businesses ran their operations on: contact tables with filtering and bulk actions, permissions, workflow automation, reports, and Shopify and WooCommerce connections. Today I'm the lead designer on an FDA Class II, HIPAA product with a clinic-facing portal.",
      "I put the most relevant work first. Each case study below maps to something in your posting. My primary-designer examples are the Visual Workflow Builder and Lace Pro.",
    ],
    matches: [
      {
        need: "Multi-step configuration and workflow automation",
        evidence:
          "SharpSpring's Visual Workflow Builder turned automation logic buried in forms into a map people could read. We rolled it out beside the legacy builder with opt-in, a sunset date, and support-assisted migration.",
        slug: "workflow-builder",
      },
      {
        need: "Merchant admin with business and clinical work kept apart",
        evidence:
          "In Lace Pro's Pro Portal, clinics manage staff, patients, branding, and billing settings, and enrollment fits inside a visit the patient is already at. We tested three billing models and landed on unlimited access.",
        slug: "pro-portal",
      },
      {
        need: "Configurable, multi-tenant, and accessible",
        evidence:
          "I built Lace Pro's design system from scratch on variables, so each clinic gets its own theme, and worked it until every theme met WCAG AAA contrast.",
        slug: "evolution",
      },
      {
        need: "Improve live products from feedback and data",
        evidence:
          "Daily training went from 20 minutes to 15 by removing interaction points and stops. Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics.",
        slug: "retention",
      },
      {
        need: "AI-first, builder-led practice",
        evidence:
          "I prototype in React and Next.js with Claude Code. Writers deliver copy to a spec and an agent fits it into a coded template, with the rules packaged in a Claude project a teammate can run.",
        slug: "pdf-system",
      },
      {
        need: "Healthcare businesses launching something new",
        evidence:
          "I designed Tinnitus Pro from scratch in under four months, from audiologist interviews to working prototypes tested with clinicians.",
        slug: "tinnitus-pro",
      },
    ],
    featured: ["workflow-builder", "pro-portal", "evolution", "retention", "pdf-system", "tinnitus-pro"],
    resume: "/resumes/dru-martin-resume-bask-health.pdf",
  },
  {
    slug: "mypattern",
    company: "MyPattern",
    role: "Senior Product Designer",
    intro: [
      "I'm the lead designer on Lace Pro, an AI-powered FDA Class II product for patients in nearly 1,500 audiology clinics, and I designed Tinnitus Pro from scratch in under four months. I design for patients the system hasn't served well, with AI they can trust and outcomes we measure.",
      "I put the most relevant work first. Each case study below maps to something in your posting. My primary-designer examples are Lace Pro and Tinnitus Pro.",
    ],
    matches: [
      {
        need: "From early concept to launch",
        evidence:
          "I rebuilt a twenty-year-old product from the ground up in under six months, for older, often low-tech patients on iOS, Android, and desktop.",
        slug: "evolution",
      },
      {
        need: "AI people can trust with something personal",
        evidence:
          "For Familiar Voices, where a family member's voice is cloned for training, I designed the invite, disclosure, preview, and the ability to revoke it.",
        slug: "voices",
      },
      {
        need: "A new health product, with research first",
        evidence:
          "Tinnitus Pro had nothing to copy. I started with competitive research, clinical literature, and audiologist interviews, then tested working prototypes with clinicians. In the first look, 40% of patients with bothersome tinnitus reached clinically meaningful improvement.",
        slug: "tinnitus-pro",
      },
      {
        need: "Define and track success metrics",
        evidence:
          "Daily training went from 20 minutes to 15. Adherence to our training runs 38% against about 30% for physical therapy, and 61% at our best clinics.",
        slug: "retention",
      },
      {
        need: "Build research into the process",
        evidence:
          "At SharpSpring I built a research practice with our product manager, starting with user testing of the email builder. At Constant Contact I led a team that included researchers.",
        slug: "leadership",
      },
      {
        need: "Pattern libraries and consistent visual language",
        evidence:
          "I built Lace Pro's design system from scratch on variables, several hundred components across mobile and desktop, with every theme meeting WCAG AAA contrast.",
        slug: "pro-portal",
      },
    ],
    featured: ["evolution", "voices", "tinnitus-pro", "retention", "leadership", "pro-portal"],
    resume: "/resumes/dru-martin-resume-mypattern.pdf",
  },
  {
    slug: "alloy",
    company: "Alloy Health",
    role: "Senior Product Designer",
    intro: [
      "I'm the lead designer on Lace Pro, an FDA Class II product with patient apps on iOS, Android, and desktop in nearly 1,500 audiology clinics. Most of my effort has gone into keeping patients engaged, and adherence to our training runs 38%, against about 30% for physical therapy.",
      "I put the most relevant work first. Each case study below maps to something in your posting. My primary-designer examples are Lace Pro and Tinnitus Pro.",
    ],
    matches: [
      {
        need: "Retention across the subscription lifecycle",
        evidence:
          "Research said training felt like a chore, frustrating, and boring. I cut daily training from 20 to 15 minutes and added streaks, a training map, and celebration moments. Adherence to our training runs 38%, and 61% at our best clinics.",
        slug: "retention",
      },
      {
        need: "Mobile-first design in regulated healthcare",
        evidence:
          "I rebuilt a twenty-year-old product from the ground up in under six months, for patients on iOS, Android, and desktop, under FDA Class II and HIPAA.",
        slug: "evolution",
      },
      {
        need: "Net-new concepts instead of copying competitors",
        evidence:
          "Tinnitus Pro had nothing to copy. I turned competitive research, clinical literature, and audiologist interviews into a model of our own, then tested working prototypes with clinicians.",
        slug: "tinnitus-pro",
      },
      {
        need: "Personal, trustworthy health experiences",
        evidence:
          "For Familiar Voices, where a family member's voice is cloned for training, I designed the invite, disclosure, preview, and the ability to revoke it.",
        slug: "voices",
      },
      {
        need: "A multi-device design system and consistent brand",
        evidence:
          "I built Lace Pro's design system from scratch, several hundred components across mobile and desktop, and I own our marketing site, app store pages, and sales materials so the brand matches the product.",
        slug: "pro-portal",
      },
      {
        need: "Workshops, critique, and research on a small team",
        evidence:
          "At SharpSpring I led story mapping and problem-framing sessions and ran critique before I had the title. At Constant Contact I led a team of designers, researchers, and content designers.",
        slug: "leadership",
      },
    ],
    featured: ["retention", "evolution", "tinnitus-pro", "voices", "pro-portal", "leadership"],
    resume: "/resumes/dru-martin-resume-alloy.pdf",
  },
  {
    slug: "webstaurantstore",
    company: "WebstaurantStore",
    role: "UI/UX Design Manager",
    intro: [
      "I managed design teams for about five years at SharpSpring and Constant Contact, both marketing platforms. Today I'm the lead designer at Neurotone AI, where I also run brand and marketing creative for three brands that share one system.",
      "I put the most relevant work first. Each case study below maps to something in your posting, starting with the brand and marketing work.",
    ],
    matches: [
      {
        need: "On-brand marketing sites and brand storytelling",
        evidence:
          "Since an agency handed off Neurotone's identity, I've run the brand: new color and typography rules, deck and email templates, and landing pages for Neurotone AI, Lace AI Pro, and Tinnitus Pro. I created the Tinnitus Pro brand and all of its launch creative.",
        slug: "brand",
      },
      {
        need: "Coaching and developing a small team",
        evidence:
          "I ran critique before I had the title, then hired, ran 1:1s and performance reviews, and set up group critique and design reviews. An intern I brought in from graphic design now leads growth design at Noom.",
        slug: "leadership",
      },
      {
        need: "Shared systems: design libraries and brand guidelines",
        evidence:
          "I built Lace Pro's design system from scratch, several hundred components across mobile and desktop. Color, type, and sizing run on variables, so each clinic gets its own theme, and every theme meets WCAG AAA contrast.",
        slug: "pro-portal",
      },
      {
        need: "Front-end code to bridge design and development",
        evidence:
          "I built a Node.js and Puppeteer system that turns structured content into print-ready, six-page branded case studies. The whole library regenerates in under thirty seconds.",
        slug: "pdf-system",
      },
      {
        need: "Partnering with marketing and development",
        evidence:
          "At SharpSpring I designed a marketing automation platform used by agencies, with marketers as both users and partners, and led story mapping with product and engineering. The Visual Workflow Builder launched beside the old builder with opt-in and a sunset date.",
        slug: "workflow-builder",
      },
    ],
    featured: ["brand", "leadership", "pro-portal", "pdf-system", "workflow-builder"],
    resume: "/resumes/dru-martin-resume-webstaurantstore.pdf",
  },
  {
    slug: "jasper",
    company: "Jasper",
    role: "Senior Product Designer",
    intro: [
      "I spent seven years designing marketing automation at SharpSpring and Constant Contact. Today I'm the lead designer at Neurotone AI, where I take products from 0 to 1 and design around production AI.",
      "I put the most relevant work first. Each case study below maps to something in your posting, starting with an AI localization editor I designed and built.",
    ],
    matches: [
      {
        need: "0 to 1 with AI, localization, and human control",
        evidence:
          "I designed and built an editor where translators correct AI translations on the real layout. A live fit check flags overflow, and every fix records a reason that becomes a lesson in the translation prompt: one reviewer's 26 comments became 6 lessons. Only our team approves what gets published.",
        slug: "guide-editor",
      },
      {
        need: "Marketing workflows and complex enterprise software",
        evidence:
          "At SharpSpring I designed the Visual Workflow Builder for multi-step marketing automation and launched it beside the legacy builder with opt-in, a sunset date, and support-assisted migration.",
        slug: "workflow-builder",
      },
      {
        need: "Validating the problem and scoping the first release",
        evidence:
          "I designed Tinnitus Pro from scratch in under four months, from competitive research, clinical literature, and audiologist interviews to working prototypes tested with clinicians.",
        slug: "tinnitus-pro",
      },
      {
        need: "Complete flows beyond the happy path for AI features",
        evidence:
          "For Familiar Voices, where a family member's voice is cloned for training, I designed the invite, disclosure, preview, and the ability to revoke it.",
        slug: "voices",
      },
      {
        need: "Closing the loop after launch",
        evidence:
          "Research said training felt like a chore. I cut daily training from 20 to 15 minutes and added streaks and a training map; adherence to our training runs 38%, and 61% at our best clinics. When patients asked to turn off our AI avatar guide, I reworked it.",
        slug: "retention",
      },
      {
        need: "Design systems used across teams",
        evidence:
          "I built Lace Pro's design system from scratch, several hundred components that marketing and product both use, with per-clinic themes that each meet WCAG AAA contrast.",
        slug: "pro-portal",
      },
    ],
    featured: ["guide-editor", "workflow-builder", "tinnitus-pro", "voices", "retention", "pro-portal"],
    resume: "/resumes/dru-martin-resume-jasper.pdf",
  },
  {
    slug: "billtrust",
    company: "Billtrust",
    role: "Lead UX Designer",
    intro: [
      "I spent seven years designing multistep B2B workflows at SharpSpring, and I'm now the lead designer at Neurotone AI, where I design the handoffs between people and AI. I managed designers for about five years.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Complex, multistep B2B SaaS",
        evidence:
          "At SharpSpring I designed the Visual Workflow Builder for multi-step marketing automation and launched it beside the legacy builder with opt-in, a sunset date, and support-assisted migration.",
        slug: "workflow-builder",
      },
      {
        need: "Handoffs between people and AI",
        evidence:
          "I designed and built an editor where reviewers correct AI translations on the real layout. Every fix records a reason that becomes a lesson in the translation prompt: one reviewer's 26 comments became 6 lessons. Only our team approves what gets published.",
        slug: "guide-editor",
      },
      {
        need: "Design decisions with commercial consequences",
        evidence:
          "We tested three billing models for Lace Pro and landed on one that lets providers prescribe unlimited access without patient billing concerns during the exam.",
        slug: "pro-portal",
      },
      {
        need: "AI features designed with the same rigor as any surface",
        evidence:
          "For Familiar Voices, where a family member's voice is cloned for training, I designed the invite, disclosure, preview, and the ability to revoke it.",
        slug: "voices",
      },
      {
        need: "Mentoring designers and shaping critique culture",
        evidence:
          "I ran critique before I had the title, then hired, coached, and managed designers for about five years. An intern I brought in from graphic design now leads growth design at Noom.",
        slug: "leadership",
      },
      {
        need: "Design systems and AI in team workflows",
        evidence:
          "I built a Node.js and Puppeteer system that turns structured content into branded case studies; writers deliver copy to a spec and an agent fits it into the template.",
        slug: "pdf-system",
      },
    ],
    featured: ["workflow-builder", "guide-editor", "pro-portal", "voices", "leadership", "pdf-system"],
    resume: "/resumes/dru-martin-resume-billtrust.pdf",
  },
  {
    slug: "wrapbook",
    company: "Wrapbook",
    role: "Senior Product Designer II",
    intro: [
      "I'm the lead designer at Neurotone AI, where I own product areas from an undefined problem through delivery and build AI workflows my teammates use. Before that, I spent seven years designing B2B marketing automation at SharpSpring.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Agentic flows and reusable AI workflows",
        evidence:
          "I designed and built an editor where reviewers correct AI translations on the real layout. Every fix records a reason that becomes a lesson in the translation prompt: one reviewer's 26 comments became 6 lessons for every future guide.",
        slug: "guide-editor",
      },
      {
        need: "Workflows and skills others adopt",
        evidence:
          "I built a case study pipeline where writers deliver copy to a spec and an agent fits it into a coded template, packaged as a Claude project my teammates use. The whole library regenerates in under thirty seconds.",
        slug: "pdf-system",
      },
      {
        need: "Owning work where no clear solution existed upfront",
        evidence:
          "I designed Tinnitus Pro from scratch in under four months, from competitive research, clinical literature, and audiologist interviews to working prototypes tested with clinicians.",
        slug: "tinnitus-pro",
      },
      {
        need: "Decisions that changed a project's direction",
        evidence:
          "I rebuilt a twenty-year-old product in under six months. We tested three billing models and landed on one that lets providers prescribe unlimited access without patient billing concerns during the exam.",
        slug: "evolution",
      },
      {
        need: "Cross-cutting work across systems and surfaces",
        evidence:
          "At SharpSpring I designed the Visual Workflow Builder for multi-step automation and launched it beside the legacy builder with opt-in, a sunset date, and support-assisted migration.",
        slug: "workflow-builder",
      },
      {
        need: "Design system fluency and mentoring",
        evidence:
          "I built Lace Pro's design system from scratch, with per-clinic themes that each meet WCAG AAA contrast, and managed designers for about five years at SharpSpring and Constant Contact.",
        slug: "pro-portal",
      },
    ],
    featured: ["guide-editor", "pdf-system", "tinnitus-pro", "evolution", "workflow-builder", "pro-portal"],
    resume: "/resumes/dru-martin-resume-wrapbook.pdf",
  },
  {
    slug: "qualified",
    company: "Qualified",
    role: "Lead Product Designer, AI Products",
    intro: [
      "I spent seven years designing CRM, sales pipeline, and marketing automation at SharpSpring. Since 2024 I've been the lead designer at Neurotone AI, designing around AI that acts on its own.",
      "I put the most relevant work first. Each case study below maps to something in your posting. This site is public, so there's no password.",
    ],
    matches: [
      {
        need: "Shaping how an AI thinks and improves",
        evidence:
          "I designed and built an editor that teaches our AI translator. When a reviewer fixes a line, the editor asks why, and the reasons become lessons in the translation prompt: one reviewer's 26 comments became 6 lessons every future translation starts with.",
        slug: "guide-editor",
      },
      {
        need: "Trust when the AI acts on its own",
        evidence:
          "For Familiar Voices, where a family member's voice is cloned for training, I designed the invite, disclosure, preview, and the ability to revoke it.",
        slug: "voices",
      },
      {
        need: "Credible, not uncanny",
        evidence:
          "Our avatar guide sounded robotic at launch, and patients asked to turn it off. I took it out of wrong answers, showed it less often, and gave it far more to say, and patients responded well.",
        slug: "evolution",
      },
      {
        need: "Enterprise sales and multi-step automation",
        evidence:
          "At SharpSpring I designed the lead record, pipeline reports, and the Visual Workflow Builder for multi-step automation, launched beside the legacy builder with opt-in, a sunset date, and support-assisted migration.",
        slug: "workflow-builder",
      },
      {
        need: "Defining the problem without a brief",
        evidence:
          "I designed Tinnitus Pro from scratch in under four months, from competitive research and audiologist interviews to working prototypes tested with clinicians.",
        slug: "tinnitus-pro",
      },
      {
        need: "Faster with agents",
        evidence:
          "I built a case study pipeline where an agent fits writers' copy into a coded template, with its rules packaged in a Claude project my teammates use. The whole library regenerates in under thirty seconds.",
        slug: "pdf-system",
      },
    ],
    featured: ["guide-editor", "voices", "evolution", "workflow-builder", "tinnitus-pro", "pdf-system"],
    resume: "/resumes/dru-martin-resume-qualified.pdf",
  },
  {
    slug: "lingraphica",
    company: "Lingraphica",
    role: "Sr. Product Designer",
    intro: [
      "Since 2024 I've been the lead designer at Neurotone AI on Lace Pro: a portal where clinicians enroll and follow patients, and therapy software patients use at home. Our patients are mostly older adults, and some of our partners are speech-language pathologists.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "A clinician portal like MyNav",
        evidence:
          "I designed the Pro Portal, where providers enroll patients during the visit and follow their progress. Patients sign in with just a phone number, a deliberate choice for an older population.",
        slug: "pro-portal",
      },
      {
        need: "Accessible across device, web, and mobile",
        evidence:
          "Lace Pro runs on iOS, Android, and desktop. I design for bigger buttons, simpler flows, and less cognitive load, and I worked every clinic theme to WCAG AAA contrast. It also shows the avatar guide I reworked after launch when patients asked to turn it off.",
        slug: "evolution",
      },
      {
        need: "Discovery with clinicians, then prototypes",
        evidence:
          "Tinnitus Pro had no product to copy. I started with competitive research, clinical literature, and audiologist interviews, then iterated working prototypes with clinicians. In an April 2026 first look, 40% of patients with bothersome tinnitus reached clinically meaningful improvement.",
        slug: "tinnitus-pro",
      },
      {
        need: "Responsible AI people can understand",
        evidence:
          "For Familiar Voices, where a family member's voice is cloned for training, I designed the invite, disclosure, preview, and the ability to revoke it, so families stay in control.",
        slug: "voices",
      },
      {
        need: "AI as a repeatable part of the workflow",
        evidence:
          "I designed and built an editor that teaches our AI translator. When a reviewer fixes a line, the editor asks why, and the reasons become lessons every future translation starts with.",
        slug: "guide-editor",
      },
      {
        need: "Complex workflows, tested with users",
        evidence:
          "At SharpSpring I ran formal usability studies and designed the Visual Workflow Builder, launched beside the legacy builder with opt-in, a sunset date, and support-assisted migration.",
        slug: "workflow-builder",
      },
    ],
    featured: ["pro-portal", "evolution", "tinnitus-pro", "voices", "guide-editor", "workflow-builder"],
    resume: "/resumes/dru-martin-resume-lingraphica.pdf",
  },
  {
    slug: "surveymonkey",
    company: "SurveyMonkey",
    role: "Lead Product Designer, Incubator",
    intro: [
      "I spent most of 14 years in product design on B2B SaaS at SharpSpring and Constant Contact. Since 2024 I've been the lead designer at Neurotone AI, taking new products from zero to live, built fast with AI and shipped in code.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Prototype in code, then ship it",
        evidence:
          "I designed and built an editor for our AI-translated guides, used by reviewers who aren't designers. When a reviewer fixes the AI's line, the editor asks why, and the reasons become lessons every future translation starts with. It went through code review with our engineers and is in production.",
        slug: "guide-editor",
      },
      {
        need: "Zero designs to a live product",
        evidence:
          "I designed Tinnitus Pro end to end in under four months, from competitive research and audiologist interviews to working prototypes iterated with clinicians. It shares one app and one login with Lace Pro.",
        slug: "tinnitus-pro",
      },
      {
        need: "Trust and user control with AI",
        evidence:
          "For Familiar Voices, where AI clones a family member's voice for training, I designed the invite, disclosure, preview, and the ability to revoke it, so families control what the AI does with their voice.",
        slug: "voices",
      },
      {
        need: "AI-native workflows with guardrails",
        evidence:
          "I built a case study pipeline where an agent fits writers' copy into a coded template under rules I wrote. The whole library regenerates in under thirty seconds.",
        slug: "pdf-system",
      },
      {
        need: "Coaching designers and raising the bar",
        evidence:
          "I led a team of five at Constant Contact through critique and structured feedback, and I've coached designers on prototyping in code and working with AI.",
        slug: "leadership",
      },
      {
        need: "Complex SaaS, changed without breaking customers",
        evidence:
          "At SharpSpring I designed the Visual Workflow Builder for multi-step automation, launched beside the legacy builder with opt-in, a sunset date, and support-assisted migration.",
        slug: "workflow-builder",
      },
    ],
    featured: ["guide-editor", "tinnitus-pro", "voices", "pdf-system", "leadership", "workflow-builder"],
    resume: "/resumes/dru-martin-resume-surveymonkey.pdf",
  },
  {
    slug: "vetcove",
    company: "Vetcove",
    role: "Staff Product Designer",
    intro: [
      "For the last two years I've designed software that clinics use in the middle of a visit, as the lead designer at Neurotone AI. Before that I spent seven years designing complex workflows at SharpSpring and led a team of five at Constant Contact.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Tools clinics use every day",
        evidence:
          "I designed the Pro Portal to fit inside a busy appointment, in nearly 1,500 audiology clinics: the provider enrolls the patient in the room, and the patient signs in with just a phone number. We tested three billing models and landed on unlimited access without patient billing concerns during the exam.",
        slug: "pro-portal",
      },
      {
        need: "Clarity in complex B2B workflows",
        evidence:
          "At SharpSpring I designed the Visual Workflow Builder for multi-step automation and launched it beside the legacy builder with opt-in, a sunset date, and support-assisted migration, so customers weren't forced to switch.",
        slug: "workflow-builder",
      },
      {
        need: "Concept to implementation, end to end",
        evidence:
          "I designed Tinnitus Pro in under four months, from competitive research and audiologist interviews to working prototypes iterated with clinicians.",
        slug: "tinnitus-pro",
      },
      {
        need: "Prototype quickly, ship with engineers",
        evidence:
          "I designed and built an editor for our AI-translated provider guides with Claude Code. It went through code review with our engineers and is in production.",
        slug: "guide-editor",
      },
      {
        need: "Shaping design culture as you scale",
        evidence:
          "After Constant Contact acquired SharpSpring, I helped set up the team structure and career ladder and wrote the onboarding docs and job descriptions.",
        slug: "leadership",
      },
      {
        need: "A design system that holds together",
        evidence:
          "At Neurotone I wrote the brand's type rules into the design system so product and marketing share one hierarchy, and color, type, and text size run from variables, so every clinic theme meets WCAG AAA contrast without forking the product.",
        slug: "brand",
      },
    ],
    featured: ["pro-portal", "workflow-builder", "tinnitus-pro", "guide-editor", "leadership", "brand"],
    resume: "/resumes/dru-martin-resume-vetcove.pdf",
  },
  {
    slug: "modmed",
    company: "ModMed",
    role: "Senior UX Designer, Digital Experience & Transformation",
    intro: [
      "For the last two years I've worked the way your posting describes, half building with Claude Code and half designing the core product, as the lead designer at Neurotone AI on an FDA Class II product in nearly 1,500 audiology clinics. Before that I spent seven years designing complex workflows at SharpSpring and led a team of five at Constant Contact.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Live-code prototypes with Claude Code",
        evidence:
          "I designed and built an editor for our AI-translated provider guides with Claude Code. It went through code review with our engineers and is in production.",
        slug: "guide-editor",
      },
      {
        need: "Design tokens into React and TypeScript components",
        evidence:
          "When Claude Code builds prototypes and UI for me, it works from my design system's rules, tokens, and components. Color, type, and text size run from variables, so every clinic theme meets WCAG AAA contrast without forking the product.",
        slug: "brand",
      },
      {
        need: "Technical workflows, simple for people who never open a terminal",
        evidence:
          "I'm setting up our monthly partner emails so I build them from the terminal, with Claude driving HubSpot through its CLI and MCP server, while the team edits only the content in HubSpot's editor. I decided what they can edit; everything else never appears in their interface.",
      },
      {
        need: "Complex workflow engines, made visual",
        evidence:
          "At SharpSpring I designed the Visual Workflow Builder for multi-step automation and launched it beside the legacy builder with opt-in, a sunset date, and support-assisted migration.",
        slug: "workflow-builder",
      },
      {
        need: "Design for clinicians in a busy day",
        evidence:
          "I designed the Pro Portal to fit inside an appointment: the provider enrolls the patient in the room, and the patient signs in with just a phone number.",
        slug: "pro-portal",
      },
      {
        need: "Discovery, research, and complete design artifacts",
        evidence:
          "I designed Tinnitus Pro end to end in under four months, from competitive research and audiologist interviews to working prototypes iterated with clinicians.",
        slug: "tinnitus-pro",
      },
    ],
    featured: ["guide-editor", "workflow-builder", "pro-portal", "tinnitus-pro", "brand", "pdf-system"],
    resume: "/resumes/dru-martin-resume-modmed.pdf",
  },
  {
    slug: "future",
    company: "Future",
    role: "Senior Product Designer",
    intro: [
      "Since 2024 I've been the lead designer at Neurotone AI on Lace Pro, a daily training habit patients keep on their own, tuned by an adaptive engine and backed by a clinician. Most of my work there is behavior change.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Long-term engagement and behavior change",
        evidence:
          "I designed the layer that keeps patients training: a visual training map, streaks, a leaderboard, and notifications timed to the moments research showed patients drop off. Adherence to our training runs 38% overall and 61% at best-practice clinics.",
        slug: "retention",
      },
      {
        need: "Training that's motivating, not a chore",
        evidence:
          "Sessions ran close to 20 minutes a day, so I set a 15-minute target and cut the interaction points and stops around the training, not the training itself. I also reworked our avatar guide after patients asked to turn it off.",
        slug: "evolution",
      },
      {
        need: "Expert workflows alongside the consumer app",
        evidence:
          "Clinicians enroll and follow patients in the Pro Portal I designed, built to fit inside a busy appointment.",
        slug: "pro-portal",
      },
      {
        need: "AI-driven, personalized experiences",
        evidence:
          "For Familiar Voices, where AI clones a family member's voice for training, I designed the invite, disclosure, preview, and the ability to revoke it.",
        slug: "voices",
      },
      {
        need: "Owning a problem space end to end",
        evidence:
          "I designed Tinnitus Pro in under four months, from competitive research and audiologist interviews to working prototypes iterated with clinicians.",
        slug: "tinnitus-pro",
      },
      {
        need: "AI tools that speed up the work",
        evidence:
          "I designed and built an editor for our AI-translated guides with Claude Code. Reviewer fixes become lessons for the AI, and the code went through review with our engineers.",
        slug: "guide-editor",
      },
    ],
    featured: ["retention", "evolution", "pro-portal", "voices", "tinnitus-pro", "guide-editor"],
    resume: "/resumes/dru-martin-resume-future.pdf",
  },
  {
    slug: "marginedge",
    company: "MarginEdge",
    role: "Staff Product Designer I",
    intro: [
      "Since 2024 I've been the lead designer at Neurotone AI, where I designed and built a production editor in which AI does the first pass, people check and correct it, and an agent turns their corrections into lessons on its own. Before that I spent seven years at SharpSpring designing the workflows agencies and small businesses ran on.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "AI that does part of the job, with people checking and correcting it",
        evidence:
          "AI writes the first translation of our guides, and reviewers correct it on the real page. When they change a line the editor asks why, and an agent decides on its own which reasons become lessons for every future translation. Comments are data, never instructions, and every lesson is logged and removable.",
        slug: "guide-editor",
      },
      {
        need: "Letting people change what the AI can do, or take it back",
        evidence:
          "For Familiar Voices, where AI clones a family member's voice for training, I designed the invite, disclosure, preview, and the ability to revoke it.",
        slug: "voices",
      },
      {
        need: "Deciding when to interrupt someone",
        evidence:
          "I designed notifications timed to the moments our research showed patients drop off, alongside the streaks and training map that keep them going on their own.",
        slug: "retention",
      },
      {
        need: "Workflow-heavy operational software",
        evidence:
          "At SharpSpring I designed the Visual Workflow Builder for multi-step automation and moved customers off the legacy builder with opt-in, a sunset date, and support-assisted migration.",
        slug: "workflow-builder",
      },
      {
        need: "Software that fits a busy shift",
        evidence:
          "The Pro Portal fits inside a clinic appointment: the provider enrolls the patient in the room, and the patient signs in with just a phone number.",
        slug: "pro-portal",
      },
      {
        need: "Patterns other teams adopt",
        evidence:
          "The teams adopted the design system I built at Neurotone: themed UI, dynamic font sizes on mobile and desktop, and accessibility standards that hold every theme to WCAG AAA. Claude Code works from its rules too.",
        slug: "brand",
      },
    ],
    featured: ["guide-editor", "voices", "retention", "workflow-builder", "pro-portal", "brand"],
    resume: "/resumes/dru-martin-resume-marginedge.pdf",
  },
  {
    slug: "buildertrend",
    company: "Buildertrend",
    role: "Senior Manager, Product Design - AI",
    intro: [
      "Since 2024 I've been the hands-on lead designer at Neurotone AI, where I designed and built a production editor in which AI drafts, people review and approve, and an agent acts on its own with every action logged and reversible. Before that I managed product designers for five years at SharpSpring and Constant Contact, and I've consulted on a design-build company's move onto Buildertrend, from leads to jobs to schedules.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "When AI drafts for review and when it acts on its own",
        evidence:
          "AI drafts the translation of our guides; reviewers correct it on the real page, approve it before it publishes, and can roll it back. When they change a line the editor asks why, and an agent decides on its own which reasons become lessons. Comments are data, never instructions, and every lesson is logged and removable.",
        slug: "guide-editor",
      },
      {
        need: "Connected workflows people trust to run their business",
        evidence:
          "At SharpSpring I designed the Visual Workflow Builder: triggers, filters, actions, and nested workflows, with testing before a workflow goes live, pausing one that misfires, and failure handling. We moved customers off the legacy builder with opt-in, a sunset date, and support-assisted migration.",
        slug: "workflow-builder",
      },
      {
        need: "Coaching and growing a team of designers",
        evidence:
          "I managed designers from 2019 to 2024, most recently a team of five with two senior designers. I ran critique and design reviews, and an intern I brought in from graphic design now leads growth design at Noom.",
        slug: "leadership",
      },
      {
        need: "Letting people control what the AI does",
        evidence:
          "For Familiar Voices, where AI clones a family member's voice for training, I designed the invite, disclosure, preview, and the ability to revoke it.",
        slug: "voices",
      },
      {
        need: "Agent patterns as reusable components",
        evidence:
          "The teams adopted the design system I built at Neurotone: themed UI, dynamic font sizes on mobile and desktop, and WCAG AAA contrast in every theme. Claude Code works from its rules, so AI-built prototypes use real components.",
        slug: "brand",
      },
      {
        need: "Workflows that fit a busy day",
        evidence:
          "The Pro Portal fits inside a clinic appointment: the provider enrolls the patient in the room, and the patient signs in with just a phone number.",
        slug: "pro-portal",
      },
    ],
    featured: ["guide-editor", "workflow-builder", "leadership", "voices", "brand", "pro-portal"],
    resume: "/resumes/dru-martin-resume-buildertrend.pdf",
  },
  {
    slug: "quantumhealth",
    company: "Quantum Health",
    role: "Senior Product Designer - Clinical Delivery",
    intro: [
      "Since 2024 I've been the lead designer at Neurotone AI on Lace Pro, which audiologists prescribe to adults with hearing loss, now in over 1,500 audiology clinics. I designed the patient apps and the Pro Portal clinicians use during a visit, and I build working tools in code with Claude Code.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Designs that fit how care is actually delivered",
        evidence:
          "Enrollment happens inside the visit: the audiologist gets the patient's buy-in out loud, enrolls them in the Pro Portal, and the patient gets a text and downloads the app in the exam room, signing in with just a phone number.",
        slug: "pro-portal",
      },
      {
        need: "Consent and a clear line around what AI does",
        evidence:
          "For Familiar Voices, where AI clones a family member's voice for training, I designed the invite, the AI disclosure, a preview, and the ability to revoke it.",
        slug: "voices",
      },
      {
        need: "Working prototypes built with Claude Code, every change reviewed",
        evidence:
          "I designed and built the Guide Editor in code with Claude Code: AI drafts translations of our provider guides, and reviewers correct and approve them before anything publishes. It went through code review with our engineers, and its failure states are designed, not assumed.",
        slug: "guide-editor",
      },
      {
        need: "Partnering with clinicians",
        evidence:
          "I designed Tinnitus Pro end to end in under four months: audiologist interviews up front, then working prototypes iterated with clinicians.",
        slug: "tinnitus-pro",
      },
      {
        need: "Care that keeps members engaged",
        evidence:
          "I designed the training map, streaks, leaderboard, and notifications timed to the moments patients drop off. Adherence to our training runs 38% overall and 61% at best-practice clinics, against under 30% for physical therapy.",
        slug: "retention",
      },
      {
        need: "Accessible, consistent components",
        evidence:
          "The design system I built keeps one or two actions per screen for older adults and holds every clinic theme to WCAG AAA contrast through variables.",
        slug: "brand",
      },
    ],
    featured: ["pro-portal", "voices", "guide-editor", "tinnitus-pro", "retention", "brand"],
    resume: "/resumes/dru-martin-resume-quantumhealth.pdf",
  },
  {
    slug: "highlevel",
    company: "HighLevel",
    role: "Staff Product Designer",
    intro: [
      "I spent seven years at SharpSpring designing marketing automation and CRM for agencies and the small businesses they serve. Since 2024 I've been the lead designer at Neurotone AI across patient apps, a clinician portal, and the design system they run on, and I build working tools in Claude Code.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Automation-heavy experiences that give customers control",
        evidence:
          "At SharpSpring I designed the Visual Workflow Builder: triggers, filters, actions, and nested workflows, with testing before a workflow goes live, pausing one that misfires, and failure handling. We designed for agencies first: they could log in as any of their clients, and we gave them API access.",
        slug: "workflow-builder",
      },
      {
        need: "AI tools for prototyping and real product work",
        evidence:
          "I built an editor in Claude Code for our AI-translated guides. AI drafts, native reviewers correct it on the real page, and when they change a line the editor asks why. An agent turns those reasons into lessons: 26 comments became 6. A native French reviewer tested it on a real project, our engineers reviewed the code, and it's been in production since November 2026.",
        slug: "guide-editor",
      },
      {
        need: "Connecting adjacent surfaces into one coherent experience",
        evidence:
          "Lace Pro spans patient apps on iOS, Android, and desktop and the Pro Portal clinicians use. Adherence to our training runs 38 percent, and 61 percent at our best clinics.",
        slug: "retention",
      },
      {
        need: "Shared patterns, design-system adoption, and accessibility",
        evidence:
          "The teams adopted the design system I built at Neurotone across product and marketing: themed UI for each clinic, dynamic font sizes on mobile and desktop, and WCAG AAA contrast in every theme. Claude Code works from its rules, so AI-built prototypes use real components.",
        slug: "brand",
      },
      {
        need: "Mentoring designers and raising the critique bar",
        evidence:
          "I managed designers from 2019 to 2024, most recently a team of five with two senior designers. I ran critique and design reviews, and an intern I brought in from graphic design now leads growth design at Noom.",
        slug: "leadership",
      },
      {
        need: "Workflows built around how customers actually work",
        evidence:
          "The Pro Portal fits inside a clinic appointment: the provider enrolls the patient in the room, and the patient signs in with just a phone number.",
        slug: "pro-portal",
      },
    ],
    featured: ["workflow-builder", "guide-editor", "retention", "brand", "leadership", "pro-portal"],
    resume: "/resumes/dru-martin-resume-highlevel.pdf",
  },
  {
    slug: "toast",
    company: "Toast",
    role: "Senior Product Designer, Kitchen Operations",
    intro: [
      "Since 2024 I've been the lead designer at Neurotone AI, where I rebuilt a 20-year-old therapy into Lace Pro: patient apps on iOS, Android, and desktop and a portal clinicians use during a busy appointment, now in nearly 1,500 audiology clinics. Before that I spent seven years at SharpSpring designing the workflows agencies and small businesses ran on.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Workflows that hold up when people are busy",
        evidence:
          "Pro Portal enrollment fits inside a clinic appointment: the provider enrolls the patient in the room, and the patient signs in with just a phone number.",
        slug: "pro-portal",
      },
      {
        need: "Evolving a mature product across roles and devices",
        evidence:
          "Lace Pro replaced a 20-year-old therapy with patient apps on iOS, Android, and desktop and a clinician portal. I cut sessions from about 20 to 15 minutes by removing interaction points and stops, and designed how patients recover when a session is interrupted. Adherence to our training runs 38 percent, and 61 percent at our best clinics.",
        slug: "retention",
      },
      {
        need: "Changing a product people rely on every day",
        evidence:
          "At SharpSpring we replaced the automation builder customers ran their marketing on. The Visual Workflow Builder rolled out beside the old one with opt-in, a sunset date, and support-assisted migration, and it let people test a workflow before going live, pause one that misfired, and recover when an action failed.",
        slug: "workflow-builder",
      },
      {
        need: "Reusable patterns, accessibility, and scannable information",
        evidence:
          "The teams adopted the design system I built at Neurotone: themed UI for each clinic, dynamic font sizes on mobile and desktop, and WCAG AAA contrast in every theme. On screens where people scan many items at once, I put the most actionable information first.",
        slug: "brand",
      },
      {
        need: "Critique and mentoring",
        evidence:
          "I managed designers from 2019 to 2024, most recently a team of five with two senior designers. I ran critique and design reviews, and an intern I brought in from graphic design now leads growth design at Noom.",
        slug: "leadership",
      },
      {
        need: "AI tools to explore and prototype quickly",
        evidence:
          "I built an editor in Claude Code for our AI-translated guides. Reviewers correct the draft on the real page, and a fit check turns a line red with how many pixels it's over. Our engineers reviewed the code, and it's been in production since November 2026.",
        slug: "guide-editor",
      },
    ],
    featured: ["pro-portal", "retention", "workflow-builder", "brand", "leadership", "guide-editor"],
    resume: "/resumes/dru-martin-resume-toast.pdf",
  },
  {
    slug: "housecallpro",
    company: "Housecall Pro",
    role: "Senior Staff Product Designer (Applied AI)",
    intro: [
      "Since 2024 I've been the lead designer at Neurotone AI, where I designed and built a production editor in which AI drafts, people correct and approve, and an agent learns from their reasons. Before that I spent seven years at SharpSpring designing the software agencies and small businesses ran on.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Agent behaviors and human-in-the-loop workflows",
        evidence:
          "I built an editor in Claude Code for our AI-translated guides. AI drafts, native reviewers correct it on the real page and approve it before it publishes. When they change a line the editor asks why, and reviewer and agent can work it out over consecutive comments. The agent turns those reasons into lessons: 26 comments became 6. Our engineers reviewed the code, and it's been in production since November 2026.",
        slug: "guide-editor",
      },
      {
        need: "Automation Pros can check, pause, and trust",
        evidence:
          "At SharpSpring I designed the Visual Workflow Builder for small businesses and agencies: triggers, filters, actions, and nested workflows, with testing before a workflow goes live, pausing one that misfires, and failure handling. We rolled it out beside the old builder with opt-in, a sunset date, and support-assisted migration.",
        slug: "workflow-builder",
      },
      {
        need: "Driving team efficiency and quality with AI tools",
        evidence:
          "I built integrations that let Claude work in HubSpot email and Google Slides, and our marketing team's production went from days to hours. Claude Code works from my design system's rules, so AI-built prototypes use our real tokens and components.",
        slug: "brand",
      },
      {
        need: "Consistency and accessibility across surfaces",
        evidence:
          "Lace Pro spans patient apps on iOS, Android, and desktop and the Pro Portal clinicians use, on one design system with themed UI for each clinic, dynamic font sizes, and WCAG AAA contrast in every theme. Adherence to our training runs 38 percent, and 61 percent at our best clinics.",
        slug: "retention",
      },
      {
        need: "Mentoring and coaching designers",
        evidence:
          "I managed designers from 2019 to 2024, most recently a team of five with two senior designers. I ran critique and design reviews, and an intern I brought in from graphic design now leads growth design at Noom.",
        slug: "leadership",
      },
      {
        need: "Workflows that fit a busy workday",
        evidence:
          "The Pro Portal fits inside a clinic appointment: the provider enrolls the patient in the room, and the patient signs in with just a phone number.",
        slug: "pro-portal",
      },
    ],
    featured: ["guide-editor", "workflow-builder", "brand", "retention", "leadership", "pro-portal"],
    resume: "/resumes/dru-martin-resume-housecallpro.pdf",
  },
  {
    slug: "photon",
    company: "Photon",
    role: "UX/UI Lead",
    intro: [
      "For seven years at SharpSpring I designed the CRM, pipelines, reporting, and workflow automation agencies and small businesses ran on. Since 2024 I've been the lead designer at Neurotone AI, where I designed and built a production human-in-the-loop editor in Claude Code and have built Claude Skills for more than a year.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Human-in-the-loop decision-making and human-AI collaboration",
        evidence:
          "I built an editor in Claude Code for our AI-translated guides. AI drafts, native reviewers correct it on the real page and approve it before it publishes. When they change a line the editor asks why, and reviewer and agent can work it out over consecutive comments. The agent turns those reasons into lessons: 26 comments became 6. Our engineers reviewed the code, and it's been in production since November 2026.",
        slug: "guide-editor",
      },
      {
        need: "Autonomous workflows and complex enterprise processes",
        evidence:
          "At SharpSpring I designed the Visual Workflow Builder: triggers, filters, actions, and nested workflows, with testing before a workflow goes live, pausing one that misfires, and failure handling. We rolled it out beside the old builder with opt-in, a sunset date, and support-assisted migration.",
        slug: "workflow-builder",
      },
      {
        need: "Advanced Claude and Claude Skills",
        evidence:
          "I've built Claude Skills for more than a year for our HubSpot emails, Google Slides decks, webinar graphics, and claim updates that have to reach every marketing asset. With integrations that let Claude work in HubSpot email and Google Slides, our marketing team's production went from days to hours.",
        slug: "brand",
      },
      {
        need: "Figma components, variables, and scalable design systems",
        evidence:
          "I built the Lace Pro design system: several hundred components across mobile and desktop, with variables driving color, type, and text size, so each clinic gets its own theme and WCAG AAA contrast holds in every one. Claude Code works from its rules, so AI-built prototypes use our real tokens and components.",
        slug: "evolution",
      },
      {
        need: "Role-based experiences",
        evidence:
          "Lace Pro serves two roles on one system: patients training on iOS, Android, and desktop, and clinicians in the Pro Portal, who enroll a patient during the appointment. Adherence to our training runs 38 percent, and 61 percent at our best clinics.",
        slug: "pro-portal",
      },
      {
        need: "Client-facing presentations and mentoring designers",
        evidence:
          "In the last two months I pitched two consulting clients, Insignia Films on a website rebuild and Atlantic Design, and won both; both projects are under way. I started at an agency, and I managed designers from 2019 to 2024, most recently a team of five with two senior designers.",
        slug: "leadership",
      },
    ],
    featured: ["guide-editor", "workflow-builder", "brand", "evolution", "pro-portal", "leadership"],
    resume: "/resumes/dru-martin-resume-photon.pdf",
  },
  {
    slug: "ticketmaster",
    company: "Ticketmaster",
    role: "Senior Product Design Manager - B2B",
    intro: [
      "Most of my career has been B2B operational software. From 2019 to 2024 I managed product designers at SharpSpring and Constant Contact, where I designed bulk actions and multi-step automation for agencies and the businesses they serve. Since 2024 I've been the hands-on lead designer at Neurotone AI, with one design system across iOS, Android, desktop, and a web portal, and AI workflows that take manual work off people's plates.",
      "I put the most relevant work first. Each case study below maps to something in your posting.",
    ],
    matches: [
      {
        need: "Leading, hiring, and retaining a team of designers",
        evidence:
          "I managed designers from 2019 to 2024. I hired to grow the team from two to four, then led a team of five with two senior designers through an acquisition and a reorg. When I couldn't get a senior role opened for a designer who was ready, I gave her ownership of our design system; she stayed through the acquisition and beyond.",
        slug: "leadership",
      },
      {
        need: "Bulk operations for high-volume, detail-heavy work",
        evidence:
          "At SharpSpring I designed the contact table's filtering, search, and bulk actions, and the Visual Workflow Builder for multi-step automation, with testing before a workflow goes live, pausing one that misfires, and failure handling. We designed for agencies first: they could log in as any of their clients.",
        slug: "workflow-builder",
      },
      {
        need: "One framework across responsive web and native mobile",
        evidence:
          "I built the design system the product and marketing teams adopted at Neurotone, across iOS, Android, desktop, and the Pro Portal: themed UI per clinic, dynamic font sizes on mobile and desktop, and WCAG AAA contrast in every theme. Claude Code works from its rules, so AI-built prototypes use real components.",
        slug: "brand",
      },
      {
        need: "AI-assisted workflows that cut manual, repetitive work",
        evidence:
          "AI drafts the translation of our provider guides; native reviewers correct it on the real layout and approve it before it publishes, and an agent turns their reasons into lessons for the next translation. My HubSpot and Google Slides integrations brought the marketing team's production down to hours instead of days.",
        slug: "guide-editor",
      },
      {
        need: "Tools for people working under real-world time pressure",
        evidence:
          "The Pro Portal fits inside a clinic appointment: the provider enrolls the patient in the room, and the patient signs in with just a phone number.",
        slug: "pro-portal",
      },
      {
        need: "Design as the decision-maker, defended with evidence",
        evidence:
          "Stakeholders called my mid-session celebration moments childish and unnecessary. I came back with new animations and competitive research, built them into the answer reveal so they added no time, and they shipped.",
        slug: "evolution",
      },
    ],
    featured: ["leadership", "workflow-builder", "brand", "guide-editor", "pro-portal", "evolution"],
    resume: "/resumes/dru-martin-resume-ticketmaster.pdf",
  },
];

export function getAudience(slug: string): Audience | undefined {
  return audiences.find((a) => a.slug === slug);
}
