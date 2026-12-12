module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      success: false,
      message: 'Method not allowed.'
    });
  }

  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) {
    console.error('WEB3FORMS_ACCESS_KEY is not configured.');
    return res.status(503).json({
      success: false,
      message: 'The contact form is temporarily unavailable. Please try again later.'
    });
  }

  const body = req.body;
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid name, email address, and message.'
    });
  }

  const { name, email, message, botcheck } = body;
  if (
    typeof name !== 'string' ||
    typeof email !== 'string' ||
    typeof message !== 'string' ||
    !name.trim() ||
    !email.trim() ||
    !message.trim() ||
    name.trim().length > 120 ||
    email.trim().length > 254 ||
    message.trim().length > 5000 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    return res.status(400).json({
      success: false,
      message: 'Please enter a valid name, email address, and message.'
    });
  }

  if (typeof botcheck === 'string' && botcheck.trim()) {
    return res.status(200).json({ success: true });
  }

  const payload = new URLSearchParams({
    access_key: accessKey,
    subject: 'New Portfolio Contact Message',
    from_name: 'Portfolio Contact Form',
    name: name.trim(),
    email: email.trim(),
    message: message.trim()
  });

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: payload
    });
    const result = await response.json();

    if (!response.ok || result.success !== true) {
      console.error('Web3Forms rejected the contact submission.');
      return res.status(502).json({
        success: false,
        message: 'Unable to send your message right now. Please try again later.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Message sent successfully.'
    });
  } catch (error) {
    console.error('Web3Forms request failed:', error);
    return res.status(502).json({
      success: false,
      message: 'Unable to send your message right now. Please try again later.'
    });
  }
};
