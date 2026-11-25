export default function handler(req, res) {
  const code = (req.query.code || '').toString().toUpperCase();
  const title = code ? `Join Listen Together Party (${code}) — Vibra Music` : `Join Listen Together — Vibra Music`;
  const desc = 'Listen to the same music at the same moment with friends. Stream and jam in real-time sync with Vibra Music.';
  const previewImg = 'https://app.vibramusic.store/og-invite.png';

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <meta name="description" content="${desc}" />
  <meta property="og:type" content="music.song" />
  <meta property="og:site_name" content="Vibra Music" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:image" content="${previewImg}" />
  <meta property="og:image:secure_url" content="${previewImg}" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${title}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@vibramusic" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${desc}" />
  <meta name="twitter:image" content="${previewImg}" />
  <meta name="twitter:image:alt" content="${title}" />
  <script>
    location.replace('/invite/' + encodeURIComponent('${code}'));
  </script>
</head>
<body>
  <p>${title}</p>
</body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=600');
  return res.status(200).send(html);
}
