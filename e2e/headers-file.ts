/**
 * The `_headers` file of Cloudflare (public/_headers, copied into dist/): a line without
 * indentation is a path pattern, the indented lines below it are `Name: value` headers for it, and
 * `! Name` removes a header an earlier rule set. `*` matches any text, `:name` one path segment.
 * Every matching rule applies in order; a header set twice is joined with a comma, as Cloudflare
 * does. The static server of the end-to-end tests and the tests of the build read it with this.
 */

interface Rule {
  pattern: RegExp;
  set: [string, string][];
  detach: string[];
}

const toPattern = (path: string) =>
  new RegExp(
    `^${path
      .split(/(\*|:\w+)/)
      .map((part) =>
        part === '*'
          ? '.*'
          : part.startsWith(':')
            ? '[^/]+'
            : part.replace(/[.+?^${}()|[\]\\]/g, '\\$&'),
      )
      .join('')}$`,
  );

export function parseHeaders(text: string): Rule[] {
  const rules: Rule[] = [];
  for (const line of text.split('\n')) {
    if (line.trim() === '' || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) {
      rules.push({ pattern: toPattern(line.trim()), set: [], detach: [] });
      continue;
    }
    const rule = rules.at(-1);
    if (!rule) throw new Error(`Header before any path in _headers: ${line.trim()}`);
    const detach = /^\s*!\s*(\S+)\s*$/.exec(line);
    if (detach) {
      rule.detach.push(detach[1]!.toLowerCase());
      continue;
    }
    const header = /^\s*([^:\s]+):\s*(.*)$/.exec(line);
    if (!header) throw new Error(`Not a header in _headers: ${line.trim()}`);
    rule.set.push([header[1]!.toLowerCase(), header[2]!.trim()]);
  }
  return rules;
}

/** The headers of the response to `path`, names in lower case. */
export function headersFor(rules: Rule[], path: string): Record<string, string> {
  const headers: Record<string, string> = {};
  for (const rule of rules) {
    if (!rule.pattern.test(path)) continue;
    for (const name of rule.detach) delete headers[name];
    for (const [name, value] of rule.set) {
      headers[name] = headers[name] ? `${headers[name]}, ${value}` : value;
    }
  }
  return headers;
}
