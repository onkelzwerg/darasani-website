/**
 * The contact form (website D5, D10): shows the form, checks the fields when it is sent, shows
 * each error as text at its field (aria-invalid, aria-describedby) and moves the focus to the
 * first one. If everything is right it opens the prepared email and shows a notice with a link to
 * the same email, in case no email program opens. With an endpoint (stage 2) it posts instead.
 */
import { isLang } from '../i18n.ts';
import { composeMailto, type ContactFields } from './compose-mailto.ts';

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Whether the value of a field is acceptable; names of fields as in the form. */
const CHECKS: Record<string, (control: Control) => boolean> = {
  name: (c) => c.value.trim() !== '',
  school: (c) => c.value.trim() !== '',
  phone: (c) => c.value.trim() !== '',
  email: (c) => c.value.trim() === '' || EMAIL.test(c.value.trim()),
  message: (c) => c.value.trim() !== '',
  consent: (c) => (c as HTMLInputElement).checked,
};

/** Marks a field as wrong or right and links or unlinks its error text. */
function mark(doc: Document, control: Control, valid: boolean): void {
  const error = doc.getElementById(`${control.id}-error`);
  if (!error) return;
  error.hidden = valid;
  if (valid) {
    control.removeAttribute('aria-invalid');
    control.removeAttribute('aria-describedby');
  } else {
    control.setAttribute('aria-invalid', 'true');
    control.setAttribute('aria-describedby', error.id);
  }
}

export function initContact(doc: Document, open: (url: string) => void): void {
  const form = doc.querySelector<HTMLFormElement>('form[data-contact-form]');
  if (!form) return;
  form.hidden = false;

  const control = (name: string) => form.elements.namedItem(name) as Control;
  const done = form.querySelector<HTMLElement>('[data-contact-done]')!;
  const link = form.querySelector<HTMLAnchorElement>('[data-contact-mailto]')!;
  const lang = doc.documentElement.lang;

  // A field marked as wrong is checked again as soon as it changes.
  for (const name of Object.keys(CHECKS)) {
    const field = control(name);
    const recheck = () => {
      if (field.getAttribute('aria-invalid') === 'true') mark(doc, field, CHECKS[name]!(field));
    };
    field.addEventListener('input', recheck);
    field.addEventListener('change', recheck);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    done.hidden = true;
    if (control('website').value !== '') return; // only bots fill in the hidden field

    const wrong: Control[] = [];
    for (const [name, check] of Object.entries(CHECKS)) {
      const field = control(name);
      const valid = check(field);
      mark(doc, field, valid);
      if (!valid) wrong.push(field);
    }
    if (wrong.length > 0) {
      wrong[0]!.focus();
      return;
    }

    if (form.dataset.endpoint) {
      form.submit();
      return;
    }
    const value = (name: string) => control(name).value;
    const fields: ContactFields = {
      name: value('name'),
      role: value('role'),
      school: value('school'),
      phone: value('phone'),
      email: value('email'),
      message: value('message'),
    };
    const mailto = composeMailto(fields, isLang(lang) ? lang : 'en', form.dataset.to ?? '');
    link.href = mailto;
    done.hidden = false;
    done.focus();
    open(mailto);
  });
}
