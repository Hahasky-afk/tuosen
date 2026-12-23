/** Minimal SMTP client for one message over implicit TLS. `connect` comes from cloudflare:sockets. */
const enc = new TextEncoder();

export function base64(bytes) {
  if (typeof bytes.toBase64 === 'function') return bytes.toBase64();
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
const b64 = (s) => base64(enc.encode(s));
const wrap = (s) => s.replace(/.{76}/g, '$&\r\n');
const clean = (s) => String(s || '').replace(/[\r\n\0]+/g, ' ').trim();
// RFC 2047 words of at most 45 bytes, cut between characters
export function header(s) {
  s = clean(s);
  if (/^[\x20-\x7e]*$/.test(s) && s.length < 70 && !s.includes('=?')) return s;
  const out = [];
  let cur = '';
  for (const ch of s) {
    if (enc.encode(cur + ch).length > 45) { out.push(cur); cur = ''; }
    cur += ch;
  }
  if (cur) out.push(cur);
  return out.map((w) => '=?UTF-8?B?' + b64(w) + '?=').join('\r\n ');
}

export function buildMessage(m) {
  const id = crypto.randomUUID();
  const domain = m.from.split('@')[1];
  const head = [
    'From: ' + header(m.fromName) + ' <' + clean(m.from) + '>',
    'To: <' + clean(m.to) + '>',
    ...(m.replyTo ? ['Reply-To: <' + clean(m.replyTo) + '>'] : []),
    'Subject: ' + header(m.subject),
    'Date: ' + new Date().toUTCString().replace('GMT', '+0000'),
    'Message-ID: <' + id + '@' + domain + '>',
    'MIME-Version: 1.0',
  ];
  const text = ['Content-Type: text/plain; charset=utf-8', 'Content-Transfer-Encoding: base64', '', wrap(b64(m.text))];
  if (!m.files || !m.files.length) return [...head, ...text, ''].join('\r\n');
  const bd = 'tuosen_' + id;
  const parts = m.files.map((f) => {
    const type = /^(image\/(jpeg|png)|application\/pdf)$/.test(f.type) ? f.type : 'application/octet-stream';
    return ['--' + bd, 'Content-Type: ' + type, 'Content-Transfer-Encoding: base64',
      "Content-Disposition: attachment; filename*=UTF-8''" + encodeURIComponent(clean(f.name).slice(-120)).replace(/['()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase()),
      '', wrap(base64(f.data))].join('\r\n');
  });
  return [...head, 'Content-Type: multipart/mixed; boundary="' + bd + '"', '', '--' + bd, ...text, ...parts, '--' + bd + '--', ''].join('\r\n');
}

export async function sendMail(connect, m) {
  const socket = connect({ hostname: m.host, port: m.port }, { secureTransport: 'on', allowHalfOpen: false });
  let timer;
  const late = new Promise((_, no) => { timer = setTimeout(() => no(new Error('timeout')), m.timeout || 8000); });
  try {
    await Promise.race([talk(socket, m), late]);
  } finally {
    clearTimeout(timer);
    try { const c = socket.close(); if (c && c.catch) c.catch(() => {}); } catch {}
  }
}

async function talk(socket, m) {
  const w = socket.writable.getWriter();
  const r = socket.readable.getReader();
  const dec = new TextDecoder();
  let buf = '';
  async function reply(step, want) {
    for (;;) {
      const x = /^(?:\d{3}-[^\n]*\n)*(\d{3})(?: [^\n]*)?\r?\n/.exec(buf);
      if (x) {
        buf = buf.slice(x[0].length);
        if (!want.includes(x[1])) { const e = new Error(step + ' ' + x[1]); e.server = x[0].trim().slice(0, 300); throw e; }
        return x[0];
      }
      const { value, done } = await r.read();
      if (done) throw new Error(step + ' closed');
      buf += dec.decode(value, { stream: true });
    }
  }
  const say = (s) => w.write(enc.encode(s + '\r\n'));
  await reply('greeting', ['220']);
  await say('EHLO www.tuosenapparel.com'); const caps = await reply('ehlo', ['250']);
  const how = (/^250[- ]AUTH[ =](.*)$/im.exec(caps) || ['', ''])[1].trim();
  try {
    await say('AUTH PLAIN ' + b64('\0' + m.user + '\0' + m.pass)); await reply('auth', ['235']);
  } catch (e) {
    if (e.message !== 'auth 535') throw e;
    // Some servers only accept the older two-step login.
    try {
      await say('AUTH LOGIN'); await reply('auth', ['334']);
      await say(b64(m.user)); await reply('auth', ['334']);
      await say(b64(m.pass)); await reply('auth', ['235']);
    } catch (e2) { e2.server = [how, e.server, e2.server].join(' | '); throw e2; }
  }
  await say('MAIL FROM:<' + clean(m.from) + '>'); await reply('from', ['250']);
  await say('RCPT TO:<' + clean(m.to) + '>'); await reply('to', ['250', '251']);
  await say('DATA'); await reply('data', ['354']);
  const body = enc.encode(buildMessage(m).replace(/^\./gm, '..'));
  for (let i = 0; i < body.length; i += 65536) await w.write(body.subarray(i, i + 65536));
  await say('.'); await reply('send', ['250']);
  try { await say('QUIT'); } catch {}
}
