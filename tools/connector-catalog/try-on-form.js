// Creates a test form in DA for a connector and returns its edit URL.
const DA_ADMIN = 'https://admin.da.live';
const ORG = 'navneet-ag';
const SITE = 'garage-week-2026-winter';
const FOLDER = 'test-forms';

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function buildFormJson(connector) {
  return {
    adaptiveform: '0.10.0',
    metadata: { grammar: 'json-formula-1.0.0', version: '1.0.0' },
    title: `${connector.name} test form`,
    action: '/api/submit',
    items: [{
      fieldType: 'text-input',
      label: { value: 'Text Input' },
      name: 'textInput',
    }],
    properties: {
      'fd:submit': {
        actionName: connector.actionName,
        [connector.actionName]: {},
      },
    },
  };
}

export function buildPage(connector) {
  const json = escapeHtml(JSON.stringify(buildFormJson(connector), null, 2));
  return `<body><header></header><main><div> <pre><code>${json}</code></pre></div></main><footer></footer></body>`;
}

async function getToken() {
  // The SDK's default export is a promise that resolves to { context, token, actions }.
  // eslint-disable-next-line import/no-unresolved
  const { default: sdkPromise } = await import('https://da.live/nx/utils/sdk.js');
  const sdk = await sdkPromise;
  if (!sdk.token) throw new Error('Not signed in to DA. Open this tool from da.live.');
  return sdk.token;
}

export default async function tryOnForm(connector) {
  const token = await getToken();
  const body = new FormData();
  body.append('data', new Blob([buildPage(connector)], { type: 'text/html' }));
  const path = `${ORG}/${SITE}/${FOLDER}/try-${connector.id}.html`;
  const resp = await fetch(`${DA_ADMIN}/source/${path}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body,
  });
  if (!resp.ok) throw new Error(`Could not create the form (${resp.status}).`);
  const { source } = await resp.json();
  if (!source?.editUrl) throw new Error('DA did not return an edit URL.');
  return source.editUrl;
}
