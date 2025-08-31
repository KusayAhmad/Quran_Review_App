// Firebase Cloud Functions (Node.js/TypeScript) — scaffold
import * as functions from 'firebase-functions';
// TODO: implement endpoints from API_CONTRACTS.md
export const ping = functions.https.onRequest((_req, res) => {
  res.status(200).json({ ok: true, ts: Date.now() });
});
