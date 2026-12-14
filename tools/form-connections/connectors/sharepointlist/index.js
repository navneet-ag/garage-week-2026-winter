import { createOperatorConnector } from '../operator/index.js';

export default createOperatorConnector({
  id: 'sharepointlist',
  name: 'SharePoint list',
  icon: 'sharepoint.svg',
  description: 'Add an item to a SharePoint list through Microsoft Graph.',
});
