"use client";

import { memo, useEffect, type CSSProperties } from "react";
import { mountBoard } from "@/lib/board/engine";
import type { Activity } from "@/lib/github";

/**
 * The board: the whole site as one cluster of tiles.
 *
 * This file is the static markup, rendered on the server. Everything the tiles do
 * (hover growth is CSS; the sheet, case stories, menu, LED nameplate, film, pager
 * and 3D bridge are code) is mounted once from lib/board/engine.js. Styles are in
 * app/board.css. The board lives in the root layout so it never remounts when the
 * address changes between / and /work/<slug>.
 */

type Area = [rowStart: number, colStart: number, rowEnd: number, colEnd: number];

const PITCH = 56; // one grid unit (48px) plus its gap (8px)

/** Grid position, hover size, and an entrance delay that sweeps left to right. */
function at(area: Area, vars: Record<string, string> = {}): CSSProperties {
  const [r0, c0, r1, c1] = area;
  const delay = Math.round((c0 - 1) * PITCH * 0.55 + (r0 - 1) * PITCH * 0.25);
  return { gridArea: `${r0} / ${c0} / ${r1} / ${c1}`, "--d": delay, ...vars } as CSSProperties;
}

const WORK = [
  { tone: "g-sa", area: [2, 7, 5, 10] as Area, label: "State Affairs", big: "$70M", small: "Series C", line: "Led the company's first AI product, from chatbot to analyst agent.", media: "browser", src: "sa_a" },
  { tone: "g-cu", area: [6, 7, 9, 10] as Area, label: "Custoria", big: "~150 users", small: "in 90 days", line: "Co-founded. An AI vault for valuables, shipped to the App Store in Swift.", media: "film", anchor: "tr", wide: true },
  { tone: "g-ax", area: [5, 10, 8, 13] as Area, label: "Augmedix", big: "$139M", small: "acquisition", line: "AI clinical documentation, scaled from one product to four.", media: "phone", src: "ax_a" },
  { tone: "g-rk", area: [8, 14, 11, 17] as Area, label: "Rocket", big: "−75%", small: "onboarding", line: "Founding designer on Liv, Rocket's conversational AI for homeowners.", media: "phone", src: "rk_a", anchor: "br" },
] as const;

const EXPERIENCE = [
  ["Custoria Labs", "2025 –"],
  ["State Affairs", "2026"],
  ["Augmedix", "2023 – 24"],
  ["Rocket", "2022 – 23"],
  ["ADL", "2021 – 22"],
  ["Intuit · EA", "2019 – 20"],
] as const;

function WorkMedia({ media, src }: { media: string; src?: string }) {
  if (media === "film") return <span className="film" data-film />;
  if (media === "browser")
    return (
      <span className="browser frame">
        <span className="bar"><i /><i /><i /></span>
        <img data-src={src} alt="" />
      </span>
    );
  return (
    <span className="phone frame">
      <span className="rail">
        <span className="screen"><img data-src={src} alt="" /></span>
      </span>
    </span>
  );
}

const Shell = memo(function Shell({ activity }: { activity: Activity | null }) {
  return (
    <>
      <main id="main" className="stage">
        <div className="board" id="grid">
          {WORK.map((w, i) => (
            <div
              key={w.label}
              className={`cell work grow ${w.tone}`}
              style={at(w.area, "wide" in w ? { "--hw": "400px", "--hh": "332px" } : { "--hw": "280px", "--hh": "360px" })}
              data-a={"anchor" in w ? w.anchor : undefined}
              data-open="case"
              data-i={i}
            >
              <button className="m grain" aria-label={`${w.label} case study`}>
                <span className="wash grad" />
                <span className="peek">
                  <span className="media"><WorkMedia media={w.media} src={"src" in w ? w.src : undefined} /></span>
                  <span className="open">↗</span>
                  <span className="more">{w.line}</span>
                </span>
                <span className="lab">{w.label}</span>
                <span className="plus" aria-hidden="true" />
                <span className="val">{w.big}<i>{w.small}</i></span>
              </button>
            </div>
          ))}

          <div className="cell name" style={at([1, 1, 5, 7])} data-open="about">
            <button className="m" aria-label="Anton Castro, about">
              <span className="plate">
                <img data-src="mosaic" alt="Anton Castro, set in a subway tile mosaic" />
                <canvas id="led" role="img" aria-label="Anton Castro, spelled in LED lights" />
              </span>
              <span className="txt">
                <small><i className="dot" />Custoria Labs · Founding Design Engineer</small>
                <span>Designing products for high-stakes work, where the real challenge is building <em>trust</em>.</span>
              </span>
            </button>
          </div>

          <div className={`cell tag${activity ? " grow" : ""}`} style={at([5, 1, 6, 4], { "--hw": "402px", "--hh": "146px" })}>
            <a className="m lit" href="https://github.com/acaspx" target="_blank" rel="noopener" aria-label="Design Engineer. GitHub activity for acaspx">
              <span className="lab">#Design&nbsp;Engineer</span>
              <span className="gh-mark">GitHub ↗</span>
              {activity && (
                <span className="peek gh">
                  <span className="months">
                    {activity.months.map((m) => (
                      <span key={m.col} style={{ left: m.col * 7 }}>{m.label}</span>
                    ))}
                  </span>
                  <span className="graph">
                    {activity.weeks.flatMap((week, c) =>
                      week.map((level, r) => <i key={`${c}-${r}`} data-l={level} style={{ "--c": c } as CSSProperties} />),
                    )}
                  </span>
                  <span className="ghfoot">
                    <span>@acaspx · last 12 months</span>
                    <span className="legend">Less&nbsp;<i data-l="0" /><i data-l="1" /><i data-l="2" /><i data-l="3" /><i data-l="4" />&nbsp;More</span>
                  </span>
                </span>
              )}
            </a>
          </div>

          <div className="cell clock grow" style={at([5, 4, 6, 7], { "--hw": "264px", "--hh": "226px" })} data-a="tr">
            <div className="m lit" aria-label="San Francisco: local time, with a 3D model of the Golden Gate Bridge you can drag to spin">
              <span className="peek" id="bridge" />
              <span className="lab">SF</span>
              <span className="t" id="time" suppressHydrationWarning>--:--</span>
            </div>
          </div>

          <div className="cell exp grow" style={at([5, 7, 6, 10], { "--hw": "216px", "--hh": "268px" })} data-open="exp">
            <button className="m lit" aria-label="Experience, open">
              <span className="lab">Experience</span>
              <span className="tri">▼</span>
              <ul className="peek">
                {EXPERIENCE.map(([company, years], n) => (
                  <li key={company} style={{ "--n": n } as CSSProperties}><span>{company}</span><span>{years}</span></li>
                ))}
              </ul>
            </button>
          </div>

          <div className="cell resume" style={at([9, 8, 10, 10])}>
            <a className="m" href="/resume.pdf" target="_blank" rel="noopener"><span>Résumé</span></a>
          </div>

          <div className="cell email" style={at([6, 13, 8, 16])}>
            <a
              className="m"
              id="mail"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=ac.design.px%40gmail.com"
              target="_blank"
              rel="noopener"
              aria-label="Email Anton: opens a new message in Gmail"
            >
              <span className="roll a"><span>Email me</span></span>
            </a>
          </div>

          <div className="cell pager grow" style={at([8, 10, 12, 14], { "--hh": "252px" })} data-open="more">
            <div className="m lit" role="button" tabIndex={0} aria-label="What's more, open">
              <span className="lab">What&apos;s more</span>
              <span className="pname" id="pname">Terrarium</span>
              <span className="shots" id="shots">
                <img className="on" data-src="tr" alt="Terrarium" />
                <img className="ps" data-src="ps" alt="Agent Pit Stop" />
                <img data-src="co" alt="Corral" />
              </span>
              <button className="arrow" id="next" aria-label="Next project"><span>→</span></button>
            </div>
          </div>
        </div>
      </main>

      <p className="hint" id="hint"><b>Hover</b> to peek · <b>Click</b> to open</p>

      <button className="mbtn" id="mbtn" aria-expanded="false" aria-controls="menu" aria-label="Menu">
        <span className="d4" aria-hidden="true"><i /><i /><i /><i /></span>
      </button>
      <nav className="menu" id="menu" aria-label="All cards" />
      <div className="menu-bg" />

      <button className="tgl" id="tgl" role="switch" aria-checked="true" aria-label="Dark mode">
        <span className="knob" />
        <svg className="sun" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <circle cx="8" cy="8" r="2.8" />
          <path d="M8 1.4v1.4M8 13.2v1.4M1.4 8h1.4M13.2 8h1.4M3.3 3.3l1 1M11.7 11.7l1 1M3.3 12.7l1-1M11.7 4.3l1-1" />
        </svg>
        <svg className="moon" viewBox="0 0 16 16" fill="currentColor">
          <path d="M13.6 9.9A6 6 0 0 1 6.1 2.4a.5.5 0 0 0-.66-.6 6.4 6.4 0 1 0 8.76 8.76.5.5 0 0 0-.6-.66Z" />
        </svg>
      </button>

      <div className="scrim" id="scrim" />
      <div className="sheet" id="sheet" role="dialog" aria-modal="true">
        <button className="close" id="close" aria-label="Close">✕</button>
        <div className="inner" id="inner" />
        <div className="hud" id="hud" />
      </div>
    </>
  );
});

export default function Board({ activity }: { activity: Activity | null }) {
  useEffect(() => {
    mountBoard();
  }, []);
  return <Shell activity={activity} />;
}
