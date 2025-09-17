import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  const missing = [];
  if (!BASEROW_TOKEN) missing.push('BASEROW_TOKEN');
  if (!BASEROW_TABLE_ID) missing.push('BASEROW_TABLE_ID');
  res.json({ ok: missing.length === 0, missing, tableId: BASEROW_TABLE_ID || null });
});

const BASEROW_API_URL = process.env.BASEROW_API_URL || 'https://api.baserow.io';
const BASEROW_TOKEN = process.env.BASEROW_TOKEN || '';
const BASEROW_TABLE_ID = process.env.BASEROW_TABLE_ID || '';

if (!BASEROW_TOKEN) {
  console.warn('[server] BASEROW_TOKEN not set. /api/contact will return 501.');
}
if (!BASEROW_TABLE_ID) {
  console.warn('[server] BASEROW_TABLE_ID not set. /api/contact will return 501.');
}

/**
 * Cache of field name -> id for the configured table
 */
let cachedFieldNameToId = null;

async function ensureFieldsAndGetMap() {
  if (!BASEROW_TOKEN || !BASEROW_TABLE_ID) {
    throw Object.assign(new Error('Baserow not configured'), { status: 501 });
  }

  if (cachedFieldNameToId) return cachedFieldNameToId;

  const required = [
    { name: 'Name', type: 'text' },
    { name: 'Email', type: 'text' },
    { name: 'Subject', type: 'text' },
    { name: 'Message', type: 'long_text' }
  ];

  const headers = {
    Authorization: `Token ${BASEROW_TOKEN}`,
    'Content-Type': 'application/json'
  };

  // fetch existing fields
  const listRes = await fetch(`${BASEROW_API_URL}/api/database/fields/table/${BASEROW_TABLE_ID}/`, {
    method: 'GET',
    headers
  });
  if (!listRes.ok) {
    const txt = await listRes.text();
    throw new Error(`Failed to list fields: ${listRes.status} ${txt}`);
  }
  const existing = await listRes.json();
  const nameToId = new Map(existing.map(f => [f.name, f.id]));

  // create missing fields
  for (const req of required) {
    if (!nameToId.has(req.name)) {
      const createRes = await fetch(`${BASEROW_API_URL}/api/database/fields/table/${BASEROW_TABLE_ID}/`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ name: req.name, type: req.type })
      });
      if (!createRes.ok) {
        const txt = await createRes.text();
        throw new Error(`Failed to create field ${req.name}: ${createRes.status} ${txt}`);
      }
      const created = await createRes.json();
      nameToId.set(created.name, created.id);
    }
  }

  cachedFieldNameToId = Object.fromEntries(nameToId);
  return cachedFieldNameToId;
}

app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body || {};
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const map = await ensureFieldsAndGetMap();
    const rowPayload = {
      [`field_${map['Name']}`]: name,
      [`field_${map['Email']}`]: email,
      [`field_${map['Subject']}`]: subject,
      [`field_${map['Message']}`]: message
    };

    const headers = {
      Authorization: `Token ${BASEROW_TOKEN}`,
      'Content-Type': 'application/json'
    };

    const createRowRes = await fetch(`${BASEROW_API_URL}/api/database/rows/table/${BASEROW_TABLE_ID}/`, {
      method: 'POST',
      headers,
      body: JSON.stringify(rowPayload)
    });
    if (!createRowRes.ok) {
      const txt = await createRowRes.text();
      return res.status(createRowRes.status).json({ error: txt });
    }
    const created = await createRowRes.json();
    res.json({ ok: true, id: created.id });
  } catch (err) {
    console.error('[server] /api/contact error:', err);
    const status = err?.status || ((!BASEROW_TOKEN || !BASEROW_TABLE_ID) ? 501 : 500);
    const missing = [];
    if (!BASEROW_TOKEN) missing.push('BASEROW_TOKEN');
    if (!BASEROW_TABLE_ID) missing.push('BASEROW_TABLE_ID');
    const message = missing.length
      ? `Baserow server not configured. Missing: ${missing.join(', ')}`
      : (err?.message || 'Server error');
    res.status(status).json({ error: message });
  }
});

const port = process.env.PORT || 3001;
app.listen(port, () => {
  console.log(`[server] listening on http://localhost:${port}`);
});


