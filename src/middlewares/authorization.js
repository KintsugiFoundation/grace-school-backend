// grace-school-backend/middleware/authorization.js
import jwt from 'jsonwebtoken';

export function verifyWorkspaceToken(requiredRoles = []) {
  return (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ error: 'Authentication required.' });

    try {
      const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

      // Must be scoped for this service
      if (decoded.aud !== 'grace-backend') {
        return res.status(403).json({ error: 'Token not valid for this service.' });
      }

      if (decoded.workspace !== 'ecolegrace') {
        return res.status(403).json({ error: 'Token not valid for this workspace.' });
      }

      if (requiredRoles.length > 0) {
        const allowed = requiredRoles.map(r => r.toLowerCase());
        if (!allowed.includes(String(decoded.role || '').toLowerCase())) {
          return res.status(403).json({ error: 'Insufficient permissions.' });
        }
      }

      req.user = {
        id: decoded.sub,
        workspace: decoded.workspace,
        role: decoded.role,
      };
      next();
    } catch (err) {
      return res.status(403).json({ error: 'Invalid or expired token.' });
    }
  };
}