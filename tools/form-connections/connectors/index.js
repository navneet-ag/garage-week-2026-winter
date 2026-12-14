import googleSheets from './google-sheet/index.js';
import googleDrive from './google-drive/index.js';
import aep from './aep/index.js';
import mailchimp from './mailchimp/index.js';
import webhook from './webhook/index.js';
import salesforce from './salesforce/index.js';
import sharepointList from './sharepointlist/index.js';
import rest from './rest/index.js';
import azureBlob from './azureblob/index.js';
import monday from './monday/index.js';

// Add connector definitions here; the shell, cards and authorization flow are shared.
// The last seven are the consumers in adobe-aem-forms/forms-submission-connectors.
export default [
  googleSheets, googleDrive, aep,
  mailchimp, webhook, salesforce, sharepointList, rest, azureBlob, monday,
];
