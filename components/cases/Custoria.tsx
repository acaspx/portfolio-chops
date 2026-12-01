import type { Metadata } from "next";
import { CaseLayout, CaseLead, Section, CaseImage, Hi, NextCase, HowBuilt } from "@/components/CaseStudy";
import ShareDemo from "@/components/ShareDemo";
import CaseVideo from "@/components/CaseVideo";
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
          { label: "Timeline", value: "2025 – Present" },
          { label: "Scope", value: "0→1: strategy, capture-to-share flow, design system, security model, iOS build" },
          { label: "Status", value: "Available on the App Store" },
        ]}
        appStore="https://apps.apple.com/us/app/custoria-vault/id6777615531"
      >

      <CaseLead
        hook="Yiyi Qin and I co-founded Custoria, a vault app for jewelry, art, and other valuables that lets owners prove what they have without giving up their privacy. I designed it and built the iOS app in Swift."
        stats={[
          { value: "2×", label: "more accurate item records" },
          { value: "~90%", label: "less loss-and-risk exposure" },
          { value: "~150", label: "users in 90 days on the App Store" },
        ]}
      />

      {/* Opens on the launch film, in the first view with the title and stats. */}
      <CaseVideo
        src="/work/cu-launch.mp4"
        poster="/work/cu-launch-poster.jpg"
        label="Custoria Vault launch film: a 3D scan of a gold ring captured from every angle, identified, valued, and issued a certificate of ownership record"
        caption="The 3D scanning launch film"
      />

      <PhoneShowcase
        framed
        layout="fan"
        phones={[
          { src: "/work/cu3-3d-intro.jpg", alt: "3D Object Scan intro: walk around your item to capture a photorealistic 3D model, with tips for lighting, orbiting slowly, and finishing, and a choice of standard or small item", step: "3D scan", note: "Walk around the item to capture a 3D model." },
          { src: "/work/cu3-3d-capture.jpg", alt: "3D scan in progress over a pair of pearl earrings: move iPhone to start, a shot counter, and Finish Scan", step: "Capture", note: "Guided capture, counted shot by shot." },
          { src: "/work/cu4-item.jpg", alt: "Item record for a vintage sterling silver vermeil citrine ring: ownership not verified, Get Appraisal, View Item Passport, Request 3D Certification, and Get EAMS Certified", step: "Item record", note: "Verification, appraisal, and certification." },
          { src: "/work/cu3-vault.jpg", alt: "My Vault: $870 total value, 42% verified, a Needs Docs filter, and items with value and confidence", step: "Vault", note: "Total value and how much is verified." },
        ]}
        caption="Custoria Vault on iOS: the 3D scan, an item record, and the vault"
      />

      <HowBuilt
        built="The schema and system design, by hand in Xcode; reviewing agent diffs and testing along the way; and the design system, carried from Figma into SwiftUI."
        stack={["Swift", "SwiftUI", "Xcode", "Gemini Flash", "Figma"]}
      />

      <Section id="origin" kicker="Origin" title="We killed a product with product-market fit">
        <p>
          Custoria began as our MBA thesis, a consumer privacy app.{" "}
          <Hi>It found product-market fit, and we shut it down anyway</Hi>: we
          couldn&apos;t out-distribute big trust brands and platforms that give
          privacy away free.
        </p>
        <p>
          Yiyi works with jewelry and art galleries, <Hi>about 20,000
          worldwide</Hi>, plus collectors and appraisers, all managing insurance
          and consignment risk with tools not built for it. Our privacy work fit,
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
          Photograph something you own, and seconds later it&apos;s a valued record
          in your vault.
        </p>
        <CaptureJourney />
        <p>
          It&apos;s a native iOS app I design and code. <Hi>Gemini Flash</Hi>{" "}
          identifies each item and fills in value, brand, and ID, so there are no
          forms. Receipt scans pull price, merchant, and warranty, and flag receipts
          that look fabricated.
        </p>
        <p>
          Coding it changed how I design: I plan dependencies and data from the
          start, and tune <Hi>speed and reliability</Hi>, which no Figma file
          shows.
        </p>
        <VaultProcess />
      </Section>

      <Section id="design-language" kicker="The design language" title="A vault that looks like one">
        <p>
          We redesigned for serious collectors in many countries.{" "}
          <Hi>Near-black</Hi> surfaces feel like the inside of a safe and make
          jewelry read like a catalog. <Hi>Serif</Hi> values make a $2,800 record
          read like an appraisal. <Hi>Color-coded</Hi> status reads in any
          language.
        </p>
        <PhoneShowcase
          framed
          phones={[
            { src: "/work/cu4-ai-analytics.jpg", alt: "AI Analytics: 100% of items analyzed, a confidence distribution in green, gold and red bands, photos stored, and average photos per item", step: "Confidence", note: "AI confidence in color bands: high, medium, low." },
            { src: "/work/cu4-currency.jpg", alt: "Currency picker: US dollar selected, with euro, pound, Canadian and Australian dollar, yen, Swiss franc, rupee, peso and real", step: "Currency", note: "Values in the owner's own currency." },
            { src: "/work/cu4-analytics.jpg", alt: "Analytics: $870 total value, 4 items, $218 average value, 0 with docs, and items by category", step: "Analytics", note: "Total and average value, by category." },
          ]}
          caption="Built for collectors in many countries: color-coded status, local currency, and value at a glance"
        />
      </Section>

      <Section id="status" kicker="Where it stands" title="Piloted, measured, and shipped">
        <p>
          Pilots have run since late 2025. Records are <Hi>2× more accurate</Hi>{" "}
          than manual methods, and loss-and-risk exposure is{" "}
          <Hi>down about 90%</Hi>. The app reached{" "}
          <Hi>about 150 users in its first 90 days</Hi>. Next: turning gallery
          pilots into paying customers.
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
