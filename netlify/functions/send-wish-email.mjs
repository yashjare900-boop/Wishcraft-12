function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function getEnv(key) {
  return (
    process.env[key] ||
    (typeof Netlify !== 'undefined' && Netlify.env ? Netlify.env.get(key) : undefined) ||
    ''
  ).trim();
}

export default async (req) => {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ ok: false, error: 'Method not allowed' }), {
      status: 405,
      headers
    });
  }

  const brevoApiKey = getEnv('BREVO_API_KEY');
  const senderEmail = getEnv('SENDER_EMAIL');
  const senderName = getEnv('SENDER_NAME') || 'WishCraft';

  if (!brevoApiKey || !senderEmail) {
    return new Response(
      JSON.stringify({
        ok: false,
        error: 'Email service not configured. Add BREVO_API_KEY and SENDER_EMAIL in Netlify Environment Variables.'
      }),
      { status: 500, headers }
    );
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid JSON body' }), {
      status: 400,
      headers
    });
  }

  const toEmail = String(body.email || '').trim();
  const recipientName = String(body.recipientName || 'Someone Special').trim();
  const wishTitle = String(body.wishTitle || `A Wish for ${recipientName}`).trim();
  const wishUrl = String(body.wishUrl || '').trim();
  const backupUrl = String(body.backupUrl || '').trim();

  if (!toEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(toEmail)) {
    return new Response(JSON.stringify({ ok: false, error: 'Valid recipient email is required' }), {
      status: 400,
      headers
    });
  }

  if (!wishUrl || !/^https?:\/\//i.test(wishUrl)) {
    return new Response(JSON.stringify({ ok: false, error: 'Valid wishUrl is required' }), {
      status: 400,
      headers
    });
  }

  const safeTitle = escapeHtml(wishTitle);
  const safeRecipient = escapeHtml(recipientName);
  const safeWishUrl = escapeHtml(wishUrl);
  const safeBackupUrl = backupUrl && /^https?:\/\//i.test(backupUrl) ? escapeHtml(backupUrl) : '';

  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Your WishCraft Link & Backup</title>
</head>
<body style="margin:0;padding:0;background:#0a0908;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#f5f0e6;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#0a0908;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#14110f;border:1px solid rgba(212,175,106,0.32);border-radius:18px;overflow:hidden;">
          <tr>
            <td style="padding:28px 28px 18px;text-align:center;border-bottom:1px solid rgba(212,175,106,0.16);">
              <div style="font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#d4af6a;font-weight:700;margin-bottom:8px;">WishCraft Studio</div>
              <h1 style="margin:0;font-size:24px;line-height:1.25;color:#f5f0e6;font-weight:700;">Your Wish Is Live ✨</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:26px 28px;font-size:14.5px;line-height:1.7;color:#dfd7c8;">
              <p style="margin:0 0 14px;">Your interactive keepsake <strong style="color:#ffffff;">${safeTitle}</strong> for <strong style="color:#d4af6a;">${safeRecipient}</strong> is deployed and ready to share.</p>

              <div style="margin:24px 0 14px;text-align:center;">
                <a href="${safeWishUrl}" target="_blank" rel="noopener" style="display:inline-block;background:#d4af6a;color:#0a0908;text-decoration:none;font-weight:700;font-size:14px;padding:13px 28px;border-radius:999px;">Open Live Wish →</a>
              </div>

              ${safeBackupUrl ? `
              <div style="margin:12px 0 22px;text-align:center;">
                <a href="${safeBackupUrl}" target="_blank" rel="noopener" style="display:inline-block;background:rgba(212,175,106,0.12);color:#f5f0e6;border:1px solid rgba(212,175,106,0.45);text-decoration:none;font-weight:600;font-size:13.5px;padding:11px 24px;border-radius:999px;">Download Offline Backup (.html) ↓</a>
              </div>` : ''}

              <div style="background:rgba(255,255,255,0.03);border:1px solid rgba(212,175,106,0.18);border-radius:12px;padding:14px 16px;margin:18px 0 0;">
                <div style="font-size:11px;text-transform:uppercase;letter-spacing:1.4px;color:#d4af6a;font-weight:700;margin-bottom:6px;">Direct Live Link</div>
                <a href="${safeWishUrl}" style="color:#f5f0e6;word-break:break-all;font-size:13px;text-decoration:none;">${safeWishUrl}</a>
              </div>

              <p style="margin:18px 0 0;font-size:12.5px;color:#a89f91;line-height:1.6;">
                <strong style="color:#d4af6a;">Tip:</strong> Tap <em>Download Offline Backup (.html)</em> to save a permanent self-contained copy (with photos &amp; music embedded) to your phone or Google Drive — it works 100% offline anytime.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px 22px;text-align:center;font-size:11.5px;color:#8a8175;border-top:1px solid rgba(255,255,255,0.06);">
              Crafted with ♥ by WishCraft
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  try {
    const brevoRes = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': brevoApiKey,
        accept: 'application/json'
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email: toEmail }],
        subject: `Your WishCraft Link & Backup: ${wishTitle}`,
        htmlContent
      })
    });

    const data = await brevoRes.json().catch(() => ({}));
    if (!brevoRes.ok) {
      return new Response(
        JSON.stringify({ ok: false, error: data.message || 'Brevo API error', status: brevoRes.status }),
        { status: 502, headers }
      );
    }

    return new Response(JSON.stringify({ ok: true, messageId: data.messageId || null }), {
      status: 200,
      headers
    });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: err.message || 'Network error' }), {
      status: 500,
      headers
    });
  }
};

export const config = {
  path: '/api/send-wish-email'
};
