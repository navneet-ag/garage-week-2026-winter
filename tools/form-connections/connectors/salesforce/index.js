import { createOperatorConnector } from '../operator/index.js';

export default createOperatorConnector({
  id: 'salesforce',
  name: 'Salesforce',
  icon: 'salesforce.svg',
  description: 'Upsert a Lead (or another object) by an External ID field.',
});
