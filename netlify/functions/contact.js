// Netlify Function: contact
// Handles Baserow submission with token in production

exports.handler = async (event) => {
  try {
    if (event.httpMethod !== 'POST') {
      return { statusCode: 405, body: 'Method Not Allowed' };
    }

    const BASEROW_API_URL = process.env.BASEROW_API_URL || 'https://api.baserow.io';
    const BASEROW_TOKEN = process.env.BASEROW_TOKEN || '2uH5yXHQS89QovGzLbS9N6mrhhzzPn8p';
    const BASEROW_TABLE_ID = process.env.BASEROW_TABLE_ID || '676412';

    if (!BASEROW_TOKEN || !BASEROW_TABLE_ID) {
      const missing = [];
      if (!BASEROW_TOKEN) missing.push('BASEROW_TOKEN');
      if (!BASEROW_TABLE_ID) missing.push('BASEROW_TABLE_ID');
      return {
        statusCode: 501,
        body: JSON.stringify({ error: `Baserow server not configured. Missing: ${missing.join(', ')}` })
      };
    }

    const body = JSON.parse(event.body || '{}');
    const { name, email, subject, message } = body;
    if (!name || !email || !subject || !message) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Missing required fields' }) };
    }

    // Ensure fields exist (Name, Email, Subject, Message)
    const headers = {
      Authorization: `Token ${BASEROW_TOKEN}`,
      'Content-Type': 'application/json'
    };

    const listRes = await fetch(`${BASEROW_API_URL}/api/database/fields/table/${BASEROW_TABLE_ID}/`, { headers });
    if (!listRes.ok) {
      const txt = await listRes.text();
      return { statusCode: listRes.status, body: JSON.stringify({ error: `List fields failed: ${txt}` }) };
    }
    const existing = await listRes.json();
    const nameToId = new Map(existing.map(f => [f.name, f.id]));
    const required = [
      { name: 'Name', type: 'text' },
      { name: 'Email', type: 'text' },
      { name: 'Subject', type: 'text' },
      { name: 'Message', type: 'long_text' }
    ];
    for (const req of required) {
      if (!nameToId.has(req.name)) {
        const createRes = await fetch(`${BASEROW_API_URL}/api/database/fields/table/${BASEROW_TABLE_ID}/`, {
          method: 'POST',
          headers,
          body: JSON.stringify({ name: req.name, type: req.type })
        });
        if (!createRes.ok) {
          const txt = await createRes.text();
          return { statusCode: createRes.status, body: JSON.stringify({ error: `Create field failed: ${txt}` }) };
        }
        const created = await createRes.json();
        nameToId.set(created.name, created.id);
      }
    }

    const rowPayload = {
      [`field_${nameToId.get('Name')}`]: name,
      [`field_${nameToId.get('Email')}`]: email,
      [`field_${nameToId.get('Subject')}`]: subject,
      [`field_${nameToId.get('Message')}`]: message
    };

    const rowRes = await fetch(`${BASEROW_API_URL}/api/database/rows/table/${BASEROW_TABLE_ID}/`, {
      method: 'POST',
      headers,
      body: JSON.stringify(rowPayload)
    });
    if (!rowRes.ok) {
      const txt = await rowRes.text();
      return { statusCode: rowRes.status, body: JSON.stringify({ error: txt }) };
    }
    const created = await rowRes.json();
    return { statusCode: 200, body: JSON.stringify({ ok: true, id: created.id }) };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: err?.message || 'Server error' }) };
  }
};


