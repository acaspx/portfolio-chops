import type { Metadata } from "next";
import { CaseLayout, CaseLead, Section, CaseImage, Hi, KeyPoints, NextCase, HowBuilt } from "@/components/CaseStudy";
import RocketSystem from "@/components/RocketSystem";

export const metadata: Metadata = {
  title: "Rocket · Liv, Conversational AI | Anton Castro",
  description:
    "Founding designer on Liv, Rocket's AI assistant for millions of homeowners: −75% client onboarding time, +22% routing to lending bankers, 94% routing accuracy.",
};

export default function Rocket() {
  return (
    <article>
      <CaseLayout
        tone="charcoal"
        company="Rocket"
        title="Designing Liv, Rocket's conversational AI for homeowners"
        meta={[
          { label: "Role", value: "Conversational AI Experience Designer (founding designer on Liv)" },
          { label: "Timeline", value: "Sep 2022 – Aug 2023" },
          { label: "Scope", value: "End-to-end conversation journey, visual voice, conversation design system (B2B2C)" },
          { label: "Outcome", value: "−75% client onboarding time · +22% routing to lending bankers · 94% routing accuracy" },
        ]}
        liveSite={{
          href: "https://www.rocketmortgage.com/",
          label: "Visit Rocket Mortgage",
          image: "https://prod.rockmedialibrary.com/api/public/content/30bf1353-downloadOriginal-D-SiteOpenGraphImage-20250623.jpg?v=7a450e50",
        }}
      >

      <CaseLead
        hook="I was the founding designer on Liv, Rocket's conversational AI for millions of homeowners. Most of the work was deciding when Liv should stop talking and hand off to a person."
        stats={[
          { value: "−75%", label: "client onboarding time" },
          { value: "+22%", label: "routing to lending bankers" },
          { value: "94%", label: "banker-rated routing accuracy" },
        ]}
      />

      {/* Opens on the product itself, in the first view with the title and stats. */}
      <CaseImage
        src="/work/rk-parity.png"
        alt="Rocket onboarding designed for parity: the same intake as a familiar web form asking when the user plans to purchase, and as a conversation with Liv sharing the same goals"
        caption="Liv: the same onboarding as a web form or a conversation, with the same next step"
        width={1324}
        height={898}
        priority
      />

      <HowBuilt
        built="Implemented Liv's chat widget, and broke the conversation into four reusable patterns: Pitstop, Queueing, Interstitial, and Agent Intro."
        reach="Liv ran across four Rocket businesses: Homes, Mortgage, Loans, and Money."
      />

      <Section id="context" kicker="Context" title="Mortgages, during a rate spike">
        <p>
          A mortgage is most people&apos;s biggest financial decision, and buyers
          were facing rate spikes and record-low home sales.{" "}
          <Hi>About 32% of customers dropped off during onboarding</Hi>. The brief:
          Liv, a conversational assistant across Rocket Homes, Mortgage, Loans, and
          Money, for <Hi>millions of homeowners</Hi>.
        </p>
      </Section>

      <Section id="parity" kicker="Meeting them where they are" title="Two ways in: a form or a conversation">
        <p>
          Some people prefer a form; others would rather describe their situation.
          I designed Liv to <Hi>match Rocket&apos;s web onboarding</Hi>: the same
          questions, the same credit estimate, the same next step.{" "}
          <Hi>Switching between form and chat never loses progress.</Hi>
        </p>
        <p>
          Mobile uses the <Hi>same guided onboarding</Hi>, with Liv one tap away on
          every screen.
        </p>
        <CaseImage
          src="/work/rk-mobile-onboarding.png"
          alt="Rocket's mobile onboarding: home description, property use, a calculating step, and a handoff to a human expert, with Liv's input available on every screen"
          caption="Mobile onboarding, ending in a handoff to a human expert."
          width={1630}
          height={654}
        />
      </Section>

      <Section id="problem" kicker="The hard problem" title="A chatbot can't bluff its way through a mortgage">
        <p>
          People won&apos;t trust a bot that bluffs with the largest purchase of
          their lives, and bankers won&apos;t trust one that sends them the wrong
          clients. So the main design question was{" "}
          <Hi>when Liv should stop talking</Hi>: when to gather context, when to hand
          off to a person, and how to do both in Rocket&apos;s voice without
          pretending to be human.
        </p>
        <CaseImage
          src="/work/rk-disaster.png"
          alt="Liv guiding a homeowner through natural disaster recovery resources after Hurricane Ian"
          caption="Liv also pointed homeowners to FEMA and SBA resources after Hurricane Ian"
        />
      </Section>

      <Section id="system" kicker="The system" title="Four reusable conversation patterns">
        <p>
          I owned Liv&apos;s end-to-end journey and visual voice, and broke the
          conversation into <Hi>four reusable patterns</Hi>:
        </p>
        <KeyPoints
          items={[
            <><Hi>Pitstop</Hi>: pace the questions so the conversation never overwhelms.</>,
            <><Hi>Queueing</Hi>: hold context while a person becomes available.</>,
            <><Hi>Interstitial</Hi>: show progress between steps.</>,
            <><Hi>Agent Intro</Hi>: hand off to a banker with nothing lost.</>,
          ]}
        />
        <p>
          Rebuilding onboarding on these patterns{" "}
          <Hi>cut client onboarding time 75%</Hi>.
        </p>
        {/* Detailed system screenshot on larger screens; a clean simplified
            version stands in on mobile where the dense diagram is unreadable. */}
        <div className="hidden md:block">
          <CaseImage
            src="/work/rk-system.png"
            alt="The end-to-end Liv system: multiple entry points feed one personalized Q&A conversation that smart-routes to the right Rocket solution"
            caption="Every entry point feeds one conversation, which routes to the right banker, product, or resource."
            width={2416}
            height={964}
          />
        </div>
        <div className="md:hidden">
          <RocketSystem />
        </div>
        <p>
          Most of the effort went into the unhappy path. When Liv&apos;s confidence
          is low, it <Hi>hands off instead of guessing</Hi>: it summarizes what it
          knows and queues a person, with the full conversation attached so the
          homeowner never starts over. The 94% routing score depends on that
          handoff, because the banker already knows the client&apos;s situation.
        </p>
        <CaseImage
          src="/work/rk-patterns.png"
          alt="Conversation design patterns: Pitstop, Queueing, Interstitial, and Agent Intro flows"
          caption="The pattern library: Pitstop, Queueing, Interstitial, Agent Intro"
        />
      </Section>

      <Section id="outcome" kicker="Outcome" title="Trusted by users and by the bankers behind them">
        <p>
          Where Liv ran, <Hi>engagement rose 11%</Hi> and{" "}
          <Hi>routing to lending bankers rose 22%</Hi>. The result I&apos;m proudest
          of: <Hi>94% of loan bankers said Liv routed them the right client</Hi>.
        </p>
        <p>
          What didn&apos;t work: conversion lagged engagement, since no conversation
          design beats mortgage rates, and bankers needed real training on how
          client data reached them. Next time I&apos;d{" "}
          <Hi>design the bankers&apos; onboarding as carefully as the
          customers&apos;</Hi>.
        </p>
        <CaseImage
          src="/work/rk-routing.png"
          alt="Before and after of the banker console with routing accuracy results"
          caption="The banker console, before and after"
        />
        <p>
          What homeowners tell Liv (loan type, timeline, goals){" "}
          <Hi>personalizes their Rocket dashboard</Hi>, so the right next step and
          the services that fit them show up first.
        </p>
        <CaseImage
          src="/work/rk-personalization.png"
          alt="A loan-type selection on mobile flowing into a personalized Rocket dashboard, where the services and next steps that match the user's stated goals are surfaced first"
          caption="A dashboard personalized by what Liv learned."
          width={2000}
          height={1210}
        />
      </Section>

      </CaseLayout>

      <NextCase slug="custoria" />
    </article>
  );
}
