/* Netlify Function: the API key lives only on the server (Netlify env variable)*/
export default async (req) => {
  const url = new URL(req.url);
  const q = (url.searchParams.get('query') || '').slice(0, 80);
  const number = Math.min(Number(url.searchParams.get('number')) || 20, 20);
  const params = new URLSearchParams({
    apiKey: Netlify.env.get('SPOONACULAR_API_KEY'),
    diet: 'vegetarian', /* enforced server-side: the client cannot change it */
    query: q,
    number: String(number),
    offset: String(Math.min(Math.max(Number(url.searchParams.get('offset')) || 0, 0), 900)),
    sort: q ? 'popularity' : 'healthiness',
  });
  try {
    const upstream = await fetch(`https://api.spoonacular.com/recipes/complexSearch?${params}`);
    const data = await upstream.json();
    return Response.json(data, {
      status: upstream.status,
      headers: {
        /* CDN cache (saves API quota); each query string is cached separately */
        'Netlify-CDN-Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
        'Netlify-Vary': 'query',
      },
    });
  } catch {
    return Response.json({ error: 'Upstream error' }, { status: 502 });
  }
};

export const config = { path: '/api/search' };
