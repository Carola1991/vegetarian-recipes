export default async (req) => {
  const id = new URL(req.url).searchParams.get('id') || '';
  if (!/^\d+$/.test(id)) return Response.json({ error: 'Invalid id' }, { status: 400 });
  try {
    const upstream = await fetch(
      `https://api.spoonacular.com/recipes/${id}/information?apiKey=${Netlify.env.get('SPOONACULAR_API_KEY')}`
    );
    if (!upstream.ok) return Response.json({ error: 'Upstream error' }, { status: upstream.status });
    const data = await upstream.json();
    if (!data.vegetarian) return Response.json({ error: 'Not a vegetarian recipe' }, { status: 404 });
    return Response.json(data, {
      headers: {
        'Netlify-CDN-Cache-Control': 'public, max-age=86400, stale-while-revalidate',
        'Netlify-Vary': 'query',
      },
    });
  } catch {
    return Response.json({ error: 'Upstream error' }, { status: 502 });
  }
};

export const config = { path: '/api/recipe' };