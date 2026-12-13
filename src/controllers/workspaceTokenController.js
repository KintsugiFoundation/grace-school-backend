// isodokan-backend/controllers/workspaceTokenController.js
const jwt = require('jsonwebtoken');
const { effectiveMemberships, isOrgAdmin } = require('../access/workspaces');

// Per-backend verification secrets. Isodokan SIGNS, each backend VERIFIES.
const BACKEND_SECRETS = {
  ecolegrace: process.env.GRACE_WORKSPACE_SECRET,
  centrespoir: process.env.HOPE_WORKSPACE_SECRET,
};

exports.issueWorkspaceToken = async (req, res, next) => {
  try {
    const workspace = String(req.body?.workspace || '').trim().toLowerCase();

    if (!['ecolegrace', 'centrespoir'].includes(workspace)) {
      return res.status(400).json({ error: 'Unknown workspace.' });
    }

    if (!BACKEND_SECRETS[workspace]) {
      return res.status(500).json({ error: `No secret configured for ${workspace}.` });
    }

    let role = null;

    if (isOrgAdmin(req.user)) {
      role = 'admin';
    } else {
      const memberships = effectiveMemberships(req.user);
      const m = memberships.find(x => x.workspaceId === workspace);
      if (!m) {
        return res.status(403).json({ error: 'Not a member of this workspace.' });
      }
      role = m.role;
    }

    const token = jwt.sign(
      {
        sub: req.user._id.toString(),
        workspace,
        role,
        aud: `${workspace.split('e')[0]}back-end` == 'graceback-end'
          ? 'grace-backend'
          : `${workspace}-backend`,
      },
      BACKEND_SECRETS[workspace],
      { expiresIn: '5m' }
    );

    res.json({ token, expiresIn: 300, workspace, role });
  } catch (err) {
    next(err);
  }
};