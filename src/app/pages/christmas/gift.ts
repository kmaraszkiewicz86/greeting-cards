/**
 * Plays the lid animation before opening the greeting dialog.
 * @param gift The button that starts the reveal.
 * @param lid The element whose animation marks the end of the reveal.
 * @param greeting The dialog that contains the photo and greeting.
 */
export async function openGift(
  gift: { disabled: boolean; readonly classList: Pick<DOMTokenList, 'add' | 'remove'> },
  lid: { getAnimations(): ReadonlyArray<{ finished: Promise<unknown> }> },
  greeting: Pick<HTMLDialogElement, 'open' | 'showModal'>,
): Promise<void> {
  if (gift.disabled || greeting.open) {
    return;
  }

  gift.disabled = true;
  gift.classList.add('is-opening');

  try {
    const animations = lid.getAnimations();
    if (animations.length > 0) {
      await Promise.allSettled(animations.map(({ finished }) => finished));
    }

    greeting.showModal();
  } finally {
    gift.classList.remove('is-opening');
    gift.disabled = false;
  }
}
