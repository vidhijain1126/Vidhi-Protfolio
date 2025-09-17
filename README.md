# Environment setup

Create a `.env` file in the project root with your Baserow public form details. These are used by the contact form.

```
VITE_BASEROW_FORM_URL=https://api.baserow.io/api/database/forms/view/<FORM_ID>/submit/
VITE_BASEROW_FIELD_NAME=field_<NAME_FIELD_ID>
VITE_BASEROW_FIELD_EMAIL=field_<EMAIL_FIELD_ID>
VITE_BASEROW_FIELD_SUBJECT=field_<SUBJECT_FIELD_ID>
VITE_BASEROW_FIELD_MESSAGE=field_<MESSAGE_FIELD_ID>
```

Notes:
- Use a Public Form view in Baserow and copy the submit URL shown in documentation or the network tab of the embedded form.
- Field keys must match your public form field names (usually `field_<id>`). You can confirm in the form HTML or via network requests.
-- After editing `.env`, restart the dev server.

## Secure server-side (recommended)

Alternatively, configure a token-based server that auto-creates fields and inserts rows:

```
BASEROW_API_URL=https://api.baserow.io
BASEROW_TOKEN=baserow_pat_xxx
BASEROW_TABLE_ID=12345
PORT=3001
```

Dev run:

```
npm run dev
```

The frontend calls `/api/contact` which proxies to Baserow. If the server is not configured, it falls back to the public form submission.

