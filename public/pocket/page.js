// Takes the text of the page from Firestore, where it is edited. The file has
// the one that was current when it was made, for whoever reads it without
// scripts and for the time until the answer is here.
import { pageElements } from './page_text.js';

const article = document.querySelector('article');
const { page, revision } = article.dataset;
const origin = location.hostname === '127.0.0.1'
  ? 'http://127.0.0.1:8080' // the emulator's, as on the owner's page
  : 'https://firestore.googleapis.com';

try {
  const response = await fetch(`${origin}/v1/projects/potato-pocket/databases/(default)/documents/pages/${page}`);
  const { fields } = response.ok ? await response.json() : {};
  if (fields && Number(fields.revision.integerValue) > Number(revision)) {
    const [title, ...rest] = pageElements(fields.text.stringValue);
    article.querySelector('.updated').textContent = updated(fields.publishedAt.timestampValue);
    article.replaceChildren(title, article.querySelector('.updated'), ...rest);
  }
} catch (error) {
  console.warn('The page as it was made:', error);
}

function updated(time) {
  return `Updated ${new Date(time).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`;
}
