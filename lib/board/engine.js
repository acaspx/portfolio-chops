/**
 * The board's engine: everything the tiles do after the markup is on the page.
 *
 * It is plain DOM code on purpose. components/Board.tsx renders the static board on the
 * server; this module is mounted once from a client effect and owns the sheet, the case
 * stories, the menu, the LED nameplate, the film, the pager and the 3D bridge.
 * three.js is imported only when the SF card is about to be used.
 *
 * Content rules: every number, title and date below is copied from the case studies.
 * Do not invent or reuse metrics.
 */

import { siClaude, siDoordash, siEbay, siFigma, siGithub, siGoogle, siMastercard, siMcdonalds, siMixpanel, siReact, siShadcnui, siStorybook, siSwift, siTypescript, siXcode } from "simple-icons";

/**
 * Marks for the tool and client chips, from Simple Icons (CC0). A name with no entry
 * here (Simple Icons has no mark for it) renders as a plain chip. Do not redraw
 * missing marks by hand; add the company's own file to public/board instead.
 */
const MARK = {
  React: siReact, TypeScript: siTypescript, Swift: siSwift, SwiftUI: siSwift, Xcode: siXcode, "GitHub CI/CD": siGithub, Figma: siFigma, Claude: siClaude,
  Storybook: siStorybook, "shadcn/ui": siShadcnui, "Google Med-PaLM": siGoogle, Mixpanel: siMixpanel,
  DoorDash: siDoordash, eBay: siEbay, Mastercard: siMastercard, "McDonald's": siMcdonalds,
};

/** Files in public/board, by key. */
const A = {
  av: "/board/av.jpg",
  ax_a: "/board/ax-a.jpg",
  ax_acq: "/board/ax-acq.jpg",
  ax_b: "/board/ax-b.jpg",
  ax_care: "/board/ax-care.jpg",
  ax_fb: "/board/ax-fb.jpg",
  ax_hca: "/board/ax-hca.jpg",
  ax_lcm: "/board/ax-lcm.jpg",
  ax_platform: "/board/ax-platform.jpg",
  ax_rate: "/board/ax-rate.jpg",
  ax_tracker: "/board/ax-tracker.jpg",
  co: "/board/co.jpg",
  cu_add: "/board/cu-add.jpg",
  cu_ai: "/board/cu-ai.jpg",
  cu_an: "/board/cu-an.jpg",
  cu_b: "/board/cu-b.jpg",
  cu_coll: "/board/cu-coll.jpg",
  cu_cur: "/board/cu-cur.jpg",
  cu_event: "/board/cu-event.jpg",
  cu_intro: "/board/cu-intro.jpg",
  cu_passport: "/board/cu-passport.jpg",
  cu_record: "/board/cu-record.jpg",
  film: "/board/film.mp4",
  film_f0: "/board/film-f0.jpg",
  film_f1: "/board/film-f1.jpg",
  film_f2: "/board/film-f2.jpg",
  film_f3: "/board/film-f3.jpg",
  film_f4: "/board/film-f4.jpg",
  film_f5: "/board/film-f5.jpg",
  film_f6: "/board/film-f6.jpg",
  film_f7: "/board/film-f7.jpg",
  film_f8: "/board/film-f8.jpg",
  film_f9: "/board/film-f9.jpg",
  film_poster: "/board/film-poster.jpg",
  film_webm: "/board/film-webm.webm",
  lg_adl: "/board/lg-adl.png",
  lg_augmedix: "/board/lg-augmedix.png",
  lg_custoria: "/board/lg-custoria.png",
  lg_ea: "/board/lg-ea.png",
  lg_intuit: "/board/lg-intuit.png",
  lg_rocket: "/board/lg-rocket.png",
  "lg_state-affairs": "/board/lg-state-affairs.png",
  mosaic: "/board/mosaic.jpg",
  ps: "/board/ps.svg",
  rk_a: "/board/rk-a.jpg",
  rk_b: "/board/rk-b.jpg",
  rk_disaster: "/board/rk-disaster.jpg",
  rk_parity: "/board/rk-parity.jpg",
  rk_patterns: "/board/rk-patterns.jpg",
  rk_personal: "/board/rk-personal.jpg",
  rk_routing: "/board/rk-routing.jpg",
  rk_system: "/board/rk-system.jpg",
  sa_360: "/board/sa-360.jpg",
  sa_a: "/board/sa-a.jpg",
  sa_changed: "/board/sa-changed.jpg",
  sa_chat: "/board/sa-chat.jpg",
  sa_prev: "/board/sa-prev.jpg",
  sa_report: "/board/sa-report.jpg",
  sa_series: "/board/sa-series.jpg",
  sa_review: "/board/sa-review.jpg",
  tr: "/board/tr.jpg",
};

let mounted = false;

/** Mount once per page. Safe to call again (React strict mode calls effects twice in dev). */
export function mountBoard() {
  if (mounted || typeof window === "undefined") return;
  mounted = true;

  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (min-width: 861px)").matches;
  const hydrate = (root) => $$("[data-src]", root).forEach((el) => { if (!el.getAttribute("src")) el.src = A[el.dataset.src]; });
  hydrate(document);
  /* The film: mp4 first, webm second; if neither plays, cross-fade through ten of its frames instead */
  const FRAMES = [...Array(10)].map((_, i) => A["film_f" + i]);
  const filmIn = (host) => { if (host._film) return host._film; let flip = null, timer = 0, n = 0, want = false;
    const v = document.createElement("video"); v.muted = v.loop = v.playsInline = true; v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.preload = "none"; v.poster = A.film_poster;
    v.innerHTML = `<source src="${A.film}" type="video/mp4"><source src="${A.film_webm}" type="video/webm">`; host.appendChild(v);
    const step = () => { const im = flip.children; im[n].classList.remove("on"); n = (n + 1) % im.length; im[n].classList.add("on"); };
    const toFlip = () => { if (flip) return; flip = host; v.remove(); host.innerHTML = FRAMES.map((src, i) => `<img src="${src}" alt="" class="${i === 5 ? "on" : ""}" />`).join(""); n = 5; if (want) play(); };
    v.lastElementChild.addEventListener("error", toFlip);
    const play = () => { want = true; if (reduce) return; if (flip) { if (!timer) { step(); timer = setInterval(step, 1500); } return; }
      const p = v.play(); p && p.catch((e) => { if (e && e.name === "NotSupportedError") toFlip(); }); };
    const pause = () => { want = false; clearInterval(timer); timer = 0; if (!flip) v.pause(); };
    return (host._film = { play, pause }); };
  $$("[data-film]").forEach(filmIn);

  /* ---------- Media for the left pane ---------- */
  const M = {
    browser: (k) => `<span class="browser"><span class="bar"><i></i><i></i><i></i></span><img data-src="${k}" alt="" /></span>`,
    phones: (...ks) => ks.map((k, i) => `<span class="phone n${ks.length} p${i + 1}"><span class="rail"><span class="screen"><img data-src="${k}" alt="" /></span></span></span>`).join(""),
    card: (k, href, alt = "") => href ? `<a class="shot" href="${href}" target="_blank" rel="noopener"><img data-src="${k}" alt="${alt}" /><i>↗</i></a>` : `<img class="shot" data-src="${k}" alt="" />`,   // with a link, the picture opens its source
    film: () => `<span class="film" data-film></span>`,
    quote: (q, by) => `<blockquote class="pull"><p>“${q}”</p><cite>${by}</cite></blockquote>`,
    stack: (title, rows) => `<div class="stackd"><em>${title}</em>${rows.map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join("")}</div>`,
  };

  /* ---------- Case studies: one step per picture. k kicker, t headline, p one line, pts points, stats numbers, m media ---------- */
  const cases = [
    { slug: "state-affairs", label: "State Affairs", g: "g-sa", status: "Shipped", steps: [
      { k: "State Affairs", t: "The company's first AI product, from chatbot to analyst agent.", stats: [["$70M", "Series C"]], m: M.browser("sa_360"),
        rows: [["Role", "Senior Product Designer"], ["Timeline", "2026"], ["Platform", "Web and mobile · B2B", "https://pro.stateaffairs.com/ca"], ["Status", "Shipped", "", 1],
               ["Scope", "360° Views and AI Chat: agent architecture, voice and tone, interaction patterns"], ["Stack", ["React", "TypeScript"]],
               ["Used by", ["DoorDash", "Walmart", "eBay", "Mastercard", "McDonald's"]]] },
      { k: "Context", t: "High stakes, dense data, skeptical buyers.", p: "Before: 360° Views was an empty prompt box. Users had to know what to ask.", stats: [["0→1", "the company's first AI product"]], m: M.browser("sa_prev") },
      { k: "The shift", t: "Four jobs, a dozen agents, three layers.", p: "Testers liked the chatbot, then asked “so what?” So I designed the work instead of the conversation.",
        pts: [["Bill Compare", "weigh related bills against each other", "scales"], ["Create a Report", "a brief an executive can read", "file-text"], ["360° View", "the full picture on a topic or state", "binoculars"], ["What's Changed", "what moved since your last visit", "clock-counter-clockwise"]],
        m: M.stack("About a dozen agents, three layers", [["Shape", "it for the reader"], ["Reason", "over the data"], ["Ground", "the answer in data"]]) },
      { k: "How it was built", t: "A deterministic builder became the training set.", p: "A guided flow confirmed every parameter before generating. Users got a clear way to refine. We got labeled intent at scale.", stats: [["6", "personas"], ["4", "priority jobs"]], m: M.browser("sa_review") },
      { k: "Trust", t: "Every claim cites its source.", p: "Policy teams can't use an answer they can't trace. An analyst checks it before it reaches an executive.", m: M.browser("sa_chat") },
      { k: "Control", t: "Proactive, never on autopilot.", pts: [["The agent proposes", "the top five things that moved since your last visit", "sparkle"], ["The analyst verifies", "one click opens the data point behind an update", "seal-check"]], m: M.browser("sa_changed") },
      { k: "Outcome", t: "Validated with the people who'd bet their jobs on it.", p: "Used by policy teams at DoorDash, Walmart, eBay, Mastercard and McDonald's. Pilots with their policy experts led to the first enterprise contracts.", stats: [["First", "enterprise contracts"]], m: M.browser("sa_report") },
      { k: "Funding", t: "State Affairs closed a $70M Series C.", link: ["Read the announcement", "https://www.prnewswire.com/news-releases/state-affairs-raises-70-million-to-help-institutions-navigate-the-policy-and-regulatory-economy-302824501.html"],
        m: M.card("sa_series", "https://www.prnewswire.com/news-releases/state-affairs-raises-70-million-to-help-institutions-navigate-the-policy-and-regulatory-economy-302824501.html", "News headline on prnewswire.com: State Affairs raises $70 million to help institutions navigate the policy and regulatory economy") },
    ] },
    { slug: "custoria", label: "Custoria Vault", g: "g-cu", status: "Live on App Store", steps: [
      { k: "Custoria Vault", t: "An AI vault for valuables, with 3D scanning.", stats: [["~150", "users in 90 days"]], m: M.film(),
        rows: [["Role", "Founding Design Engineer: design, strategy and code"], ["Timeline", "2025 – present"], ["Platform", "iOS · B2C"], ["Status", "Live on the App Store", "https://apps.apple.com/us/app/custoria-vault/id6777615531", 1],
               ["Scope", "Strategy, capture-to-share flow, design system, security model, iOS build"], ["Stack", ["Swift", "SwiftUI", "Xcode", "GitHub CI/CD", "Figma", "Claude", "Codex"]]] },
      { k: "Origin", t: "We killed a product with product-market fit.", p: "Our privacy app couldn't out-distribute the big trust brands, so we pointed the work at galleries, collectors and appraisers.", stats: [["~20,000", "jewelry and art galleries worldwide"]],
        m: M.quote("Once the work leaves my hands, I can't sleep.", "Gallery manager, pilot research") },
      { k: "Problem to solve", t: "Proving ownership without exposing it.", p: "An Item Passport shares only the fields you pick, for as long as you choose, named or anonymous.", pts: [["3D scan", "verified items carry a Custoria Certified seal", "cube"]], m: M.phones("cu_intro", "cu_b") },
      { k: "Building it", t: "Designed and coded it myself.", p: "Photograph something you own, and seconds later it's a valued record in your vault.",
        pts: [["Gemini Flash", "identifies each item and fills in value, brand and ID", "lightning"], ["Receipt scans", "pull price, merchant and warranty", "receipt"]], tag: "Swift · SwiftUI · Xcode · GitHub CI/CD · Figma · Claude · Codex", m: M.phones("cu_add", "cu_passport") },
      { k: "The record", t: "Every record carries its proof.", pts: [["Vault", "collections by category, with smart groups for high-value, recent and vintage items", "vault"], ["Prove", "supporting documents, a Custoria ID and a record hash", "fingerprint"]], m: M.phones("cu_coll", "cu_record") },
      { k: "Design language", t: "A vault that looks like one.", pts: [["Near-black", "surfaces feel like the inside of a safe", "moon"], ["Serif values", "read like an appraisal", "text-aa"], ["Color-coded status", "reads in any language", "traffic-signal"]], m: M.phones("cu_ai", "cu_cur", "cu_an") },
      { k: "Where it stands", t: "Piloted, measured and shipped.", p: "Pilots have run since late 2025. Next: turning gallery pilots into paying customers.", stats: [["2×", "more accurate item records"], ["~90%", "less loss-and-risk exposure"]], m: M.card("cu_event") },
    ] },
    { slug: "augmedix", label: "Augmedix", g: "g-ax", status: "Acquired", steps: [
      { k: "Augmedix", t: "AI clinical documentation, from one product to four.", stats: [["$139M", "acquisition by Commure"]], m: M.phones("ax_tracker", "ax_b", "ax_a"),
        rows: [["Role", "Product Designer, AI & Growth"], ["Timeline", "2023 – 2024"], ["Platform", "Web and iPhone · B2B"], ["Status", "Acquired by Commure", "https://www.commure.com/", 1],
               ["Scope", "Web and mobile products, design system, agentic AI integration"], ["Outcome", "+65% engagement in a year"],
               ["Stack", ["Figma", "Storybook", "shadcn/ui", "Vellum", "Google Med-PaLM"]]] },
      { k: "Research", t: "What clinicians asked for.", p: "So the phone became the place to capture a visit, and the desktop the place to finish the note.", stats: [["~40%", "wanted a person checking the AI"], ["30%", "wanted to finish notes on desktop"]], m: M.card("ax_platform") },
      { k: "The decision", t: "Modular over one-size-fits-all.", p: "Retention on the AI-only product stalled around 43%. I pushed for templates, preferences and self-serve settings, and every later product was built on them.", stats: [["4 months", "to add a new agentic model to the core flow"]], m: M.card("ax_lcm") },
      { k: "The core flow", t: "Review and repair.", p: "Clinicians sign every note, and each edit trains the model.", pts: [["Surface", "insights to accept or correct", "lightbulb"], ["Rate", "a note in one tap", "thumbs-up"], ["Repair", "say what was wrong, which labels the data", "wrench"]], m: M.phones("ax_care", "ax_rate", "ax_fb") },
      { k: "The pilot", t: "The first ambient documentation product for emergency medicine.", p: "Piloted with HCA Healthcare. Recording had to survive interruptions, and a note had to be reviewable in seconds.", m: M.card("ax_hca") },
      { k: "Outcome", t: "+65% engagement, then an acquisition.", p: "From pilot to 3,000+ clinicians across HCA, Sutter Health and UCSF in twelve months. Commure bought Augmedix for $139M in late 2024.", stats: [["+65%", "engagement in a year"], ["1→4", "products, web and mobile"]], m: M.card("ax_acq") },
    ] },
    { slug: "rocket", label: "Rocket", g: "g-rk", status: "Shipped", steps: [
      { k: "Rocket", t: "Liv, Rocket's conversational AI for homeowners.", stats: [["−75%", "client onboarding time"]], m: M.phones("rk_a", "rk_b"),
        rows: [["Role", "Conversational AI Experience Designer, founding designer on Liv"], ["Timeline", "2022 – 2023"], ["Platform", "Web and mobile · B2B", "https://www.rocketmortgage.com/"], ["Status", "Shipped", "", 1],
               ["Scope", "End-to-end conversation journey, visual voice, conversation design system"], ["Outcome", "+22% routing to lending bankers, 94% routing accuracy"],
               ["Stack", ["Figma", "Voiceflow", "IBM Watson", "Mixpanel"]]] },
      { k: "Meeting them where they are", t: "Two ways in: a form or a conversation.", p: "The same questions, the same credit estimate, the same next step. Switching between form and chat never loses progress.", stats: [["~38%", "of customers were dropping off in onboarding"]], m: M.card("rk_parity") },
      { k: "The hard problem", t: "A chatbot can't bluff its way through a mortgage.", p: "The main design question was when Liv should stop talking: when to gather context, and when to hand off to a person.", m: M.browser("rk_disaster") },
      { k: "The system", t: "Four reusable conversation patterns.", pts: [["Pitstop", "pace the questions", "flag-checkered"], ["Queueing", "hold context while a person becomes available", "hourglass"], ["Interstitial", "show progress between steps", "steps"], ["Agent Intro", "hand off to a banker with nothing lost", "handshake"]], m: M.card("rk_patterns") },
      { k: "The unhappy path", t: "When confidence is low, hand off instead of guessing.", p: "Liv summarizes what it knows and queues a person, with the full conversation attached so the homeowner never starts over.", stats: [["94%", "of loan bankers said Liv routed the right client"]], m: M.card("rk_system") },
      { k: "Outcome", t: "Trusted by users and by the bankers behind them.", p: "What didn't work: conversion lagged engagement. Next time I'd design the bankers' onboarding as carefully as the customers'.", stats: [["+22%", "routing to lending bankers"], ["+40%", "engagement"]], m: M.card("rk_routing") },
      { k: "What Liv learns", t: "A dashboard personalized by the conversation.", p: "Loan type, timeline and goals put the right next step and services first.", m: M.card("rk_personal") },
    ] },
  ];
  const more = [
    { t: "Terrarium", d: "Build closed terrariums and watch them live, in 3D.", k: "Live ↗", img: "tr", href: "https://terrarium-sim.vercel.app" },
    { t: "Agent Pit Stop", d: "Open-source design system for the moments an agent hands control back.", k: "Open source ↗", img: "ps", c: "ps", href: "https://agent-pitstop.vercel.app" },
    { t: "Corral", d: "One corral on your Mac desktop for all your AI agents.", k: "In progress ↗", img: "co", href: "https://github.com/acaspx/Corral-howdy" },
  ];
  const roles = [
    ["Custoria Labs", "2025 –", "lg_custoria"], ["State Affairs", "2026", "lg_state-affairs"], ["Augmedix", "2023 – 24", "lg_augmedix"],
    ["Rocket", "2022 – 23", "lg_rocket"], ["Anti-Defamation League", "2021 – 22", "lg_adl"], ["Intuit", "2020", "lg_intuit"], ["Electronic Arts", "2019", "lg_ea"],
  ];
  /* Glyphs for the points inside a case step and the areas of the AI practice, one each. Filled marks from Phosphor Icons (MIT), on a 256 grid. */
  const GLYPH = {
    "binoculars": "M237.22,151.9l0-.1a1.42,1.42,0,0,0-.07-.22,48.46,48.46,0,0,0-2.31-5.3L193.27,51.8a8,8,0,0,0-1.67-2.44,32,32,0,0,0-45.26,0A8,8,0,0,0,144,55V80H112V55a8,8,0,0,0-2.34-5.66,32,32,0,0,0-45.26,0,8,8,0,0,0-1.67,2.44L21.2,146.28a48.46,48.46,0,0,0-2.31,5.3,1.72,1.72,0,0,0-.07.21s0,.08,0,.11a48,48,0,0,0,90.32,32.51,47.49,47.49,0,0,0,2.9-16.59V96h32v71.83a47.49,47.49,0,0,0,2.9,16.59,48,48,0,0,0,90.32-32.51Zm-143.15,27a32,32,0,0,1-60.2-21.71l1.81-4.13A32,32,0,0,1,96,167.88V168h0A32,32,0,0,1,94.07,178.94ZM203,198.07A32,32,0,0,1,160,168h0v-.11a32,32,0,0,1,60.32-14.78l1.81,4.13A32,32,0,0,1,203,198.07Z",
    "book-open": "M240,56V200a8,8,0,0,1-8,8H160a24,24,0,0,0-24,23.94,7.9,7.9,0,0,1-5.12,7.55A8,8,0,0,1,120,232a24,24,0,0,0-24-24H24a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H88a32,32,0,0,1,32,32v87.73a8.17,8.17,0,0,0,7.47,8.25,8,8,0,0,0,8.53-8V80a32,32,0,0,1,32-32h64A8,8,0,0,1,240,56Z",
    "clock-counter-clockwise": "M224,128A96,96,0,0,1,62.11,197.82a8,8,0,1,1,11-11.64A80,80,0,1,0,71.43,71.43C67.9,75,64.58,78.51,61.35,82L77.66,98.34A8,8,0,0,1,72,112H32a8,8,0,0,1-8-8V64a8,8,0,0,1,13.66-5.66L50,70.7c3.22-3.49,6.54-7,10.06-10.55A96,96,0,0,1,224,128ZM128,72a8,8,0,0,0-8,8v48a8,8,0,0,0,3.88,6.86l40,24a8,8,0,1,0,8.24-13.72L136,123.47V80A8,8,0,0,0,128,72Z",
    "code": "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM92.8,145.6a8,8,0,1,1-9.6,12.8l-32-24a8,8,0,0,1,0-12.8l32-24a8,8,0,0,1,9.6,12.8L69.33,128Zm58.89-71.4-32,112a8,8,0,1,1-15.38-4.4l32-112a8,8,0,0,1,15.38,4.4Zm53.11,60.2-32,24a8,8,0,0,1-9.6-12.8L186.67,128,163.2,110.4a8,8,0,1,1,9.6-12.8l32,24a8,8,0,0,1,0,12.8Z",
    "cube": "M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,120,47.65,76,128,32l80.35,44Zm8,99.64V133.83l80-43.78v85.76Z",
    "file-text": "M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,176H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm-8-56V44l44,44Z",
    "fingerprint": "M126.42,24C70.73,24.85,25.21,70.09,24,125.81a103.53,103.53,0,0,0,13.52,53.54,4,4,0,0,0,7.1-.3,119.35,119.35,0,0,0,11.37-51A71.77,71.77,0,0,1,83,71.83a8,8,0,1,1,9.86,12.61A55.82,55.82,0,0,0,72,128.07a135.28,135.28,0,0,1-18.45,68.35,4,4,0,0,0,.61,4.85c2,2,4.09,4,6.25,5.82a4,4,0,0,0,6-1A151.18,151.18,0,0,0,85,158.49a8,8,0,1,1,15.68,3.19,167.33,167.33,0,0,1-21.07,53.64,4,4,0,0,0,1.6,5.63c2.47,1.25,5,2.41,7.57,3.47a4,4,0,0,0,5-1.61A183,183,0,0,0,120,128.28a8.16,8.16,0,0,1,7.44-8.21,8,8,0,0,1,8.56,8,198.94,198.94,0,0,1-25.21,97.16,4,4,0,0,0,2.95,5.92q4.55.63,9.21.86a4,4,0,0,0,3.67-2.1A214.88,214.88,0,0,0,152,128.8c.05-13.25-10.3-24.49-23.54-24.74A24,24,0,0,0,104,128a8.1,8.1,0,0,1-7.29,8,8,8,0,0,1-8.71-8,40,40,0,0,1,40.42-40c22,.23,39.68,19.17,39.57,41.16a231.37,231.37,0,0,1-20.52,94.57,4,4,0,0,0,4.62,5.51,103.49,103.49,0,0,0,10.26-3,4,4,0,0,0,2.35-2.22,243.76,243.76,0,0,0,11.48-34,8,8,0,1,1,15.5,4q-1.12,4.37-2.4,8.7a4,4,0,0,0,6.46,4.17A104,104,0,0,0,126.42,24ZM198,161.08a8,8,0,0,1-7.92,7,8.39,8.39,0,0,1-1-.06,8,8,0,0,1-6.95-8.93,252.57,252.57,0,0,0,1.92-31,56.08,56.08,0,0,0-56-56,56.78,56.78,0,0,0-7,.43,8,8,0,0,1-2-15.89,72.1,72.1,0,0,1,81,71.49A266.93,266.93,0,0,1,198,161.08Z",
    "flag-checkered": "M227.32,48.75A8,8,0,0,0,218.76,50c-28,24.22-51.72,12.48-79.21-1.13C111.07,34.76,78.78,18.79,42.76,50h0A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,227.32,48.75ZM56,160.44V109.88c16.85-11.28,32.64-11.59,48-7.34v51.74C88.87,150.47,72.87,150.71,56,160.44ZM104,50.87c9.25,2.83,18.61,7.45,28.45,12.32,11.26,5.57,23.11,11.43,35.55,14.56v51.74c15.35,4.25,31.14,3.94,48-7.35v50.11c-16.87,13.32-32.27,13.72-48,8.91V129.49c-21.62-6-42.38-21-64-26.95Z",
    "git-branch": "M232,64a32,32,0,1,0-40,31v17a8,8,0,0,1-8,8H96a23.84,23.84,0,0,0-8,1.38V95a32,32,0,1,0-16,0v66a32,32,0,1,0,16,0V144a8,8,0,0,1,8-8h88a24,24,0,0,0,24-24V95A32.06,32.06,0,0,0,232,64ZM64,64A16,16,0,1,1,80,80,16,16,0,0,1,64,64ZM96,192a16,16,0,1,1-16-16A16,16,0,0,1,96,192Z",
    "handshake": "M254.3,107.91,228.78,56.85a16,16,0,0,0-21.47-7.15L182.44,62.13,130.05,48.27a8.14,8.14,0,0,0-4.1,0L73.56,62.13,48.69,49.7a16,16,0,0,0-21.47,7.15L1.7,107.9a16,16,0,0,0,7.15,21.47l27,13.51,55.49,39.63a8.06,8.06,0,0,0,2.71,1.25l64,16a8,8,0,0,0,7.6-2.1l40-40,15.08-15.08,26.42-13.21a16,16,0,0,0,7.15-21.46Zm-54.89,33.37L165,113.72a8,8,0,0,0-10.68.61C136.51,132.27,116.66,130,104,122L147.24,80h31.81l27.21,54.41Zm-41.87,41.86L99.42,168.61l-49.2-35.14,28-56L128,64.28l9.8,2.59-45,43.68-.08.09a16,16,0,0,0,2.72,24.81c20.56,13.13,45.37,11,64.91-5L188,152.66Zm-25.72,34.8a8,8,0,0,1-7.75,6.06,8.13,8.13,0,0,1-1.95-.24L80.41,213.33a7.89,7.89,0,0,1-2.71-1.25L51.35,193.26a8,8,0,0,1,9.3-13l25.11,17.94L126,208.24A8,8,0,0,1,131.82,217.94Z",
    "hourglass": "M200,75.64V40a16,16,0,0,0-16-16H72A16,16,0,0,0,56,40V76a16.08,16.08,0,0,0,6.41,12.8L114.67,128,62.4,167.2A16.07,16.07,0,0,0,56,180v36a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V180.36a16,16,0,0,0-6.36-12.77L141.26,128l52.38-39.59A16.05,16.05,0,0,0,200,75.64Z",
    "lightbulb": "M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-32.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z",
    "lightning": "M213.85,125.46l-112,120a8,8,0,0,1-13.69-7l14.66-73.33L45.19,143.49a8,8,0,0,1-3-13l112-120a8,8,0,0,1,13.69,7L153.18,90.9l57.63,21.61a8,8,0,0,1,3,12.95Z",
    "list-checks": "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM117.66,149.66l-32,32a8,8,0,0,1-11.32,0l-16-16a8,8,0,0,1,11.32-11.32L80,164.69l26.34-26.35a8,8,0,0,1,11.32,11.32Zm0-64-32,32a8,8,0,0,1-11.32,0l-16-16A8,8,0,0,1,69.66,90.34L80,100.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM192,168H144a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm0-64H144a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Z",
    "moon": "M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z",
    "receipt": "M216,40H40A16,16,0,0,0,24,56V208a8,8,0,0,0,11.58,7.15L64,200.94l28.42,14.21a8,8,0,0,0,7.16,0L128,200.94l28.42,14.21a8,8,0,0,0,7.16,0L192,200.94l28.42,14.21A8,8,0,0,0,232,208V56A16,16,0,0,0,216,40ZM176,144H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Zm0-32H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Z",
    "robot": "M200,48H136V16a8,8,0,0,0-16,0V48H56A32,32,0,0,0,24,80V192a32,32,0,0,0,32,32H200a32,32,0,0,0,32-32V80A32,32,0,0,0,200,48ZM172,96a12,12,0,1,1-12,12A12,12,0,0,1,172,96ZM96,184H80a16,16,0,0,1,0-32H96ZM84,120a12,12,0,1,1,12-12A12,12,0,0,1,84,120Zm60,64H112V152h32Zm32,0H160V152h16a16,16,0,0,1,0,32Z",
    "scales": "M239.43,133l-32-80A8,8,0,0,0,200,48a8.27,8.27,0,0,0-1.73.21L136,62V40a8,8,0,0,0-16,0V65.58L54.27,80.21A8,8,0,0,0,48.57,85l-32,80a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32a7.92,7.92,0,0,0-.57-3L66.92,93.77,120,82V208H104a8,8,0,0,0,0,16h48a8,8,0,0,0,0-16H136V78.42L187,67.1,160.57,133a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32A7.92,7.92,0,0,0,239.43,133Zm-160,35H32.62L56,109.54Zm97.24-32L200,77.54,223.38,136Z",
    "seal-check": "M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-52.2,6.84-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z",
    "sparkle": "M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z",
    "steps": "M240,56V200a8,8,0,0,1-8,8H8a8,8,0,0,1,0-16H56V152a8,8,0,0,1,8-8h48V104a8,8,0,0,1,8-8h48V56a8,8,0,0,1,8-8h56A8,8,0,0,1,240,56Z",
    "text-aa": "M200,156c0,6.5-7.33,12-16,12s-16-5.5-16-12,7.33-12,16-12S200,149.5,200,156ZM232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM143.37,172.88l-44-104a8,8,0,0,0-14.74,0l-44,104a8,8,0,0,0,14.74,6.24L66.84,152h50.32l11.47,27.12a8,8,0,0,0,14.74-6.24ZM216,124c0-15.44-14.36-28-32-28a34.86,34.86,0,0,0-20.78,6.68,8,8,0,0,0,9.56,12.83A18.84,18.84,0,0,1,184,112c8.56,0,15.8,5.36,16,11.76v8A35.24,35.24,0,0,0,184,128c-17.64,0-32,12.56-32,28s14.36,28,32,28a35.13,35.13,0,0,0,16.93-4.26A8,8,0,0,0,216,176ZM73.61,136h36.78L92,92.53Z",
    "thumbs-up": "M234,80.12A24,24,0,0,0,216,72H160V56a40,40,0,0,0-40-40,8,8,0,0,0-7.16,4.42L75.06,96H32a16,16,0,0,0-16,16v88a16,16,0,0,0,16,16H204a24,24,0,0,0,23.82-21l12-96A24,24,0,0,0,234,80.12ZM32,112H72v88H32Z",
    "traffic-signal": "M216,144H200V80h16a8,8,0,0,0,0-16H200V40a16,16,0,0,0-16-16H72A16,16,0,0,0,56,40V64H40a8,8,0,0,0,0,16H56v64H40a8,8,0,0,0,0,16H56v56a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V160h16a8,8,0,0,0,0-16Zm-88-28a28,28,0,1,1,28-28A28,28,0,0,1,128,116Zm0,24a28,28,0,1,1-28,28A28,28,0,0,1,128,140Z",
    "vault": "M216,40H40A16,16,0,0,0,24,56V192a16,16,0,0,0,16,16H56v16a8,8,0,0,0,16,0V208H184v16a8,8,0,0,0,16,0V208h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm-8,96H179.09a36,36,0,1,1,0-16H208a8,8,0,0,1,0,16Zm-44-8a20,20,0,1,1-20-20A20,20,0,0,1,164,128Z",
    "wrench": "M232,96a72,72,0,0,1-100.94,66L79,222.22c-.12.14-.26.29-.39.42a32,32,0,0,1-45.26-45.26c.14-.13.28-.27.43-.39L94,124.94a72.07,72.07,0,0,1,83.54-98.78,8,8,0,0,1,3.93,13.19L144,80l5.66,26.35L176,112l40.65-37.52a8,8,0,0,1,13.19,3.93A72.6,72.6,0,0,1,232,96Z",
  };
  const glyph = (name) => (GLYPH[name] ? `<svg class="gly" viewBox="0 0 256 256" aria-hidden="true"><path d="${GLYPH[name]}"/></svg>` : "");
  const chip = (name) => `<li>${MARK[name] ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${MARK[name].path}"/></svg>` : ""}${name}</li>`;
  const meta = (rows) => `<dl class="meta">${rows.map(([a, b, href, dot], r) => `<dt style="--r:${r}">${a}</dt><dd style="--r:${r}">${dot ? `<i class="dot"></i>` : ""}${
      Array.isArray(b) ? `<ul class="chips">${b.map(chip).join("")}</ul>` : href ? `<a href="${href}" target="_blank" rel="noopener">${b} <span>↗</span></a>` : b}</dd>`).join("")}</dl>`;
  /* My AI practice: the write-up under What's more. It reads as a general practice, and every "In practice" line
     names where that practice is already at work. Keep both halves true. */
  const PROCESS = {
    title: "Designing with AI. Building with agents. Proving it works.",
    lead: "AI is what I design and how I build. Agents widen what I can make. Judgement decides what ships.",
    areas: [
      { k: "Product design", g: "handshake", t: "I design the moments AI hands work back to a person.", out: "State Affairs, Rocket, Augmedix." },
      { k: "Prototyping", g: "code", t: "I prototype in the stack the product ships in.", out: "React at State Affairs, SwiftUI at Custoria." },
      { k: "Agent-assisted engineering", g: "robot", t: "I design the system by hand and build with agents.", out: "Custoria Vault, this site." },
      { k: "Systems for agents", g: "book-open", t: "I build design systems agents can read.", out: "Agent Pit Stop." },
      { k: "Evals", g: "list-checks", t: "I score fresh agents, fix the system and rerun.", stats: [["0 → 10", "of 10 correct screens"], ["61 → 84", "of 84 checks passing"]] },
      { k: "Working agreements", g: "git-branch", t: "Rules live in the repo. Checks run before shipping.", out: "CLAUDE.md, type check, build, real browser." },
    ],
    flow: ["Design", "Rules", "Build", "Review", "Test", "Eval"],
  };
  const processView = () => `<section class="proc" id="proc" hidden><div class="plead"><span class="k">AI practice</span><h2>${PROCESS.title}</h2><p>${PROCESS.lead}</p></div>
      <ol class="psteps">${PROCESS.areas.map((a, i) => `<li>${glyph(a.g)}<span class="k">${String(i + 1).padStart(2, "0")} · ${a.k}</span><h3>${a.t}</h3>${
        a.stats ? `<div class="stats two">${a.stats.map(([b, c]) => `<div class="stat"><b>${b}</b><span class="k">${c}</span></div>`).join("")}</div>` : ""}${
        a.out ? `<p class="out"><span class="k">In practice</span>${a.out}</p>` : ""}</li>`).join("")}</ol>
      <div class="phow"><span class="k">How I work</span><p class="pflow mono">${PROCESS.flow.join("<i>→</i>")}</p></div></section>`;
  const seg = (c, s, i) => `<section class="seg${i ? "" : " on"}">
      <span class="k">${i ? String(i + 1).padStart(2, "0") + " · " : ""}${s.k}</span>
      <h2>${s.t}</h2>${s.p ? `<p>${s.p}</p>` : ""}
      ${s.pts ? `<ul class="pts icons">${s.pts.map(([a, b, g]) => `<li>${glyph(g)}<b>${a}</b><span>${b}</span></li>`).join("")}</ul>` : ""}
      ${s.stats ? `<div class="stats${s.stats.length > 1 ? " two" : ""}">${s.stats.map(([a, b]) => `<div class="stat"><b data-count>${a}</b><span class="k">${b}</span></div>`).join("")}</div>` : ""}
      ${s.rows ? meta(s.rows) : ""}${s.link ? `<a class="seglink" href="${s.link[1]}" target="_blank" rel="noopener">${s.link[0]} <span>↗</span></a>` : ""}${s.tag ? `<span class="k tagline">${s.tag}</span>` : ""}</section>`;
  const views = {
    case: (i) => { const c = cases[i]; return `<div class="story ${c.g}"><div class="pane grad grain" id="pane">${c.steps.map((s, j) => `<div class="layer${j ? "" : " on"}">${s.m}</div>`).join("")}</div>
        <div class="col">${c.steps.map((s, j) => seg(c, s, j)).join("")}</div></div>`; },
    more: () => `<div class="morev"><div class="mtop st"><span class="k">What's more</span><h2>Built on my own time, shipped in public.</h2>
        <div class="cards">${more.map((p) => `<a class="pcard" href="${p.href}" target="_blank" rel="noopener"><img class="${p.c || ""}" data-src="${p.img}" alt="" /><div><h3>${p.t}</h3><p>${p.d}</p><span class="k">${p.k}</span></div></a>`).join("")}</div>
        <button class="procbtn mono" id="procbtn" aria-expanded="false" aria-controls="proc"><span>My AI process</span><b>↓</b></button></div>${processView()}</div>`,
    exp: () => `<div class="pad st"><span class="k">Experience</span><h2>Seven years across healthcare, fintech and govtech.</h2>
        <ul class="roles">${roles.map((r) => `<li><img data-src="${r[2]}" alt="" /><span>${r[0]}</span><span class="k">${r[1]}</span></li>`).join("")}</ul></div>`,
    about: () => `<div class="pad st"><img class="avatar" data-src="av" alt="Anton Castro" /><span class="k" style="margin-top:20px"><i class="dot"></i>Founding Design Engineer at Custoria Labs · San Francisco</span>
        <h2 style="font-size:32px;max-width:19ch">Designing products for high-stakes work, where the real challenge is building <em>trust</em>.</h2>
        <p>Four 0→1s across healthcare, fintech, and govtech. Navy engineer turned design engineer.</p>
        <div class="linkrow mono"><a class="cta" href="/resume.pdf" target="_blank" rel="noopener">Résumé ↗</a><a class="ghost" href="https://www.linkedin.com/in/antoncastroe/" target="_blank" rel="noopener">LinkedIn ↗</a><a class="ghost" href="https://github.com/acaspx" target="_blank" rel="noopener">GitHub ↗</a></div></div>`,
  };
  const sizes = { case: [1000, 620], more: [940, 530], process: [940, 900], exp: [520, 516], about: [580, 480] };

  /* ---------- Sheet ---------- */
  const sheet = $("#sheet"), inner = $("#inner"), scrim = $("#scrim"), hud = $("#hud");
  let origin = null, lastFocus = null, idx = 0, step = 0, pushed = false;
  const place = (r, rad) => Object.assign(sheet.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", borderRadius: rad });
  const target = (kind) => { const [w, h] = sizes[kind], m = innerWidth < 861 ? 8 : 24, W = Math.min(w, innerWidth - m * 2), H = innerWidth < 861 ? innerHeight - m * 2 : Math.min(h, innerHeight - m * 2);
    return { left: (innerWidth - W) / 2, top: (innerHeight - H) / 2, width: W, height: H }; };
  const shape = () => target(sheet.dataset.kind === "more" && sheet.classList.contains("proc-open") ? "process" : sheet.dataset.kind);
  const fill = (kind, i) => { sheet.classList.remove("proc-open"); inner.innerHTML = views[kind](i); hydrate(inner); $$("[data-film]", inner).forEach(filmIn); idx = i; step = 0; inner.scrollTop = 0; sheet.dataset.kind = kind;
    const isCase = kind === "case"; inner.classList.toggle("snap", isCase); sheet.style.setProperty("--sh", target(kind).height + "px"); hud.classList.remove("moved");
    hud.innerHTML = !isCase ? "" : `<div class="ticks">${cases[i].steps.map((s, j) => `<button data-step="${j}" class="${j ? "" : "on"}" aria-label="Step ${j + 1}: ${s.k}"><i></i></button>`).join("")}</div>
      <span class="k cue">Scroll <b>↓</b></span><span class="sp"></span><span class="count mono">${i + 1} / ${cases.length}</span><button class="arrow" data-go="${(i + 1) % cases.length}" aria-label="Next case study"><span>→</span></button>`;
    if (isCase) setTimeout(() => activate(0), 260); };

  /* The story: the step nearest the top of the card is the one in focus */
  const POS = [[22, 14], [72, 22], [30, 72], [80, 66], [52, 30], [16, 58], [66, 86]];
  const countUp = (root) => { if (reduce || !root) return; $$("[data-count]", root).forEach((el) => {
      const full = el.dataset.v || (el.dataset.v = el.textContent), m = full.match(/^(\D*)(\d[\d,]*)(.*)$/); if (!m) return;
      const to = +m[2].replace(/,/g, ""), t0 = performance.now(); cancelAnimationFrame(el._a);
      const f = (t) => { const k = Math.min(1, (t - t0) / 900), n = Math.round(to * (1 - Math.pow(1 - k, 4)));
        el.textContent = m[1] + (m[2].includes(",") ? n.toLocaleString("en-US") : n) + m[3]; if (k < 1) el._a = requestAnimationFrame(f); };
      el._a = requestAnimationFrame(f); }); };
  const activate = (j) => { const segs = $$(".seg", inner); if (!segs.length) return; step = j;
    segs.forEach((s, i) => s.classList.toggle("on", i === j));
    $$(".layer", inner).forEach((l, i) => { l.classList.toggle("on", i === j); l.classList.toggle("past", i < j); const f = $("[data-film]", l); if (f) i === j ? f._film.play() : f._film.pause(); });
    $$("[data-step]", hud).forEach((b, i) => b.classList.toggle("on", i === j));
    const pos = POS[j % POS.length], pane = $("#pane"); pane.style.setProperty("--px", pos[0] + "%"); pane.style.setProperty("--py", pos[1] + "%");
    if (j) hud.classList.add("moved"); countUp(segs[j]); };
  inner.addEventListener("scroll", () => { if (sheet.dataset.kind !== "case") return; const segs = $$(".seg", inner); if (!segs.length) return;
    const y = inner.scrollTop + segs[0].offsetTop; let best = 0, bd = Infinity; segs.forEach((s, i) => { const d = Math.abs(s.offsetTop - y); if (d < bd) { bd = d; best = i; } });
    if (best !== step) activate(best); }, { passive: true });
  const toStep = (j) => { const segs = $$(".seg", inner); if (!segs.length) return; j = Math.max(0, Math.min(segs.length - 1, j));
    inner.scrollTo({ top: segs[j].offsetTop - segs[0].offsetTop, behavior: reduce ? "auto" : "smooth" }); };

  const open = (cell, quiet) => {
    origin = cell; lastFocus = document.activeElement; const kind = cell.dataset.open, m = $(".m", cell);
    fill(kind, +cell.dataset.i || 0); $("#hint").classList.add("gone");
    sheet.classList.remove("closing"); sheet.style.transition = "none"; sheet.style.display = "block"; inner.scrollTop = 0; place(m.getBoundingClientRect(), "22px");
    sheet.offsetWidth; sheet.style.transition = ""; cell.style.visibility = "hidden";
    place(target(kind), "26px"); sheet.classList.add("on"); scrim.classList.add("on"); $("#close").focus({ preventScroll: true });
    if (kind === "case" && !quiet) { history.pushState(null, "", "/work/" + cases[idx].slug); pushed = true; }
  };
  const close = (quiet) => {
    if (!origin) return; const cell = origin; origin = null;
    if (sheet.dataset.kind === "case" && quiet !== true) { if (pushed) history.back(); else history.replaceState(null, "", "/"); } pushed = false;
    sheet.classList.remove("on"); sheet.classList.add("closing"); scrim.classList.remove("on");
    place(cell.getBoundingClientRect(), "22px");
    setTimeout(() => { sheet.style.display = "none"; inner.innerHTML = ""; hud.innerHTML = ""; cell.style.visibility = ""; lastFocus && lastFocus.focus({ preventScroll: true }); }, reduce ? 0 : 360);
  };
  const go = (i, quiet) => { i = (i + cases.length) % cases.length; inner.classList.add("swap"); if (!quiet) history.replaceState(null, "", "/work/" + cases[i].slug);
    setTimeout(() => { sheet.classList.remove("on"); fill("case", i); origin.style.visibility = ""; origin = $(`.work[data-i="${i}"]`); origin.style.visibility = "hidden";
      sheet.offsetWidth; sheet.classList.add("on"); inner.classList.remove("swap"); }, reduce ? 0 : 150); };
  $$("[data-open]").forEach((cell) => { const m = $(".m", cell);
    m.addEventListener("click", (e) => { if (e.target.closest(".arrow")) return; open(cell); });
    m.addEventListener("keydown", (e) => { if (m.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ") && e.target === m) { e.preventDefault(); open(cell); } }); });
  $("#close").addEventListener("click", () => close()); scrim.addEventListener("click", () => close());
  hud.addEventListener("click", (e) => { const g = e.target.closest("[data-go]"), s = e.target.closest("[data-step]"); if (g) go(+g.dataset.go); else if (s) toStep(+s.dataset.step); });
  addEventListener("keydown", (e) => { if (!origin) return; if (e.key === "Escape") return close(); if (sheet.dataset.kind !== "case") return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") go(idx + (e.key === "ArrowRight" ? 1 : -1));
    if (["ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); toStep(step + 1); }
    if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); toStep(step - 1); } });
  addEventListener("resize", () => { if (!origin) return; sheet.style.setProperty("--sh", shape().height + "px"); place(shape(), "26px"); });
  /* What's more → My AI process: the card grows taller, the projects shrink into a strip that stays put, and the write-up scrolls beneath */
  const toggleProcess = (on) => { const proc = $("#proc", inner), btn = $("#procbtn", inner); if (!proc) return;
    if (on) proc.hidden = false; sheet.offsetWidth; sheet.classList.toggle("proc-open", on); btn.setAttribute("aria-expanded", on); $("span", btn).textContent = on ? "Hide my AI process" : "My AI process";
    place(shape(), "26px"); inner.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); if (!on) setTimeout(() => { if (!sheet.classList.contains("proc-open")) proc.hidden = true; }, reduce ? 0 : 450); };
  inner.addEventListener("click", (e) => { if (e.target.closest("#procbtn")) toggleProcess(!sheet.classList.contains("proc-open")); });

  /* ---------- Menu: a list of every card. Sheets open from their tile; hover-only cards are held open; links and copy just run ---------- */
  const MENU = [["About", ".name"], ["State Affairs", ".work[data-i='0']"], ["Custoria", ".work[data-i='1']"], ["Augmedix", ".work[data-i='2']"], ["Rocket", ".work[data-i='3']"],
    ["What's more", ".pager"], ["AI process", ".pager", "process"], ["Experience", ".exp"], ["GitHub", ".tag", "peek"], ["San Francisco", ".clock", "peek"], ["Résumé", ".resume", "link"], ["Email", ".email", "link"]];
  const mbtn = $("#mbtn"), menu = $("#menu"), isMenu = () => document.body.classList.contains("menu-open");
  menu.innerHTML = `<ol>${MENU.map(([l], i) => `<li><button data-m="${i}" style="--i:${i}" tabindex="-1"><small>${String(i + 1).padStart(2, "0")}</small><span>${l}</span></button></li>`).join("")}</ol>`;
  const unlight = () => $$(".cell.hl").forEach((c) => c.classList.remove("hl")), unpeek = (keep) => $$(".cell.peeked").forEach((c) => c !== keep && c.classList.remove("peeked"));
  const setMenu = (on) => { document.body.classList.toggle("menu-open", on); mbtn.setAttribute("aria-expanded", on); $$("button", menu).forEach((b) => (b.tabIndex = on ? 0 : -1));
    unlight(); if (on) { unpeek(); $("#hint").classList.add("gone"); } };
  mbtn.addEventListener("click", () => setMenu(!isMenu()));
  const light = (e) => { const b = e.target.closest("[data-m]"); unlight(); if (b) $(MENU[b.dataset.m][1]).classList.add("hl"); };
  menu.addEventListener("pointerover", light); menu.addEventListener("focusin", light); menu.addEventListener("pointerleave", unlight);
  menu.addEventListener("click", (e) => { const b = e.target.closest("[data-m]"); if (!b) return; const [, sel, kind] = MENU[b.dataset.m], cell = $(sel); setMenu(false);
    if (kind === "link" || (kind === "peek" && cell.matches(".tag") && !cell.classList.contains("grow"))) return $(".m", cell).click();                        // opens in a new tab, straight from the click
    setTimeout(() => { if (kind === "peek") fine ? cell.classList.add("peeked") : cell.scrollIntoView({ block: "center", behavior: "smooth" }); else { open(cell); if (kind === "process") setTimeout(() => toggleProcess(true), reduce ? 0 : 700); } }, reduce ? 0 : 240); });
  document.addEventListener("click", (e) => { if (isMenu() && !e.target.closest("#menu, #mbtn")) setMenu(false); unpeek(e.target.closest(".cell")); });
  $("#grid").addEventListener("pointerover", (e) => { const c = e.target.closest(".cell"); if (c) unpeek(c); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !origin) { if (isMenu()) { setMenu(false); mbtn.focus(); } unpeek(); } });

  /* ---------- Address bar: /work/<slug> is that case, open. Back and forward follow along ---------- */
  const sync = () => { const m = location.pathname.match(/^\/work\/([\w-]+)/), i = m ? cases.findIndex((c) => c.slug === m[1]) : -1;
    if (i < 0) { if (origin && sheet.dataset.kind === "case") close(true); return; }
    if (!origin) open($(`.work[data-i="${i}"]`), true); else if (sheet.dataset.kind === "case" && idx !== i) go(i, true); };
  addEventListener("popstate", sync);
  if (/^\/work\//.test(location.pathname)) setTimeout(sync, reduce ? 0 : 700);                // let the tiles land first

  /* ---------- Pointer: light on plain tiles, drifting gradients on work tiles ---------- */
  $$(".lit").forEach((m) => m.addEventListener("pointermove", (e) => { const r = m.getBoundingClientRect(); m.style.setProperty("--lx", e.clientX - r.left + "px"); m.style.setProperty("--ly", e.clientY - r.top + "px"); }));
  const washes = $$(".work").map((cell, i) => { const s = { el: $(".wash", cell), m: $(".m", cell), x: 22, y: 14, tx: null, ty: null, ph: i * 1.7 };
    cell.addEventListener("pointermove", (e) => { const r = s.m.getBoundingClientRect(); s.tx = ((e.clientX - r.left) / r.width) * 100; s.ty = ((e.clientY - r.top) / r.height) * 100; });
    cell.addEventListener("pointerleave", () => { s.tx = s.ty = null; }); return s; });
  const drift = (now) => { if (!origin && !document.hidden) { const t = now / 1000;
      for (const s of washes) { const ax = s.tx ?? 30 + 22 * Math.sin(t * .35 + s.ph), ay = s.ty ?? 24 + 18 * Math.cos(t * .28 + s.ph);
        s.x += (ax - s.x) * .06; s.y += (ay - s.y) * .06; s.el.style.setProperty("--px", s.x.toFixed(2) + "%"); s.el.style.setProperty("--py", s.y.toFixed(2) + "%"); } }
    requestAnimationFrame(drift); };
  if (!reduce) requestAnimationFrame(drift);

  /* ---------- Labels decode on hover ---------- */
  const GL = "ABCDEFGHJKLMNPRSTUVXYZ#/+";
  if (fine && !reduce) $$(".cell").forEach((cell) => { const lab = $(".lab", cell); if (!lab) return; const txt = lab.textContent;
    cell.addEventListener("pointerenter", () => { const t0 = performance.now(), d = 320; cancelAnimationFrame(lab._a);
      const step = (t) => { const k = Math.min(1, (t - t0) / d), n = Math.floor(k * txt.length);
        lab.textContent = [...txt].map((ch, i) => (i < n || ch === " " || ch === " " ? ch : GL[(Math.random() * GL.length) | 0])).join("");
        if (k < 1) lab._a = requestAnimationFrame(step); else lab.textContent = txt; };
      lab._a = requestAnimationFrame(step); }); });

  /* ---------- Small modules ---------- */
  const cuFilm = $(".work [data-film]"), cu = cuFilm.closest(".cell");
  cu.addEventListener("pointerenter", () => cuFilm._film.play()); cu.addEventListener("pointerleave", () => cuFilm._film.pause());

  /* ---------- Phones: scroll is the hover. Whichever tile is nearest the middle of the screen opens; the last one settles back ---------- */
  if (!fine) { const board = $("#grid"), tiles = $$(".cell.work, .cell.tag, .cell.clock, .cell.exp"); let cur = null, queued = 0;
    if (reduce) tiles.forEach((c) => c.classList.add("focus", "seen"));                     // no motion: every tile simply shows its open state
    else { const pick = () => { queued = 0; if (origin || isMenu()) return; const mid = innerHeight * .46; let best = null, near = innerHeight * .34;
        for (const c of tiles) { const r = c.getBoundingClientRect(), d = Math.abs((r.top + r.bottom) / 2 - mid); if (r.top < innerHeight * .78 && r.bottom > innerHeight * .2) c.classList.add("seen");   // reached: one-time entrances run before the tile is the focus
            if (r.bottom > 0 && r.top < innerHeight && d < near) { near = d; best = c; } }
        if (best === cur) return; if (cur) cur.classList.remove("focus"); cur = best; if (cur) cur.classList.add("focus", "seen");
        board.classList.toggle("has-focus", !!cur && cur.matches(".work")); cur === cu ? cuFilm._film.play() : cuFilm._film.pause(); };
      const ask = () => { if (!queued) queued = requestAnimationFrame(pick); };
      addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); setTimeout(pick, 1100); } }

  /* ---------- Idle: while nobody is exploring, the work tiles take turns opening, so the work shows without a hover ---------- */
  if (fine && !reduce) { const tiles = $$(".cell.work"); let n = 0, timer = 0, quiet = performance.now() - 2400;
    const hide = () => { const c = $(".cell.demo"); if (!c) return; c.classList.remove("demo"); if (c === cu && !c.matches(":hover")) cuFilm._film.pause(); };
    const busy = () => origin || isMenu() || document.hidden || $(".cell:hover") || $(".cell.peeked");
    const turn = () => { hide(); if (busy() || performance.now() - quiet < 5000) return void (timer = setTimeout(turn, 1500));
      const c = tiles[n++ % tiles.length]; c.classList.add("demo"); if (c === cu) cuFilm._film.play();
      timer = setTimeout(() => { hide(); timer = setTimeout(turn, n % tiles.length ? 900 : 6000); }, 3600); };   // a longer rest after each full round
    const stir = () => { quiet = performance.now(); if ($(".cell.demo")) { hide(); clearTimeout(timer); timer = setTimeout(turn, 1500); } };   // any sign of life hands the board back
    ["pointermove", "pointerdown", "keydown", "wheel"].forEach((e) => addEventListener(e, stir, { passive: true }));
    timer = setTimeout(turn, 2800); }

  /* What's more: the previews show from the start and drift from one to the next; hovering holds the current one */
  let p = 0, held = false; const shotBox = $("#shots"), shots = $$("img", shotBox), pname = $("#pname"), pagerCell = $(".cell.pager");
  const showShot = (n, quick) => { shotBox.classList.toggle("quick", !!quick); shots[p].classList.remove("on"); p = (n + shots.length) % shots.length; shots[p].classList.add("on");
    pname.classList.add("out"); setTimeout(() => { pname.textContent = more[p].t; pname.classList.remove("out"); }, quick ? 180 : 520); };
  $("#next").addEventListener("click", (e) => { e.stopPropagation(); showShot(p + 1, true); });
  pagerCell.addEventListener("pointerenter", () => (held = true)); pagerCell.addEventListener("pointerleave", () => (held = false));
  if (!reduce) setInterval(() => { if (!held && !origin && !isMenu() && !document.hidden) showShot(p + 1); }, 5200);


  const tgl = $("#tgl");
  tgl.addEventListener("click", () => { const dark = document.body.dataset.theme !== "dark"; document.body.dataset.theme = dark ? "dark" : "paper"; tgl.setAttribute("aria-checked", dark); });

  let night = false;                                                                       // set by the SF clock below
  /* ---------- SF, fallback drawing: an isometric Bay Bridge, used only if 3D is unavailable ---------- */
  { const K = 10.5, CO = Math.cos(Math.PI / 6), pts = [];
    const P = (x, y, z) => { const p = [(x - y) * CO * K, ((x + y) * .5 - z) * K]; pts.push(p); return p[0].toFixed(1) + "," + p[1].toFixed(1); };   // isometric projection
    const face = (c, ...v) => `<polygon class="${c}" points="${v.map((q) => P(...q)).join(" ")}"/>`;
    const seg = (c, a, b) => `<path class="${c}" d="M${P(...a)}L${P(...b)}"/>`;
    const box = (x0, x1, y0, y1, z0, z1) => face("f-top", [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
      + face("f-y", [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]) + face("f-x", [x1, y0, z1], [x1, y1, z1], [x1, y1, z0], [x1, y0, z0]);
    const L = 7.4, w = .6, zd = 1.8, th = .42, H = 5.6, T = 3.1, leg = .15;                 // half length, half width, deck height, deck depth, tower height, tower position
    const cab = (x) => { const a = Math.min(L, Math.abs(x)); return a <= T ? zd + .5 + (H - zd - .5) * (a / T) ** 2 : zd + .12 + (H - zd - .12) * ((L - a) / (L - T)) ** 1.7; };
    const each = (fn) => { for (let x = -L + .6; x < L - .3; x += .6) if (Math.abs(Math.abs(x) - T) > .25) fn(x); };
    const cable = (y) => { let d = ""; for (let x = -L; x <= L + .01; x += .2) d += (d ? "L" : "M") + P(x, y, cab(x)); return `<path class="cable" pathLength="1" d="${d}"/>`; };
    const hangers = (y) => { let s = ""; each((x) => s += seg("hang", [x, y, cab(x)], [x, y, zd])); return s; };
    const tower = (t, y) => box(t - .36, t + .36, y - .36, y + .36, 0, .3) + box(t - leg, t + leg, y - leg, y + leg, .3, H + .25);
    const brace = (t) => { const zs = [zd + .25, 3.15, 4.4, H]; let s = "";
      for (let i = 0; i < 3; i++) s += seg("brace", [t, -w, zs[i]], [t, w, zs[i + 1]]) + seg("brace", [t, w, zs[i]], [t, -w, zs[i + 1]]);
      zs.forEach((z) => s += seg("strut", [t, -w, z], [t, w, z])); return s; };
    let truss = "", up = false; for (let x = -L; x <= L + .01; x += .37) { truss += (truss ? "L" : "M") + P(x, w, up ? zd : zd - th); up = !up; }
    let lights = "", n = 0; each((x) => { const top = cab(x), k = Math.max(1, Math.round((top - zd) / .7));
      for (let j = 1; j <= k; j++) { const [cx, cy] = P(x, w, zd + ((top - zd) * j) / (k + .35)).split(","); lights += `<circle class="bl" cx="${cx}" cy="${cy}" r=".8" style="--i:${n++}"/>`; } });
    const lane = (y, rev) => `M${P(rev ? L : -L, y, zd)}L${P(rev ? -L : L, y, zd)}`;
    const cars = reduce ? "" : `<circle class="car" r="1"><animateMotion dur="9s" repeatCount="indefinite" path="${lane(.28)}"/></circle><circle class="car" r="1"><animateMotion dur="9s" begin="-5s" repeatCount="indefinite" path="${lane(.28)}"/></circle>`
      + `<circle class="car red" r="1"><animateMotion dur="11s" begin="-4s" repeatCount="indefinite" path="${lane(-.28, 1)}"/></circle>`;
    const body = `<defs><radialGradient id="bw"><stop class="w0" offset=".25"/><stop class="w1" offset="1"/></radialGradient></defs>`
      + `<polygon fill="url(#bw)" points="${[[-L - 1.6, -3.4, 0], [L + 1.6, -3.4, 0], [L + 1.6, 3.4, 0], [-L - 1.6, 3.4, 0]].map((q) => P(...q)).join(" ")}"/>`
      + [-T, T].map((t) => tower(t, -w)).join("") + hangers(-w) + cable(-w)                 // far side first
      + box(-L, L, -w, w, zd - th, zd) + `<path class="truss" d="${truss}"/>` + cars         // the deck, its truss, traffic
      + [-T, T].map((t) => brace(t) + tower(t, w)).join("") + hangers(w) + cable(w) + lights; // near side last
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.min(...xs) + 14, y0 = Math.min(...ys) - 3;
    $("#bridge").innerHTML = `<svg class="bridge" viewBox="${x0} ${y0} ${Math.max(...xs) - 14 - x0} ${Math.max(...ys) - 8 - y0}" aria-hidden="true">${body}</svg>`; }

  const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", hour: "numeric", minute: "2-digit", hour12: true });
  const h24 = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", hour: "numeric", hourCycle: "h23" });
  const tick = () => { const now = new Date(), q = Object.fromEntries(fmt.formatToParts(now).map((x) => [x.type, x.value])), h = +h24.format(now);
    $("#time").textContent = `${q.hour}:${q.minute} ${q.dayPeriod}`; night = h >= 18 || h < 6; const svg = $(".bridge"); svg && svg.classList.toggle("night", night); };
  tick(); setInterval(tick, 10000);

  /* ---------- SF in 3D: a die-cast Golden Gate Bridge in International Orange, on a turntable. Glossy paint, studio reflections, drag to spin. Lights on after dark ---------- */
  { const cell = $(".cell.clock"), host = $("#bridge"); let pending = null;
    const build = async () => {
      const T3 = await import("three"), W = 248, H = 178;
      const r = new T3.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); r.setSize(W, H, false);
      r.outputEncoding = T3.sRGBEncoding; r.toneMapping = T3.ACESFilmicToneMapping; r.toneMappingExposure = .92; r.shadowMap.enabled = true; r.shadowMap.type = T3.PCFSoftShadowMap;
      const scene = new T3.Scene(), cam = new T3.PerspectiveCamera(22, W / H, 1, 100); cam.position.set(0, 14.2, 38); cam.lookAt(0, 1.35, 0);
      // The studio: a few soft boxes, baked into the reflections every glossy surface picks up
      const studio = new T3.Scene(); studio.background = new T3.Color(0x2a2c31);
      const soft = (w, h, x, y, z, i) => { const m = new T3.Mesh(new T3.PlaneGeometry(w, h), new T3.MeshBasicMaterial({ color: new T3.Color(i, i, i), side: T3.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m); };
      soft(14, 8, -9, 13, 9, 11); soft(7, 14, 16, 5, -5, 5); soft(10, 10, 2, 18, -8, 3.5); soft(26, 3, 0, -9, 12, .7);
      const pm = new T3.PMREMGenerator(r); scene.environment = pm.fromScene(studio, .035).texture; pm.dispose();
      const key = new T3.DirectionalLight(0xffffff, 1.5); key.position.set(-7, 15, 9); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.0006; key.shadow.radius = 5;
      Object.assign(key.shadow.camera, { left: -11, right: 11, top: 9, bottom: -9, near: 1, far: 44 }); scene.add(key, new T3.HemisphereLight(0xffffff, 0x20222c, .22));

      const paint = (color, o) => new T3.MeshPhysicalMaterial(Object.assign({ color, metalness: .6, roughness: .28, clearcoat: 1, clearcoatRoughness: .1 }, o));
      const steel = paint(0xc8260f, { metalness: .3, roughness: .26, envMapIntensity: .5 }), road = paint(0x2a2d33, { metalness: .1, roughness: .45, clearcoat: .5, envMapIntensity: .4 }),
            stone = paint(0xd9d4c9, { metalness: 0, roughness: .5, clearcoat: .4, envMapIntensity: .35 }), water = paint(0x0b34b8, { metalness: 0, roughness: .12, envMapIntensity: .22 });
      const model = new T3.Group(); scene.add(model);
      const add = (geo, mat, x, y, z, shadow = true) => { const m = new T3.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = shadow; m.receiveShadow = true; model.add(m); return m; };
      const box = (w, h, d) => new T3.BoxGeometry(w, h, d);
      const L = 7.4, w = .66, zl = .8, zd = 1.8, Ht = 5.7, Tx = 3.1;                         // half length, half deck width, leg offset, deck height, tower height, tower position
      const cab = (x) => { const a = Math.min(L, Math.abs(x)); return a <= Tx ? zd + .55 + (Ht - zd - .55) * (a / Tx) ** 2 : zd + .15 + (Ht - zd - .15) * ((L - a) / (L - Tx)) ** 1.7; };

      // Base: a pill of glossy blue "water"
      const s = new T3.Shape(), bw = 8.7, bd = 2.9, br = 1.7; s.moveTo(-bw + br, -bd); s.lineTo(bw - br, -bd); s.absarc(bw - br, -bd + br, br, -Math.PI / 2, 0); s.lineTo(bw, bd - br);
      s.absarc(bw - br, bd - br, br, 0, Math.PI / 2); s.lineTo(-bw + br, bd); s.absarc(-bw + br, bd - br, br, Math.PI / 2, Math.PI); s.lineTo(-bw, -bd + br); s.absarc(-bw + br, -bd + br, br, Math.PI, Math.PI * 1.5);
      const base = add(new T3.ExtrudeGeometry(s, { depth: .34, bevelEnabled: true, bevelSize: .16, bevelThickness: .16, bevelSegments: 5, curveSegments: 20 }), water, 0, -.5, 0); base.rotation.x = -Math.PI / 2;
      const blob = document.createElement("canvas"); blob.width = blob.height = 128; { const g = blob.getContext("2d"), gr = g.createRadialGradient(64, 64, 6, 64, 64, 64); gr.addColorStop(0, "rgba(0,0,0,.42)"); gr.addColorStop(.6, "rgba(0,0,0,.12)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
      const ground = new T3.Mesh(new T3.PlaneGeometry(21, 8.2), new T3.MeshBasicMaterial({ map: new T3.CanvasTexture(blob), transparent: true, depthWrite: false })); ground.rotation.x = -Math.PI / 2; ground.position.y = -.7; model.add(ground);

      // Deck (two levels), side girders, anchorages
      add(box(2 * L, .16, 2 * w + .24), road, 0, zd, 0); add(box(2 * L, .1, 2 * w), road, 0, zd - .44, 0);
      [-1, 1].forEach((k) => { add(box(2 * L, .5, .1), steel, 0, zd - .22, k * (w + .08)); add(box(.95, zd - .12, 2 * w + .7), stone, k * (L - .35), (zd - .12) / 2, 0); });
      // Towers: two legs on stone piers, cross-braced, capped
      [-Tx, Tx].forEach((x) => {
        [-zl, zl].forEach((z) => { add(box(.95, .5, .95), stone, x, .25, z); add(box(.42, Ht - .5, .42), steel, x, (Ht + .5) / 2, z); });
        { const y0 = .55, y1 = zd - .55, dy = y1 - y0, len = Math.hypot(2 * zl, dy), a = Math.atan2(2 * zl, dy);            // cross-bracing under the roadway
          [-1, 1].forEach((k) => { add(box(.13, len, .13), steel, x, (y0 + y1) / 2, 0).rotation.x = k * a; }); }
        [2.7, 3.65, 4.5, 5.25].forEach((y, i) => add(box(.3, .42 - i * .05, 2 * zl), steel, x, y, 0));                       // portal struts above it
        [-zl, zl].forEach((z) => add(box(.5, .14, .5), steel, x, Ht + .07, z)); });
      // Main cables in three sweeps so the tower tops stay sharp, hangers, and the lights that ride them
      const lights = new T3.Group(); model.add(lights); const bulb = new T3.SphereGeometry(.075, 8, 6), glow = new T3.MeshBasicMaterial({ color: 0xffffff });
      [-zl, zl].forEach((z) => { [[-L, -Tx], [-Tx, Tx], [Tx, L]].forEach(([a, b]) => { const p = []; for (let i = 0; i <= 16; i++) { const x = a + ((b - a) * i) / 16; p.push(new T3.Vector3(x, cab(x), z)); }
          add(new T3.TubeGeometry(new T3.CatmullRomCurve3(p), 48, .1, 8), steel, 0, 0, 0); });
        for (let x = -L + .6; x < L - .3; x += .6) { if (Math.abs(Math.abs(x) - Tx) < .25) continue; const top = cab(x), h = top - zd;
          add(new T3.CylinderGeometry(.036, .036, h, 6), steel, x, zd + h / 2, z, false);
          const n = Math.max(1, Math.round(h / .8)); for (let j = 1; j <= n; j++) { const b = new T3.Mesh(bulb, glow); b.position.set(x, zd + (h * j) / (n + .4), z); b.userData.p = x * 2.1 + j; lights.add(b); } } });
      // Traffic: three little die-cast cars
      const cars = [[0xff6a5c, .3, 1.5, -3], [0x7c4a35, -.3, -1.2, 2], [0xf3f1ec, .3, 1.1, 4]].map(([c, z, v, x]) => { const g = new T3.Group(), m = paint(c, { metalness: .4 });
        const body = new T3.Mesh(box(.5, .16, .26), m), top = new T3.Mesh(box(.24, .12, .22), m); body.position.y = .08; top.position.set(-.03 * Math.sign(v), .22, 0); body.castShadow = top.castShadow = true;
        g.add(body, top); g.position.set(x, zd + .08, z); model.add(g); return { g, v }; });

      // Turntable: a slow spin you can grab; it settles back to its own pace when you let go
      let rot = -.55, vel = 0, drag = null, last = 0, raf = 0, intro = 1, clock = 0;
      const frame = (now) => { raf = 0; const dt = Math.min(.05, last ? (now - last) / 1000 : .016); last = now; clock += dt;
        if (!drag) { vel += ((reduce ? 0 : .3) - vel) * Math.min(1, dt * 2.2); rot += vel * dt; }
        intro = Math.min(1, intro + dt / .9); const e = 1 - Math.pow(1 - intro, 4);
        model.rotation.y = rot - (1 - e) * 1.1; model.scale.setScalar(.8 + .2 * e); model.position.y = -(1 - e) * 1.4;
        if (!reduce) cars.forEach((c) => { c.g.position.x += c.v * dt; if (Math.abs(c.g.position.x) > L - .7) c.g.position.x = -Math.sign(c.v) * (L - .7); });
        lights.visible = night; if (night) lights.children.forEach((b) => b.scale.setScalar(.75 + .45 * (.5 + .5 * Math.sin(clock * 2.4 + b.userData.p))));
        r.render(scene, cam); if (drag || cell.matches(":hover, .peeked")) raf = requestAnimationFrame(frame); };
      const cv = r.domElement;
      cv.addEventListener("pointerdown", (e) => { cv.setPointerCapture(e.pointerId); drag = { x: e.clientX, t: performance.now() }; vel = 0; if (!raf) raf = requestAnimationFrame(frame); });
      cv.addEventListener("pointermove", (e) => { if (!drag) return; const now = performance.now(), dx = e.clientX - drag.x, dt = Math.max(8, now - drag.t) / 1000; rot += dx * .012; vel = Math.max(-6, Math.min(6, (dx * .012) / dt)); drag = { x: e.clientX, t: now }; });
      const drop = () => { drag = null; }; cv.addEventListener("pointerup", drop); cv.addEventListener("pointercancel", drop);
      host.innerHTML = ""; host.appendChild(cv); r.render(scene, cam);
      return { start: (fresh) => { if (fresh && !reduce) intro = 0; last = 0; if (!raf) raf = requestAnimationFrame(frame); } };
    };
    const wake = (fresh) => { if (!fine) return;                                           // phones keep the drawing: no 3D download for a small tile
      if (!pending) pending = build().catch(() => null);          // no WebGL: the drawing above stays
      pending.then((b) => b && b.start(fresh && cell.matches(":hover, .peeked"))); };
    cell.addEventListener("pointerenter", () => wake(true));
    new MutationObserver(() => cell.classList.contains("peeked") && wake(true)).observe(cell, { attributes: true, attributeFilter: ["class"] });
    if (fine) setTimeout(() => wake(false), 2600);                                   // build ahead of the first hover
  }

  /* ---------- LED nameplate: a wall of 2×2 dot cells; the name is lit cells ---------- */
  (() => {
    const cv = $("#led"), ctx = cv.getContext("2d"), plate = cv.parentElement;
    const F = { A: "01110100011000111111100011000110001", N: "10001110011010110011100011000110001", T: "11111001000010000100001000010000100",
                O: "01110100011000110001100011000101110", C: "01110100011000010000100001000101110", S: "01111100001000001110000010000111110",
                R: "11110100011000111110101001001010001" };
    const lines = ["ANTON", "CASTRO"], LINE = 10, textH = (lines.length - 1) * LINE + 7;     // 7-cell letters, 3-cell gap between lines
    let COLS = 82; const lit = new Set();
    lines.forEach((word, li) => { let x = 0; for (const ch of word) {
        for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) if (F[ch][r * 5 + c] === "1") lit.add((x + c) + "," + (li * LINE + r)); x += 6; } });
    let W = 0, H = 0, rows = 0, cell = 0, dpr = 1, ox = 0, oy = 0, mx = -999, my = -999, t0 = performance.now(), running = true; const rings = [];
    const size = () => { const b = plate.getBoundingClientRect(); if (!b.width) return; dpr = Math.min(devicePixelRatio || 1, 3);
      W = b.width; H = b.height; cv.width = W * dpr; cv.height = H * dpr; COLS = Math.round(W / 4.5); cell = W / COLS; rows = Math.ceil(H / cell);
      ox = Math.round(18 / cell); oy = Math.round((H / cell - textH) / 2);
      if (!running) { running = true; requestAnimationFrame(draw); } };           // resizing clears the canvas, so repaint when the loop is idle (reduced motion)              // left edge lines up with the text below
    new ResizeObserver(size).observe(plate); size();
    const hue = (u) => u < .5 ? 232 - (u / .5) * 40 : 192 - ((u - .5) / .5) * 82;          // blue → cyan → green
    const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
    const draw = (now) => {
      const t = (now - t0) / 1000, on = reduce ? 1 : Math.min(1, t / 1.4);                // power-on sweep
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = "#020308"; ctx.fillRect(0, 0, W, H);
      const d = cell * .3, g = cell * .08, rad = d / 2;
      while (rings.length && now - rings[0].t > 1400) rings.shift();
      for (let y = 0; y < rows; y++) for (let x = 0; x < COLS; x++) {
        const u = x / (COLS - 1), v = y / Math.max(1, rows - 1);
        const wave = .5 + .5 * Math.sin(u * 7 + t * .7 + Math.sin(v * 3 + t * .4) * 1.4);
        const vig = Math.min(1, Math.sin(Math.PI * u) * 2.4) ** .7 * (.6 + .4 * Math.sin(Math.PI * v));
        const tw = .75 + .25 * Math.sin(t * 2.2 + hash(x, y) * 40);
        let b = vig * (.42 + .7 * wave) * (.65 + .35 * hash(x, y)) * tw;
        const cx = x * cell, cy = y * cell, dx = cx - mx, dy = cy - my; let near = Math.exp(-(dx * dx + dy * dy) / 1500);
        for (const r of rings) { const age = (now - r.t) / 1400, dist = Math.hypot(cx - r.x, cy - r.y) - age * W * .9; near += Math.exp(-(dist * dist) / 260) * (1 - age) * .9; }
        near = Math.min(1, near); b = Math.min(1, b + near * .7);
        const isLit = lit.has((x - ox) + "," + (y - oy)) && u <= on + .02;
        const px = cx + g, py = cy + g;
        if (isLit) { ctx.fillStyle = `hsla(${hue(u)}, 100%, 70%, .2)`; ctx.fillRect(px - g * 2, py - g * 2, cell + g * 2, cell + g * 2);
                     ctx.fillStyle = `hsl(${hue(u)}, 60%, ${90 + 8 * tw}%)`; }
        else ctx.fillStyle = `hsl(${hue(u) - near * 20}, ${92 - near * 30}%, ${4 + b * 56}%)`;
        for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.arc(px + rad + i * (d + cell * .12), py + rad + j * (d + cell * .12), isLit ? rad * 1.12 : rad, 0, 6.2832); ctx.fill(); }
      }
      if (!reduce && document.body.dataset.theme === "dark") requestAnimationFrame(draw); else running = false;
    };
    requestAnimationFrame(draw);
    new MutationObserver(() => { if (document.body.dataset.theme === "dark" && !running) { running = true; t0 = performance.now(); requestAnimationFrame(draw); } }).observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
    const tile = cv.closest(".cell"), at = (e) => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    tile.addEventListener("pointermove", (e) => { [mx, my] = at(e); });
    tile.addEventListener("pointerenter", (e) => { const [x, y] = at(e); rings.push({ x, y: Math.min(H, Math.max(0, y)), t: performance.now() }); });
    tile.addEventListener("pointerleave", () => { mx = my = -999; });
  })();
}
