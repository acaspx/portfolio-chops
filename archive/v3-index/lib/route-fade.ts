/**
 * The route template fades every new page in. Closing a case that was opened by a
 * direct link swaps the page underneath for the real homepage, which looks identical:
 * fading that in would read as a flicker. The sheet calls skipRouteFade() just before
 * that swap, and the template skips its fade for anything mounting in the next moment.
 */
let skipUntil = 0;

export function skipRouteFade() {
  skipUntil = Date.now() + 800;
}

export function shouldSkipRouteFade() {
  return Date.now() < skipUntil;
}
