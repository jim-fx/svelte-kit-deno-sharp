<script lang="ts">
	import type { PageData } from './$types';

	export let data: PageData;

	const formatMeta = (a: PageData['images'][number]['attribution']) => {
		const meta: string[] = [];

		if (a.artist && a.artist !== 'Unknown') meta.push(a.artist);
		if (a.date) meta.push(a.date);

		return meta.join(', ');
	};
</script>

<div class="gallery-container">
	<h1>Image Gallery</h1>

	{#if data.images && data.images.length > 0}
		<div class="gallery">
			{#each data.images as image}
				<div class="gallery-item">
					<img src="/api/image/{image.name}?w=320" alt={image.attribution.title} />

					<div class="gallery-item-info">
						<p class="attribution-title">
							{image.attribution.title}
						</p>

						{#if formatMeta(image.attribution)}
							<p class="attribution-meta">
								{formatMeta(image.attribution)}
							</p>
						{/if}

						<p class="attribution-institution">
							{image.attribution.institution}, {image.attribution.country}
						</p>

						<div class="attribution-links">
							{#if image.attribution.url}
								<a href={image.attribution.url} target="_blank" rel="noopener"> Source </a>
							{/if}
						</div>
					</div>
				</div>
			{/each}
		</div>
	{:else}
		<p class="no-images">No images found in the static/images directory.</p>
	{/if}
</div>

<style>
	:global(body) {
		background-color: #111;
		color: #eee;
		font-family:
			-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans',
			'Helvetica Neue', sans-serif;
	}

	.gallery-container {
		padding: 2rem;
	}

	.gallery {
		column-count: 4;
		column-gap: 1.5rem;
		max-width: 1400px;
		margin: 0 auto;
	}

	@media (max-width: 1200px) {
		.gallery {
			column-count: 3;
		}
	}
	@media (max-width: 800px) {
		.gallery {
			column-count: 2;
		}
	}
	@media (max-width: 500px) {
		.gallery {
			column-count: 1;
		}
	}

	.gallery-item {
		break-inside: avoid;
		margin-bottom: 1.5rem;
		overflow: hidden;
		border-radius: 8px;
		background: #222;
	}

	.gallery-item img {
		width: 100%;
		height: auto;
		display: block;
	}

	.gallery-item-info {
		padding: 0.9rem 1rem 1rem;
	}

	.attribution-title {
		font-size: 0.95rem;
		font-weight: 500;
		color: #eee;
		margin: 0 0 0.25rem 0;
	}

	.attribution-meta {
		font-size: 0.8rem;
		color: #aaa;
		margin: 0 0 0.4rem 0;
	}

	.attribution-institution {
		font-size: 0.75rem;
		color: #777;
		margin: 0;
	}

	.attribution-links {
		margin-top: 0.6rem;
		font-size: 0.75rem;
	}

	.attribution-links a {
		color: #0af;
		text-decoration: none;
		margin-right: 0.75rem;
	}

	.attribution-links a:hover {
		text-decoration: underline;
	}

	h1 {
		text-align: center;
		font-weight: 300;
		font-size: 2.5rem;
		margin-bottom: 2rem;
		color: #fff;
	}

	.no-images {
		text-align: center;
		margin-top: 2rem;
		color: #777;
		font-style: italic;
	}
</style>

