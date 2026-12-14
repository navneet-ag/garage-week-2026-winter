import { createOperatorConnector } from '../operator/index.js';

export default createOperatorConnector({
  id: 'mailchimp',
  name: 'Mailchimp',
  icon: 'mailchimp.svg',
  description: 'Add form submitters to a Mailchimp audience.',
});
