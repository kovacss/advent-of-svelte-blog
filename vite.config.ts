import { sentrySvelteKit } from "@sentry/sveltekit";
import devtoolsJson from 'vite-plugin-devtools-json';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({ plugins: [sentrySvelteKit({
  org: "sebastien-kovacs",
  project: "advent-of-blog"
}), sveltekit(), devtoolsJson()] });