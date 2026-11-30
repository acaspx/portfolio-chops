/**
 * Where the case-study sheet should grow from: the rect of the link that opened it.
 * Set by the link on click, read once by CaseSheet when it mounts. A module variable
 * is enough: there is one pointer and one sheet.
 */
export type Origin = { x: number; y: number };

let origin: Origin | null = null;

/** Call from a case link's onClick: records the centre of the clicked element. */
export function setCaseOrigin(el: Element) {
  const r = el.getBoundingClientRect();
  origin = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

/** Read and clear: a sheet reached any other way (back/forward) has no origin. */
export function takeCaseOrigin(): Origin | null {
  const o = origin;
  origin = null;
  return o;
}
