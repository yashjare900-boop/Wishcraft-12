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
  const year = new Date().getFullYear();

  const htmlContent = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="dark">
  <meta name="supported-color-schemes" content="dark">
  <title>Your WishCraft Keepsake Is Live</title>
</head>
<body style="margin:0;padding:0;background-color:#050404;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;color:#f5efe4;-webkit-font-smoothing:antialiased;">

  <!-- Inbox Preheader -->
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">
    Your interactive keepsake for ${safeRecipient} is live — open your link or save your permanent offline backup.
  </div>

  <!-- Outer Canvas -->
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#050404" style="background-color:#050404;background-image:radial-gradient(ellipse 90% 45% at 50% 0%, #261b0f 0%, #0b0806 42%, #050404 100%);padding:40px 14px 48px;">
    <tr>
      <td align="center" valign="top">

        <!-- Outer Gilded Frame -->
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#0f0c0a" style="max-width:600px;background-color:#0f0c0a;border:1px solid #493821;border-radius:24px;overflow:hidden;box-shadow:0 32px 90px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,232,179,0.06) inset;">

          <!-- Top Champagne Gold Foil Bar -->
          <tr>
            <td height="4" style="height:4px;line-height:4px;font-size:0;background-color:#d4af6a;background-image:linear-gradient(90deg,#3d2b13 0%,#b88a3e 20%,#f9e5b2 50%,#b88a3e 80%,#3d2b13 100%);">&nbsp;</td>
          </tr>

          <!-- HERO SECTION -->
          <tr>
            <td align="center" style="padding:44px 36px 32px;background-color:#130f0c;background-image:radial-gradient(circle at 50% 18%, rgba(212,175,106,0.20) 0%, rgba(19,15,12,0) 64%);border-bottom:1px solid #261d14;">

              <!-- Double-Ring Luxury Crest Seal -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 auto 18px;">
                <tr>
                  <td align="center" valign="middle" width="72" height="72" bgcolor="#16110c" style="width:72px;height:72px;border-radius:50%;background-color:#16110c;border:1px solid rgba(212,175,106,0.34);box-shadow:0 0 36px rgba(212,175,106,0.22);padding:5px;">
                    <table role="presentation" width="100%" height="100%" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td align="center" valign="middle" width="60" height="60" bgcolor="#1d150d" style="width:60px;height:60px;border-radius:50%;background-color:#1d150d;background-image:linear-gradient(160deg,#2a1e11 0%,#140f0a 100%);border:1.5px solid #d4af6a;font-family:Georgia,'Times New Roman',serif;font-size:28px;font-weight:700;color:#fae5b4;line-height:58px;">
                          W
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Eyebrow -->
              <div style="font-size:10.5px;letter-spacing:4.5px;text-transform:uppercase;color:#d4af6a;font-weight:700;margin-bottom:16px;">
                &#10022;&nbsp;&nbsp;WISHCRAFT STUDIO&nbsp;&nbsp;&#10022;
              </div>

              <!-- Status Pill -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 auto 22px;">
                <tr>
                  <td bgcolor="#102118" style="background-color:#102118;border:1px solid #285d3d;border-radius:999px;padding:6px 15px;font-size:10px;letter-spacing:1.8px;text-transform:uppercase;color:#72eba6;font-weight:700;">
                    &#9679;&nbsp;&nbsp;PUBLISHED &amp; READY TO SHARE
                  </td>
                </tr>
              </table>

              <!-- Editorial Two-Tone Serif Headline -->
              <h1 style="margin:0 0 14px;font-family:Georgia,'Times New Roman',serif;font-size:34px;line-height:1.18;font-weight:700;color:#fbf6ec;letter-spacing:-0.3px;">
                Your Keepsake<br>
                <span style="font-style:italic;color:#f0d290;">Is Live.</span>
              </h1>

              <!-- Balanced Subtitle (no orphan words) -->
              <p style="margin:0 auto;max-width:420px;font-size:14.5px;line-height:1.68;color:#c2b6a4;">
                Every photo, animation, and melody is ready.<br>
                Share your live link instantly or save a permanent offline copy.
              </p>

              <!-- Gold Diamond Divider -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:26px auto 0;width:160px;">
                <tr>
                  <td width="44%" style="border-bottom:1px solid #44341e;font-size:0;line-height:0;">&nbsp;</td>
                  <td align="center" width="12%" style="font-size:11px;color:#d4af6a;line-height:1;padding:0 6px;">&#10022;</td>
                  <td width="44%" style="border-bottom:1px solid #44341e;font-size:0;line-height:0;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- KEEPSAKE CERTIFICATE STRIP -->
          <tr>
            <td style="padding:28px 34px 8px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#15110d" style="background-color:#15110d;border:1px solid #33271a;border-radius:16px;overflow:hidden;">
                <tr>
                  <td colspan="2" bgcolor="#1b150f" style="background-color:#1b150f;padding:9px 20px;border-bottom:1px solid #2c2217;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="font-size:9.5px;letter-spacing:2px;text-transform:uppercase;color:#c9aa6e;font-weight:700;">
                          KEEPSAKE SUMMARY
                        </td>
                        <td align="right" style="font-size:9.5px;letter-spacing:1.4px;text-transform:uppercase;color:#7d7160;font-weight:600;">
                          CLOUD + OFFLINE READY
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td width="52%" valign="top" style="padding:18px 20px;border-right:1px solid #2c2217;">
                    <div style="font-size:9.5px;letter-spacing:1.8px;text-transform:uppercase;color:#9f8b67;font-weight:700;margin-bottom:6px;">
                      EXPERIENCE
                    </div>
                    <div style="font-family:Georgia,'Times New Roman',serif;font-size:16px;font-weight:700;color:#ffffff;line-height:1.35;">
                      ${safeTitle}
                    </div>
                  </td>
                  <td width="48%" valign="top" style="padding:18px 20px;">
                    <div style="font-size:9.5px;letter-spacing:1.8px;text-transform:uppercase;color:#9f8b67;font-weight:700;margin-bottom:6px;">
                      CRAFTED FOR
                    </div>
                    <div style="font-family:Georgia,'Times New Roman',serif;font-size:16px;font-style:italic;font-weight:700;color:#f3d89c;line-height:1.35;">
                      ${safeRecipient}
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- DUAL TACTILE CTA BUTTONS -->
          <tr>
            <td align="center" style="padding:26px 34px 12px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td align="center" style="padding-bottom:12px;">
                    <a href="${safeWishUrl}" target="_blank" rel="noopener" style="display:block;width:100%;max-width:360px;background-color:#d4af6a;background-image:linear-gradient(180deg,#f5dba0 0%,#d4af6a 55%,#b6883c 100%);border-top:1px solid #fff2cf;color:#0e0a06;text-decoration:none;font-size:13.5px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;padding:16px 24px;border-radius:999px;text-align:center;box-shadow:0 12px 32px rgba(212,175,106,0.30);">
                      OPEN LIVE WISH &nbsp;&rarr;
                    </a>
                  </td>
                </tr>
                ${safeBackupUrl ? `
                <tr>
                  <td align="center">
                    <a href="${safeBackupUrl}" target="_blank" rel="noopener" style="display:block;width:100%;max-width:360px;background-color:#17120d;background-image:linear-gradient(180deg,#1e1812 0%,#130f0b 100%);color:#f3e7ce;border:1px solid #6b522c;text-decoration:none;font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;padding:14px 22px;border-radius:999px;text-align:center;">
                      &#11015;&nbsp;&nbsp;DOWNLOAD OFFLINE BACKUP (.HTML)
                    </a>
                  </td>
                </tr>` : ''}
              </table>
            </td>
          </tr>

          <!-- DIRECT LINK CARD -->
          <tr>
            <td style="padding:16px 34px 10px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#0a0806" style="background-color:#0a0806;border:1px solid #2b2117;border-radius:12px;">
                <tr>
                  <td style="padding:14px 18px;">
                    <div style="font-size:9.5px;letter-spacing:2px;text-transform:uppercase;color:#d4af6a;font-weight:700;margin-bottom:6px;">
                      DIRECT SHAREABLE LINK
                    </div>
                    <a href="${safeWishUrl}" target="_blank" rel="noopener" style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:12.5px;color:#ede3d2;text-decoration:none;word-break:break-all;line-height:1.55;">
                      ${safeWishUrl}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- 3-COLUMN MONOCHROME GOLD FEATURE CARDS -->
          <tr>
            <td style="padding:20px 34px 10px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td width="31.5%" valign="top" align="center" bgcolor="#15110d" style="background-color:#15110d;border:1px solid #282017;border-radius:14px;padding:16px 8px 15px;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 auto 9px;">
                      <tr>
                        <td align="center" valign="middle" width="32" height="32" bgcolor="#1f1810" style="width:32px;height:32px;border-radius:50%;background-color:#1f1810;border:1px solid #594426;color:#f3d89c;font-size:14px;line-height:32px;">&#8599;</td>
                      </tr>
                    </table>
                    <div style="font-size:11.5px;font-weight:700;color:#f8f2e7;margin-bottom:3px;">Instant Share</div>
                    <div style="font-size:10.5px;color:#988c7b;line-height:1.35;">WhatsApp ready</div>
                  </td>
                  <td width="2.75%"></td>
                  <td width="31.5%" valign="top" align="center" bgcolor="#15110d" style="background-color:#15110d;border:1px solid #282017;border-radius:14px;padding:16px 8px 15px;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 auto 9px;">
                      <tr>
                        <td align="center" valign="middle" width="32" height="32" bgcolor="#1f1810" style="width:32px;height:32px;border-radius:50%;background-color:#1f1810;border:1px solid #594426;color:#f3d89c;font-size:14px;line-height:32px;">&#10022;</td>
                      </tr>
                    </table>
                    <div style="font-size:11.5px;font-weight:700;color:#f8f2e7;margin-bottom:3px;">Full Backup</div>
                    <div style="font-size:10.5px;color:#988c7b;line-height:1.35;">Photos &amp; audio</div>
                  </td>
                  <td width="2.75%"></td>
                  <td width="31.5%" valign="top" align="center" bgcolor="#15110d" style="background-color:#15110d;border:1px solid #282017;border-radius:14px;padding:16px 8px 15px;">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:0 auto 9px;">
                      <tr>
                        <td align="center" valign="middle" width="32" height="32" bgcolor="#1f1810" style="width:32px;height:32px;border-radius:50%;background-color:#1f1810;border:1px solid #594426;color:#f3d89c;font-size:14px;line-height:32px;">&#8734;</td>
                      </tr>
                    </table>
                    <div style="font-size:11.5px;font-weight:700;color:#f8f2e7;margin-bottom:3px;">Yours Forever</div>
                    <div style="font-size:10.5px;color:#988c7b;line-height:1.35;">Works offline</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- BACKUP NOTE CALLOUT -->
          <tr>
            <td style="padding:16px 34px 30px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#16110b" style="background-color:#16110b;border:1px solid #2b2116;border-left:3px solid #d4af6a;border-radius:0 12px 12px 0;">
                <tr>
                  <td style="padding:14px 18px;font-size:12.5px;line-height:1.62;color:#bfb3a0;">
                    <strong style="color:#f5dba0;">Permanent Backup Tip:</strong> Tap <em>Download Offline Backup</em> and save the <em>.html</em> file to your phone or Google Drive. Opening it anytime replays the complete experience offline — photos, animations, and soundtrack included.
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- LUXURY FOOTER -->
          <tr>
            <td align="center" bgcolor="#0a0806" style="background-color:#0a0806;padding:26px 32px 28px;border-top:1px solid #221a12;">
              <div style="font-family:Georgia,'Times New Roman',serif;font-size:14px;letter-spacing:3.5px;text-transform:uppercase;color:#d4af6a;margin-bottom:8px;">
                WISHCRAFT
              </div>
              <div style="font-size:11.5px;color:#8e8271;line-height:1.65;">
                Crafted with <span style="color:#d4af6a;">&hearts;</span> &bull; Luxury Interactive Digital Keepsakes<br>
                &copy; ${year} WishCraft Studio &bull; Save this email for your permanent link &amp; backup
              </div>
            </td>
          </tr>

          <!-- Bottom Champagne Gold Foil Bar -->
          <tr>
            <td height="3" style="height:3px;line-height:3px;font-size:0;background-color:#d4af6a;background-image:linear-gradient(90deg,#3d2b13 0%,#b88a3e 25%,#f5dca0 50%,#b88a3e 75%,#3d2b13 100%);">&nbsp;</td>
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
        subject: `✨ Your WishCraft Keepsake Is Live: ${wishTitle}`,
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
