// Separate enter and exit thresholds prevent flicker near the top of a page.
// Both states retain the original sticky header's document-flow height.
export const HEADER_FLOAT_ENTER = 64;
export const HEADER_FLOAT_EXIT = 24;

export function nextHeaderFloatingState(scrollY, wasFloating) {
  return wasFloating ? scrollY > HEADER_FLOAT_EXIT : scrollY >= HEADER_FLOAT_ENTER;
}
