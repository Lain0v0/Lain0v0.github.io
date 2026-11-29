import type { APIRoute } from 'astro';
import songs from '../../../data/songs.json';

export const prerender = true;

export const GET: APIRoute = async () => {
  return new Response(JSON.stringify(songs), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400'
    }
  });
};
