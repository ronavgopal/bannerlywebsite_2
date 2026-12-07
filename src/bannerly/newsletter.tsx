import Link from "next/link";
import { CheckIcon } from "@radix-ui/react-icons";

import { ButtonLink } from "@/common/button";
import { Heading } from "@/common/heading";
import { Section } from "@/common/layout";

import akshithaPhoto from "./akshitha.jpg";
import justinPhoto from "./justin.jpg";
import vandanaPhoto from "./vandana.jpg";
import { GOFUNDME_URL } from "./config";
import { FlagMark, PageHero, Steps, Story, Team } from "./sections";

/* -------------------------------------------------------------------------- */
/*                             Newsletter sections                            */
/* -------------------------------------------------------------------------- */

type Action = { label: string; href: string; intent?: "primary" | "secondary" | "tertiary" };

/** A centered row of buttons that follows a section. */
function ActionRow({ actions }: { actions: Action[] }) {
  return (
    <Section className="pt-0!">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {actions.map((action, i) => (
          <ButtonLink
            key={action.label}
            href={action.href}
            intent={action.intent ?? (i === 0 ? "primary" : "secondary")}
            size="lg"
          >
            {action.label}
          </ButtonLink>
        ))}
      </div>
    </Section>
  );
}

/** Two side-by-side lists on an accent card, with an optional closing note and button. */
function TwoLists({
  tag,
  title,
  intro,
  lists,
  note,
  action,
}: {
  tag: string;
  title: string;
  intro: string;
  lists: { title: string; items: string[] }[];
  note?: string;
  action?: Action;
}) {
  return (
    <Section>
      <article className="bg-accent-500 text-text-on-accent-primary flex w-full flex-col gap-8 rounded-xl p-6 md:p-10">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-sm font-medium opacity-80">{tag}</p>
          <h2 className="text-3xl font-medium tracking-tighter md:text-4xl">{title}</h2>
          <p className="text-lg text-pretty opacity-90">{intro}</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {lists.map((list) => (
            <div key={list.title} className="flex flex-col gap-4 rounded-lg bg-white/10 p-5">
              <h3 className="text-lg font-medium">{list.title}</h3>
              <ul className="flex flex-col gap-3">
                {list.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckIcon className="mt-1 size-4 shrink-0" />
                    <span className="opacity-90">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {note || action ? (
          <div className="flex flex-col items-start gap-5">
            {note ? <p className="max-w-2xl text-pretty opacity-90">{note}</p> : null}
            {action ? (
              <ButtonLink
                className="bg-surface-primary! text-accent-500! hover:opacity-90"
                href={action.href}
                size="lg"
              >
                {action.label}
              </ButtonLink>
            ) : null}
          </div>
        ) : null}
      </article>
    </Section>
  );
}

/** A highlighted note addressed to the community. */
function CommunityNote({
  tag,
  title,
  children,
}: {
  tag: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Section>
      <article className="border-border bg-surface-secondary mx-auto flex w-full max-w-3xl flex-col gap-4 rounded-xl border p-6 md:p-10">
        <p className="text-accent-500 flex items-center gap-2 text-sm font-medium">
          <FlagMark className="size-4" />
          {tag}
        </p>
        <h2 className="text-2xl font-medium tracking-tighter text-balance md:text-3xl">{title}</h2>
        <div className="text-text-secondary flex flex-col gap-4 text-lg text-pretty">
          {children}
        </div>
      </article>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*                        Issue 01 · December 2026                            */
/* -------------------------------------------------------------------------- */

function December2026Issue() {
  return (
    <>
      <PageHero
        actions={[
          { label: "Request free help", href: "/for-nonprofits#apply" },
          { label: "All issues", href: "/newsletter", intent: "secondary" },
        ]}
        subtitle="Bannerly is officially live as a New Jersey nonprofit corporation. Welcome to our first monthly newsletter. We create social media posts for nonprofits, completely free. Each month we'll share what we've made, who we've helped, and tips to help your cause get noticed online."
        tag="Issue 01 · December 2026 · Bannerly is live"
        title="Every cause deserves a banner"
      />
      <Story
        paragraphs={[
          "Small nonprofits do huge work, but most don't have a dedicated design or social media marketing team, and their budgets go to the mission first, not to agencies or ad spend. We started Bannerly to close that gap. Our student volunteers design posts each organization can publish straight away, and it costs them nothing.",
          "This first issue covers who we are, how to request posts, and how you can help. — Ronav, Founder",
        ]}
        tag="From the founder"
        title="Hello, and thank you"
      />
      <Steps
        steps={[
          {
            title: "Tell us your cause",
            description:
              "Nonprofits fill out a short request form describing their event, campaign or message.",
          },
          {
            title: "We design it",
            description: "A student volunteer creates posts sized for each platform you use.",
          },
          {
            title: "You post it",
            description: "Download and share. No fees, no strings.",
          },
        ]}
        tag="How it works"
        title="From request to post in three steps"
      />
      <ActionRow actions={[{ label: "Request free help", href: "/for-nonprofits#apply" }]} />
      <Team
        groups={[
          {
            label: "Mentors",
            people: [
              {
                name: "Justin Benjamin",
                role: "Director and Mentor",
                photo: justinPhoto,
                href: "/about#justin-benjamin",
              },
              {
                name: "Vandana Rajendrakumar",
                role: "Mentor",
                photo: vandanaPhoto,
                href: "/about#vandana-rajendrakumar",
              },
              {
                name: "Akshitha Kumar",
                role: "Mentor",
                photo: akshithaPhoto,
                href: "/about#akshitha-kumar",
              },
            ],
          },
        ]}
        tag="Meet the team"
        title="The mentors behind the banners"
      />
      <TwoLists
        action={{ label: "Read the student volunteer blog", href: "/blog" }}
        intro="Every Bannerly post is designed by a student volunteer. They grew up on the platforms nonprofits are trying to reach people on, and they bring that instinct to every cause they work with."
        lists={[
          {
            title: "For nonprofits",
            items: [
              "Posts made by people who live on social media and know what stops the scroll",
              "Professional-looking content with no agency fees",
              "Designers who care about the cause, not just the brief",
            ],
          },
          {
            title: "For students",
            items: [
              "Real-world design and marketing experience with real clients",
              "Published work for their portfolio and college applications",
              "Service hours that make a visible difference in their community",
            ],
          },
        ]}
        note="Mentors guide every project, and you'll meet a different volunteer each month in our Volunteer Spotlight. Want to hear from them directly? Check out the blog posts our student volunteers write about their projects and what they're learning."
        tag="Why student volunteers"
        title="Fresh talent, real impact, on both sides"
      />
      <CommunityNote
        tag="Post tip of the month"
        title="To our volunteers, subscribers, sponsors and nonprofits"
      >
        <p>
          Bannerly&apos;s mission depends on you. To help more nonprofits tell their stories, we
          need our whole community behind us. Every share helps us reach the organizations that need
          us most.
        </p>
        <p>
          This month, post about Bannerly on your own social media, whether it&apos;s a design you
          love, a cause you support or why you&apos;re part of this community, and tag{" "}
          <a
            className="text-accent-500 font-medium underline-offset-2 hover:underline"
            href="https://www.instagram.com/bannerlyorg/"
            rel="noreferrer"
            target="_blank"
          >
            @bannerlyorg
          </a>{" "}
          on Instagram. One post from you can bring us the next nonprofit, volunteer or sponsor.
        </p>
      </CommunityNote>
      <Steps
        steps={[
          {
            title: "Nominate a nonprofit",
            description:
              "Know a local group that could use help on social media? Send them our way.",
          },
          {
            title: "Become a student volunteer",
            description: "Students who like design, writing or social media can apply to join us.",
          },
          {
            title: "Support our GoFundMe",
            description:
              "Donations cover our design tools and hosting, so we can keep every post free.",
          },
        ]}
        tag="Get involved"
        title="Three ways to help"
      />
      <ActionRow
        actions={[
          { label: "Become a student volunteer", href: "/volunteer#sign-up" },
          { label: "Donate on GoFundMe", href: GOFUNDME_URL },
        ]}
      />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Issues                                   */
/* -------------------------------------------------------------------------- */

/** Every newsletter issue, newest first. Add new issues to the top of this list. */
export const issues = [
  {
    slug: "december-2026",
    number: "01",
    month: "December 2026",
    title: "Bannerly is live",
    summary:
      "We're officially a New Jersey nonprofit. Meet our mentors, see how it works, and find three ways to help.",
    Component: December2026Issue,
  },
];

/* -------------------------------------------------------------------------- */
/*                                   Archive                                  */
/* -------------------------------------------------------------------------- */

export function NewsletterArchive() {
  const latest = issues[0];
  return (
    <>
      <PageHero
        actions={
          latest
            ? [{ label: `Read Issue ${latest.number}`, href: `/newsletter/${latest.slug}` }]
            : []
        }
        subtitle="Bannerly news, the nonprofits we've helped and social media tips for causes, about once a month. Sign up below to get each issue by email."
        tag="Newsletter"
        title="The Bannerly newsletter"
      />
      <Section>
        <Heading tag="All issues">
          <h2>Read past issues</h2>
        </Heading>
        <ul className="mx-auto flex w-full max-w-3xl flex-col gap-4">
          {issues.map((issue) => (
            <li key={issue.slug}>
              <Link
                className="border-border bg-surface-primary hover:border-accent-500 hover:bg-surface-secondary focus-visible:outline-accent-500 flex flex-col gap-2 rounded-lg border p-6 transition-colors"
                href={`/newsletter/${issue.slug}`}
              >
                <p className="text-accent-500 text-sm font-medium">
                  Issue {issue.number} · {issue.month}
                </p>
                <h3 className="text-2xl font-medium tracking-tighter">{issue.title}</h3>
                <p className="text-text-secondary text-pretty">{issue.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
