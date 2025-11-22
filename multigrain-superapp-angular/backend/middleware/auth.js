const jwt = require('jsonwebtoken');
module.exports = function(req, res, next){
  const token = req.header('x-auth-token');
  if(!token) return res.status(401).json({ msg: 'No token, auth denied' });
  try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'replace_this_with_a_strong_secret');
    req.user = decoded.user;
    next();
  }catch(e){
    res.status(401).json({ msg: 'Token invalid' });
  }
}
