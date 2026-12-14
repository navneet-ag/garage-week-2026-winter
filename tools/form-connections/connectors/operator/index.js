/*
 * Connectors whose credentials an operator stores in Secrets Manager (dev), as opposed to the
 * collector OAuth popup. Live mode shows how to enable the connector on a form and makes no
 * network calls. Under ?mock=1 the shared Connect flow runs against an in-memory adapter.
 */
import { el } from '../../dom.js';
import { renderAddConnection } from '../../add-connection.js';
import { createMockApi } from './mock.js';

const REPO_URL = 'https://github.com/adobe-aem-forms/forms-submission-connectors/tree/main/consumers';

function renderInfo({ connector }) {
  const { submitType } = connector;
  return el(
    'div',
    { class: 'fc-operator' },
    el('p', { class: 'fc-note' }, 'Credentials are set up by an operator in Secrets Manager (dev).'),
    el(
      'p',
      { class: 'fc-note' },
      'Enable it on a form with a ',
      el('code', {}, `submit-action-${submitType}`),
      ' sheet, or in the inline editor set ',
      el('code', {}, `fd:submit.actionName = ${submitType}`),
      '.',
    ),
    el('a', { href: `${REPO_URL}/${submitType}`, target: '_blank', rel: 'noopener noreferrer' }, 'Consumer README'),
  );
}

// eslint-disable-next-line import/prefer-default-export
export function createOperatorConnector({
  id, name, icon, description, submitType = id,
}) {
  return {
    id,
    name,
    submitType,
    iconUrl: new URL(`../../icons/${icon}`, import.meta.url).href,
    description,
    // Never calls the collector, so it works while the collector has no connections routes.
    local: true,
    attemptLifetimeMinutes: 10,
    createApi: () => ({
      operatorProvisioned: true,
      statusLabel: 'Operator-provisioned',
      listConnections: async () => [],
    }),
    createMockApi: () => createMockApi(submitType),
    renderConnection: (props) => (props.api.operatorProvisioned
      ? renderInfo(props)
      : renderAddConnection(props)),
  };
}
