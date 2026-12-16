/**
 * Menu on the phone (website D10): a button with aria-expanded opens the navigation as a full
 * area below the header. Escape and a chosen link close it again.
 */
export function initMenu(doc: Document): void {
  const header = doc.querySelector<HTMLElement>('[data-site-header]');
  const button = header?.querySelector<HTMLButtonElement>('[data-menu-button]');
  const nav = header?.querySelector<HTMLElement>('#site-nav');
  if (!header || !button || !nav) return;
  const label = button.querySelector<HTMLElement>('[data-menu-label]');

  const set = (open: boolean) => {
    button.setAttribute('aria-expanded', String(open));
    header.toggleAttribute('data-open', open);
    if (label) {
      label.textContent = (open ? button.dataset.labelClose : button.dataset.labelOpen) ?? '';
    }
  };

  button.hidden = false;
  button.addEventListener('click', () => set(button.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (event) => {
    if ((event.target as Element).closest('a')) set(false);
  });
  doc.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && header.hasAttribute('data-open')) {
      set(false);
      button.focus();
    }
  });
}
