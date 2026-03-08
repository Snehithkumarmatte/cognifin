const { v4: uuidv4 } = require('uuid');
const { users, sessions, demoPw } = require('../_db');
const { setCors, handleOptions } = require('../_cors');
module.exports = async (req, res) => {
  setCors(res); if (handleOptions(req,res)) return;
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'Username and password required' });
  const user = users[username.toLowerCase()];
  if (!user || demoPw[username] !== password) return res.status(401).json({ error: 'Invalid credentials' });
  const sessionId = uuidv4();
  sessions[sessionId] = { user: { id:user.id,username:user.username,name:user.name,plan:user.plan }, createdAt:Date.now(), expiresAt:Date.now()+86400000 };
  res.json({ success:true, sessionId, user: { id:user.id,username:user.username,name:user.name,plan:user.plan } });
};
