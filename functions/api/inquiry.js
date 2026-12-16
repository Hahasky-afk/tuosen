/**
 * Cloudflare Pages Function: POST /api/inquiry
 *
 * Enterprise-grade B2B inquiry handler:
 * - Supports both JSON and multipart/form-data (up to 5 files, 10 MB total)
 * - Honeypot spam check + optional Cloudflare Turnstile verification
 * - Primary delivery via Resend API when env.RESEND_API_KEY is configured
 * - Automatic graceful fallback to formsubmit.co when RESEND_API_KEY is not yet set
 *
 * Optional Cloudflare Pages Environment Variables:
 *   RESEND_API_KEY       - Resend API key (e.g. re_xxxxx)
 *   INQUIRY_TO_EMAIL     - Destination inbox (default: yang@tuosenapparel.com)
 *   INQUIRY_FROM_EMAIL   - Verified Resend sender (e.g. inquiry@tuosenapparel.com)
 *   TURNSTILE_SECRET_KEY - Cloudflare Turnstile secret key (optional)
 */

const MAX_FILES = 5;
const MAX_TOTAL_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXT = /\.(jpe?g|png|pdf)$/i;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const contentType = request.headers.get('content-type') || '';

  let fields = {};
  const files = [];

  try {
    if (contentType.includes('multipart/form-data')) {
      const fd = await request.formData();
      for (const [key, val] of fd.entries()) {
        if (val instanceof File) {
          if (val.size > 0) files.push(val);
        } else {
          fields[key] = String(val || '').trim();
        }
      }
    } else {
      fields = await request.json();
    }
  } catch {
    return json({ success: false, error: 'Invalid request payload' }, 400);
  }

  // 1. Honeypot check
  if (fields._honey) {
    return json({ success: true, channel: 'filtered' }, 200);
  }

  // 2. Basic validation
  const contact = String(fields.whatsapp || fields.email || '').trim();
  if (!contact || contact.length < 3) {
    return json({ success: false, error: 'Contact information is required' }, 400);
  }

  if (files.length > MAX_FILES) {
    return json({ success: false, error: 'Too many files (max 5)' }, 400);
  }
  const totalBytes = files.reduce((sum, f) => sum + f.size, 0);
  if (totalBytes > MAX_TOTAL_BYTES) {
    return json({ success: false, error: 'Total file size exceeds 10 MB' }, 400);
  }
  if (files.some((f) => !ALLOWED_EXT.test(f.name))) {
    return json({ success: false, error: 'Unsupported file type' }, 400);
  }

  // 3. Optional Cloudflare Turnstile verification
  if (env.TURNSTILE_SECRET_KEY) {
    const token = String(fields['cf-turnstile-response'] || fields.turnstileToken || '');
    if (!token) {
      return json({ success: false, error: 'Verification required' }, 403);
    }
    const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: token,
        remoteip: request.headers.get('CF-Connecting-IP') || '',
      }),
    });
    const verifyData = await verifyRes.json();
    if (!verifyData.success) {
      return json({ success: false, error: 'Turnstile verification failed' }, 403);
    }
  }

  const toEmail = env.INQUIRY_TO_EMAIL || 'yang@tuosenapparel.com';
  const subject = String(fields._subject || `Website Inquiry [${contact}]`).replace(/[\r\n]/g, ' ').slice(0, 200);

  // 4. Primary channel: Resend API (when configured)
  if (env.RESEND_API_KEY) {
    const fromEmail = env.INQUIRY_FROM_EMAIL || `Tuosen Inquiry <onboarding@resend.dev>`;
    const attachments = await Promise.all(
      files.map(async (f) => ({
        filename: f.name,
        content: arrayBufferToBase64(await f.arrayBuffer()),
      }))
    );

    const htmlBody = `
      <h2>New Wholesale Inquiry</h2>
      <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
        <tr><td style="padding:6px 12px;font-weight:bold">Contact</td><td style="padding:6px 12px">${escapeHtml(contact)}</td></tr>
        <tr><td style="padding:6px 12px;font-weight:bold">Quantity</td><td style="padding:6px 12px">${escapeHtml(fields.quantity || '-')}</td></tr>
        <tr><td style="padding:6px 12px;font-weight:bold">Selected Styles</td><td style="padding:6px 12px">${escapeHtml(fields.styles || '-')}</td></tr>
        <tr><td style="padding:6px 12px;font-weight:bold">Language</td><td style="padding:6px 12px">${escapeHtml(fields.language || '-')}</td></tr>
        <tr><td style="padding:6px 12px;font-weight:bold">Details</td><td style="padding:6px 12px;white-space:pre-wrap">${escapeHtml(fields.message || '-')}</td></tr>
      </table>
    `;

    const payload = {
      from: fromEmail,
      to: [toEmail],
      subject,
      html: htmlBody,
      ...(fields.email ? { reply_to: fields.email } : {}),
      ...(attachments.length ? { attachments } : {}),
    };

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = await res.text();
      return json({ success: false, error: 'Email delivery failed', detail: errText.slice(0, 200) }, 502);
    }
    return json({ success: true, channel: 'resend' }, 200);
  }

  // 5. Graceful fallback before Resend is configured: forward to formsubmit.co
  try {
    let forwardReq;
    if (files.length) {
      const fd = new FormData();
      Object.entries(fields).forEach(([k, v]) => {
        if (k !== 'cf-turnstile-response' && k !== 'turnstileToken') fd.append(k, String(v ?? ''));
      });
      files.forEach((f, i) => fd.append('attachment' + (i ? i + 1 : ''), f, f.name));
      forwardReq = { method: 'POST', headers: { Accept: 'application/json' }, body: fd };
    } else {
      const clean = { ...fields };
      delete clean['cf-turnstile-response'];
      delete clean.turnstileToken;
      forwardReq = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(clean),
      };
    }

    const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(toEmail)}`, forwardReq);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const d = await r.json();
    if (String(d.success) !== 'true') throw new Error('Rejected');
    return json({ success: true, channel: 'formsubmit-fallback' }, 200);
  } catch {
    return json({ success: false, error: 'Upstream delivery failed' }, 502);
  }
}
