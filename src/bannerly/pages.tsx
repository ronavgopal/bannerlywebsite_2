import {
  BackpackIcon,
  ClockIcon,
  GlobeIcon,
  HeartIcon,
  IdCardIcon,
  LayersIcon,
  LockClosedIcon,
  MixIcon,
  PersonIcon,
  RocketIcon,
  StarIcon,
} from "@radix-ui/react-icons";

import ig1 from "./instagram/1-bannerly.webp";
import ig2 from "./instagram/2-steps-together.webp";
import ig3 from "./instagram/3-smile360-chicago.webp";
import ig4 from "./instagram/4-henry-randall.webp";
import ig5 from "./instagram/5-fruithunters.webp";
import ig6 from "./instagram/6-bloomteam.webp";
import akshithaPhoto from "./akshitha.jpg";
import justinPhoto from "./justin.jpg";
import ronavPhoto from "./ronav.jpg";
import vandanaPhoto from "./vandana.jpg";
import { donateHref } from "./config";
import { issues, NewsletterArchive } from "./newsletter";
import {
  Callout,
  Checklist,
  Faq,
  FormSection,
  IconGrid,
  Packages,
  PageHero,
  InstagramFeed,
  Founder,
  Stats,
  Steps,
  Story,
  Team,
} from "./sections";

const icon = "size-[18px]";

/** Facts from the organization plan, shown while the pilot runs. */
const pilotStats = [
  { value: "5–10", label: "local nonprofits in our first pilot" },
  { value: "4", label: "posts a month in the Starter package" },
  { value: "$0", label: "cost to the nonprofits we serve" },
  { value: "Every", label: "post reviewed by a team lead before it goes out" },
];

const pilotNote =
  "As the pilot runs, we'll report nonprofits served, posts created, engagement growth and student volunteer hours here.";

/* -------------------------------------------------------------------------- */
/*                                    Home                                    */
/* -------------------------------------------------------------------------- */

function HomePage() {
  return (
    <>
      <PageHero
        actions={[
          { label: "Get Volunteer Marketing", href: "/for-nonprofits" },
          { label: "Volunteer", href: "/volunteer", intent: "secondary" },
        ]}
        subtitle="Bannerly, a New Jersey 501(c)(3) nonprofit organization, pairs small nonprofits with student volunteer designers and marketers to create social media and web content that reaches the people they serve, at no cost."
        tag="Free digital marketing and social media posts for nonprofits"
        title="Every cause deserves a banner"
      />
      <Steps
        steps={[
          {
            title: "Apply",
            description:
              "Tell us about your mission, audience, goals and brand in a short intake form.",
          },
          {
            title: "Get matched",
            description:
              "We pair you with a qualified student volunteer who designs your content and posts, while a team lead reviews every one.",
          },
          {
            title: "Approve and publish",
            description:
              "You approve the posts and publish them, or give us collaborator access. We check in periodically on the engagement and traction.",
          },
        ]}
        subtitle="Three steps from application to posts your audience sees."
        tag="How it works"
        title="Marketing help without the marketing budget"
      />
      <Stats note={pilotNote} stats={pilotStats} tag="Impact" title="Our pilot at a glance" />
      <InstagramFeed
        handle="bannerlyorg"
        posts={[
          { image: ig1, alt: "Bannerly post: A new home for every cause" },
          { image: ig2, alt: "Steps Together post thanking Ronav Gopal for their new website" },
          { image: ig3, alt: "Smile360 Chicago website launch: A brighter smile online" },
          { image: ig4, alt: "Video testimonial from Henry Randall" },
          { image: ig5, alt: "FruitHunters.com website launch" },
          { image: ig6, alt: "Bloom services: What your brand needs" },
        ]}
        subtitle="Our latest posts on Instagram."
        tag="What we make"
        title="Content that helps causes get seen"
      />
      <Callout
        actions={[
          { label: "Get free marketing help", href: "/for-nonprofits#apply" },
          { label: "Volunteer your skills", href: "/volunteer#sign-up" },
        ]}
        subtitle="Nonprofits get content that reaches people. Student volunteers get real-world experience."
        title="Two ways to raise a banner"
      />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                               For Nonprofits                               */
/* -------------------------------------------------------------------------- */

function ForNonprofitsPage() {
  const apply = { label: "Apply for free", href: "#apply" };
  return (
    <>
      <PageHero
        actions={[
          { label: "Apply now", href: "#apply" },
          { label: "See packages", href: "#packages", intent: "secondary" },
        ]}
        subtitle="Get social media and web content made by student volunteers and reviewed by our team, so you can reach your audience without a marketing budget."
        tag="For nonprofits"
        title="Free marketing for small nonprofits"
      />
      <Packages
        id="packages"
        items={[
          {
            name: "Starter",
            price: "Free",
            billed: "Ongoing support",
            badge: "Best place to start",
            features: [
              "4 social posts a month",
              "A basic content calendar",
              "Monthly check-in on what performed",
            ],
            cta: apply,
          },
          {
            name: "Campaign",
            price: "Free",
            billed: "One-time push",
            features: [
              "A focused campaign for one moment",
              "Fundraisers, events or Giving Tuesday",
              "Posts planned around your date",
            ],
            cta: apply,
          },
          {
            name: "Brand kit",
            price: "Free",
            billed: "One-time setup",
            features: [
              "Templates in your colors and fonts",
              "Guidelines for using your logo",
              "Everything you need to post on your own",
            ],
            cta: apply,
          },
          {
            name: "Strategy Development",
            price: "Free",
            billed: "Consultation",
            features: [
              "A consult on your goals and audience",
              "A long-term digital marketing plan",
              "Targets you can measure progress against",
            ],
            cta: apply,
          },
        ]}
        subtitle="Every package is free. Pick the one that fits where you are."
        tag="Packages"
        title="What you get"
      />
      <Checklist
        items={[
          {
            title: "Small nonprofits",
            description: "Organizations without dedicated marketing staff or budget.",
          },
          {
            title: "New to digital marketing",
            description:
              "You want to reach more people online and need experience and hands to do it.",
          },
          {
            title: "Ready to collaborate",
            description:
              "Someone on your team can share brand assets, approve posts and check in monthly.",
          },
        ]}
        subtitle="Bannerly is built for small nonprofits that need digital marketing experience."
        tag="Who qualifies"
        title="Who we serve"
      />
      <Steps
        steps={[
          {
            title: "Tell us about you",
            description:
              "Fill out the intake form with your mission, audience, goals and brand assets.",
          },
          {
            title: "Meet your creator",
            description: "We match you with a student volunteer who fits your needs.",
          },
          {
            title: "Get drafts",
            description: "Your creator drafts posts using Canva or Figma templates.",
          },
          {
            title: "Quality check",
            description: "A Bannerly team lead reviews every post before you see it.",
          },
          {
            title: "Approve and publish",
            description:
              "You approve the posts and publish them, or give our team collaborator access.",
          },
          {
            title: "Learn and improve",
            description: "We check in monthly to see what performed well and adjust.",
          },
        ]}
        tag="The process"
        title="From application to published posts"
      />
      <Faq
        items={[
          {
            question: "Is it really free?",
            answer:
              "Yes. Bannerly is funded by grants, sponsors and donors, so the nonprofits we serve pay nothing.",
          },
          {
            question: "Who creates the posts?",
            answer:
              "Student volunteers studying design and marketing. A team lead reviews every post.",
          },
          {
            question: "Who publishes them?",
            answer:
              "You do. You approve each post and publish it yourself, or give our team collaborator access.",
          },
          {
            question: "What do you need from us?",
            answer:
              "Your mission, audience, goals and any brand assets you have, like a logo, colors and fonts.",
          },
        ]}
      />
      <FormSection
        fields={[
          { type: "text", name: "organization", label: "Organization name", required: true },
          { type: "text", name: "name", label: "Your name", required: true },
          { type: "email", name: "email", label: "Email", required: true },
          { type: "tel", name: "phone", label: "Phone number", placeholder: "(555) 123-4567" },
          {
            type: "url",
            name: "website",
            label: "Website or social media link",
            placeholder: "https://",
          },
          { type: "textarea", name: "mission", label: "Your mission", required: true },
          {
            type: "textarea",
            name: "audience",
            label: "Who are you trying to reach?",
            required: true,
          },
          {
            type: "textarea",
            name: "goals",
            label: "What are your goals?",
            required: true,
            placeholder: "More volunteers, more donations, a bigger event turnout…",
          },
          {
            type: "select",
            name: "package",
            label: "Package you're interested in",
            required: true,
            options: ["Starter", "Campaign", "Brand kit", "Strategy Development", "Not sure yet"],
          },
          {
            type: "url",
            name: "brandAssets",
            label: "Link to your brand assets (logo, colors, fonts)",
            placeholder: "Google Drive, Dropbox…",
          },
        ]}
        id="apply"
        kind="nonprofit-application"
        submitLabel="Submit application"
        subtitle="Tell us about your organization. It takes about five minutes."
        title="Apply for free marketing help"
      />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Volunteer                                 */
/* -------------------------------------------------------------------------- */

function VolunteerPage() {
  return (
    <>
      <PageHero
        actions={[
          { label: "Sign up to volunteer", href: "#sign-up" },
          { label: "How it works", href: "#how-it-works", intent: "secondary" },
        ]}
        subtitle="Create real marketing for small nonprofits. Earn portfolio pieces, service hours and LinkedIn recommendations while you help a cause get seen."
        tag="For students"
        title="Build your portfolio with causes that matter"
      />
      <IconGrid
        items={[
          {
            icon: <LayersIcon className={icon} />,
            title: "Portfolio pieces",
            description: "Published work for real organizations, not class projects.",
          },
          {
            icon: <BackpackIcon className={icon} />,
            title: "Real client experience",
            description: "Work with a nonprofit's goals, feedback and deadlines.",
          },
          {
            icon: <ClockIcon className={icon} />,
            title: "Service hours",
            description: "Volunteer time that counts toward school or community requirements.",
          },
          {
            icon: <IdCardIcon className={icon} />,
            title: "LinkedIn recommendations",
            description: "Recommendations from the team that reviewed your work.",
          },
        ]}
        tag="Why join"
        title="What you get from volunteering"
      />
      <Checklist
        items={[
          {
            title: "Design students",
            description: "Put your coursework into practice for a real client.",
          },
          {
            title: "Marketing students",
            description: "Plan and write posts that reach real audiences.",
          },
          {
            title: "Student creators",
            description: "Self-taught in Canva, video or photography? You're welcome too.",
          },
        ]}
        subtitle="If you're a student who can design or write for social media, there's a nonprofit that needs you."
        tag="Who we're looking for"
        title="Students ready to create"
      />
      <Steps
        id="how-it-works"
        steps={[
          {
            title: "Get matched",
            description: "We pair you with a nonprofit based on your skills and its goals.",
          },
          {
            title: "Create",
            description: "Draft posts with ready-made Canva or Figma templates.",
          },
          {
            title: "Get reviewed",
            description:
              "A team lead reviews every post before it goes out, so quality stays consistent.",
          },
          {
            title: "See results",
            description: "Check in monthly with your nonprofit to see what performed well.",
          },
        ]}
        tag="How it works"
        title="How volunteering works"
      />
      <Faq
        items={[
          {
            question: "Do I need professional experience?",
            answer:
              "No. Students of every experience level are welcome. Templates and team-lead reviews help you deliver professional work.",
          },
          {
            question: "What tools do I need?",
            answer: "Canva or Figma. We create posts from templates in both.",
          },
          {
            question: "Can I earn service hours?",
            answer: "Yes. Let us know on the sign-up form so we can track your hours.",
          },
          {
            question: "Who reviews my work?",
            answer: "A Bannerly team lead checks every post before it goes to the nonprofit.",
          },
        ]}
      />
      <FormSection
        fields={[
          { type: "text", name: "name", label: "Your name", required: true },
          { type: "email", name: "email", label: "Email", required: true },
          {
            type: "select",
            name: "background",
            label: "I am a…",
            required: true,
            options: ["Design student", "Marketing student", "Other student"],
          },
          {
            type: "textarea",
            name: "skills",
            label: "Your skills",
            required: true,
            placeholder: "Graphic design, copywriting, video, photography…",
          },
          {
            type: "select",
            name: "tools",
            label: "Tools you use",
            options: ["Canva", "Figma", "Both", "Other"],
          },
          { type: "url", name: "portfolio", label: "Portfolio link", placeholder: "https://" },
          {
            type: "select",
            name: "hours",
            label: "Hours you can give per month",
            options: ["1–5", "5–10", "10+"],
          },
          {
            type: "select",
            name: "serviceHours",
            label: "Do you need service hours tracked?",
            options: ["Yes", "No"],
          },
        ]}
        id="sign-up"
        kind="volunteer-signup"
        submitLabel="Sign up"
        subtitle="Tell us about your skills and we'll match you with a nonprofit."
        title="Volunteer with Bannerly"
      />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Our Work                                  */
/* -------------------------------------------------------------------------- */

function OurWorkPage() {
  return (
    <>
      <PageHero
        actions={[
          { label: "Become a pilot nonprofit", href: "/for-nonprofits#apply" },
          { label: "Volunteer", href: "/volunteer", intent: "secondary" },
        ]}
        subtitle="Each month we add the posts our student volunteers created, with before-and-after engagement numbers for the nonprofit."
        tag="Our work"
        title="Real posts, real results"
      />
      <Checklist
        items={[
          {
            title: "The nonprofit and its goal",
            description: "Who we worked with and what they wanted to achieve.",
          },
          {
            title: "The package",
            description: "Starter, Campaign, Brand kit or Strategy Development.",
          },
          {
            title: "The posts",
            description: "The content our student volunteers made and published.",
          },
          {
            title: "Before and after",
            description: "Engagement numbers from before Bannerly and after.",
          },
        ]}
        subtitle="Our first pilot with 5–10 local nonprofits is underway. Case studies appear here as each one wraps up."
        tag="Pilot in progress"
        title="What every case study will show"
      />
      <Callout
        actions={[
          { label: "Apply for free", href: "/for-nonprofits#apply" },
          { label: "Volunteer your skills", href: "/volunteer#sign-up" },
        ]}
        subtitle="Join the pilot and help us build the first gallery of results."
        title="Want to be one of our first stories?"
      />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                                    About                                   */
/* -------------------------------------------------------------------------- */

function AboutPage() {
  return (
    <>
      <PageHero
        actions={[
          { label: "Work with us", href: "/for-nonprofits" },
          { label: "Support our work", href: "/donate", intent: "secondary" },
        ]}
        subtitle="We design digital marketing content and run social media and web campaigns so nonprofits can better reach the people they serve."
        tag="About Bannerly"
        title="Every cause deserves a banner"
      />
      <Story
        paragraphs={[
          "Small nonprofits do important work, but few have the marketing experience or budget to tell people about it.",
          "At the same time, design and marketing students want real projects that make a difference.",
          "Bannerly brings them together. Student volunteers create the content, our core team reviews every post, and nonprofits get marketing that helps their cause get seen.",
        ]}
        tag="Our story"
        title="Why Bannerly exists"
      />
      <Team
        groups={[
          {
            label: "Founder",
            people: [{ name: "Ronav", role: "Founder", photo: ronavPhoto, href: "#ronav-gopal" }],
          },
          {
            label: "Mentors",
            people: [
              {
                name: "Justin Benjamin",
                role: "Director and Mentor",
                photo: justinPhoto,
                href: "#justin-benjamin",
              },
              {
                name: "Vandana Rajendrakumar",
                role: "Mentor",
                photo: vandanaPhoto,
                href: "#vandana-rajendrakumar",
              },
              {
                name: "Akshitha Kumar",
                role: "Mentor",
                photo: akshithaPhoto,
                href: "#akshitha-kumar",
              },
            ],
          },
        ]}
        tag="Our team"
        title="The people behind Bannerly"
      />
      <Founder
        extracurriculars={[
          "Cadet First Lieutenant in the Civil Air Patrol; completed New Jersey Wing Basic Encampment in 2025",
          "UPenn National Student Leadership Conference, Summer Engineering Program",
          "Johnson & Johnson Technology Awareness Program",
          "Future Business Leaders of America (FBLA): first place in the Business Blast website design challenge (2024) and Shark Tank pitch (2023), and a top-five regional finish that advanced to states (2025)",
          "AAU basketball with Iron Peak, plus digital music production and DJing",
        ]}
        intro={[
          "Ronav Gopal is a sophomore at Hillsborough High School in New Jersey and the founder of Bannerly. He's building the technical and business leadership skills to help other people succeed, with an eye on a career in aeronautics or business marketing.",
          "Bannerly grew out of his own volunteer work: designing websites and digital content for nonprofits showed him how much good marketing helps a cause get seen.",
        ]}
        id="ronav-gopal"
        name="Ronav Gopal"
        photo={ronavPhoto}
        role="Founder"
        title="About the Founder"
        volunteering={[
          {
            text: "Designed and built a modern website for the Steps Together nonprofit",
            href: "https://www.steps-together.org/",
            linkLabel: "steps-together.org",
          },
          { text: "Created digital content for the Somerset Food Bank" },
          { text: "Raised over $500 for Special Olympics New Jersey community events" },
          { text: "Volunteered at the Special Olympics New Jersey Summer Games over two days" },
          { text: "Volunteers with Hillsborough's Interact Club" },
        ]}
      />
      <Founder
        extracurriculars={[
          "B.S. in Learning and Organizational Change, Northwestern University (2023)",
          "Big Ten and Division I wrestler at Northwestern",
          "Entrepreneurship program at Draper University (2024)",
          "Four-time Team USA Beach Wrestling World Team member, with gold and silver at the Beach Wrestling World Series and a Pan American silver",
          "Senior Regional Training Center athlete with the Tar Heel Wrestling Club at UNC Chapel Hill",
        ]}
        intro={[
          "Justin Benjamin is the CEO of Normal, an app that makes saving and investing in crypto simple, and a co-founder of Bloom Team, a creative studio that builds websites, brands and marketing for growing businesses.",
          "He has competed for Team USA in more than 13 countries and mentors high school students as they turn their passions into real-world projects.",
        ]}
        leftTitle="Experience"
        id="justin-benjamin"
        name="Justin Benjamin"
        photo={justinPhoto}
        rightTitle="Education and athletics"
        role="Director and Mentor"
        title="About the Mentor"
        volunteering={[
          {
            text: "CEO of Normal, which he joined in 2022 as Head of Strategy before serving as co-founder and COO",
          },
          {
            text: "Co-founder of Bloom Team, a studio for custom websites, branding, animation and ads",
            href: "https://bloomteam.io",
            linkLabel: "bloomteam.io",
          },
          {
            text: "Mentor at Curious Cardinals, guiding high school students through passion projects",
          },
          { text: "Founder of DeFi United, a decentralized finance research group" },
          { text: "Business development at CoinFlip and a development internship at U.S. Venture" },
        ]}
      />
      <Founder
        extracurriculars={[
          "Master's in Industrial Design, Rhode Island School of Design (in progress)",
          "BA (Hons) Product Design, Nottingham Trent University (2025)",
          "Advanced Diploma in Product Design, Pearl Academy, Delhi",
          "Winner of India's Best Design Student Award (2024)",
          "Her Nayan Lamp was featured on Yanko Design, and her project Auzm was exhibited at the Tallinn Design Festival (2026)",
        ]}
        intro={[
          "Vandana Rajendrakumar is an industrial designer studying for her Master of Industrial Design at the Rhode Island School of Design. Her work blends culture, craft and inclusive design.",
          "She brings Bannerly a designer's eye for research, craft and visual storytelling, built through studies and work in India, the UK and the US.",
        ]}
        leftTitle="Experience"
        id="vandana-rajendrakumar"
        name="Vandana Rajendrakumar"
        photo={vandanaPhoto}
        rightTitle="Education and recognition"
        role="Mentor"
        title="About the Mentor"
        volunteering={[
          {
            text: "Graduate Teaching Assistant, IDSA Public Relations Lead and Cultural Liaison at RISD",
          },
          { text: "Industrial Design Intern at Kohler Co." },
          { text: "Invited curriculum reviewer and guest speaker at Pearl Academy" },
          { text: "Student Ambassador at Nottingham Trent University" },
        ]}
      />
      <Founder
        extracurriculars={[
          "Applied Economics and Management at Cornell University's Dyson School (class of 2028)",
          "Rawlings Presidential Research Scholar at Cornell",
          "Graduate of Thomas Jefferson High School for Science and Technology, where she was FBLA president",
          "Top-eight finalist in the Harvard Pre-Collegiate Economics Challenge and an Economic Olympiad finalist (2023)",
          "Gold Presidential Volunteer Service Award (2022)",
        ]}
        id="akshitha-kumar"
        intro={[
          "Akshitha Kumar studies Applied Economics and Management at Cornell University's Dyson School, where she is a Rawlings Presidential Research Scholar. She is an incoming finance intern at Microsoft.",
          "She brings Bannerly experience in finance, business analytics and data, from investment banking and private equity internships to campaign data work for the Virginia House of Delegates.",
        ]}
        leftTitle="Experience"
        name="Akshitha Kumar"
        photo={akshithaPhoto}
        rightTitle="Education and recognition"
        role="Mentor"
        title="About the Mentor"
        volunteering={[
          { text: "Incoming Summer 2027 Finance Intern at Microsoft" },
          { text: "Investment Banking Summer Analyst at Edward Wolfe (2026)" },
          {
            text: "Business Analyst and Director of Professional Development at Cornell Business Analytics",
          },
          {
            text: "Private equity intern at Ridgeview Holdings Group and investment banking research analyst at Independent Investment Bankers Corp. (2025)",
          },
          { text: "Campaign and Data Analyst Intern for the Virginia House of Delegates" },
        ]}
      />
      <IconGrid
        items={[
          {
            icon: <HeartIcon className={icon} />,
            title: "Free for nonprofits",
            description: "Grants, sponsors and donors cover our costs so our clients pay nothing.",
          },
          {
            icon: <StarIcon className={icon} />,
            title: "Quality on every post",
            description:
              "A core team lead checks and verifies every post with the nonprofit before it goes out.",
          },
          {
            icon: <PersonIcon className={icon} />,
            title: "Powered by student volunteers",
            description: "Students build their portfolios while helping causes they care about.",
          },
        ]}
        tag="How we work"
        title="What we stand for"
      />
      <Stats note={pilotNote} stats={pilotStats} tag="Impact" title="Our pilot at a glance" />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Donate / Partner                             */
/* -------------------------------------------------------------------------- */

function DonatePage() {
  return (
    <>
      <PageHero
        actions={[
          { label: "Donate", href: donateHref },
          { label: "Become a sponsor", href: "#partner", intent: "secondary" },
        ]}
        subtitle="Our service is free for nonprofits. Your support covers design tools, our website and insurance, and in time, staff."
        tag="Donate / Partner"
        title="Help every cause get its banner"
      />
      <IconGrid
        items={[
          {
            icon: <MixIcon className={icon} />,
            title: "Design tools",
            description: "Canva, Figma and the templates our student volunteers use.",
          },
          {
            icon: <GlobeIcon className={icon} />,
            title: "Our website",
            description: "Hosting and the site that connects nonprofits with creators.",
          },
          {
            icon: <LockClosedIcon className={icon} />,
            title: "Insurance",
            description: "Protection for our organization, student volunteers and clients.",
          },
          {
            icon: <RocketIcon className={icon} />,
            title: "Staff, in time",
            description: "Paid coordinators so we can serve more nonprofits.",
          },
        ]}
        tag="Where your money goes"
        title="What your support pays for"
      />
      <Faq
        items={[
          {
            question: "Is my donation tax-deductible?",
            answer:
              "Yes. Bannerly is a 501(c)(3) nonprofit organization, so donations made to our organization are tax-deductible.",
          },
          {
            question: "How are sponsors recognized?",
            answer:
              "Sponsors are recognized for the nonprofit content they fund. Send us a note below and we'll share the details.",
          },
          {
            question: "Can I donate software instead of money?",
            answer:
              "Yes. Software licenses help our student volunteers do their best work. Use the form below to get in touch.",
          },
          {
            question: "Do you accept grants?",
            answer:
              "Yes. We work with community foundations and corporate giving programs. Reach out through the form below.",
          },
        ]}
      />
      <FormSection
        fields={[
          { type: "text", name: "organization", label: "Business or organization", required: true },
          { type: "text", name: "name", label: "Your name", required: true },
          { type: "email", name: "email", label: "Email", required: true },
          {
            type: "select",
            name: "interest",
            label: "I'm interested in",
            required: true,
            options: [
              "Sponsoring a nonprofit for a year",
              "In-kind donation",
              "Grant or corporate giving",
              "Something else",
            ],
          },
          { type: "textarea", name: "message", label: "Message" },
        ]}
        id="partner"
        kind="sponsor-inquiry"
        submitLabel="Send"
        subtitle="Tell us how you'd like to help and we'll be in touch."
        title="Partner with Bannerly"
      />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Registry                                  */
/* -------------------------------------------------------------------------- */

export const pages: Record<
  string,
  { title?: string; description: string; Component: () => React.ReactNode }
> = {
  "/": {
    description:
      "Free social media and web marketing for small nonprofits, created by student volunteer designers and marketers.",
    Component: HomePage,
  },
  "/for-nonprofits": {
    title: "For Nonprofits",
    description:
      "Free marketing packages for small nonprofits: social posts, campaigns, brand kits and strategy. Apply today.",
    Component: ForNonprofitsPage,
  },
  "/volunteer": {
    title: "Volunteer",
    description:
      "Student designers and marketers build portfolios, earn service hours and help nonprofits get seen.",
    Component: VolunteerPage,
  },
  "/our-work": {
    title: "Our Work",
    description:
      "Posts our student volunteers made for nonprofits, with before-and-after engagement results.",
    Component: OurWorkPage,
  },
  "/about": {
    title: "About",
    description: "Bannerly's mission, story and team.",
    Component: AboutPage,
  },
  "/donate": {
    title: "Donate / Partner",
    description: "Support free marketing for nonprofits as a donor, sponsor or in-kind partner.",
    Component: DonatePage,
  },
  "/newsletter": {
    title: "Newsletter",
    description:
      "Bannerly's monthly newsletter: news, nonprofits we've helped and social media tips.",
    Component: NewsletterArchive,
  },
  ...Object.fromEntries(
    issues.map((issue) => [
      `/newsletter/${issue.slug}`,
      {
        title: `Issue ${issue.number}: ${issue.title}`,
        description: issue.summary,
        Component: issue.Component,
      },
    ]),
  ),
};
