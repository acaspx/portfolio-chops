import type { Metadata } from "next";
import { CaseLayout, CaseLead, Section, CaseImage, Hi, NextCase, HowBuilt } from "@/components/CaseStudy";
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
        hook="Yiyi Qin and I co-founded Custoria, a vault app for valuable things like jewelry and art. Owners need to prove what they have to insurers, appraisers, and buyers without giving up their privacy. I designed the product and built the iOS app in Swift."
        stats={[
          { value: "2×", label: "more accurate item records" },
          { value: "~90%", label: "less loss-and-risk exposure" },
          { value: "~150", label: "users in 90 days on the App Store" },
        ]}
      />

      {/* Opens on the product itself, in the first view with the title and stats. */}
      <PhoneShowcase
        framed
        phones={[
          { src: "/work/cu2-item.jpg", alt: "Custoria item page: a vintage ring photographed large, serif title, verification banner", step: "Item record", note: "Photo, title, and verification status." },
          { src: "/work/cu2-analyzing.jpg", alt: "AI analysis in progress, reading photos and estimating value", step: "AI at work", note: "What the AI is reading, instead of a spinner." },
          { src: "/work/cu2-vaultanalysis.jpg", alt: "Vault analytics: average value, items and value by category", step: "Analytics", note: "Value and coverage by category." },
        ]}
        caption="Custoria Vault on iOS: an item record, the AI at work, and the vault by category"
      />

      <HowBuilt
        built="Set up the schema and system design by hand in Swift in Xcode, reviewed agent diffs and tested quality along the way, and carried the design system from Figma into SwiftUI."
        stack={["Swift", "SwiftUI", "Xcode", "Gemini Flash", "Figma"]}
      />

      <Section id="origin" kicker="Origin" title="We killed a product with product-market fit">
        <p>
          Custoria began as our MBA thesis, a consumer privacy app.{" "}
          <Hi>It found product-market fit, and we shut it down anyway</Hi>. We
          couldn&apos;t win distribution against big trust brands, privacy startups,
          and platforms that give privacy away for free.
        </p>
        <p>
          Yiyi works with jewelry and art galleries. There are{" "}
          <Hi>about 20,000 of them worldwide</Hi>, plus collectors and appraisers,
          all carrying insurance and consignment risk on objects they track with
          tools that weren&apos;t built for it. Our privacy work applied directly,
          so we pointed it there.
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

      <Section id="problem" kicker="Problem to solve" title="Proving ownership without exposing it">
        <p>
          Owners need to prove what they own without giving up their privacy. Each
          item&apos;s <Hi>Item Passport</Hi> shares only the fields they pick, for
          as long as they choose, named or anonymous.
        </p>
        <p>
          Items verified by <Hi>3D scan</Hi> carry a Custoria Certified seal that
          recipients can trust, and that puts our name in front of galleries and
          insurers. Zero-knowledge encryption and a blockchain-backed ownership
          record sit underneath.
        </p>
        <ShareDemo />
      </Section>

      <Section id="building" kicker="Building it" title="Designing and coding it myself">
        <p>
          Take a photo of something you own, and in seconds it&apos;s a valued
          record in your vault.
        </p>
        <CaptureJourney />
        <p>
          I design it and write the code. It&apos;s a native iOS app in Swift.{" "}
          <Hi>Gemini Flash</Hi> identifies each item and fills in the value, brand,
          and ID, so nobody types into forms. Scanning a receipt pulls the price,
          merchant, and warranty, and the app flags receipts that look fabricated
          or AI-generated.
        </p>
        <p>
          Writing the code changed how I design. I think about dependencies and
          data from the start, and I notice <Hi>speed and reliability</Hi>, which
          no Figma file shows and users judge in the first thirty seconds.
        </p>
        <VaultProcess />
      </Section>

      <Section id="design-language" kicker="The design language" title="A vault that looks like one">
        <p>
          Our users are serious collectors in many countries, so we redesigned
          around them. Surfaces are <Hi>near-black</Hi>, like the inside of a safe,
          which also makes jewelry photos look like a catalog. Values and item names
          are set in a <Hi>serif</Hi>, so a $2,800 record reads like an appraisal.
          Status is <Hi>color-coded</Hi> (gold for unverified, green for AI
          confidence, purple for the brand) so it reads in any language.
        </p>
        <PhoneShowcase
          framed
          layout="fan"
          phones={[
            { src: "/work/cu3-3d-intro.jpg", alt: "3D Object Scan intro: walk around your item to capture a photorealistic 3D model, with tips for lighting, orbiting slowly, and finishing, and a choice of standard or small item", step: "3D scan", note: "Walk around the item to capture a 3D model." },
            { src: "/work/cu3-3d-capture.jpg", alt: "3D scan in progress over a pair of pearl earrings: move iPhone to start, a shot counter, and Finish Scan", step: "Capture", note: "Guided capture, counted shot by shot." },
            { src: "/work/cu3-item.jpg", alt: "Item record for a vintage sterling silver vermeil citrine ring: ownership not verified, Get Appraisal, View Item Passport, and Request 3D Certification", step: "Item record", note: "Verification, appraisal, and the Item Passport." },
            { src: "/work/cu3-vault.jpg", alt: "My Vault: $870 total value, 42% verified, a Needs Docs filter, and items with value and confidence", step: "Vault", note: "Total value and how much is verified." },
          ]}
          caption="The latest design, including the 3D scan"
        />
      </Section>

      <Section id="status" kicker="Where it stands" title="Piloted, measured, and shipped">
        <p>
          Pilots have run since late 2025. Compared with manual methods, records are{" "}
          <Hi>2× more accurate</Hi> on details, value, origin, and ownership, and
          loss-and-risk exposure is <Hi>down about 90%</Hi>. The app had{" "}
          <Hi>about 150 users in its first 90 days</Hi> on the App Store. Next,
          we&apos;re turning the gallery pilots into paying customers.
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
