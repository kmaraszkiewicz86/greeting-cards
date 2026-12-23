import template from './christmas.html?raw';
import sceneUrl from '../../../assets/christmas/christmas-scene.jpg';
import photoUrl from '../../../assets/christmas/greeting-photo-makeup.png';
import { openGift } from './gift';
import './christmas.css';

/**
 * Renders the Christmas card and connects its gift to the greeting dialog.
 * @param container The element that receives the page content.
 */
export function mount(container: HTMLElement): void {
  document.title = 'Świąteczna niespodzianka · Kartki z życzeniami';
  container.innerHTML = template;

  const scene = container.querySelector<HTMLImageElement>('.scene-image');
  const photo = container.querySelector<HTMLImageElement>('.greeting-photo');
  const gift = container.querySelector<HTMLButtonElement>('.gift');
  const lid = container.querySelector<HTMLElement>('.gift-lid');
  const greeting = container.querySelector<HTMLDialogElement>('.greeting');

  if (!scene || !photo || !gift || !lid || !greeting) {
    throw new Error('The Christmas card is missing a required element.');
  }

  scene.src = sceneUrl;
  photo.src = photoUrl;

  gift.addEventListener('click', () => {
    // Animate the gift before showing the photo and greeting.
    void openGift(gift, lid, greeting);
  });

  greeting.addEventListener('close', () => {
    // Return keyboard focus to the button that opened the dialog.
    gift.focus();
  });
}
