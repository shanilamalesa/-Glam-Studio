const redis = require('redis');
const { promisify } = require('util');

const client = redis.createClient({
  host: '127.0.0.1',
  port: 6379
});

client.on('error', (err) => console.error('Redis error:', err));

const get = promisify(client.get).bind(client);
const setex = promisify(client.setex).bind(client);
const del = promisify(client.del).bind(client);

async function getSession(sessionId) {
  const data = await get(`session:${sessionId}`);
  return data ? JSON.parse(data) : { state: 'language', lang: 'en', data: {} };
}

async function saveSession(sessionId, session) {
  await setex(`session:${sessionId}`, 3600, JSON.stringify(session));
}

async function clearSession(sessionId) {
  await del(`session:${sessionId}`);
}

async function saveDraft(sessionId, draft) {
  await setex(`draft:${sessionId}`, 86400, JSON.stringify(draft));
}

async function getDraft(sessionId) {
  const data = await get(`draft:${sessionId}`);
  return data ? JSON.parse(data) : null;
}

async function clearDraft(sessionId) {
  await del(`draft:${sessionId}`);
}

module.exports = { getSession, saveSession, clearSession, saveDraft, getDraft, clearDraft };