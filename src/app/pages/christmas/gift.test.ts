import { describe, expect, it, vi } from 'vitest';
import { openGift } from './gift';

/**
 * Creates test doubles for the gift button, animated lid, and greeting dialog.
 * @param finished The optional promise that signals the end of the animation.
 * @returns The controls needed to run the reveal.
 */
function createControls(finished?: Promise<void>) {
  return {
    gift: { disabled: false, classList: { add: vi.fn(), remove: vi.fn() } },
    lid: { getAnimations: vi.fn(() => finished ? [{ finished }] : []) },
    greeting: { open: false, showModal: vi.fn() },
  };
}

describe('openGift', () => {
  it('reveals the greeting only after the lid animation finishes', async () => {
    let finishAnimation!: () => void;
    const finished = new Promise<void>((resolve) => {
      finishAnimation = resolve;
    });
    const { gift, lid, greeting } = createControls(finished);

    const opening = openGift(gift, lid, greeting);
    expect(gift.disabled).toBe(true);
    expect(gift.classList.add).toHaveBeenCalledWith('is-opening');
    expect(greeting.showModal).not.toHaveBeenCalled();

    // Attempt a second activation while the lid is still animating.
    await openGift(gift, lid, greeting);
    expect(lid.getAnimations).toHaveBeenCalledTimes(1);

    finishAnimation();
    await opening;

    expect(greeting.showModal).toHaveBeenCalledOnce();
    expect(gift.classList.remove).toHaveBeenCalledWith('is-opening');
    expect(gift.disabled).toBe(false);
  });

  it('opens the greeting immediately when motion is reduced', async () => {
    const { gift, lid, greeting } = createControls();

    // Use a lid with no animation, as defined by the reduced motion styles.
    const opening = openGift(gift, lid, greeting);

    expect(greeting.showModal).toHaveBeenCalledOnce();
    expect(gift.disabled).toBe(false);
    await opening;
  });

  it('still opens the greeting if the animation is cancelled', async () => {
    const finished = Promise.reject<void>(new Error('Animation cancelled'));
    const { gift, lid, greeting } = createControls(finished);

    // Run the same reveal after the browser cancels the animation.
    await openGift(gift, lid, greeting);

    expect(greeting.showModal).toHaveBeenCalledOnce();
    expect(gift.disabled).toBe(false);
  });

  it('ignores a new activation while the greeting is already open', async () => {
    const { gift, lid, greeting } = createControls();
    greeting.open = true;

    // Try to reveal the gift while the greeting is already visible.
    await openGift(gift, lid, greeting);

    expect(lid.getAnimations).not.toHaveBeenCalled();
    expect(greeting.showModal).not.toHaveBeenCalled();
  });
});
