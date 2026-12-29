// Reads the texts of our own pages: `#` and `##` headings, paragraphs, lists
// of `-` items, `**bold**` and `[words](address)`. The app reads them the same
// way (lib/src/features/pages/domain/page_text.dart); ../test/page_text.json
// holds both to the same answers. ../reports/ has a copy for the preview.

const isHeading = (line) => line.startsWith('# ') || line.startsWith('## ');

/** Blocks: { type: 'heading', level, spans }, { type: 'paragraph', spans }, { type: 'list', items }. */
export function readPageText(text) {
  const blocks = [];
  let paragraph = [];
  let items = [];
  const endParagraph = () => {
    if (paragraph.length) blocks.push({ type: 'paragraph', spans: spansOf(paragraph.join(' ')) });
    paragraph = [];
  };
  const endList = () => {
    if (items.length) blocks.push({ type: 'list', items: items.map(spansOf) });
    items = [];
  };
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    const isItem = line.startsWith('- ');
    // A line under an item goes on with it: texts are wrapped.
    if (items.length && line && !isItem && !isHeading(line)) {
      items[items.length - 1] += ` ${line}`;
      continue;
    }
    if (!isItem) endList();
    if (!line) endParagraph();
    else if (isHeading(line)) {
      endParagraph();
      const level = line.startsWith('## ') ? 2 : 1;
      blocks.push({ type: 'heading', level, spans: spansOf(line.slice(level + 1).trim()) });
    } else if (isItem) {
      endParagraph();
      items.push(line.slice(2).trim());
    } else paragraph.push(line);
  }
  endParagraph();
  endList();
  return blocks;
}

/** Spans: { text }, with `bold` or `link` where there is one. */
function spansOf(text) {
  const spans = [];
  let from = 0;
  const plain = (to) => { if (to > from) spans.push({ text: text.slice(from, to) }); };
  for (const mark of text.matchAll(/\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    const [whole, bold, words, address] = mark;
    // An address of another kind is no link: it stays as typed.
    if (bold === undefined && !isAddress(address)) continue;
    plain(mark.index);
    spans.push(bold === undefined ? { text: words, link: address } : { text: bold, bold: true });
    from = mark.index + whole.length;
  }
  plain(text.length);
  return spans;
}

/** A web page or a mail address, and a whole one: the app opens no other. */
function isAddress(address) {
  if (!/^(https|mailto):/i.test(address)) return false;
  try { return Boolean(new URL(address)); } catch { return false; }
}

/** What keeps a text from being published, in words; empty when nothing does. */
export function problemsOfPage(text) {
  const blocks = readPageText(text);
  const problems = [];
  if (blocks[0]?.type !== 'heading' || blocks[0].level !== 1) problems.push('It starts with its title, a line like "# Privacy policy".');
  if (blocks.length < 2) problems.push('There is nothing under the title.');
  if (text.length > 100000) problems.push('It is longer than 100,000 characters.');
  const open = [...text.matchAll(/\[([^\]]+)\](?!\()/g)].map(([whole]) => whole);
  if (open.length) problems.push(`Still to be filled in: ${[...new Set(open)].join(', ')}`);
  const addresses = [...text.matchAll(/\]\(([^)]*)\)/g)].map(([, address]) => address)
    .filter((address) => /\s|:$/.test(address) || !isAddress(address));
  if (addresses.length) problems.push(`A link needs a whole address that starts with https: or mailto:, unlike ${addresses.join(', ')}`);
  return problems;
}

/** The blocks as elements, for a browser. Text is set as text, never as markup. */
export function pageElements(text) {
  const element = (tag, ...children) => {
    const node = document.createElement(tag);
    node.append(...children);
    return node;
  };
  const inline = (spans) => spans.map((span) => {
    if (span.bold) return element('strong', span.text);
    if (!span.link) return span.text;
    const link = element('a', span.text);
    link.href = span.link;
    return link;
  });
  return readPageText(text).map((block) => {
    if (block.type === 'heading') return element(`h${block.level}`, ...inline(block.spans));
    if (block.type === 'paragraph') return element('p', ...inline(block.spans));
    return element('ul', ...block.items.map((item) => element('li', ...inline(item))));
  });
}
