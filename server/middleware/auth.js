const jwt = require('jsonwebtoken');

// Middleware is just a function that has access to the request (req) and response (res) objects,
// and the 'next' function, which moves on to the next piece of middleware or the route handler.
module.exports = function(req, res, next) {
  // 1. Get the token from the request header
  // Tokens are usually sent in the header with the key 'x-auth-token'
  const token = req.header('x-auth-token');

  // 2. Check if no token is present
  if (!token) {
    // If there's no token, the user is not authorized. Send a 401 Unauthorized status.
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  // 3. If a token is found, verify it
  try {
    // jwt.verify() decodes the token. If the token is not valid (e.g., it was tampered with
    // or has expired), it will throw an error, which will be caught by the catch block.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // If the token is valid, the 'decoded' payload (which contains the user's ID)
    // is attached to the request object. This allows subsequent route handlers
    // to know who the logged-in user is.
    req.user = decoded.user;
    
    // Call 'next()' to pass control to the next function in the chain (our route handler).
    next();
  } catch (err) {
    // If verification fails, send a 401 Unauthorized status.
    res.status(401).json({ msg: 'Token is not valid' });
  }
};