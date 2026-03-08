const { sessions } = require('../_db');
const { setCors, handleOptions } = require('../_cors');
module.exports = (req, res) => {
  setCors(res); if (handleOptions(req,res)) return;
  const sid = req.headers['x-session-id'];
  if (sid) delete sessions[sid];
  res.json({ success:true });
};
