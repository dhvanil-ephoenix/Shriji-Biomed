const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Escapes text for HTML. Every visitor-supplied value goes through this before reaching a template. */
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ENTITIES[c]);

/** Escaped, with line breaks kept (for the message body). */
export const escLines = (s: string) => esc(s).replace(/\r?\n/g, "<br>");

/** Collapses line breaks: for subject lines and display names, so input can't add mail headers. */
export const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

/** Fills `{key}` placeholders from messages. */
export const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (m, k: string) => vars[k] ?? m);
