// middleware/verifyTurnstile.js
const verifyTurnstile = async (req, res, next) => {
  const { turnstileToken } = req.body;

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    if (process.env.NODE_ENV === 'production') {
      console.error('TURNSTILE_SECRET_KEY missing in production');
      return res.status(500).json({ message: 'Server configuration error.' });
    }
    return next();
  }

  if (!turnstileToken || typeof turnstileToken !== 'string') {
    return res.status(400).json({ message: 'Verification is required.' });
  }

  try {
    const params = new URLSearchParams();
    params.append('secret', secret);
    params.append('response', turnstileToken);
    if (req.ip) params.append('remoteip', req.ip);

    const response = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
      }
    );

    const data = await response.json();

    if (!data.success) {
      console.warn('Turnstile rejected', {
        ip: req.ip,
        path: req.path,
        codes: data['error-codes'],
      });
      return res.status(400).json({ message: 'Verification failed.' });
    }

    return next();
  } catch (error) {
    console.error('Turnstile verification error:', error);
    return res.status(500).json({ message: 'Verification error.' });
  }
};

export default verifyTurnstile;