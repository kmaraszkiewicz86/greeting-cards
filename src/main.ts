import { getPageLoader } from './app/pages';
import './styles.css';

const app = document.querySelector<HTMLElement>('#app');

if (app) {
  // Select the card associated with the current URL.
  const loadPage = getPageLoader(window.location.pathname);

  if (loadPage) {
    // Load the selected card module on demand.
    const page = await loadPage();
    // Render the selected card into the application container.
    page.mount(app);
  } else {
    document.title = '404 Not Found';
    app.innerHTML = '<section class="missing-page" lang="en"><h1>404 Not Found</h1></section>';
  }
}
