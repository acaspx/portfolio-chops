import type { Metadata } from "next";
import { CaseLayout, CaseLead, CaseHero, Section, CaseImage, Hi, KeyPoints, NextCase } from "@/components/CaseStudy";
import { PhoneShowcase } from "@/components/PhoneFrame";
export const metadata: Metadata = {
  title: "Augmedix · AI Clinical Documentation | Anton Castro",
  description:
    "AI clinical documentation from one product to four: +65% engagement, an agentic model shipped in four months, and a $139M acquisition by Commure.",
};

export default function Augmedix() {
  return (
    <article>
      <CaseHero
        src="/work/ax-mobile.png"
        alt="Augmedix Assist marketing hero: phone showing an AI-drafted clinical note, with HCA, AdventHealth, CommonSpirit, and Sutter Health logos"
        width={1920}
        height={1080}
      />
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
        hook="I designed Augmedix's AI clinical documentation as it grew from one product to four, through a $139M acquisition. I owned the design system and argued for a modular product over one rigid workflow, which is what let it grow without splintering."
        stats={[
          { value: "+65%", label: "engagement in a year" },
          { value: "1→4", label: "products, web and mobile" },
          { value: "$139M", label: "acquisition by Commure" },
        ]}
      />

      <Section id="context" kicker="Context" title="Clinicians were paying for AI with their evenings">
        <p>
          Documentation is a leading cause of clinician burnout. Doctors finish
          notes at home, hours after the last patient leaves. Augmedix&apos;s AI
          already drafted notes, but as one rigid product, sold to clinics where
          every specialty and every clinician works differently.
        </p>
      </Section>

      <Section id="problem" kicker="The challenge" title="One agentic system, four products, no room for error">
        <p>
          Growth meant going from one product to four, across web and mobile,
          emergency and primary care. Research set two constraints:{" "}
          <Hi>about 40% of clinicians wanted a human in the loop</Hi>, and{" "}
          <Hi>30% wanted to finish notes on desktop</Hi>, inside the EHR where they
          already worked. We designed for both: capture on the phone, finish at the
          desk.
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
          caption="The platform loop: visit → AI documentation → EHR, with a human reviewing"
        />
        <CaseImage
          src="/work/ax-research.png"
          alt="A Sutter Health physician's quote about needing a seamless desktop workflow, beside the Augmedix web app on a laptop and the mobile login"
          caption="The research behind both decisions"
          width={2400}
          height={930}
          plain
        />
      </Section>

      <Section id="decision" kicker="The decision" title="Modular over one-size-fits-all">
        <p>
          The first product, <Hi>Augmedix Go</Hi>, was a pure-AI scribe. The model
          kept getting more accurate, but retention stalled near <Hi>43%</Hi>. The
          problem was fit: clinicians were changing how they worked to suit the
          tool.
        </p>
        <p>
          Facing a deadline, our PMs wanted one standard workflow, the fastest way
          to ship. I argued for a modular one, for two reasons:
        </p>
        <KeyPoints
          items={[
            <><Hi>Rigid workflows would limit the AI.</Hi> Every clinician who adjusts the tool produces the feedback the model learns from.</>,
            <><Hi>Clinicians weren&apos;t rejecting AI.</Hi> On site at HCA hospitals, they were rejecting being told how to work.</>,
          ]}
        />
        <p>
          We shipped the modular version (templates, preferences, self-serve
          settings) on the original timeline, and{" "}
          <Hi>every later product was built on it</Hi>.
        </p>
        <p>
          To keep four products consistent (Go, Assist, Live, and the MDS console),
          I built the web and mobile <Hi>design system</Hi>. Nine PMs and AI leads
          worked from it, which is how we added a new agentic model to the core flow
          and <Hi>shipped it in four months</Hi>.
        </p>
        <p>
          With an agent drafting notes, a clinician signs their name to the
          model&apos;s work. So the core interaction is <Hi>review and repair</Hi>:
          the AI drafts and shows what it flagged, the clinician corrects, and each
          correction becomes training data. The 40% who wanted a human in the loop
          were right.
        </p>
        <PhoneShowcase
          framed
          frame="light"
          phones={[
            { src: "/work/ax-app-tracker.png", alt: "Augmedix patient visit tracker: a shift queue of patients with note status and a capture mic", step: "Capture", note: "The shift queue. One tap on the mic starts recording." },
            { src: "/work/ax-app-record.png", alt: "Live voice transcription waveform during a patient visit", step: "Listen", note: "The transcript builds in the background during the visit." },
            { src: "/work/ax-app-note.png", alt: "AI-generated clinical note with vitals, HPI, and a re-evaluation action", step: "Note", note: "Seconds later, a structured note to sign or edit." },
          ]}
          caption="The everyday loop on iOS: record the visit, get the note."
        />
        <p>
          One model, the <Hi>Augmedix LCM</Hi>, read and wrote across the mobile
          app, the web app, and the MDS console, so a correction in one place
          improved the others.
        </p>
        <CaseImage
          src="/work/ax-agentic-lcm.png"
          alt="Architecture diagram: the Augmedix LCM agentic model reading and writing across the iOS app, internal web app, Augmedix web app, and MDS notebuilder"
          caption="One model across every surface"
          width={2000}
          height={1447}
        />
        <PhoneShowcase
          framed
          frame="light"
          phones={[
            { src: "/work/ax-app-carecues.png", alt: "AI CareCues surfacing EKG interpretation insights for clinician review", step: "Surface", note: "Clinical insights appear in context, to accept or correct." },
            { src: "/work/ax-fb-rate.png", alt: "A generated clinical note with a thumbs up or down rating control", step: "Rate", note: "Rate any note in one tap." },
            { src: "/work/ax-fb-feedback.png", alt: "Structured note feedback chips: inferences, missing content, too verbose, not medically relevant", step: "Repair", note: "Structured feedback turns a correction into labeled training data." },
          ]}
          caption="Review and repair: each correction trains the model."
        />
      </Section>

      <Section id="pilot" kicker="The pilot" title="1,500 clinicians, and the first AI scribe in the ED">
        <p>
          We piloted with <Hi>HCA Healthcare</Hi>, the largest healthcare provider
          in the US: <Hi>1,500 clinicians</Hi> across practices, including the
          emergency department. Augmedix Go ED was the{" "}
          <Hi>first generative AI scribe deployed in an ED</Hi>.
        </p>
        <p>
          The ED is the hardest place in a hospital to document: fast, constantly
          interrupted, high acuity. Capture had to survive interruptions, and a note
          had to be reviewable in seconds. Once it worked there, that became the bar
          for every other practice.
        </p>
        <CaseImage
          src="/work/ax-hca-pilot.jpg"
          alt="Two HCA emergency medicine clinicians at Lake Nona Medical Center reviewing an AI-drafted note on Augmedix Go ED"
          caption="Augmedix Go ED in use at HCA"
          width={2000}
          height={1673}
        />
      </Section>

      <Section id="outcome" kicker="Outcome" title="+65% engagement, then an acquisition">
        <p>
          <Hi>Engagement grew 65% in a year</Hi> as one product became four,
          measured by note volume, workflow completion, and transcription accuracy.
        </p>
        <p>
          The pilot grew from <Hi>25 clinicians to contracts for thousands</Hi>{" "}
          across HCA and Sutter Health. In late 2024, Commure{" "}
          <Hi>acquired Augmedix for $139M</Hi>; the design system and product
          breadth were part of what it bought. The modular approach I&apos;d argued
          for became the default all four products were planned around.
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
