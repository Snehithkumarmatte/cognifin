function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,x-session-id');
}
function handleOptions(req, res) {
  if (req.method === 'OPTIONS') { setCors(res); res.status(200).end(); return true; }
  return false;
}
function getUser(req) {
  const { sessions } = require('./_db');
  const sid = req.headers['x-session-id'];
  if (!sid) return null;
  const s = sessions[sid];
  if (!s) return null;
  if (Date.now() > s.expiresAt) { delete sessions[sid]; return null; }
  return s.user;
}
module.exports = { setCors, handleOptions, getUser };
