const BASE_RAW_URL =
  'https://raw.githubusercontent.com/sangamdubey36-hue/aura-craft-portfolio/main/assets/graphics';

const SAFE_FILE_RE = /^[a-zA-Z0-9._-]+\.(?:jpe?g|png|webp)$/i;

module.exports = async function handler(req, res) {
  try {
    const file = String(req.query.file || '').trim();
    if (!file || file.includes('..') || !SAFE_FILE_RE.test(file)) {
      return res.status(404).send('Asset not found');
    }

    const upstreamUrl = `${BASE_RAW_URL}/${encodeURIComponent(file)}`;
    const imgRes = await fetch(upstreamUrl, {
      headers: {
        'User-Agent': 'AuraCraftPortfolio/1.0'
      }
    });

    if (!imgRes.ok) {
      return res.status(imgRes.status === 404 ? 404 : 502).send('Upstream image not available');
    }

    const contentType = imgRes.headers.get('content-type') || 'image/jpeg';
    const buffer = Buffer.from(await imgRes.arrayBuffer());

    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    return res.status(200).send(buffer);
  } catch (err) {
    return res.status(500).send('Image proxy error');
  }
};
