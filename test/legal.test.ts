/** Details of the operator in the legal texts: filled in, open or not applicable (website D7). */
import { describe, expect, it } from 'vitest';
import { fillIn } from '../src/legal/fill-in.ts';
import { placeholder } from '../src/site.ts';

const html = `<h2 id="provider">Provider</h2>
<p>{{name}}<br>
{{legalForm}}<br>
{{street}}</p>
<h2 id="represented">Represented by</h2>
<p>{{representedBy}}</p>
<h2 id="register">Register and VAT ID</h2>
<p>{{register}}<br>
{{vatId}}</p>
<h2 id="last">Responsible</h2>
<p>{{responsible}}</p>`;
const values = {
  name: 'A & B',
  legalForm: null,
  street: placeholder('Street'),
  representedBy: null,
  register: null,
  vatId: 'DE000000000',
  responsible: null,
};

describe('Angaben des Betreibers in den Rechtstexten', () => {
  it('leaves out a line that does not apply, and a heading with nothing under it', () => {
    expect(fillIn(html, 'x.md', values).trim()).toBe(`<h2 id="provider">Provider</h2>
<p>A &amp; B<br>
[Street]</p>
<h2 id="register">Register and VAT ID</h2>
<p>DE000000000</p>`);
  });

  it('refuses an unknown field', () => {
    expect(() => fillIn('<p>{{nmae}}</p>', 'x.md', values)).toThrow('Unknown field {{nmae}}');
  });
});
