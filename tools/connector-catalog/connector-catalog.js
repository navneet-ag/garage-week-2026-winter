import catalog from './catalog.js';
import tryOnForm from './try-on-form.js';

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k === 'class') node.className = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else if (v !== false && v !== undefined) node.setAttribute(k, v === true ? '' : v);
  });
  children.flat().forEach((c) => {
    if (c !== null && c !== undefined && c !== false) {
      node.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
  });
  return node;
}

function tryButton(connector, cls) {
  const status = el('span', { class: 'cc-error', role: 'alert' });
  const button = el('button', { type: 'button', class: `cc-btn ${cls}` }, 'Try it out on form');
  button.addEventListener('click', async (e) => {
    e.stopPropagation();
    button.disabled = true;
    button.textContent = 'Creating form…';
    status.textContent = '';
    try {
      window.open(await tryOnForm(connector), '_top');
    } catch (err) {
      status.textContent = err.message;
      button.disabled = false;
      button.textContent = 'Try it out on form';
    }
  });
  return el('div', { class: 'cc-try' }, button, status);
}

function openDialog(connector, opener) {
  const dialog = el('dialog', { class: 'cc-dialog', 'aria-labelledby': 'cc-dialog-title' });
  const close = () => dialog.close();
  dialog.append(
    el(
      'div',
      { class: 'cc-dialog-head' },
      el('img', { class: 'cc-icon', src: connector.icon, alt: '' }),
      el('h2', { id: 'cc-dialog-title' }, connector.name),
      el('button', {
        type: 'button', class: 'cc-close', 'aria-label': 'Close', onclick: close,
      }, '×'),
    ),
    el('p', { class: 'cc-dialog-body' }, connector.details),
    el(
      'div',
      { class: 'cc-dialog-actions' },
      el('button', { type: 'button', class: 'cc-btn cc-secondary', onclick: close }, 'Close'),
      tryButton(connector, 'cc-primary'),
    ),
  );
  dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
  dialog.addEventListener('close', () => { dialog.remove(); opener.focus(); });
  document.body.append(dialog);
  dialog.showModal();
}

function card(connector) {
  const open = (e) => openDialog(connector, e.currentTarget.closest('.cc-card'));
  const node = el(
    'article',
    {
      class: 'cc-card', tabindex: '0', role: 'button', 'aria-label': `${connector.name}: ${connector.summary}`,
    },
    el(
      'div',
      { class: 'cc-card-head' },
      el('img', { class: 'cc-icon', src: connector.icon, alt: '' }),
      el('h3', {}, connector.name),
    ),
    el('p', { class: 'cc-summary' }, connector.summary),
    tryButton(connector, 'cc-primary'),
  );
  node.addEventListener('click', (e) => { if (!e.target.closest('button')) open(e); });
  node.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target === node) { e.preventDefault(); open(e); }
  });
  return node;
}

export default function init(root = document.getElementById('app')) {
  const grid = el('div', { class: 'cc-grid' });
  const empty = el('p', { class: 'cc-empty', role: 'status', hidden: true }, 'No integrations match your search.');
  const render = (query = '') => {
    const q = query.trim().toLowerCase();
    const list = catalog.filter((c) => !q || `${c.name} ${c.summary}`.toLowerCase().includes(q));
    grid.replaceChildren(...list.map(card));
    empty.hidden = list.length > 0;
  };
  const search = el('input', {
    type: 'search', class: 'cc-search-input', placeholder: 'Search integrations', 'aria-label': 'Search integrations',
  });
  search.addEventListener('input', () => render(search.value));

  root.replaceChildren(
    el('h1', {}, 'Integrations'),
    el('p', { class: 'cc-sub' }, 'Send form submissions to the tools your team already uses. Pick an integration to see what it does and try it on a form.'),
    el(
      'div',
      { class: 'cc-bar' },
      el(
        'div',
        { class: 'cc-tabs', role: 'tablist' },
        el('button', {
          type: 'button', role: 'tab', 'aria-selected': 'true', class: 'cc-tab',
        }, 'All'),
      ),
      el('label', { class: 'cc-search' }, search),
    ),
    grid,
    empty,
  );
  render();
}
