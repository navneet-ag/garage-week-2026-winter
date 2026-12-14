import { createOperatorConnector } from '../operator/index.js';

export default createOperatorConnector({
  id: 'webhook',
  name: 'Webhook',
  icon: 'webhook.svg',
  description: 'POST the submitted data as JSON to your webhook URL.',
});
