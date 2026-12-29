/**
 * The board's engine: everything the tiles do after the markup is on the page.
 *
 * It is plain DOM code on purpose. components/Board.tsx renders the static board on the
 * server; this module is mounted once from a client effect and owns the sheet, the case
 * stories, the menu, the dot-grid nameplate, the film, the pager and the 3D bridge.
 * three.js is imported only when the SF card is about to be used.
 *
 * Content rules: every number, title and date below is copied from the case studies.
 * Do not invent or reuse metrics.
 */

import { siAppstore, siClaude, siDoordash, siEbay, siFigma, siGithub, siGoogle, siMastercard, siMcdonalds, siMixpanel, siReact, siShadcnui, siStorybook, siSwift, siTypescript, siXcode } from "simple-icons";

/**
 * Marks for the tool and client chips, from Simple Icons (CC0). A name with no entry
 * here (Simple Icons has no mark for it) renders as a plain chip. Do not redraw
 * missing marks by hand; add the company's own file to public/board instead.
 */
const MARK = {
  React: siReact, TypeScript: siTypescript, Swift: siSwift, SwiftUI: siSwift, Xcode: siXcode, "GitHub CI/CD": siGithub, Figma: siFigma, Claude: siClaude,
  Storybook: siStorybook, "shadcn/ui": siShadcnui, "Google Med-PaLM": siGoogle, Mixpanel: siMixpanel,
  DoorDash: siDoordash, eBay: siEbay, Mastercard: siMastercard, "McDonald's": siMcdonalds,
  "App Store": siAppstore,   // used on the button that opens Custoria Vault's listing. This is the site's own button, not Apple's badge: never redraw that badge by hand.
};
/* The ChatGPT mark, from OpenAI's official lockup file with the wordmark left out. Simple Icons no longer carries it. Never redraw it. */
const CHATGPT = { box: "105.4 105.25 400.1 400.1", path: "M252.807 108.745C289.177 98.999 326.223 110.247 351.087 135.058C385.026 126.002 422.735 134.785 449.357 161.408C475.981 188.032 484.764 225.743 475.708 259.679V259.683C500.522 284.546 511.768 321.593 502.024 357.962C492.28 394.329 464.015 420.791 430.095 429.918C420.969 463.837 394.51 492.102 358.14 501.846C321.773 511.59 284.724 500.341 259.861 475.53C225.92 484.587 188.212 475.803 161.589 449.181C134.967 422.557 126.182 384.846 135.238 350.909C110.425 326.045 99.1793 288.999 108.923 252.629C118.667 216.262 146.933 189.8 180.852 180.674C189.978 146.755 216.437 118.489 252.807 108.745ZM374.214 406.863C374.214 410.986 372.015 414.798 368.443 416.859L283.714 465.775C302.463 480.248 327.512 486.118 352.156 479.515C386.909 470.202 409.963 439.005 410.449 404.726V317.502C410.449 314.867 409.021 312.411 406.74 311.093L374.214 292.313V406.863ZM251.882 415.608C248.313 417.669 243.913 417.669 240.34 415.608L155.613 366.691C152.455 390.166 159.894 414.792 177.936 432.834H177.933C203.376 458.273 241.918 462.638 271.849 445.921L347.391 402.308C349.676 400.99 351.087 398.525 351.087 395.89V358.334L251.882 415.608ZM368.528 220.487C366.247 219.169 363.404 219.178 361.123 220.496L328.597 239.276L427.803 296.55C431.375 298.611 433.574 302.424 433.574 306.546V404.381C455.482 395.38 473.091 376.622 479.693 351.978C489.004 317.228 473.515 281.663 444.07 264.1L368.528 220.487ZM177.373 206.21C155.465 215.211 137.856 233.97 131.254 258.613C121.944 293.364 137.432 328.93 166.877 346.491L242.419 390.104C244.7 391.421 247.542 391.414 249.823 390.096L282.349 371.316L183.144 314.041C179.573 311.979 177.373 308.168 177.373 304.046V206.21ZM259.857 278.96V331.632L305.473 357.968L351.09 331.632V278.96L305.473 252.624L259.857 278.96ZM327.233 144.816C308.483 130.344 283.435 124.474 258.791 131.077C224.038 140.39 200.984 171.587 200.498 205.865V293.09C200.498 295.725 201.927 298.181 204.208 299.499L236.733 318.278V203.727C236.733 199.605 238.933 195.793 242.504 193.732L327.233 144.816ZM433.014 177.758C407.571 152.318 369.029 147.952 339.098 164.67L263.556 208.283C261.272 209.601 259.861 212.067 259.861 214.701V252.258L359.065 194.983C362.634 192.921 367.035 192.921 370.607 194.983L455.334 243.901C458.493 220.426 451.053 195.8 433.012 177.758H433.014Z" };
/* The About card's links. The two after the dot open ChatGPT or Claude with one question about Anton already typed in; the visitor still presses send. */
const ASK = encodeURIComponent("Summarize Anton Castro's professional bio, using https://studioacas.com");


/** Files in public/board, by key. */
const A = {
  av: "/board/av.jpg",
  navy: "/board/navy.jpg",
  sf: "/board/sf.jpg",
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
  sa_changed: "/board/sa-whats-changed.jpg",
  sa_chat: "/board/sa-chat.jpg",
  sa_prev: "/board/sa-prev.jpg",
  sa_privacy: "/board/sa-privacy.jpg",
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
  /* Pictures: give each its real address. A picture in a card's pane also tells its layer to show a small waiting mark until it has
     arrived (board.css, .layer.wait), so a slow connection never leaves the pane empty. One that fails is tried once more; if that
     fails too, the layer says so. */
  const settle = (l) => { if (!$$("img", l).some((i) => !(i.complete && i.naturalWidth))) l.classList.remove("wait"); };
  const watch = (img) => { const l = img.closest(".layer"); if (!l || (img.complete && img.naturalWidth)) return; l.classList.add("wait");
    img.addEventListener("load", () => settle(l));
    img.addEventListener("error", () => { if (img.dataset.again) { l.classList.remove("wait"); l.classList.add("fail"); return; }
      img.dataset.again = "1"; setTimeout(() => { if (img.isConnected) img.src = A[img.dataset.src] + "?again"; }, 1200); }); };
  const hydrate = (root) => $$("[data-src]", root).forEach((el) => { if (el.getAttribute("src")) return;
    el.decoding = "async"; if (el.closest(".layer.on")) el.fetchPriority = "high";       // the step you land on is fetched first
    el.src = A[el.dataset.src]; watch(el); });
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

  /* ---------- Layer icons: one wireframe cube, drawn the same three times, with a different figure inside. One thing moves in each
     (board.css): rays reach out of "shape", a pulse goes round "reason", a pulse falls and the floor lights in "ground". Nothing rotates,
     because turning a fixed isometric drawing breaks its perspective. Geometry: centre 32,32, radius 26, a corner every 60 degrees. ---------- */
  const SHELL = `<path class="sh" d="M32 6L54.5 19L54.5 45L32 58L9.5 45L9.5 19Z"/><path class="sp" d="M32 32L32 6M32 32L9.5 45M32 32L54.5 45"/>`;
  const CUBE = {
    shape: `<path class="wg" d="M9.5 19L32 6L54.5 19L32 32Z"/><path class="ry" style="--i:0" pathLength="1" d="M32 32L9.5 19"/><path class="ry" style="--i:1" pathLength="1" d="M32 32L32 6"/><path class="ry" style="--i:2" pathLength="1" d="M32 32L54.5 19"/><circle class="co" cx="32" cy="32" r="3"/>`,
    reason: `<path class="tr" d="M9.5 19L54.5 19L32 58Z"/><path class="ed" d="M9.5 19L32 32M54.5 19L32 32M32 58L32 32"/><path class="pu" pathLength="1" d="M9.5 19L54.5 19L32 58Z"/>`,
    ground: `<path class="fl" d="M9.5 45L32 58L54.5 45L32 32Z"/><circle class="dr" cx="32" cy="9" r="2.6"/>`,
  };
  const cube = (name) => `<svg class="si" viewBox="0 0 64 64" aria-hidden="true">${SHELL}${CUBE[name]}</svg>`;

  /* ---------- Media for the left pane ---------- */
  const M = {
    browser: (k, whole) => `<span class="browser${whole ? " whole" : ""}"><span class="bar"><i></i><i></i><i></i></span><img data-src="${k}" alt="" /></span>`,   // whole: the full screen fits inside the pane instead of running off its edge
    phones: (...ks) => ks.map((k, i) => `<span class="phone n${ks.length} p${i + 1}"><span class="rail"><span class="screen"><img data-src="${k}" alt="" /></span></span></span>`).join(""),
    card: (k, href, alt = "") => href ? `<a class="shot" href="${href}" target="_blank" rel="noopener"><img data-src="${k}" alt="${alt}" /><i>↗</i></a>` : `<img class="shot" data-src="${k}" alt="" />`,   // with a link, the picture opens its source
    film: () => `<span class="film" data-film></span>`,
    quote: (q, by) => `<blockquote class="pull"><p>“${q}”</p><cite>${by}</cite></blockquote>`,
    layers: (title, rows) => `<div class="layers"><em>${title}</em><div class="row">${rows.map(([a, b, ic]) => `<div class="it"><div class="sq">${cube(ic)}<b>${a}</b></div><span>${b}</span></div>`).join("")}</div></div>`,   // three square tiles: icon and word inside, the phrase under each
  };

  /* ---------- Case studies: one step per picture. k kicker, t headline, p one line, pts points, stats numbers, m media ---------- */
  const cases = [
    { slug: "state-affairs", label: "State Affairs", g: "g-sa", status: "Shipped", steps: [
      { k: "State Affairs", t: "The company's first AI product, from chatbot to analyst agent.", stats: [["$70M", "Series C"]], m: M.browser("sa_360"),
        rows: [["Role", "Senior Product Designer"], ["Timeline", "2026"], ["Platform", "Web and mobile · B2B", "https://pro.stateaffairs.com/ca"], ["Status", "Shipped", "", 1],
               ["Scope", "360° Views and AI Chat: agent architecture, voice and tone, interaction patterns"], ["Stack", ["React", "TypeScript"]],
               ["Used by", ["DoorDash", "Walmart", "eBay", "Mastercard", "McDonald's"]]] },
      { k: "Context", t: "360° Views started as an empty prompt box.", p: "Users had to know what to ask before they got anything back.", stats: [["0→1", "the company's first AI product"]], m: M.browser("sa_prev") },
      { k: "The shift", t: "I replaced the open chat with four guided jobs.", p: "Testers liked the chatbot, then asked “so what?” So I designed the work instead of the conversation.",
        pts: [["Bill Compare", "weigh related bills against each other", "scales"], ["Create a Report", "a brief an executive can read", "file-text"], ["360° View", "the full picture on a topic or state", "binoculars"], ["What's Changed", "what moved since your last visit", "clock-counter-clockwise"]],
        m: M.layers("Each job runs on three agent layers", [["Shape", "it for the reader", "shape"], ["Reason", "over the data", "reason"], ["Ground", "answers with sources", "ground"]]) },
      { k: "How it was built", t: "A deterministic builder became the training set.", p: "A guided flow confirmed every parameter before generating. Users got a clear way to refine. We got labeled intent at scale.", stats: [["6", "personas"], ["4", "priority jobs"]], m: M.browser("sa_review") },
      { k: "With AI", t: "We scored the outputs before we shipped the jobs.",
        call: [["Used", "An LLM judge, rating outputs like Bill Compare and 360° View"], ["It helped", "Showed which jobs were reliable. Four made the cut"], ["It fell short", "Testers liked open chat, then asked “so what?” The guided builder came first"]], m: M.browser("sa_report") },
      { k: "Trust", t: "Every claim cites its source.", p: "Policy teams can't use an answer they can't trace. An analyst checks it before it reaches an executive.", m: M.browser("sa_chat") },
      { k: "Control", t: "The agent flags what changed. The analyst opens the source.", pts: [["The agent proposes", "the five biggest changes since your last visit", "sparkle"], ["The analyst verifies", "one click opens the data point behind an update", "seal-check"]], m: M.browser("sa_changed") },
      { k: "Outcome", t: "Pilots with policy teams led to the first enterprise contracts.", by: ["Adopted by", ["DoorDash", "Walmart", "Mastercard", "McDonald's", "eBay"], 3], stats: [["Thousands", "of reports generated and shared by State Affairs agents across enterprises"]], m: M.browser("sa_privacy", true) },
      { k: "Funding", t: "State Affairs closed a $70M Series C.", link: ["Read the announcement", "https://www.prnewswire.com/news-releases/state-affairs-raises-70-million-to-help-institutions-navigate-the-policy-and-regulatory-economy-302824501.html"],
        m: M.card("sa_series", "https://www.prnewswire.com/news-releases/state-affairs-raises-70-million-to-help-institutions-navigate-the-policy-and-regulatory-economy-302824501.html", "News headline on prnewswire.com: State Affairs raises $70 million to help institutions navigate the policy and regulatory economy") },
    ] },
    { slug: "custoria", label: "Custoria Vault", g: "g-cu", status: "Live on App Store", steps: [
      { k: "Custoria Vault", t: "An AI vault for valuables, with 3D scanning.", stats: [["+300", "users to date"]], m: M.film(),
        rows: [["Role", "Founding Design Engineer: design, strategy and code"], ["Timeline", "2025 – present"], ["Platform", "iOS · B2C"], ["Status", "Live on the App Store", "https://apps.apple.com/us/app/custoria-vault/id6777615531", 1],
               ["Scope", "Strategy, capture-to-share flow, design system, security model, iOS build"], ["Stack", ["Swift", "SwiftUI", "Xcode", "GitHub CI/CD", "Figma", "Claude", "Codex"]]] },
      { k: "The call", t: "We walked away from a product with traction.", p: "Our privacy app couldn't out-distribute the big trust brands, so we pointed the same work at one industry.",
        call: [["Instead of", "A privacy app with several hundred on its waitlist"], ["It cost", "Some early revenue, redirected into the pivot"], ["It led to", "The same work as a vault for jewelry, art and antiques"]], stats: [["~20,000", "jewelry and art galleries worldwide"]],
        m: M.quote("Once the work leaves my hands, I can't sleep.", "Gallery manager, pilot research") },
      { k: "Problem to solve", t: "Proving ownership without exposing it.", p: "An Item Passport shares only the fields you pick, for as long as you choose, named or anonymous.", pts: [["3D scan", "verified items carry a Custoria Certified seal", "cube"]], m: M.phones("cu_intro", "cu_b") },
      { k: "Building it", t: "Designed and coded it myself.", p: "Photograph something you own, and seconds later it's a valued record in your vault.",
        pts: [["Gemini Flash", "identifies each item and fills in value, brand and ID", "lightning"], ["Receipt scans", "pull price, merchant and warranty", "receipt"]], tag: "Swift · SwiftUI · Xcode · GitHub CI/CD · Figma · Claude · Codex", m: M.phones("cu_add", "cu_passport") },
      { k: "With AI", t: "Gemini fills in the record. The owner confirms it.",
        call: [["Used", "Claude and Codex to build it. Gemini Flash to identify items"], ["It helped", "A photo becomes a valued record in seconds"], ["It fell short", "It can misread an item, so every result shows its confidence and waits for a yes"]], m: M.phones("cu_ai") },
      { k: "The record", t: "Each record holds its documents, a Custoria ID and a hash.", pts: [["Vault", "collections by category, with smart groups for high-value, recent and vintage items", "vault"], ["Prove", "supporting documents, a Custoria ID and a record hash", "fingerprint"]], m: M.phones("cu_coll", "cu_record") },
      { k: "Design language", t: "A vault that looks like one.", pts: [["Near-black", "surfaces feel like the inside of a safe", "moon"], ["Serif values", "read like an appraisal", "text-aa"], ["Color-coded status", "reads in any language", "traffic-signal"]], m: M.phones("cu_cur", "cu_an") },
      { k: "Where it stands", t: "Live on the App Store, with gallery pilots running.", p: "Pilots have run since late 2025. Next: turning gallery pilots into paying customers.", stats: [["2×", "more accurate item records"], ["~90%", "less loss-and-risk exposure"]],
        cta: ["Download on the App Store", "https://apps.apple.com/us/app/custoria-vault/id6777615531", "App Store"], m: M.card("cu_event") },
    ] },
    { slug: "augmedix", label: "Augmedix", g: "g-ax", status: "Acquired", steps: [
      { k: "Augmedix", t: "AI clinical documentation, from one product to four.", stats: [["$139M", "acquisition by Commure"]], m: M.phones("ax_tracker", "ax_b", "ax_a"),
        rows: [["Role", "Product Designer, AI & Growth"], ["Timeline", "2023 – 2024"], ["Platform", "Web and iPhone · B2B"], ["Status", "Acquired by Commure", "https://www.commure.com/", 1],
               ["Scope", "Web and mobile products, design system, agentic AI integration"], ["Outcome", "+65% engagement in a year"],
               ["Stack", ["Figma", "Storybook", "shadcn/ui", "Vellum", "Google Med-PaLM"]]] },
      { k: "Research", t: "What clinicians asked for.", p: "So the phone became the place to capture a visit, and the desktop the place to finish the note.", stats: [["~40%", "wanted a person checking the AI"], ["30%", "wanted to finish notes on desktop"]], m: M.card("ax_platform") },
      { k: "The decision", t: "Modular over one-size-fits-all.", p: "Retention on the AI-only product stalled around 43%. I pushed for templates, preferences and self-serve settings, and every later product was built on them.", stats: [["4 months", "to add a new agentic model to the core flow"]], m: M.card("ax_lcm") },
      { k: "The core flow", t: "Clinicians sign every note, and each edit trains the model.", pts: [["Surface", "insights to accept or correct", "lightbulb"], ["Rate", "a note in one tap", "thumbs-up"], ["Repair", "say what was wrong, which labels the data", "wrench"]], m: M.phones("ax_care", "ax_rate", "ax_fb") },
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
    ["Custoria Labs", "Founding Design Engineer", "custoria"], ["State Affairs", "Senior Product Designer", "state-affairs"], ["Augmedix", "Product Designer, AI &amp; Growth", "augmedix"],
    ["Rocket", "Conversational AI Experience Designer", "rocket"], ["Anti-Defamation League", "Product Designer", "adl"], ["Intuit", "Product Designer", "intuit"], ["Electronic Arts", "UX/UI Developer", "ea"],   // titles word for word from the résumé; no years here
  ];
  /* Glyphs for the points inside a case step, one per point: Phosphor Icons, duotone weight (MIT), on a 256 grid.
     Each is [line, tint]: the line takes the case's first colour and the tint its second (--i1 and --i2 in board.css). */
  const GLYPH = {
    "binoculars": ["M237.2,151.87v0a47.1,47.1,0,0,0-2.35-5.45L193.26,51.8a7.82,7.82,0,0,0-1.66-2.44,32,32,0,0,0-45.26,0A8,8,0,0,0,144,55V80H112V55a8,8,0,0,0-2.34-5.66,32,32,0,0,0-45.26,0,7.82,7.82,0,0,0-1.66,2.44L21.15,146.4a47.1,47.1,0,0,0-2.35,5.45v0A48,48,0,1,0,112,168V96h32v72a48,48,0,1,0,93.2-16.13ZM76.71,59.75a16,16,0,0,1,19.29-1v73.51a47.9,47.9,0,0,0-46.79-9.92ZM64,200a32,32,0,1,1,32-32A32,32,0,0,1,64,200ZM160,58.74a16,16,0,0,1,19.29,1l27.5,62.58A47.9,47.9,0,0,0,160,132.25ZM192,200a32,32,0,1,1,32-32A32,32,0,0,1,192,200Z", "M104,168a40,40,0,1,1-40-40A40,40,0,0,1,104,168Zm88-40a40,40,0,1,0,40,40A40,40,0,0,0,192,128Z"],
    "clock-counter-clockwise": ["M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z", "M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z"],
    "cube": ["M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z", "M128,129.09V232a8,8,0,0,1-3.84-1l-88-48.16a8,8,0,0,1-4.16-7V80.2a8,8,0,0,1,.7-3.27Z"],
    "file-text": ["M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z", "M208,88H152V32Z"],
    "fingerprint": ["M72,128a134.63,134.63,0,0,1-14.16,60.47,8,8,0,1,1-14.32-7.12A118.8,118.8,0,0,0,56,128,71.73,71.73,0,0,1,83,71.8,8,8,0,1,1,93,84.29,55.76,55.76,0,0,0,72,128Zm56-8a8,8,0,0,0-8,8,184.12,184.12,0,0,1-23,89.1,8,8,0,0,0,14,7.76A200.19,200.19,0,0,0,136,128,8,8,0,0,0,128,120Zm0-32a40,40,0,0,0-40,40,8,8,0,0,0,16,0,24,24,0,0,1,48,0,214.09,214.09,0,0,1-20.51,92A8,8,0,1,0,146,226.83,230,230,0,0,0,168,128,40,40,0,0,0,128,88Zm0-64A104.11,104.11,0,0,0,24,128a87.76,87.76,0,0,1-5,29.33,8,8,0,0,0,15.09,5.33A103.9,103.9,0,0,0,40,128a88,88,0,0,1,176,0,282.24,282.24,0,0,1-5.29,54.45,8,8,0,0,0,6.3,9.4,8.22,8.22,0,0,0,1.55.15,8,8,0,0,0,7.84-6.45A298.37,298.37,0,0,0,232,128,104.12,104.12,0,0,0,128,24ZM94.4,152.17A8,8,0,0,0,85,158.42a151,151,0,0,1-17.21,45.44,8,8,0,0,0,13.86,8,166.67,166.67,0,0,0,19-50.25A8,8,0,0,0,94.4,152.17ZM128,56a72.85,72.85,0,0,0-9,.56,8,8,0,0,0,2,15.87A56.08,56.08,0,0,1,184,128a252.12,252.12,0,0,1-1.92,31A8,8,0,0,0,189,168a8.39,8.39,0,0,0,1,.06,8,8,0,0,0,7.92-7,266.48,266.48,0,0,0,2-33A72.08,72.08,0,0,0,128,56Zm57.93,128.25a8,8,0,0,0-9.75,5.75c-1.46,5.69-3.15,11.4-5,17a8,8,0,0,0,5,10.13,7.88,7.88,0,0,0,2.55.42,8,8,0,0,0,7.58-5.46c2-5.92,3.79-12,5.35-18.05A8,8,0,0,0,185.94,184.26Z", "M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z"],
    "flag-checkered": ["M227.32,48.75A8,8,0,0,0,218.76,50c-28,24.22-51.72,12.48-79.21-1.13C111.07,34.76,78.78,18.79,42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,28.49,14.09,60.77,30.06,96.79-1.13a8,8,0,0,0,2.76-6V56A8,8,0,0,0,227.32,48.75ZM216,71.6v40.65c-14,11.06-27,13.22-40,10.88V79.34A60.05,60.05,0,0,0,216,71.6Zm-56,3.76v43c-6.66-2.67-13.43-6-20.45-9.48-8.82-4.37-18-8.91-27.55-12.18v-43c6.66,2.66,13.43,6,20.45,9.48C141.27,67.55,150.46,72.09,160,75.36ZM96,48.91V92.69a60.06,60.06,0,0,0-40,7.75V59.78C70,48.72,83,46.57,96,48.91ZM86.58,152A60.06,60.06,0,0,0,56,160.43V119.78c14-11.06,27-13.22,40-10.88v43.8A65.61,65.61,0,0,0,86.58,152ZM112,156.67v-43c6.66,2.66,13.43,6,20.45,9.48,8.82,4.37,18,8.9,27.55,12.17v43c-6.66-2.67-13.43-6-20.45-9.48C130.73,164.47,121.54,159.94,112,156.67Zm64,26.45v-43.8a65.61,65.61,0,0,0,9.42.72A60.11,60.11,0,0,0,216,131.57v40.68C202,183.31,189,185.46,176,183.12Z", "M224,56v60c-19.89,17.23-38.23,18.39-56,13.48v-60C185.76,74.39,204.11,73.23,224,56ZM104,102.52v-60C86.24,37.61,67.89,38.77,48,56v60c19.89-17.22,38.23-18.39,56-13.48v60c21.62,6,42.38,21,64,27v-60c-21.62-6-42.38-21-64-27Z"],
    "handshake": ["M254.3,107.91,228.78,56.85a16,16,0,0,0-21.47-7.15L182.44,62.13,130.05,48.27a8.14,8.14,0,0,0-4.1,0L73.56,62.13,48.69,49.7a16,16,0,0,0-21.47,7.15L1.7,107.9a16,16,0,0,0,7.15,21.47l27,13.51,55.49,39.63a8.06,8.06,0,0,0,2.71,1.25l64,16a8,8,0,0,0,7.6-2.1l55.07-55.08,26.42-13.21a16,16,0,0,0,7.15-21.46Zm-54.89,33.37L165,113.72a8,8,0,0,0-10.68.61C136.51,132.27,116.66,130,104,122L147.24,80h31.81l27.21,54.41ZM41.53,64,62,74.22,36.43,125.27,16,115.06Zm116,119.13L99.42,168.61l-49.2-35.14,28-56L128,64.28l9.8,2.59-45,43.68-.08.09a16,16,0,0,0,2.72,24.81c20.56,13.13,45.37,11,64.91-5L188,152.66Zm62-57.87-25.52-51L214.47,64,240,115.06Zm-87.75,92.67a8,8,0,0,1-7.75,6.06,8.13,8.13,0,0,1-1.95-.24L80.41,213.33a7.89,7.89,0,0,1-2.71-1.25L51.35,193.26a8,8,0,0,1,9.3-13l25.11,17.94L126,208.24A8,8,0,0,1,131.82,217.94Z", "M200,152l-40,40L96,176,40,136,72.68,70.63,128,56l55.32,14.63L183.6,72H144L98.34,116.29a8,8,0,0,0,1.38,12.42C117.23,139.9,141,139.13,160,120Z"],
    "hourglass": ["M200,75.64V40a16,16,0,0,0-16-16H72A16,16,0,0,0,56,40V76a16.07,16.07,0,0,0,6.4,12.8L114.67,128,62.4,167.2A16.07,16.07,0,0,0,56,180v36a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V180.36a16.09,16.09,0,0,0-6.35-12.77L141.27,128l52.38-39.59A16.09,16.09,0,0,0,200,75.64ZM184,216H72V180l56-42,56,42.35Zm0-140.36L128,118,72,76V40H184Z", "M188.82,82,128,128,67.2,82.4A8,8,0,0,1,64,76V40a8,8,0,0,1,8-8H184a8,8,0,0,1,8,8V75.64A8,8,0,0,1,188.82,82ZM64,180v36a8,8,0,0,0,8,8H184a8,8,0,0,0,8-8V180.36a8,8,0,0,0-3.18-6.38L128,128,67.2,173.6A8,8,0,0,0,64,180Z"],
    "lightbulb": ["M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z", "M208,104a79.86,79.86,0,0,1-30.59,62.92A24.29,24.29,0,0,0,168,186v6a8,8,0,0,1-8,8H96a8,8,0,0,1-8-8v-6a24.11,24.11,0,0,0-9.3-19A79.87,79.87,0,0,1,48,104.45C47.76,61.09,82.72,25,126.07,24A80,80,0,0,1,208,104Z"],
    "lightning": ["M215.79,118.17a8,8,0,0,0-5-5.66L153.18,90.9l14.66-73.33a8,8,0,0,0-13.69-7l-112,120a8,8,0,0,0,3,13l57.63,21.61L88.16,238.43a8,8,0,0,0,13.69,7l112-120A8,8,0,0,0,215.79,118.17ZM109.37,214l10.47-52.38a8,8,0,0,0-5-9.06L62,132.71l84.62-90.66L136.16,94.43a8,8,0,0,0,5,9.06l52.8,19.8Z", "M96,240l16-80L48,136,160,16,144,96l64,24Z"],
    "moon": ["M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z", "M227.89,147.89A96,96,0,1,1,108.11,28.11,96.09,96.09,0,0,0,227.89,147.89Z"],
    "receipt": ["M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z", "M224,56V208l-32-16-32,16-32-16L96,208,64,192,32,208V56a8,8,0,0,1,8-8H216A8,8,0,0,1,224,56Z"],
    "scales": ["M239.43,133l-32-80h0a8,8,0,0,0-9.16-4.84L136,62V40a8,8,0,0,0-16,0V65.58L54.26,80.19A8,8,0,0,0,48.57,85h0v.06L16.57,165a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32a7.92,7.92,0,0,0-.57-3L66.92,93.77,120,82V208H104a8,8,0,0,0,0,16h48a8,8,0,0,0,0-16H136V78.42L187,67.1,160.57,133a7.92,7.92,0,0,0-.57,3c0,23.31,24.54,32,40,32s40-8.69,40-32A7.92,7.92,0,0,0,239.43,133ZM56,184c-7.53,0-22.76-3.61-23.93-14.64L56,109.54l23.93,59.82C78.76,180.39,63.53,184,56,184Zm144-32c-7.53,0-22.76-3.61-23.93-14.64L200,77.54l23.93,59.82C222.76,148.39,207.53,152,200,152Z", "M56,88l32,80c0,17.67-20,24-32,24s-32-6.33-32-24ZM200,56l-32,80c0,17.67,20,24,32,24s32-6.33,32-24Z"],
    "seal-check": ["M225.86,102.82c-3.77-3.94-7.67-8-9.14-11.57-1.36-3.27-1.44-8.69-1.52-13.94-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52-3.56-1.47-7.63-5.37-11.57-9.14C146.28,23.51,138.44,16,128,16s-18.27,7.51-25.18,14.14c-3.94,3.77-8,7.67-11.57,9.14C88,40.64,82.56,40.72,77.31,40.8c-9.76.15-20.82.31-28.51,8S41,67.55,40.8,77.31c-.08,5.25-.16,10.67-1.52,13.94-1.47,3.56-5.37,7.63-9.14,11.57C23.51,109.72,16,117.56,16,128s7.51,18.27,14.14,25.18c3.77,3.94,7.67,8,9.14,11.57,1.36,3.27,1.44,8.69,1.52,13.94.15,9.76.31,20.82,8,28.51s18.75,7.85,28.51,8c5.25.08,10.67.16,13.94,1.52,3.56,1.47,7.63,5.37,11.57,9.14C109.72,232.49,117.56,240,128,240s18.27-7.51,25.18-14.14c3.94-3.77,8-7.67,11.57-9.14,3.27-1.36,8.69-1.44,13.94-1.52,9.76-.15,20.82-.31,28.51-8s7.85-18.75,8-28.51c.08-5.25.16-10.67,1.52-13.94,1.47-3.56,5.37-7.63,9.14-11.57C232.49,146.28,240,138.44,240,128S232.49,109.73,225.86,102.82Zm-11.55,39.29c-4.79,5-9.75,10.17-12.38,16.52-2.52,6.1-2.63,13.07-2.73,19.82-.1,7-.21,14.33-3.32,17.43s-10.39,3.22-17.43,3.32c-6.75.1-13.72.21-19.82,2.73-6.35,2.63-11.52,7.59-16.52,12.38S132,224,128,224s-9.15-4.92-14.11-9.69-10.17-9.75-16.52-12.38c-6.1-2.52-13.07-2.63-19.82-2.73-7-.1-14.33-.21-17.43-3.32s-3.22-10.39-3.32-17.43c-.1-6.75-.21-13.72-2.73-19.82-2.63-6.35-7.59-11.52-12.38-16.52S32,132,32,128s4.92-9.15,9.69-14.11,9.75-10.17,12.38-16.52c2.52-6.1,2.63-13.07,2.73-19.82.1-7,.21-14.33,3.32-17.43S70.51,56.9,77.55,56.8c6.75-.1,13.72-.21,19.82-2.73,6.35-2.63,11.52-7.59,16.52-12.38S124,32,128,32s9.15,4.92,14.11,9.69,10.17,9.75,16.52,12.38c6.1,2.52,13.07,2.63,19.82,2.73,7,.1,14.33.21,17.43,3.32s3.22,10.39,3.32,17.43c.1,6.75.21,13.72,2.73,19.82,2.63,6.35,7.59,11.52,12.38,16.52S224,124,224,128,219.08,137.15,214.31,142.11ZM173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34Z", "M232,128c0,12.51-17.82,21.95-22.68,33.69-4.68,11.32,1.42,30.65-7.78,39.85s-28.53,3.1-39.85,7.78C150,214.18,140.5,232,128,232s-22-17.82-33.69-22.68c-11.32-4.68-30.65,1.42-39.85-7.78s-3.1-28.53-7.78-39.85C41.82,150,24,140.5,24,128s17.82-22,22.68-33.69C51.36,83,45.26,63.66,54.46,54.46S83,51.36,94.31,46.68C106.05,41.82,115.5,24,128,24S150,41.82,161.69,46.68c11.32,4.68,30.65-1.42,39.85,7.78s3.1,28.53,7.78,39.85C214.18,106.05,232,115.5,232,128Z"],
    "sparkle": ["M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z", "M194.82,151.43l-55.09,20.3-20.3,55.09a7.92,7.92,0,0,1-14.86,0l-20.3-55.09-55.09-20.3a7.92,7.92,0,0,1,0-14.86l55.09-20.3,20.3-55.09a7.92,7.92,0,0,1,14.86,0l20.3,55.09,55.09,20.3A7.92,7.92,0,0,1,194.82,151.43Z"],
    "steps": ["M248,56a8,8,0,0,1-8,8H192v40a8,8,0,0,1-8,8H136v40a8,8,0,0,1-8,8H80v40a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H64V152a8,8,0,0,1,8-8h48V104a8,8,0,0,1,8-8h48V56a8,8,0,0,1,8-8h56A8,8,0,0,1,248,56Z", "M240,56V184a16,16,0,0,1-16,16H72V152h56V104h56V56Z"],
    "text-aa": ["M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z", "M232,164c0,15.46-14.33,28-32,28s-32-12.54-32-28,14.33-28,32-28S232,148.54,232,164ZM34.82,152h90.36L80,56Z"],
    "thumbs-up": ["M234,80.12A24,24,0,0,0,216,72H160V56a40,40,0,0,0-40-40,8,8,0,0,0-7.16,4.42L75.06,96H32a16,16,0,0,0-16,16v88a16,16,0,0,0,16,16H204a24,24,0,0,0,23.82-21l12-96A24,24,0,0,0,234,80.12ZM32,112H72v88H32ZM223.94,97l-12,96a8,8,0,0,1-7.94,7H88V105.89l36.71-73.43A24,24,0,0,1,144,56V80a8,8,0,0,0,8,8h64a8,8,0,0,1,7.94,9Z", "M80,104V208H32a8,8,0,0,1-8-8V112a8,8,0,0,1,8-8Z"],
    "traffic-signal": ["M128,56a32,32,0,1,0,32,32A32,32,0,0,0,128,56Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,104Zm0,32a32,32,0,1,0,32,32A32,32,0,0,0,128,136Zm0,48a16,16,0,1,1,16-16A16,16,0,0,1,128,184Zm88-40H200V80h16a8,8,0,0,0,0-16H200V40a16,16,0,0,0-16-16H72A16,16,0,0,0,56,40V64H40a8,8,0,0,0,0,16H56v64H40a8,8,0,0,0,0,16H56v56a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V160h16a8,8,0,0,0,0-16Zm-32,72H72V40H184V216Z", "M184,32H72a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H184a8,8,0,0,0,8-8V40A8,8,0,0,0,184,32ZM128,192a24,24,0,1,1,24-24A24,24,0,0,1,128,192Zm0-80a24,24,0,1,1,24-24A24,24,0,0,1,128,112Z"],
    "vault": ["M216,40H40A16,16,0,0,0,24,56V192a16,16,0,0,0,16,16H56v16a8,8,0,0,0,16,0V208H184v16a8,8,0,0,0,16,0V208h16a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,152H40V56H216v64H199.32a48,48,0,1,0,0,16H216v56Zm-50.16-72a16,16,0,1,0,0,16H183a32,32,0,1,1,0-16Z", "M216,48H40a8,8,0,0,0-8,8V192a8,8,0,0,0,8,8H216a8,8,0,0,0,8-8V56A8,8,0,0,0,216,48ZM152,168a40,40,0,1,1,40-40A40,40,0,0,1,152,168Z"],
    "wrench": ["M226.76,69a8,8,0,0,0-12.84-2.88l-40.3,37.19-17.23-3.7-3.7-17.23,37.19-40.3A8,8,0,0,0,187,29.24,72,72,0,0,0,88,96,72.34,72.34,0,0,0,94,124.94L33.79,177c-.15.12-.29.26-.43.39a32,32,0,0,0,45.26,45.26c.13-.13.27-.28.39-.42L131.06,162A72,72,0,0,0,232,96,71.56,71.56,0,0,0,226.76,69ZM160,152a56.14,56.14,0,0,1-27.07-7,8,8,0,0,0-9.92,1.77L67.11,211.51a16,16,0,0,1-22.62-22.62L109.18,133a8,8,0,0,0,1.77-9.93,56,56,0,0,1,58.36-82.31l-31.2,33.81a8,8,0,0,0-1.94,7.1L141.83,108a8,8,0,0,0,6.14,6.14l26.35,5.66a8,8,0,0,0,7.1-1.94l33.81-31.2A56.06,56.06,0,0,1,160,152Z", "M224,96a64,64,0,0,1-94.94,56L73,217A24,24,0,0,1,39,183L104,126.94a64,64,0,0,1,80-90.29L144,80l5.66,26.34L176,112l43.35-40A63.8,63.8,0,0,1,224,96Z"],
  };
  const glyph = (name) => (GLYPH[name] ? `<svg class="gly" viewBox="0 0 256 256" aria-hidden="true"><path class="g2" d="${GLYPH[name][1]}"/><path class="g1" d="${GLYPH[name][0]}"/></svg>` : "");
  /* Dot-grid marks for the AI practice, drawn for this site on a 15 by 15 grid: 1 is a lit dot. They echo the nameplate's wall of lights. */
  const DOT = {
    person: "000000000000000 000000111000000 000001111100000 000001111100000 000001111100000 000000111000000 000000000000000 000000000000000 000011111110000 001111111111100 011111111111110 011111111111110 011111111111110 011111111111110 000000000000000",
    code: "000000000000000 000000000000000 000000000000000 000000001000000 000110001011000 001100011001100 011000010000110 110000010000011 011000010000110 001100110001100 000110100011000 000000100000000 000000000000000 000000000000000 000000000000000",
    robot: "000000010000000 000000111000000 000000010000000 000000010000000 000111111111000 001111111111100 001100111001100 101100111001101 101111111111101 101111111111101 001110000011100 001111111111100 000111111111000 000000000000000 000000000000000",
    book: "000000000000000 000000000000000 011110000011110 011111000111110 011111101111110 011000101000110 011111101111110 011000101000110 011111101111110 011111101111110 011111101111110 011111101111110 001111101111100 000000111000000 000000000000000",
    check: "000000000000000 000000000000000 000000000000110 000000000001110 000000000011110 000000000111100 011100000111000 011100011111000 011110011100000 001111111100000 000111111000000 000011110000000 000001100000000 000000000000000 000000000000000",
    branch: "000000000000000 000110000000000 001111000000000 000110000011000 000110000111100 000110000011000 000110000011000 000110001111000 000111111110000 000111110000000 000110000000000 000110000000000 001111000000000 000110000000000 000000000000000",
  };
  const dots = (name) => { const rows = (DOT[name] || "").split(" "); return `<svg class="dots" viewBox="0 0 15 15" aria-hidden="true">${rows.map((row, r) => [...row].map((v, c) =>
      `<circle${v === "1" ? ' class="on"' : ""} cx="${c + .5}" cy="${r + .5}" r=".4" style="--k:${Math.round(Math.hypot(r - 7, c - 7))}"/>`).join("")).join("")}</svg>`; };
  const chip = (name) => `<li>${MARK[name] ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${MARK[name].path}"/></svg>` : ""}${name}</li>`;
  const meta = (rows) => `<dl class="meta">${rows.map(([a, b, href, dot], r) => `<dt style="--r:${r}">${a}</dt><dd style="--r:${r}">${dot ? `<i class="dot"></i>` : ""}${
      Array.isArray(b) ? `<ul class="chips">${b.map(chip).join("")}</ul>` : href ? `<a href="${href}" target="_blank" rel="noopener">${b} <span>↗</span></a>` : b}</dd>`).join("")}</dl>`;
  /* My AI practice: the write-up under What's more. It reads as a general practice; every line must be true of work already shipped. */
  /* The bio behind "More about me". [Word|key] marks a word that shows a card from TIPS on hover. Facts only, in the third person, short and human. */
  const BIO = [
    "Anton is from New York City and has lived in [San Francisco|sf] for the past ten years. He misses walking the bridges from borough to borough.",
    "He was an engineer in the [Navy|navy] before he turned to design, and he still builds what he designs. That has meant AI products at [Rocket|rk], [Augmedix|ax] and [State Affairs|sa], and now [Custoria Vault|cu], which he designs and builds in Swift.",
    "Outside of work he is learning to sail and really loves karaoke. His favorite band is Unknown Mortal Orchestra, and his ice cream order is always earl grey.",
    "His friends tease him for learning the latest technology before it is even out. He has not denied it.",
  ];
  const TIPS = { navy: ["navy", "U.S. Navy", "Engineer, before design"], sf: ["sf", "San Francisco", "Home"], rk: ["rk_a", "Rocket", "Liv, conversational AI"], ax: ["ax_a", "Augmedix", "AI clinical documentation"],
    sa: ["sa_360", "State Affairs", "The company's first AI product"], cu: ["film_poster", "Custoria Labs", "Custoria Vault · live on the App Store"], ps: ["ps", "Agent Pit Stop", "Open source · 16 components"],
    tr: ["tr", "Terrarium", "A living ecosystem in 3D"], co: ["co", "Corral", "In development"] };
  const PROCESS = {
    title: "How I build with agents, and how I check the result.",
    lead: "Fresh agents built 0 of 10 screens correctly from my design system. I fixed the system and reran: 10 of 10.",
    areas: [
      { k: "Product design", g: "person", t: "I design the moments AI hands work back to a person.", e: "Liv's handoff to a banker. State Affairs' analyst check." },
      { k: "Prototyping", g: "code", t: "I prototype in the stack the product ships in.", e: "Custoria in Swift. This site in Next.js." },
      { k: "Agent-assisted engineering", g: "robot", t: "I design the system by hand and build with agents." },
      { k: "Systems for agents", g: "book", t: "I build design systems agents can read.", e: "Agent Pit Stop: 16 components." },
      { k: "Evals", g: "check", t: "I score fresh agents, fix the system and rerun.", stats: [["0 → 10", "of 10 correct screens"], ["61 → 84", "of 84 checks passing"]] },
      { k: "Working agreements", g: "branch", t: "Rules live in the repo. Checks run before shipping.", e: "On this site the build must pass before every push." },
    ],
    flow: ["Design", "Rules", "Build", "Review", "Test", "Eval"],
  };
  const processView = () => `<section class="proc" id="proc" hidden><div class="plead"><span class="k">AI practice</span><h2>${PROCESS.title}</h2><p>${PROCESS.lead}</p></div>
      <ol class="psteps">${PROCESS.areas.map((a) => `<li>${dots(a.g)}<span class="k">${a.k}</span><h3>${a.t}</h3>${a.e ? `<p class="eg">${a.e}</p>` : ""}${
        a.stats ? `<div class="stats two">${a.stats.map(([b, c]) => `<div class="stat"><b>${b}</b><span class="k">${c}</span></div>`).join("")}</div>` : ""}</li>`).join("")}</ol>
      <div class="phow"><span class="k">How I work</span><p class="pflow mono">${PROCESS.flow.join("<i>→</i>")}</p></div></section>`;
  const seg = (c, s, i) => `<section class="seg${i ? "" : " on"}">
      <span class="k">${s.k}</span>
      <h2>${s.t}</h2>${s.p ? `<p>${s.p}</p>` : ""}
      ${s.by ? `<div class="by"><span class="k">${s.by[0]}</span><ul class="chips${s.by[2] ? " rows" : ""}">${s.by[1].map((n, j) => (s.by[2] && j === s.by[2] ? `<li class="br" role="presentation"></li>` : "") + chip(n)).join("")}</ul></div>` : ""}
      ${s.call ? `<ul class="pts call">${s.call.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join("")}</ul>` : ""}
      ${s.pts ? `<ul class="pts icons">${s.pts.map(([a, b, g]) => `<li>${glyph(g)}<b>${a}</b><span>${b}</span></li>`).join("")}</ul>` : ""}
      ${s.stats ? `<div class="stats${s.stats.length > 1 ? " two" : ""}">${s.stats.map(([a, b]) => `<div class="stat"><b data-count>${a}</b><span class="k">${b}</span></div>`).join("")}</div>` : ""}
      ${s.rows ? meta(s.rows) : ""}${s.link ? `<a class="seglink" href="${s.link[1]}" target="_blank" rel="noopener">${s.link[0]} <span>↗</span></a>` : ""}${
        s.cta ? `<a class="stepcta" href="${s.cta[1]}" target="_blank" rel="noopener">${MARK[s.cta[2]] ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${MARK[s.cta[2]].path}"/></svg>` : ""}<span>${s.cta[0]}</span><i>↗</i></a>` : ""}${s.tag ? `<span class="k tagline">${s.tag}</span>` : ""}</section>`;
  const views = {
    case: (i) => { const c = cases[i]; return `<div class="story ${c.g}"><div class="pane grad grain" id="pane">${c.steps.map((s, j) => `<div class="layer${j ? "" : " on"}">${s.m}</div>`).join("")}</div>
        <div class="col">${c.steps.map((s, j) => seg(c, s, j)).join("")}</div></div>`; },
    more: () => `<div class="morev"><div class="mtop st"><span class="k">What's more</span><h2>Projects built with care, for the love of the game.</h2>
        <div class="cards">${more.map((p) => `<a class="pcard" href="${p.href}" target="_blank" rel="noopener"><img class="${p.c || ""}" data-src="${p.img}" alt="" /><div><h3>${p.t}</h3><p>${p.d}</p><span class="k">${p.k}</span></div></a>`).join("")}</div>
        <button class="procbtn mono" id="procbtn" aria-expanded="false" aria-controls="proc"><span>My AI process</span><b>↓</b></button></div>${processView()}</div>`,
    exp: () => `<div class="pad st"><span class="k">Experience</span><h2>Seven years across healthcare, fintech and govtech.</h2>
        <ul class="roles">${roles.map((r) => `<li><i class="mk" style="--mk:url(/board/mk-${r[2]}.png)" aria-hidden="true"></i><span>${r[0]}<i class="role">, ${r[1]}</i></span></li>`).join("")}</ul></div>`,
    about: () => `<div class="pad st aboutv"><img class="avatar" data-src="av" alt="Anton Castro" /><span class="k" style="margin-top:20px"><i class="dot"></i>Founding Design Engineer at Custoria Labs · San Francisco</span>
        <h2 style="font-size:32px;text-wrap:wrap">Designing products<br />for high-stakes work,<br />that build <em>trust</em>.</h2>
        <button class="procbtn mono" id="biobtn" aria-expanded="false" aria-controls="bio"><b aria-hidden="true"></b><span>Bio</span></button>
        <div class="ascroll" id="ascroll"><div class="bio" id="bio">${BIO.map((p) => `<p>${p.replace(/\[([^\]|]+)\|(\w+)\]/g, '<button class="hv" data-k="$2">$1</button>')}</p>`).join("")}</div><div class="colo" id="colo"><span class="k">Technology</span><dl class="meta"><dt>Framework</dt><dd><a href="https://nextjs.org/" target="_blank" rel="noopener">Next.js</a> 15.5</dd><dt>Runtime</dt><dd><a href="https://react.dev/" target="_blank" rel="noopener">React</a> 19.2</dd><dt>Language</dt><dd><a href="https://www.typescriptlang.org/" target="_blank" rel="noopener">TypeScript</a> 5.9</dd><dt>Styling</dt><dd>CSS, <a href="https://tailwindcss.com/" target="_blank" rel="noopener">Tailwind CSS</a> 4</dd><dt>Motion</dt><dd>A vanilla JavaScript engine, no animation library</dd><dt>3D</dt><dd><a href="https://threejs.org/" target="_blank" rel="noopener">three.js</a></dd><dt>Icons</dt><dd><a href="https://simpleicons.org/" target="_blank" rel="noopener">Simple Icons</a> and official brand files</dd><dt>Build tool</dt><dd>Next.js built-in</dd><dt>Hosting</dt><dd><a href="https://vercel.com/" target="_blank" rel="noopener">Vercel</a></dd><dt>Deployment</dt><dd>Git-based continuous deployment from GitHub</dd><dt>Built with</dt><dd><a href="https://claude.ai/" target="_blank" rel="noopener">Claude</a>, designed by hand</dd></dl></div></div>
        <div class="iconrow">
          <a href="https://www.linkedin.com/in/antoncastroe/" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn"><i class="inbug" aria-hidden="true"></i></a>
          <a href="https://github.com/acaspx" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${siGithub.path}"/></svg></a>
          <a href="mailto:ac.design.px@gmail.com" aria-label="Email Anton" title="Email"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm0 2.4V17h16V7.4l-8 5.6-8-5.6ZM18.3 7H5.7l6.3 4.4L18.3 7Z"/></svg></a>
          <i class="sep" aria-hidden="true"></i>
          <a href="https://chatgpt.com/?q=${ASK}" target="_blank" rel="noopener" aria-label="Ask ChatGPT for a summary of Anton's professional bio" title="Summarize my bio in ChatGPT"><svg viewBox="${CHATGPT.box}" aria-hidden="true"><path fill-rule="evenodd" d="${CHATGPT.path}"/></svg></a>
          <a href="https://claude.ai/new?q=${ASK}" target="_blank" rel="noopener" aria-label="Ask Claude for a summary of Anton's professional bio" title="Summarize my bio in Claude"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${siClaude.path}"/></svg></a>
        </div></div>`,
  };
  const sizes = { case: [1000, 620], more: [940, 530], process: [940, 900], exp: [520, 516], about: [580, 800], bio: [580, 860] };

  /* ---------- Sheet ---------- */
  const sheet = $("#sheet"), inner = $("#inner"), scrim = $("#scrim"), hud = $("#hud");
  let origin = null, lastFocus = null, idx = 0, step = 0, pushed = false, closeT = 0, closing = null, wakeLed = () => {};
  const behind = ["#main", "#mbtn", "#menu", "#tgl"].map((s) => $(s)).filter(Boolean);     // everything under an open card: out of reach of Tab and screen readers while it is open
  const NAMES = { about: "About Anton Castro", more: "What's more", exp: "Experience" };
  /* Warm a case before it is opened, so its pictures are already here: all of them when its tile is pointed at, focused or touched,
     and the first two of every case once the board is idle (skipped for visitors who have asked their browser to save data). */
  const warmed = new Set();
  const warm = (i, n = 99) => { const c = cases[i]; if (!c) return;
    c.steps.flatMap((s) => [...(s.m || "").matchAll(/data-src="(\w+)"/g)].map((m) => m[1])).slice(0, n).forEach((k) => {
      if (warmed.has(k) || !A[k]) return; warmed.add(k); const im = new Image(); im.decoding = "async"; im.src = A[k]; }); };
  $$(".work[data-i]").forEach((cell) => ["pointerenter", "focusin", "touchstart"].forEach((ev) => cell.addEventListener(ev, () => warm(+cell.dataset.i), { passive: true, once: true })));
  if (!(navigator.connection && navigator.connection.saveData)) { const first = () => cases.forEach((_, i) => warm(i, 2));
    window.requestIdleCallback ? requestIdleCallback(first, { timeout: 4000 }) : setTimeout(first, 2500); }
  const place = (r, rad) => Object.assign(sheet.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", borderRadius: rad });
  const target = (kind) => { const [w, h] = sizes[kind], m = innerWidth < 861 ? 8 : 24, W = Math.min(w, innerWidth - m * 2), H = innerWidth < 861 ? innerHeight - m * 2 : Math.min(h, innerHeight - m * 2);
    return { left: (innerWidth - W) / 2, top: (innerHeight - H) / 2, width: W, height: H }; };
  const shape = () => target(sheet.classList.contains("proc-open") ? "process" : sheet.classList.contains("bio-open") ? "bio" : sheet.dataset.kind);
  /* A marked word in the bio carries a small card with a picture; it trails the pointer a little, so it feels carried instead of stuck to it */
  const tip = document.createElement("div"); tip.className = "tip"; tip.setAttribute("role", "status"); tip.innerHTML = `<img alt="" /><div><b></b><span></span></div>`; document.body.append(tip);
  let tipFor = null, tx = 0, ty = 0, px = 0, py = 0, tipRaf = 0;
  const tipStep = () => { px += (tx - px) * (reduce ? 1 : .22); py += (ty - py) * (reduce ? 1 : .22); tip.style.translate = `${px}px ${py}px`; tipRaf = tipFor && (Math.abs(tx - px) > .3 || Math.abs(ty - py) > .3) ? requestAnimationFrame(tipStep) : 0; };
  const tipAim = (x, y) => { const h = tip.offsetHeight || 210; tx = Math.min(innerWidth - 232, Math.max(12, x + 16)); ty = y - h - 16 < 12 ? y + 22 : y - h - 16; if (!tipRaf) tipRaf = requestAnimationFrame(tipStep); };
  const tipHide = () => { tip.classList.remove("on"); if (tipFor) tipFor.classList.remove("on"); tipFor = null; };
  const tipShow = (el, x, y) => { const d = TIPS[el.dataset.k]; if (!d) return;
    if (tipFor !== el) { $("img", tip).src = A[d[0]]; $("b", tip).textContent = d[1]; $("span", tip).textContent = d[2]; if (tipFor) tipFor.classList.remove("on"); tipFor = el; el.classList.add("on"); tipAim(x, y); px = tx; py = ty; tip.style.translate = `${px}px ${py}px`; }
    tip.classList.add("on"); tipAim(x, y); };
  const fill = (kind, i) => { sheet.classList.remove("proc-open", "bio-open"); tipHide(); inner.innerHTML = views[kind](i); hydrate(inner); $$("[data-film]", inner).forEach(filmIn); idx = i; step = 0; inner.scrollTop = 0; sheet.dataset.kind = kind;
    sheet.setAttribute("aria-label", kind === "case" ? cases[i].label + " case study" : NAMES[kind] || "Details"); if (kind === "case") warm((i + 1) % cases.length, 2);   // the dialog's name; and the next case's first pictures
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
    if (closeT) { clearTimeout(closeT); closeT = 0; if (closing) closing.style.visibility = ""; closing = null; }   // a card was still closing: let this one take over, or its clean-up would hide the new card and leave the blur on
    const kind = cell.dataset.open, m = $(".m", cell);
    origin = cell; lastFocus = sheet.contains(document.activeElement) ? m : document.activeElement;
    fill(kind, +cell.dataset.i || 0); $("#hint").classList.add("gone");
    sheet.classList.remove("closing"); sheet.style.transition = "none"; sheet.style.display = "block"; inner.scrollTop = 0; place(m.getBoundingClientRect(), "22px");
    sheet.offsetWidth; sheet.style.transition = ""; cell.style.visibility = "hidden";
    place(target(kind), "26px"); sheet.classList.add("on"); scrim.classList.add("on");
    behind.forEach((el) => { el.inert = true; }); sheet.focus({ preventScroll: true });           // focus goes to the card itself, so Space and the arrows read it and Tab reaches Close first
    if (kind === "case" && !quiet) { history.pushState(null, "", "/work/" + cases[idx].slug); pushed = true; }
  };
  const close = (quiet) => { tipHide();
    if (!origin) return; const cell = origin; origin = null;
    if (sheet.dataset.kind === "case" && quiet !== true) { if (pushed) history.back(); else history.replaceState(null, "", "/"); } pushed = false;
    sheet.classList.remove("on"); sheet.classList.add("closing"); scrim.classList.remove("on");
    place(cell.getBoundingClientRect(), "22px"); behind.forEach((el) => { el.inert = false; }); wakeLed(); closing = cell;
    closeT = setTimeout(() => { closeT = 0; closing = null; sheet.style.display = "none"; inner.innerHTML = ""; hud.innerHTML = ""; cell.style.visibility = ""; lastFocus && lastFocus.focus({ preventScroll: true }); }, reduce ? 0 : 360);
  };
  const go = (i, quiet) => { i = (i + cases.length) % cases.length; inner.classList.add("swap"); if (!quiet) history.replaceState(null, "", "/work/" + cases[i].slug);
    setTimeout(() => { if (!origin) return void inner.classList.remove("swap");                      // the card was closed while this was waiting
      sheet.classList.remove("on"); fill("case", i); origin.style.visibility = ""; origin = $(`.work[data-i="${i}"]`); origin.style.visibility = "hidden";
      sheet.offsetWidth; sheet.classList.add("on"); inner.classList.remove("swap"); }, reduce ? 0 : 150); };
  $$("[data-open]").forEach((cell) => { const m = $(".m", cell);
    m.addEventListener("click", (e) => { if (e.target.closest(".arrow")) return; open(cell); });
    m.addEventListener("keydown", (e) => { if (m.tagName !== "BUTTON" && (e.key === "Enter" || e.key === " ") && e.target === m) { e.preventDefault(); open(cell); } }); });
  $("#close").addEventListener("click", () => close()); scrim.addEventListener("click", () => close());
  hud.addEventListener("click", (e) => { const g = e.target.closest("[data-go]"), s = e.target.closest("[data-step]"); if (g) go(+g.dataset.go); else if (s) toStep(+s.dataset.step); });
  addEventListener("keydown", (e) => { if (!origin) return; if (e.key === "Escape") return close(); if (sheet.dataset.kind !== "case") return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") go(idx + (e.key === "ArrowRight" ? 1 : -1));
    if (e.key === " " && e.target.closest && e.target.closest("a, button, input, textarea, select, summary")) return;   // Space on a focused button or link presses it; it only turns the page from the card itself
    if (["ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); toStep(step + 1); }
    if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); toStep(step - 1); } });
  addEventListener("resize", () => { if (!origin) return; sheet.style.setProperty("--sh", shape().height + "px"); place(shape(), "26px"); });
  /* What's more → My AI process: the card grows taller, the projects shrink into a strip that stays put, and the write-up scrolls beneath */
  const toggleProcess = (on) => { const proc = $("#proc", inner), btn = $("#procbtn", inner); if (!proc) return;
    if (on) proc.hidden = false; sheet.offsetWidth; sheet.classList.toggle("proc-open", on); btn.setAttribute("aria-expanded", on); $("span", btn).textContent = on ? "Hide my AI process" : "My AI process";
    place(shape(), "26px"); inner.scrollTo({ top: on ? $(".cards", inner).offsetTop - 14 : 0, behavior: reduce ? "auto" : "smooth" }); if (!on) setTimeout(() => { if (!sheet.classList.contains("proc-open")) proc.hidden = true; }, reduce ? 0 : 450); };
  inner.addEventListener("click", (e) => { if (e.target.closest("#procbtn")) toggleProcess(!sheet.classList.contains("proc-open")); });
  /* About: "+ Bio" is the only thing that opens. The colophon always shows; the bio opens above it in the same scroller (#ascroll), so the colophon ends up at the bottom of the bio */
  const toggleBio = (on) => { const btn = $("#biobtn", inner); if (!btn) return; sheet.classList.toggle("bio-open", on); btn.setAttribute("aria-expanded", on);
    place(shape(), "26px"); $("#ascroll", inner).scrollTop = 0; if (!on) tipHide(); };
  inner.addEventListener("click", (e) => { if (e.target.closest("#biobtn")) return toggleBio(!sheet.classList.contains("bio-open"));
    const el = e.target.closest(".hv"); if (el) { const r = el.getBoundingClientRect(); tipFor === el && !fine ? tipHide() : tipShow(el, r.left, r.top); } else if (tipFor && !fine) tipHide(); });
  inner.addEventListener("pointermove", (e) => { if (e.pointerType === "touch") return; const el = e.target.closest(".hv"); el ? tipShow(el, e.clientX, e.clientY) : tipFor && tipHide(); });
  inner.addEventListener("pointerleave", (e) => { if (e.pointerType !== "touch") tipHide(); });
  inner.addEventListener("focusin", (e) => { const el = e.target.closest(".hv"); if (el && el.matches(":focus-visible")) { const r = el.getBoundingClientRect(); tipShow(el, r.left, r.top); } });
  inner.addEventListener("focusout", (e) => { if (e.target.closest(".hv")) tipHide(); });
  inner.addEventListener("scroll", tipHide, { passive: true, capture: true });

  /* ---------- Menu: a list of every card. Sheets open from their tile; hover-only cards are held open; links and copy just run ---------- */
  const MENU = [["About", ".name"], ["State Affairs", ".work[data-i='0']"], ["Custoria", ".work[data-i='1']"], ["Augmedix", ".work[data-i='2']"], ["Rocket", ".work[data-i='3']"],
    ["What's more", ".pager"], ["AI process", ".pager", "process"], ["Experience", ".exp"], ["GitHub", ".tag", "peek"], ["San Francisco", ".clock", "peek"], ["Résumé", ".resume", "link"], ["Email", ".email", "link"]];
  const mbtn = $("#mbtn"), menu = $("#menu"), isMenu = () => document.body.classList.contains("menu-open");
  menu.innerHTML = `<ol>${MENU.map(([l], i) => `<li><button data-m="${i}" style="--i:${i}" tabindex="-1"><span>${l}</span></button></li>`).join("")}</ol>`;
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
  let half = false;                                                                           // with no pointer on a tile the slow drift updates every other frame, which halves its cost and looks the same
  const drift = (now) => { if (!origin && !document.hidden && (washes.some((s) => s.tx !== null) || (half = !half))) { const t = now / 1000;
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

  /* ---------- Nameplate: a wall of 2×2 dot cells; the name is lit cells. Dark draws it as coloured lights.
     Paper draws the same grid as a soft grey screen: ink dots that swell where the name is, with a blurred edge,
     and a dark blob that follows the pointer. ---------- */
  (() => {
    const cv = $("#led"), ctx = cv.getContext("2d"), plate = cv.parentElement;
    const F = { A: "01110100011000111111100011000110001", N: "10001110011010110011100011000110001", T: "11111001000010000100001000010000100",
                O: "01110100011000110001100011000101110", C: "01110100011000010000100001000101110", S: "01111100001000001110000010000111110",
                R: "11110100011000111110101001001010001" };
    const lines = ["ANTON", "CASTRO"], LINE = 10, textH = (lines.length - 1) * LINE + 7;     // 7-cell letters, 3-cell gap between lines
    let COLS = 82; const lit = new Set();
    lines.forEach((word, li) => { let x = 0; for (const ch of word) {
        for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) if (F[ch][r * 5 + c] === "1") lit.add((x + c) + "," + (li * LINE + r)); x += 6; } });
    let W = 0, H = 0, rows = 0, cell = 0, dpr = 1, ox = 0, oy = 0, mx = -999, my = -999, t0 = performance.now(), running = true, halo = new Float32Array(0), last = 0, seen = true; const rings = [];
    const isPaper = () => document.body.dataset.theme === "paper";
    const size = () => { const b = plate.getBoundingClientRect(); if (!b.width) return; dpr = Math.min(devicePixelRatio || 1, 3);
      W = b.width; H = b.height; cv.width = W * dpr; cv.height = H * dpr; COLS = Math.round(W / 4.5); cell = W / COLS; rows = Math.ceil(H / cell);
      ox = Math.round((isPaper() ? 12 : 18) / cell); oy = Math.round((H / cell - textH) / 2);
      halo = new Float32Array(COLS * rows);                                           // Paper: how much ink each cell takes from the name, 1 on a letter and fading over three cells
      for (let y = 0; y < rows; y++) for (let x = 0; x < COLS; x++) { let best = 9; for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (lit.has((x + i - ox) + "," + (y + j - oy))) best = Math.min(best, Math.hypot(i, j));
        halo[y * COLS + x] = best === 0 ? 1 : best < 9 ? Math.exp(-(best * best) / 2.6) * .6 : 0; }
      if (!running) { running = true; requestAnimationFrame(draw); } };           // resizing clears the canvas, so repaint when the loop is idle (reduced motion)              // left edge lines up with the text below
    new ResizeObserver(size).observe(plate); size();
    const hue = (u) => u < .5 ? 232 - (u / .5) * 40 : 192 - ((u - .5) / .5) * 82;          // blue → cyan → green
    const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
    const draw = (now) => {
      if (!reduce && (origin || !seen)) { running = false; return; }                      // a card is open over the board, or the nameplate is off screen: stop drawing until woken
      if (!reduce && mx < -900 && !rings.length && now - t0 > 1500 && now - last < 30) return void requestAnimationFrame(draw);   // left alone it twinkles at about 30 frames a second; under the pointer it runs at full rate
      last = now;
      const t = (now - t0) / 1000, on = reduce ? 1 : Math.min(1, t / 1.4);                // power-on sweep
      const paper = isPaper(); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = paper ? "#dedbd4" : "#020308"; ctx.fillRect(0, 0, W, H);
      const d = cell * .3, g = cell * .08, rad = d / 2;
      while (rings.length && now - rings[0].t > 1400) rings.shift();
      for (let y = 0; y < rows; y++) for (let x = 0; x < COLS; x++) {
        const u = x / (COLS - 1), v = y / Math.max(1, rows - 1);
        const wave = .5 + .5 * Math.sin(u * 7 + t * .7 + Math.sin(v * 3 + t * .4) * 1.4);
        const vig = Math.min(1, Math.sin(Math.PI * u) * 2.4) ** .7 * (.6 + .4 * Math.sin(Math.PI * v));
        const tw = .75 + .25 * Math.sin(t * 2.2 + hash(x, y) * 40);
        if (paper) { const qx = x * cell + cell / 2, qy = y * cell + cell / 2, dm = Math.hypot(qx - mx, qy - my), ang = Math.atan2(qy - my, qx - mx);
          const R = 40 * (1 + .18 * Math.sin(ang * 3 + t * 1.3) + .1 * Math.sin(ang * 5 - t * .9));                 // the blob is never a clean circle
          let k = 1 / (1 + Math.exp((dm - R) / 3.2));
          for (const r of rings) { const age = (now - r.t) / 1400, dist = Math.hypot(qx - r.x, qy - r.y) - age * W * .9; k += Math.exp(-(dist * dist) / 300) * (1 - age) * .7; }
          const h = u <= on + .02 ? halo[y * COLS + x] : 0; k = Math.min(1, Math.max(k * .94, h, .09 + .05 * hash(x, y) + .02 * Math.sin(t * 1.1 + hash(x, y) * 30)));
          ctx.fillStyle = `hsl(40, ${7 - k * 5}%, ${80 - k * 65}%)`; const d2 = cell * .3, g2 = cell * .08, r2 = d2 / 2 * (.84 + .4 * k);
          for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.arc(x * cell + g2 + d2 / 2 + i * (d2 + cell * .12), y * cell + g2 + d2 / 2 + j * (d2 + cell * .12), r2, 0, 6.2832); ctx.fill(); }
          continue; }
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
      if (!reduce) requestAnimationFrame(draw); else running = false;
    };
    requestAnimationFrame(draw);
    wakeLed = () => { if (!running) { running = true; requestAnimationFrame(draw); } };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wakeLed(); }).observe(plate);
    new MutationObserver(() => { t0 = performance.now(); size(); if (!running) { running = true; requestAnimationFrame(draw); } }).observe(document.body, { attributes: true, attributeFilter: ["data-theme"] });
    const tile = cv.closest(".cell"), at = (e) => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    tile.addEventListener("pointermove", (e) => { [mx, my] = at(e); });
    tile.addEventListener("pointerenter", (e) => { const [x, y] = at(e); rings.push({ x, y: Math.min(H, Math.max(0, y)), t: performance.now() }); });
    tile.addEventListener("pointerleave", () => { mx = my = -999; });
  })();
}
