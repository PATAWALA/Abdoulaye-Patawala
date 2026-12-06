/**
 * Études de cas : l'admin édite des sections « titre + texte simple »,
 * le site public reçoit du HTML (<h2>titre</h2> puis le contenu).
 *
 * Texte simple :
 *   - une ligne vide sépare deux paragraphes ;
 *   - une ligne qui commence par « - » est une puce ;
 *   - **mot** met en gras.
 */

export interface CaseSection {
  title: string;
  body: string;
  /** Contenu ancien avec du HTML avancé : on le garde tel quel, sans le convertir. */
  raw?: boolean;
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const decode = (s: string) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&amp;/g, '&');

/** Vrai si le HTML ne contient que des balises simples qu'on sait convertir. */
const isSimple = (html: string) => !/<(?!\/?(p|ul|ol|li|strong|b|br)\b)[a-z!]/i.test(html);

function htmlToText(html: string): string {
  return decode(
    html
      .replace(/\r/g, '')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/?(strong|b)>/gi, '**')
      .replace(/<li[^>]*>\s*([\s\S]*?)\s*<\/li>/gi, '- $1\n')
      .replace(/<\/?(ul|ol)[^>]*>/gi, '\n')
      .replace(/<p[^>]*>\s*([\s\S]*?)\s*<\/p>/gi, '$1\n\n')
      .replace(/<[^>]+>/g, '')
  )
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function textToHtml(text: string): string {
  const inline = (s: string) => escapeHtml(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const out: string[] = [];

  for (const block of text.replace(/\r/g, '').split(/\n{2,}/)) {
    let para: string[] = [];
    let list: string[] = [];
    const flushPara = () => {
      if (para.length) out.push(`<p>${para.map(inline).join('<br />')}</p>`);
      para = [];
    };
    const flushList = () => {
      if (list.length) out.push(`<ul>${list.map((i) => `<li>${inline(i)}</li>`).join('')}</ul>`);
      list = [];
    };
    for (const raw of block.split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      if (/^[-•]\s+/.test(line)) {
        flushPara();
        list.push(line.replace(/^[-•]\s+/, ''));
      } else {
        flushList();
        para.push(line);
      }
    }
    flushPara();
    flushList();
  }
  return out.join('');
}

/** HTML enregistré → sections modifiables. */
export function parseSections(html: string | null | undefined): CaseSection[] {
  if (!html || !html.trim()) return [];
  return html
    .split('<h2>')
    .filter((chunk) => chunk.trim())
    .map((chunk) => {
      let title = '';
      let body = chunk;
      if (chunk.includes('</h2>')) {
        const [t, ...rest] = chunk.split('</h2>');
        title = decode(t.trim());
        body = rest.join('</h2>');
      }
      if (isSimple(body)) return { title, body: htmlToText(body) };
      return { title, body: body.trim(), raw: true };
    });
}

/** Sections modifiables → HTML pour le site public. */
export function sectionsToHtml(sections: CaseSection[]): string {
  return sections
    .filter((s) => s.title.trim() || s.body.trim())
    .map((s) => {
      const head = s.title.trim() ? `<h2>${escapeHtml(s.title.trim())}</h2>` : '';
      return head + (s.raw ? s.body : textToHtml(s.body));
    })
    .join('');
}
