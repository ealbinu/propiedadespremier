import type { APIRoute } from 'astro';
import { guias, calendario } from '../../data/predial';

export const prerender = true;
export const getStaticPaths = () => guias.map((g) => ({ params: { ciudad: g.slug }, props: { g } }));
export const GET: APIRoute = ({ props }) =>
  new Response(calendario(props.g), { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
