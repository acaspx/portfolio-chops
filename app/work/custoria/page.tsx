import type { Metadata } from "next";
import { CaseLayout, CaseLead, CaseHero, Section, CaseImage, Hi, KeyPoints, NextCase } from "@/components/CaseStudy";
import ShareDemo from "@/components/ShareDemo";
import CaptureJourney from "@/components/CaptureJourney";
import VaultProcess from "@/components/VaultProcess";
import { PhoneShowcase } from "@/components/PhoneFrame";

export const metadata: Metadata = {
  title: "Custoria · Founding a Digital Vault | Anton Castro",
  description:
    "Co-founding Custoria: from an MBA Design Strategy thesis to an AI-powered digital vault for valuable possessions, now on the App Store.",
};

export default function Custoria() {
  return (
    <article>
      <CaseHero
        src="/work/cu-hero-desk.jpg"
        alt="The Custoria Labs web vault on a MacBook in a jewelry studio: a private, secure catalog of rings, earrings, and loose stones"
        width={2000}
        height={1103}
      />
      <CaseLayout
        tone="custoria"
        company="Custoria Labs · co-founded with Yiyi Qin"
        title="Founding Custoria: a digital vault for what people value most"
        meta={[
          { label: "Role", value: "Co-founder & Founding Design Engineer: design, strategy, and code" },
          { label: "Timeline", value: "Oct 2025 – Present" },
          { label: "Scope", value: "0→1: strategy, capture-to-share flow, design system, security model, iOS build" },
          { label: "Status", value: "Available on the App Store" },
        ]}
        appStore="https://apps.apple.com/us/app/custoria-vault/id6777615531"
      >

      <CaseLead
        hook="My co-founder and I built Custoria, a digital vault for valuable possessions. The hard problem: letting owners prove what they own to an insurer, appraiser, or buyer without giving up their privacy. I designed it end to end and built the iOS app in Swift."
        stats={[
          { value: "2×", label: "more accurate item records" },
          { value: "~90%", label: "less loss-and-risk exposure" },
          { value: "~150", label: "users in 90 days on the App Store" },
        ]}
      />

      <Section id="origin" kicker="Origin" title="We killed a product with product-market fit">
        <p>
          Custoria started as our MBA Design Strategy thesis, a consumer
          data-privacy app. <Hi>It found product-market fit, and we shut it down
          anyway</Hi>, because we couldn&apos;t win <Hi>distribution</Hi>. Privacy
          is owned by legacy trust brands, privacy-first startups, and platforms
          that bundle it free. A better product wouldn&apos;t win that market, so
          we went looking for a different one.
        </p>
        <p>
          My co-founder, Yiyi Qin, works with jewelry and art galleries. There are{" "}
          <Hi>about 20,000 galleries worldwide</Hi>, plus collectors and
          appraisers, carrying real insurance and consignment risk on objects they
          track with tools never built for it. Our privacy work carried over
          directly, and Custoria became a <Hi>digital vault for valuable
          things</Hi>, with privacy built into the core.
        </p>
        <blockquote className="border-l-2 border-accent pl-5 italic text-ink/75">
          &quot;Every time an agent takes that Yayoi Kusama Pumpkin for a client
          viewing, I&apos;m on edge. As a gallery manager, once the work leaves my
          hands, I can&apos;t sleep.&quot;
          <footer className="mt-2 not-italic font-mono text-xs text-muted">
            Gallery manager, pilot research
          </footer>
        </blockquote>
      </Section>

      <Section id="problem" kicker="The hard problem" title="Sharing that proves, without exposing">
        <p>
          The vault is encrypted and locked behind biometrics. The hard part is
          sharing: proving ownership, value, and authenticity to an insurer,
          appraiser, or buyer <em>without</em> giving up privacy. The owner controls{" "}
          <Hi>three things</Hi>:
        </p>
        <KeyPoints
          items={[
            <><Hi>What</Hi>: which fields a share reveals.</>,
            <><Hi>How long</Hi>: every share expires.</>,
            <><Hi>Who</Hi>: named or anonymous, because proving you own something shouldn&apos;t require revealing who you are.</>,
          ]}
        />
        <p>
          Every share carries a Custoria <Hi>watermark and authenticity
          stamp</Hi>. It reassures the recipient and puts our brand in front of the
          insurers and appraisers we need to reach, which addresses the
          distribution problem that sank v1. Underneath, <Hi>zero-knowledge
          encryption</Hi> and a blockchain-backed ownership record enforce the
          rules.
        </p>
        <ShareDemo />
      </Section>

      <Section id="building" kicker="Building it" title="Designing and coding it myself">
        <p>
          The core flow: photograph something you own, and seconds later it&apos;s
          a protected, valued record in your vault.
        </p>
        <CaptureJourney />
        <p>
          I own the design and the code. Custoria is a native iOS app in Swift.{" "}
          <Hi>Gemini Flash</Hi> names each scanned item, fills in value, brand, and
          ID, and tags it, so there are no forms to fill out. Adding a receipt or
          certificate strengthens the record.
        </p>
        <p>Writing the code changed how I design:</p>
        <KeyPoints
          items={[
            <>Managing the dependencies made me <Hi>design in systems</Hi>.</>,
            <>Building the data pipeline showed me it&apos;s <Hi>part of the product</Hi>.</>,
            <>It exposed what a Figma file can&apos;t: <Hi>how fast and reliable the app feels</Hi> in the first thirty seconds.</>,
          ]}
        />
        <VaultProcess />
      </Section>

      <Section id="design-language" kicker="The design language" title="A vault that looks like one">
        <p>
          As the product matured, we rebuilt the design system for the people using
          it: <Hi>serious collectors</Hi> and an <Hi>international audience</Hi>.
          Three changes:
        </p>
        <KeyPoints
          items={[
            <><Hi>Vault-dark surfaces.</Hi> Near-black backgrounds that feel like the inside of a safe and make jewelry photos read like a catalog.</>,
            <><Hi>Appraisal serifs.</Hi> Values and item names in serif type, so a $2,800 record looks like an appraisal document.</>,
            <><Hi>Status by color.</Hi> Gold for unverified, green for AI confidence, purple for the brand, readable at a glance in any language.</>,
          ]}
        />
        <PhoneShowcase
          phones={[
            { src: "/work/cu2-item.jpg", alt: "Custoria item page: a vintage ring photographed large, serif title, verification banner", step: "Item record", note: "Large photo, serif title, verification status up top." },
            { src: "/work/cu2-vaultanalysis.jpg", alt: "Vault analytics: average value, items and value by category", step: "Analytics", note: "Value and coverage by category." },
            { src: "/work/cu2-analyzing.jpg", alt: "AI analysis in progress, reading photos and estimating value", step: "AI at work", note: "Shows what the AI is reading instead of a spinner." },
            { src: "/work/cu2-result.jpg", alt: "AI analysis result: 80% confidence, processing time, photos used", step: "AI result", note: "Confidence, time, and photos used." },
            { src: "/work/cu2-analysis.jpg", alt: "Full analysis: rarity, value estimate and range", step: "Valuation", note: "Estimate, range, and rarity." },
            { src: "/work/cu2-saved.jpg", alt: "Item saved: proof-of-ownership prompt listing accepted documents", step: "Proof", note: "Each item asks for the documents that prove ownership." },
          ]}
          caption="The rebranded system: dark surfaces, serif values, and color-coded status."
        />
      </Section>

      <Section id="status" kicker="Where it stands" title="Piloted, measured, and shipped">
        <p>
          MVP pilots have run since late 2025. Records are{" "}
          <Hi>2× more accurate</Hi> than manual methods on details, value, origin,
          and ownership, with <Hi>about 90% less loss-and-risk exposure</Hi>.
        </p>
        <p>
          The app is <Hi>live on the App Store, with about 150 users in its first
          90 days</Hi>. Next: turning the gallery pilot network into the first
          paying customers.
        </p>
        <CaseImage
          src="/work/cu-event.jpg"
          alt="Anton Castro presenting 'How Custoria Labs Works' at a demo day, with co-founder Yiyi Qin beside him and a seated audience"
          caption="Presenting Custoria at a gallery-network demo day"
          width={747}
          height={373}
        />
      </Section>

      </CaseLayout>

      <NextCase slug="state-affairs" />
    </article>
  );
}
