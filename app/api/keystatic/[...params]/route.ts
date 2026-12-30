import { makeRouteHandler } from '@keystatic/next/route-handler';
import keystaticConfig from '@/keystatic.config';
import { editorEnabled } from '@/lib/site';

const handler = editorEnabled ? makeRouteHandler({ config: keystaticConfig }) : null;
const off = async () => new Response('Not found', { status: 404 });

export const GET = handler?.GET ?? off;
export const POST = handler?.POST ?? off;
