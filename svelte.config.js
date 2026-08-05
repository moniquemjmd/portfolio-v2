import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		adapter: adapter({ fallback: '404.html' }),
		paths: {
			// BASE_PATH is set by the GitHub Pages workflow. Empty keeps local dev at the root URL.
			base: process.env.BASE_PATH ?? ''
		},
		prerender: {
			entries: ['*']
		}
	}
};

export default config;
