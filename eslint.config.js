import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import { defineConfig } from 'eslint/config';
import stylistic from '@stylistic/eslint-plugin';

export default defineConfig([
	{
		files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
		plugins: { js, '@stylistic': stylistic },
		extends: ['js/recommended'],
		languageOptions: { globals: globals.node },
		rules: {
			'@stylistic/indent': [
				'error',
				'tab', { 'SwitchCase': 1 }
			],
			'@stylistic/linebreak-style': [
				'error',
				'unix'
			],
			'@stylistic/quotes': [
				'error',
				'single'
			],
			'@stylistic/semi': [
				'error',
				'always'
			]

		}
	},
	tseslint.configs.recommended,
]);
