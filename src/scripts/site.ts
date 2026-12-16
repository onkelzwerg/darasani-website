/**
 * The one script of the website (website D2): root page, menu on the phone, contact form (D5).
 * Loaded as a file of
 * its own, so a CSP without 'unsafe-inline' is possible. It sets no cookies and uses no storage
 * (D8).
 */
import { initContact } from './contact.ts';
import { initMenu } from './menu.ts';
import { initRoot } from './root.ts';

initRoot(document, navigator, location);
initMenu(document);
initContact(document, (url) => location.assign(url));
