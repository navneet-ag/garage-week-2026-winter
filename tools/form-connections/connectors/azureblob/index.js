import { createOperatorConnector } from '../operator/index.js';

export default createOperatorConnector({
  id: 'azureblob',
  name: 'Azure Blob Storage',
  icon: 'azure.svg',
  description: 'Store each submission as a JSON blob in an Azure Storage container.',
});
