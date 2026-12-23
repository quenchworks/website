import type { APIRoute } from 'astro';
import { wall } from '../lib/scan-wall';

// The wall's cells, loaded by the home page after it has rendered.
export const GET: APIRoute = () => new Response(JSON.stringify(wall), { headers: { 'Content-Type': 'application/json' } });
