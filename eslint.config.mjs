import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';
import globals from 'globals';
import importPlugin from 'eslint-plugin-import';
// import jsdocPlugin from 'eslint-plugin-jsdoc';
import reactPlugin from 'eslint-plugin-react';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
	baseDirectory: __dirname,
	recommendedConfig: js.configs.recommended,
	allConfig: js.configs.all,
});

const eslintConfig = [
	{
		ignores: [
			// Build outputs
			'**/.next/**',
			'**/dist/**',

			// Generated files
			'**/next-env.d.ts',

			// Dependencies
			'**/node_modules',
			'**/yarn.lock',
			'**/package-lock.json',

			// Static assets
			'**/public',

			// Test coverage
			'**/coverage',

			// Other
			'**/backups',
			'eslint.config.mjs',
		],
	},
	...compat.extends(
		'next/core-web-vitals',
		'plugin:react/recommended',
		'plugin:jsdoc/recommended',
		'prettier'
	),
	{
		files: ['**/*.{js,mjs,cjs,jsx,mjsx,ts,tsx,mtsx}'],

		plugins: {
			react: reactPlugin,
			// jsdoc: jsdocPlugin,
			import: importPlugin,
		},

		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
			},
			ecmaVersion: 'latest',
			sourceType: 'module',
		},

		settings: {
			react: {
				version: 'detect',
			},
			'import/resolver': {
				node: {
					extensions: ['.js', '.jsx', '.ts', '.tsx'],
				},
			},
		},

		rules: {
			// General rules
			complexity: 'error',

			// React rules
			'react/prop-types': 'off',

			// Best practices
			'no-console': ['warn', { allow: ['warn', 'error'] }],
			'no-unused-vars': 'warn',
			'no-undef': 'off',

			// Import rules
			'import/newline-after-import': 'error',
			'import/no-duplicates': 'error',
			'import/order': [
				'error',
				{
					groups: ['external', 'builtin', 'internal', 'sibling', 'parent', 'index'],
					pathGroups: [
						{ pattern: 'components', group: 'internal' },
						{ pattern: 'common', group: 'internal' },
						{ pattern: 'routes/ **', group: 'internal' },
						{ pattern: 'assets/**', group: 'internal', position: 'after' },
					],
					pathGroupsExcludedImportTypes: ['internal'],
					alphabetize: { order: 'asc', caseInsensitive: true },
					'newlines-between': 'always',
				},
			],
		},
	},
];

export default eslintConfig;
