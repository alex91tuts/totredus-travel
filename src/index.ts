import {receivePhoto, type PhotoEnv} from './contributions'
import {countClick} from './outbound'

interface Env extends PhotoEnv {
    OUTBOUND_COUNTS?: string;
    DB: D1Database;
    ASSETS?: Fetcher;
}

function romanianAlias(path: string): string | undefined {
    if (path === '/ro' || path === '/ro/') return '/';

    const match = /^\/ro\/(?:location\/)?([^/]+)\/?$/.exec(path);
    if (!match) return;

    try {
        const slug = decodeURIComponent(match[1]);
        if (/[\/\\\u0000-\u001f]/.test(slug) || ['.', '..', 'ro', 'en', '404', 'index', '_not-found'].includes(slug)) return;
        return `/${encodeURIComponent(slug)}`;
    } catch {
        return;
    }
}

async function notFound(request: Request, assets?: Fetcher): Promise<Response> {
    if (assets && request.headers.get('Accept')?.includes('text/html')) {
        const page = await assets.fetch(new Request(new URL('/404', request.url), { method: request.method }));
        if (page.ok) return new Response(page.body, { status: 404, headers: page.headers });
    }

    return new Response(request.method === 'HEAD' ? null : 'Not Found', {
        status: 404,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
}

const worker = {
    async fetch(request: Request, env: Env): Promise<Response> {
        try {
            const url = new URL(request.url);

            if (url.pathname === '/api/photos') return await receivePhoto(request, env);
            if (url.pathname === '/api/outbound' && env.OUTBOUND_COUNTS === '1') {
                return await countClick(request, env.DB, env.ASSETS);
            }
            if (url.pathname === '/api/contact' && request.method === 'POST') {
                // Check if DB binding exists
                if (!env.DB) {
                    console.error('DB binding is missing');
                    return new Response(JSON.stringify({ error: 'Database configuration error' }), {
                        status: 500,
                        headers: { 'Content-Type': 'application/json' },
                    });
                }

                try {
                    const body = await request.json() as any;

                    // Basic validation
                    if (!body.name || !body.email || !body.message) {
                        return new Response(JSON.stringify({ error: 'Missing required fields' }), {
                            status: 400,
                            headers: { 'Content-Type': 'application/json' },
                        });
                    }

                    const { name, email, message, locale, timestamp } = body;

                    // Insert into D1
                    const result = await env.DB.prepare(
                        'INSERT INTO messages (name, email, message, locale, created_at) VALUES (?, ?, ?, ?, ?)'
                    )
                        .bind(name, email, message, locale || 'en', timestamp || new Date().toISOString())
                        .run();

                    if (!result.success) {
                        throw new Error('Failed to insert into database');
                    }

                    return new Response(JSON.stringify({ success: true }), {
                        status: 200,
                        headers: { 'Content-Type': 'application/json' },
                    });

                } catch (error: any) {
                    console.error('Error processing API request:', error);
                    return new Response(JSON.stringify({
                        error: 'Internal Server Error'
                    }), {
                        status: 500,
                        headers: { 'Content-Type': 'application/json' },
                    });
                }
            }

            if (request.method === 'GET' || request.method === 'HEAD') {
                const alias = romanianAlias(url.pathname);
                if (alias) {
                    url.pathname = alias;
                    if (env.ASSETS) {
                        const destination = await env.ASSETS.fetch(new Request(url, { method: 'HEAD' }));
                        if (destination.status >= 500) return destination;
                        if (!destination.ok) return await notFound(request, env.ASSETS);
                    }
                    return Response.redirect(url.href, 308);
                }

                if (url.pathname === '/404' || url.pathname === '/404.html' || url.pathname === '/404/') {
                    return await notFound(request, env.ASSETS);
                }
            }

            const response = await env.ASSETS?.fetch(request);
            if (response && response.status !== 404) return response;
            if (response && request.method !== 'GET' && request.method !== 'HEAD') return response;
            return await notFound(request, env.ASSETS);

        } catch (e: any) {
            console.error('Critical Worker Error:', e);
            return new Response('Internal server error', { status: 500 });
        }
    }
};

export default worker;
