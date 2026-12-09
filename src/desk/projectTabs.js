/**
 * Where an arrow, Home or End key moves focus in a row of `count` tabs,
 * wrapping at either end. Returns -1 for any other key, so the key is left
 * alone.
 */
export function tabIndexForKey(key, current, count) {
  if (count < 1) return -1;
  switch (key) {
    case "ArrowRight":
      return (current + 1) % count;
    case "ArrowLeft":
      return (current - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return -1;
  }
}

/**
 * Which project is in view on the long Projects page: the last one whose top
 * has reached the top of the scroller (within `gap` px). Once the page is
 * scrolled to the bottom, the last project counts as in view even if its top
 * never got that high. `tops` are each project's offset from the top of the
 * scrolling content, in page order.
 */
export function projectInView(tops, scrollTop, viewHeight, scrollHeight, gap = 24) {
  if (tops.length === 0) return -1;
  const scrolls = scrollHeight - viewHeight > 2;
  if (scrolls && scrollTop > 0 && scrollTop + viewHeight >= scrollHeight - 2) {
    return tops.length - 1;
  }
  let index = 0;
  for (let i = 0; i < tops.length; i += 1) {
    if (tops[i] <= scrollTop + gap) index = i;
  }
  return index;
}
