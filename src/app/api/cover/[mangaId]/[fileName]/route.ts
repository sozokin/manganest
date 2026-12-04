/**
 * Proxies MangaDex cover images through our own origin.
 *
 * MangaDex blocks covers that are hotlinked from other sites (it checks the browser's
 * Origin/Referer), so the browser can't load them directly. Vercel Image Optimization
 * worked around that but counts against the Hobby plan's transformation quota.
 *
 * Fetching server-side (no browser headers) avoids the block, and the long-lived
 * Cache-Control lets Vercel's CDN serve repeat requests without invoking this function.
 * Cover file names are UUIDs, so a given URL never changes content.
 */

const UUID = '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
const MANGA_ID_RE = new RegExp(`^${UUID}$`, 'i');
// e.g. "<uuid>.jpg", "<uuid>.jpg.256.jpg", "<uuid>.png.512.jpg"
const FILE_NAME_RE = new RegExp(`^${UUID}\\.(jpe?g|png|webp|gif)(\\.(256|512)\\.jpg)?$`, 'i');

const ONE_YEAR = 60 * 60 * 24 * 365;

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ mangaId: string; fileName: string }> },
) {
  const { mangaId, fileName } = await params;

  if (!MANGA_ID_RE.test(mangaId) || !FILE_NAME_RE.test(fileName)) {
    return new Response('Not found', { status: 404 });
  }

  const upstream = await fetch(`https://uploads.mangadex.org/covers/${mangaId}/${fileName}`, {
    cache: 'no-store',
  });

  const contentType = upstream.headers.get('content-type') ?? '';

  if (!upstream.ok || !upstream.body || !contentType.startsWith('image/')) {
    return new Response('Not found', {
      status: 404,
      headers: { 'Cache-Control': 'public, s-maxage=300' },
    });
  }

  return new Response(upstream.body, {
    headers: {
      'Content-Type': contentType,
      'Cache-Control': `public, max-age=${ONE_YEAR}, s-maxage=${ONE_YEAR}, immutable`,
    },
  });
}
