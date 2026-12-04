import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-auto';
import { defineConfig } from 'vite';
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter(),
			alias: {
				// this will match a directory and its contents
				//'svelte-pixijs': 'src/lib',
				//'$lib-site': 'src/lib-site',


			}
		})
	],
	resolve: {
		alias: {
			//  'svelte-pixijs': path.resolve(__dirname, './src/lib'),
			//  '$lib-site': path.resolve(__dirname, './src/lib-site'),
		},
	},
});
