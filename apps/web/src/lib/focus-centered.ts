/**
 * Moves focus to `element` and centers it in the viewport, so fixed bars (like the place-order
 * bar) never cover it. Used when a form sends the user to its first invalid field.
 */
export function focusCentered(element: HTMLElement): void {
  element.scrollIntoView({ block: 'center' });
  element.focus({ preventScroll: true });
}
