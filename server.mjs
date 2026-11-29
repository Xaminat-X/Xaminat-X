#!/usr/bin/env node
// Xaminat MCP server (stdio). A small bridge to the hosted Xaminat server at https://xaminat.com/mcp,
// for MCP clients that run local (stdio) servers. No dependencies; needs Node.js 18 or later.
// Optional: set XAMINAT_API_KEY to your Xaminat licence or API key to unlock full inspections.
import { createInterface } from 'node:readline';

const ENDPOINT = process.env.XAMINAT_MCP_URL || 'https://xaminat.com/mcp';
const KEY = process.env.XAMINAT_API_KEY || '';
let session = '';

const send = (msg) => process.stdout.write(JSON.stringify(msg) + '\n');

async function forward(msg) {
  const headers = { 'content-type': 'application/json', accept: 'application/json, text/event-stream' };
  if (KEY) headers.authorization = 'Bearer ' + KEY;
  if (session) headers['mcp-session-id'] = session;
  try {
    const res = await fetch(ENDPOINT, { method: 'POST', headers, body: JSON.stringify(msg) });
    const sid = res.headers.get('mcp-session-id'); if (sid) session = sid;
    const text = await res.text();
    if (!text.trim()) return; // notifications get no reply
    const type = res.headers.get('content-type') || '';
    const bodies = type.includes('text/event-stream')
      ? text.split('\n').filter((l) => l.startsWith('data:')).map((l) => l.slice(5).trim()).filter(Boolean)
      : [text];
    for (const b of bodies) { const out = JSON.parse(b); for (const m of Array.isArray(out) ? out : [out]) send(m); }
  } catch (e) {
    if (msg.id !== undefined) send({ jsonrpc: '2.0', id: msg.id, error: { code: -32603, message: 'Could not reach Xaminat: ' + e.message } });
  }
}

createInterface({ input: process.stdin }).on('line', (line) => {
  if (!line.trim()) return;
  let msg; try { msg = JSON.parse(line); } catch { return send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }); }
  forward(msg);
});
