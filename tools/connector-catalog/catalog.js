// Catalog entries for the Connector Catalog tool. Kept separate from form-connections
// so that app is untouched. Icons are read from its icons folder.
const icon = (file) => `/tools/form-connections/icons/${file}`;

const entries = [
  {
    id: 'google-sheet',
    actionName: 'googlesheet',
    name: 'Google Sheets',
    icon: icon('gsheet.png'),
    summary: 'Send every submission to a row in a Google spreadsheet.',
    details: 'Each submitted form adds a new row to the spreadsheet you pick. Columns follow your form fields, so you can share the sheet with your team and see responses as they arrive. Authorize Google once per site.',
  },
  {
    id: 'google-drive',
    actionName: 'googledrive',
    name: 'Google Drive',
    icon: icon('gdrive.png'),
    summary: 'Store submitted data and uploaded files in Google Drive.',
    details: 'Save submissions, and any files visitors attach, into a Drive folder you choose. Useful for applications, documents and anything you want to keep as files rather than rows.',
  },
  {
    id: 'aep',
    actionName: 'aep',
    name: 'Adobe Experience Platform',
    icon: icon('aep.png'),
    summary: 'Map form submissions to an XDM dataset in AEP.',
    details: 'Send submissions into Adobe Experience Platform by mapping form fields to an existing XDM schema and dataset, so form data can feed profiles, segments and journeys.',
  },
  {
    id: 'mailchimp',
    actionName: 'mailchimp',
    name: 'Mailchimp',
    icon: icon('mailchimp.svg'),
    summary: 'Add form submitters to a Mailchimp audience.',
    details: 'Subscribe the email address from a submission to a Mailchimp audience, with optional name and merge fields, to grow your mailing list straight from the form.',
  },
  {
    id: 'webhook',
    actionName: 'webhook',
    name: 'Webhook',
    icon: icon('webhook.svg'),
    summary: 'POST the submitted data as JSON to your webhook URL.',
    details: 'Every submission is delivered as a JSON POST to a URL you control. Use it to trigger your own services, automation tools or any system that accepts HTTP calls.',
  },
  {
    id: 'salesforce',
    actionName: 'salesforce',
    name: 'Salesforce',
    icon: icon('salesforce.svg'),
    summary: 'Upsert a Lead (or another object) by an External ID field.',
    details: 'Create or update Salesforce records from form submissions. Matching on an External ID field avoids duplicates when the same person submits twice.',
  },
  {
    id: 'sharepointlist',
    actionName: 'sharepointlist',
    name: 'SharePoint List',
    icon: icon('sharepoint.svg'),
    summary: 'Add each submission as an item in a SharePoint list.',
    details: 'Write submissions into a Microsoft SharePoint list so teams working in Microsoft 365 can view, filter and act on responses.',
  },
  {
    id: 'rest',
    actionName: 'rest',
    name: 'REST API',
    icon: icon('rest.svg'),
    summary: 'Call any REST endpoint with the submitted data.',
    details: 'Forward submissions to a REST API of your choice with configurable method, headers and body, for systems that have no dedicated connector.',
  },
  {
    id: 'azureblob',
    actionName: 'azureblob',
    name: 'Azure Blob Storage',
    icon: icon('azure.svg'),
    summary: 'Save submissions as blobs in an Azure storage container.',
    details: 'Write each submission to Azure Blob Storage as a file, for archiving or for downstream analytics and processing pipelines on Azure.',
  },
  {
    id: 'monday',
    actionName: 'monday',
    name: 'monday.com',
    icon: icon('monday.svg'),
    summary: 'Create an item on a monday.com board for each submission.',
    details: 'Turn form submissions into items on a monday.com board so requests, leads and tasks land directly in your team\'s workflow.',
  },
];

// Shown first, in this order; everything else follows in the order listed above.
const FIRST = ['google-drive', 'monday', 'mailchimp', 'azureblob', 'salesforce'];
const rank = (id) => (FIRST.includes(id) ? FIRST.indexOf(id) : FIRST.length);

export default [...entries].sort((a, b) => rank(a.id) - rank(b.id));
