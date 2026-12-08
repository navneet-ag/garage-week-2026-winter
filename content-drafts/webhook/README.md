# Webhook test page: content drafts

Authored by hand, not run or previewed. DA content could not be created by API (the DA token returns 403 for
navneet-ag/garage-week-2026-winter), so a person creates it in da.live. These files are not served as content;
they are the source to copy from. No webhook URL, token or secret is in any file here.

Files
- `webhook-page.html`: DA source of /webhook-page (one section, one `form` block with a link to the form sheet).
- `webhook-test.shared-aem.tsv`: rows of the `shared-aem` tab (the form).
- `webhook-test.submit-action-webhook.tsv`: rows of the `submit-action-webhook` tab (one column, `Id`).
- `webhook-test.json`: both tabs in the multi-sheet JSON shape (reference only; DA builds this from the sheet).

## About the submit Action cell
`blocks/form/form.js` and `transform.js` never read the `Action` column. The form's submit target is the
link's path: `form.dataset.action = def.action || pathname.split('.json')[0]` (form.js:561), which is
`/forms/webhook-test`. The dev call is then `DEV_SUBMISSION_SERVICE + /forms/webhook-test.json?sheet=shared-aem`
(submit.js:84). So the Mailchimp value `ttps://...` (missing the `h`) is a harmless typo today. The webhook sheet
uses the full, correct `https://main--garage-week-2026-winter--navneet-ag.aem.page/forms/webhook-test`, so it
stays right if the column is ever read. The host in the call comes from the browser, not this cell.

## Steps in da.live (org navneet-ag, repo garage-week-2026-winter)
1. Create the sheet `/forms/webhook-test` (New > Sheet).
   - Rename the first tab to `shared-aem`. Paste `webhook-test.shared-aem.tsv` (header row first, tab separated).
   - Add a second tab named `submit-action-webhook`. Paste `webhook-test.submit-action-webhook.tsv`.
   - Save.
2. Create the page `/webhook-page` (New > Page). Add a `Form` block (one cell) whose content is a link to
   `/forms/webhook-test.json?sheet=shared-aem` (same as /mailchimp-page; compare `webhook-page.html`).
   Save.
3. Preview both: use Preview in DA (or the Sidekick) on `/forms/webhook-test` and on `/webhook-page`.
   Publish only if wanted; the dev collector reads the `.aem.page` (preview) host, so publishing is not needed.
4. Check the form tab: open
   `https://main--garage-week-2026-winter--navneet-ag.aem.page/forms/webhook-test.json?sheet=shared-aem`.
   Expected: only the form rows (name, email, message, btn_submit), no `submit-action-webhook` data.
   Also check `...webhook-test.json?sheet=submit-action-webhook` returns the single `Id` row.
5. Secret: the webhook URL must be stored in AWS Secrets Manager (dev account 260153945418) for the exact host
   `main--garage-week-2026-winter--navneet-ag.aem.page` (the value of the `x-adobe-form-hostname` header; see the
   customer-secrets path in `notes/08-mailchimp-consumer.md`). It is done by someone else; never write it in a repo.
6. Open `https://main--garage-week-2026-winter--navneet-ag.aem.page/webhook-page` and submit (synthetic data only).

## Not verified
- The exact JSON DA/Helix emits. The shape here follows the collector's test fixture
  (`aem-forms-shared/.../test/submissionUtil/da.test.js`: sheet keys, `:version` 3, `:names`, `:type: multi-sheet`)
  and `forms/contact-us.json`. Per-sheet `:colWidths`/`:private` keys, and whether `:names` lists `shared-aem`, are unconfirmed.
- Whether the `Action`/blank-cell columns are emitted as empty strings; the real output may omit them.
- That the deployed collector/reader accepts the `webhook` type: the local `baseValidator.js` `VALID_SUBMIT_TYPES`
  has no `webhook` (email, spreadsheet, marketo, aep, mailchimp). A reader build with webhook is needed.
- The `textarea` Type is mapped to a multiline input in transform.js:207, form.js:138 renders it; not run in a browser.
