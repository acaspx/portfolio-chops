import type { Metadata } from "next";
import { CaseLayout, CaseLead, Section, CaseImage, Hi, KeyPoints, NextCase, HowBuilt } from "@/components/CaseStudy";
import AgentStack from "@/components/AgentStack";
import CaseVideo from "@/components/CaseVideo";
import LegislativeLadder from "@/components/LegislativeLadder";

export const metadata: Metadata = {
  title: "State Affairs · Policy Intelligence AI | Anton Castro",
  description:
    "State Affairs' first AI product: about a dozen agents in three layers that turn legislative data into briefings for policy teams. It helped land Walmart and DoorDash.",
};

// Images: processed from Figma exports in source-images/SA images (all demo data).
export default function StateAffairs() {
  return (
    <article>
      <CaseLayout
        tone="sage"
        company="State Affairs · Policy Intelligence"
        title="From a chatbot that answers to an agent that does the job"
        meta={[
          { label: "Role", value: "Sr. Interaction Designer, first design hire on AI" },
          { label: "Timeline", value: "Feb 2026 – Oct 2026" },
          { label: "Scope", value: "360° Views and AI Chat: the agent architecture (about a dozen agents in three layers), voice and tone, interaction patterns" },
          { label: "Outcome", value: "First enterprise contracts: Walmart, DoorDash, trade associations" },
        ]}
        liveSite={{
          href: "https://pro.stateaffairs.com/ca",
          label: "Visit State Affairs Pro",
          image: "/work/sa-360-overview.png",
        }}
      >

      <CaseLead
        hook="State Affairs had never shipped AI, and its buyers were policy teams who lose credibility over one wrong answer. I led the move from a chatbot that answers questions to an agent that does an analyst's work. It helped close the company's first enterprise contracts."
        stats={[
          { value: "0→1", label: "the company's first AI product" },
          { value: "12", label: "custom agents, 3 layers" },
          { value: "First", label: "enterprise contracts" },
        ]}
      />

      {/* Opens on the product itself, in the first view with the title and stats. */}
      <CaseImage
        src="/work/sa-360-overview.png"
        alt="360° View overview: a briefing of what needs attention today, an active-states map, and insight cards for progress, attention, reach, relevance, momentum and passage forecast"
        width={2400}
        height={1553}
        caption="A generated 360° View: what needs attention today, across every state you track"
        priority
      />

      <HowBuilt
        built="Prototyped interactions in production React and TypeScript and shipped them with product engineers, from research through implementation."
        stack={["React", "TypeScript"]}
        reach="Set the rules State Affairs now ships AI by: clear layer boundaries, a citation on every claim, and agents that execute while people decide."
      />

      <Section id="context" kicker="Context" title="High stakes, dense data, skeptical buyers">
        <p>
          Corporate policy teams spend their days in bill text, committee calendars,
          and local news. State Affairs had the data and a newsroom, but{" "}
          <Hi>no product that turned either into a decision</Hi>. I led the two
          features meant to: 360° Views and AI Chat.
        </p>
        <CaseImage
          src="/work/sa-previous-state.png"
          alt="The previous state of 360 Views: an empty prompt box with a Generate button and four suggested prompts, marked In Testing"
          caption="Before: 360° Views was an empty prompt box. Users had to know what to ask."
          width={2000}
          height={1104}
        />
      </Section>

      <Section id="chat-vs-agent" kicker="Chat vs. agent" title="Answering a question isn't doing the job">
        <p>
          V1 handled very specific queries: <em>&quot;every bill on this topic, in
          this state, by this legislator.&quot;</em> Testers liked it, then asked the
          same thing every time: <Hi>&quot;so what?&quot;</Hi> They didn&apos;t need
          the bills listed. They needed to know what the bills meant for their
          business.
        </p>
        <p>
          So I stopped improving the conversation and designed the work instead:
          pull the bills, weigh which ones are moving, draft the brief, and tailor
          it to the reader.
        </p>
      </Section>

      <Section id="job-not-conversation" kicker="Designing a job, not a conversation" title="Four jobs, a dozen agents, three layers">
        <p>Users don&apos;t see a chatbot. They see four jobs:</p>
        <KeyPoints
          items={[
            <><Hi>Bill Compare</Hi>: weigh related bills against each other.</>,
            <><Hi>Create a Report</Hi>: draft a brief an executive can read.</>,
            <><Hi>Generate 360° View</Hi>: the full picture on a topic or state.</>,
            <><Hi>What&apos;s Changed</Hi>: what moved since your last visit.</>,
          ]}
        />
        <p>
          Each job runs on about a dozen agents in three layers: one grounds the
          answer in data, one reasons over it, one shapes it for the reader.
        </p>
        <AgentStack />
        <p>
          Most of the design work was <Hi>drawing the boundaries</Hi>: where each
          layer&apos;s job ends, where it hands off, and where it has to cite. We
          built four jobs well instead of forty badly. In front of a regulator, the
          shallow ones get caught.
        </p>
      </Section>

      <Section id="builder" kicker="How it was built" title="A deterministic builder became the training set">
        <p>
          The 360° View started as a <Hi>deterministic builder</Hi>, not a model. A
          guided flow captured the states, date range, position, and reason, and
          showed users what their query would return before generating anything.
          Users got a clear way to refine. We got <Hi>labeled intent at scale</Hi>.
        </p>
        <CaseImage
          src="/work/sa-builder-entry.png"
          alt="State Affairs bills page for an Energy Bills group: a 360 View prompt, upcoming hearings and recent actions above a bill table with priority, position and tracking lists"
          caption="The entry point: a structured query on the bills page"
          width={2400}
          height={1554}
        />
        <CaseImage
          src="/work/sa-builder-review.png"
          alt="The deterministic 360° View builder's review step: the prompt, a warning that the scope matches over 3,000 bills with a suggestion to narrow it, and the states, date range, tracking list, position and reason parameters before generating"
          caption="The builder confirms every parameter before generating"
          width={2400}
          height={1637}
        />
        <p>
          We fine-tuned on the most common queries across six personas and four
          priority jobs, so the builder&apos;s data <Hi>trained the agent that acts
          on it</Hi>.
        </p>
      </Section>

      <Section id="prioritize" kicker="Prioritizing the signal" title="Eight stages in, one signal out">
        <p>
          A bill passes through eight stages from introduction to enactment, and
          most movement along the way doesn&apos;t matter. What matters is{" "}
          <Hi>which bills, at which stage, affect you</Hi>. We scored each stage for
          momentum and showed it in AI Chat and the 360° View, whether you track one
          state or fifty.
        </p>
        <LegislativeLadder />
      </Section>

      <Section id="expose-process" kicker="Expose process, not just output" title="Every claim cites its source">
        <p>
          Policy teams can&apos;t use an answer they can&apos;t trace, so{" "}
          <Hi>every claim links to its source</Hi>. An analyst checks it before
          putting it in front of an executive.
        </p>
        <CaseImage
          src="/work/sa-ai-chat.png"
          alt="AI Chat expanded: policy intelligence on demand, with cited answers over legislative data"
          caption="AI Chat: each claim cited back to its source"
        />
      </Section>

      <Section id="humans-steer" kicker="Humans steer, agents execute" title="Proactive, never on autopilot">
        <p>
          The agents retrieve, score, draft, and monitor on their own. People make
          every decision.
        </p>
        <KeyPoints
          items={[
            <><Hi>The agent proposes.</Hi> What&apos;s Changed lists the top five things that moved since your last visit.</>,
            <><Hi>The analyst verifies.</Hi> One click opens the data point behind an update.</>,
          ]}
        />
        <CaseImage
          src="/work/sa-whats-changed.png"
          alt="What's Changed panel: the most important items since your last visit, ranked high to medium priority, each clickable"
          caption="What's Changed, ranked by priority"
        />
      </Section>

      <Section id="workflow-designer" kicker="My role" title="Encoding an analyst's process">
        <p>
          A good policy analyst knows what to check, how to read momentum, and how
          to brief an executive in a paragraph. My job was to{" "}
          <Hi>build that process into the system</Hi>, in language policy experts
          trust and executives can skim.
        </p>
        <p>
          As the first design hire on AI, I set rules that outlasted my features:
          clear layer boundaries, a citation on every claim, and agents that execute
          while people decide. They&apos;re now <Hi>how State Affairs ships AI</Hi>.
        </p>
      </Section>

      <Section id="outcome" kicker="Outcome" title="Validated with the people who'd bet their jobs on it">
        <p>
          We piloted with policy experts at{" "}
          <Hi>Intuit, DoorDash, Walmart, and Mastercard</Hi>, testing whether each
          job worked and how each persona phrased the request. Those pilots led to{" "}
          <Hi>State Affairs&apos; first enterprise contracts</Hi>.
        </p>
        <CaseImage
          src="/work/sa-report.png"
          alt="Draft bill report generated by the Create a Report job"
          caption="A report drafted by Create a Report"
        />
        <p>
          What I&apos;d build next: an agent that reads the context a team already
          keeps on each bill (owners, positions, priorities) and{" "}
          <Hi>answers for the team</Hi>, from anywhere in the platform.
        </p>
        <CaseVideo
          src="/work/sa-collab-context.mp4"
          poster="/work/sa-collab-context-poster.jpg"
          label="Assigning a bill to teammates on the bill detail page, alongside labels, priority, and position"
          caption="Not shipped: the shared context teams already add to a bill, which that agent would read."
        />
        <CaseImage
          src="/work/sa-series-c.png"
          alt="News headline: State Affairs raises $70 million to help institutions navigate the policy and regulatory economy, on prnewswire.com"
          caption="State Affairs closed a $70M Series C"
          width={2000}
          height={386}
          href="https://www.prnewswire.com/news-releases/state-affairs-raises-70-million-to-help-institutions-navigate-the-policy-and-regulatory-economy-302824501.html"
        />
      </Section>

      </CaseLayout>

      <NextCase slug="augmedix" />
    </article>
  );
}
