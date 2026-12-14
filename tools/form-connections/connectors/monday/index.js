import { createOperatorConnector } from '../operator/index.js';

export default createOperatorConnector({
  id: 'monday',
  name: 'monday.com',
  icon: 'monday.svg',
  description: 'Create an item on an approved monday.com board.',
});
