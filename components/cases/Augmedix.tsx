import type { Metadata } from "next";
import { CaseLayout, CaseLead, Section, CaseImage, Hi, NextCase, HowBuilt } from "@/components/CaseStudy";
import { PhoneShowcase } from "@/components/PhoneFrame";
export const metadata: Metadata = {
  title: "Augmedix · AI Clinical Documentation | Anton Castro",
  description:
    "AI clinical documentation from one product to four: +65% engagement, an agentic model shipped in four months, and a $139M acquisition by Commure.",
};

export default function Augmedix() {
  return (
    <article>
      <CaseLayout
        tone="indigo"
        company="Augmedix (acquired by Commure, $139M)"
        title="Scaling AI clinical documentation from one product to four"
        meta={[
          { label: "Role", value: "Product Designer, AI & Growth" },
          { label: "Timeline", value: "Oct 2023 – Nov 2024" },
          { label: "Scope", value: "Web and mobile products, design system, agentic AI integration" },
          { label: "Outcome", value: "+65% engagement in a year; acquired by Commure (2024)" },
        ]}
        liveSite={{
          href: "https://www.commure.com/",
          label: "Visit Commure",
          image: "https://cdn.prod.website-files.com/66b319e3933cb4cb9c43ebdc/66cb9c13447baaa8b66e7511_Commure%20-%20Open%20Graph%20Image.jpg",
        }}
      >

      <CaseLead
        hook="Augmedix went from one AI scribe to four products while I was there, and Commure bought it for $139M. I built the design system and pushed for a modular product when the plan was one fixed workflow."
        stats={[
          { value: "+65%", label: "engagement in a year" },
          { value: "1→4", label: "products, web and mobile" },
          { value: "$139M", label: "acquisition by Commure" },
        ]}
      />

      {/* Opens on the product itself, in the first view with the title and stats. */}
      <PhoneShowcase
        framed
        frame="light"
        phones={[
          { src: "/work/ax-app-tracker.png", alt: "Augmedix patient visit tracker: a shift queue of patients with note status and a capture mic", step: "Capture", note: "Tap the mic to start recording a visit." },
          { src: "/work/ax-app-record.png", alt: "Live voice transcription waveform during a patient visit", step: "Listen", note: "The transcript builds during the visit." },
          { src: "/work/ax-app-note.png", alt: "AI-generated clinical note with vitals, HPI, and a re-evaluation action", step: "Note", note: "A structured note, ready to sign or edit." },
        ]}
        caption="The iOS app: record a visit, get a structured note to sign"
      />

      <HowBuilt
        built="The web and mobile design system behind all four products: Go, Assist, Live, and the MDS console."
        reach="Nine PMs and AI leads worked from it. The modular approach I argued for became the default for every product on the roadmap."
      />

      <Section id="context" kicker="Context" title="Notes written after hours">
        <p>
          Doctors often finish their notes at home, long after the last patient.
          Augmedix&apos;s AI drafted those notes, but it shipped as one product
          with one workflow, and every specialty works differently.
        </p>
      </Section>

      <Section id="problem" kicker="Research" title="What clinicians asked for">
        <p>
          In research, <Hi>about 40% of clinicians wanted a person checking the
          AI&apos;s work</Hi>, and <Hi>30% wanted to finish notes on a
          desktop</Hi>, inside the EHR. So the phone became the place to capture a
          visit and the desktop the place to finish the note.
        </p>
        <blockquote className="border-l-2 border-accent pl-5 italic text-ink/75">
          &quot;So far the technology speeds up my workflow, but I still have to
          remember to check when the note is ready, and spend time reviewing it. I
          don&apos;t fully trust the AI to get it right.&quot;
          <footer className="mt-2 not-italic font-mono text-xs text-muted">
            M.D., HCA Health, pilot research
          </footer>
        </blockquote>
        <CaseImage
          src="/work/ax-platform.png"
          alt="Augmedix platform diagram: visit, documentation, and EHR stages"
          caption="Visit → AI draft → EHR, with a clinician reviewing"
        />
        <CaseImage
          src="/work/ax-research.png"
          alt="A Sutter Health physician's quote about needing a seamless desktop workflow, beside the Augmedix web app on a laptop and the mobile login"
          caption="Research from the HCA and Sutter Health pilots"
          width={2400}
          height={930}
          plain
        />
      </Section>

      <Section id="decision" kicker="The decision" title="Modular over one-size-fits-all">
        <p>
          <Hi>Augmedix Go</Hi>, our first product, was AI only. Accuracy kept
          improving, but retention stalled around <Hi>43%</Hi>: clinicians were
          bending their work to fit the tool.
        </p>
        <p>
          The PMs wanted one standard workflow to hit the deadline. On site at HCA,
          I saw clinicians resisting being told how to work, not the AI, so I
          pushed for templates, preferences, and self-serve settings. We shipped on
          time, and <Hi>every later product was built on it</Hi>.
        </p>
        <p>
          My web and mobile <Hi>design system</Hi>, shared by Go, Assist, Live, and
          the MDS console, let nine PMs and AI leads add a new agentic model to the
          core flow in <Hi>four months</Hi>.
        </p>
        <p>
          Clinicians sign every note, so the main flow is{" "}
          <Hi>review and repair</Hi>: the AI shows what it flagged, the clinician
          edits, and each edit trains the model.
        </p>
        <p>
          One model, the <Hi>Augmedix LCM</Hi>, sat behind the mobile app, the web
          app, and the MDS console, so a fix in one place improved the others.
        </p>
        <CaseImage
          src="/work/ax-agentic-lcm.png"
          alt="Architecture diagram: the Augmedix LCM agentic model reading and writing across the iOS app, internal web app, Augmedix web app, and MDS notebuilder"
          caption="The Augmedix LCM across every surface"
          width={2000}
          height={1447}
        />
        <PhoneShowcase
          framed
          frame="light"
          phones={[
            { src: "/work/ax-app-carecues.png", alt: "AI CareCues surfacing EKG interpretation insights for clinician review", step: "Surface", note: "Insights to accept or correct." },
            { src: "/work/ax-fb-rate.png", alt: "A generated clinical note with a thumbs up or down rating control", step: "Rate", note: "Rate a note in one tap." },
            { src: "/work/ax-fb-feedback.png", alt: "Structured note feedback chips: inferences, missing content, too verbose, not medically relevant", step: "Repair", note: "Say what was wrong, which labels the data." },
          ]}
          caption="Reviewing and correcting a draft"
        />
      </Section>

      <Section id="pilot" kicker="The pilot" title="The first AI scribe in the ED">
        <p>
          We piloted with <Hi>HCA Healthcare</Hi> across <Hi>1,500
          clinicians</Hi>, including emergency departments. Augmedix Go ED was the{" "}
          <Hi>first generative AI scribe used in an ED</Hi>. ED doctors get
          interrupted constantly, so recording had to survive interruptions and a
          note had to be reviewable in seconds.
        </p>
        <CaseImage
          src="/work/ax-hca-pilot.jpg"
          alt="Two HCA emergency medicine clinicians at Lake Nona Medical Center reviewing an AI-drafted note on Augmedix Go ED"
          caption="Augmedix Go ED at HCA"
          width={2000}
          height={1673}
        />
      </Section>

      <Section id="outcome" kicker="Outcome" title="+65% engagement, then an acquisition">
        <p>
          <Hi>Engagement grew 65% in a year</Hi>, measured by note volume,
          completed workflows, and transcription accuracy. The pilot grew from{" "}
          <Hi>25 clinicians to contracts for thousands</Hi> at HCA and Sutter
          Health. Commure <Hi>bought Augmedix for $139M</Hi> in late 2024. By then,
          modular was the default for every product on the roadmap.
        </p>
        <CaseImage
          src="/work/ax-acquisition.png"
          alt="News headline: Commure signs deal to acquire Augmedix (NASDAQ: AUGX), creating the largest company in the category"
          caption="Commure acquires Augmedix for $139M"
          width={2000}
          height={386}
        />
      </Section>

      </CaseLayout>

      <NextCase slug="rocket" />
    </article>
  );
}
