import type { APIRoute } from 'astro';
import { vexIndex } from '../lib/vex-index';

// The VEX page's search, loaded when its field is first used.
export const GET: APIRoute = () => new Response(JSON.stringify(vexIndex), { headers: { 'Content-Type': 'application/json' } });
