// Pages may serve an entire MP4 even for a byte-range request. Forward only
// the requested bytes, without buffering a full factory film per viewer.
export async function onRequestGet({request, next}) {
  const response = await next();
  if (response.status !== 200 || !response.body || response.headers.has('content-encoding')) return response;
  const size = Number(response.headers.get('content-length'));
  if (!Number.isSafeInteger(size) || size < 1) return response;
  const headers = new Headers(response.headers);
  headers.set('Accept-Ranges', 'bytes');
  const full = () => new Response(response.body, {headers});
  const validator = request.headers.get('if-range');
  if (validator && validator !== headers.get('etag') && validator !== headers.get('last-modified')) return full();
  const range = /^bytes=(\d*)-(\d*)$/i.exec(request.headers.get('range') || '');
  if (!range || (!range[1] && !range[2])) return full();
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start > end || start >= size) {
    await response.body.cancel();
    return new Response(null, {status:416, headers:{'Content-Range':'bytes */' + size}});
  }
  headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
  headers.set('Content-Length', String(end - start + 1));
  headers.set('Cache-Control', 'private, no-store');
  const reader = response.body.getReader();
  let offset = 0;
  const body = new ReadableStream({
    async pull(controller) {
      while (offset <= end) {
        const {done, value} = await reader.read();
        if (done) throw new Error('Incomplete MP4');
        const from = offset;
        offset += value.byteLength;
        if (offset <= start) continue;
        controller.enqueue(value.subarray(Math.max(0, start - from), end + 1 - from));
        if (offset > end) {
          controller.close();
          await reader.cancel();
        }
        return;
      }
    },
    cancel(reason) { return reader.cancel(reason); }
  });
  return new Response(body, {status:206, headers});
}
