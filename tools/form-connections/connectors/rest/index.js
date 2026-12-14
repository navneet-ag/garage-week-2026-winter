import { createOperatorConnector } from '../operator/index.js';

export default createOperatorConnector({
  id: 'rest',
  name: 'REST API',
  icon: 'rest.svg',
  description: 'Call one operation of your Swagger or OpenAPI spec with the submitted data.',
});
