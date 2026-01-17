import type { RequestHandler } from '@sveltejs/kit';
import sharp from 'sharp';
import { resolve, extname } from 'node:path';

export const GET: RequestHandler = async ({ params, url }) => {
  const name = params.name;
  if (!name) {
    return new Response('Image name is required', { status: 400 });
  }

  const w = url.searchParams.get('w');
  const width = w !== null ? Number(w) : undefined;

  if (width !== undefined && (!Number.isFinite(width) || width <= 0)) {
    return new Response('Invalid width parameter', { status: 400 });
  }

  try {
    const imagePath = resolve('static/images', name);

    // Deno-native file IO
    const imageBytes = await Deno.readFile(imagePath);

    const pipeline = sharp(imageBytes);

    if (width !== undefined) {
      pipeline.resize({ width });
    }

    const output = await pipeline.toBuffer();

    const ext = extname(name).toLowerCase();
    const contentType =
      ext === '.png'
        ? 'image/png'
        : ext === '.webp'
        ? 'image/webp'
        : ext === '.avif'
        ? 'image/avif'
        : 'image/jpeg';

    return new Response(output, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    });
  } catch (err) {
    console.error(err);
    return new Response('Image not found or processing error', { status: 404 });
  }
};

