const js      = require('@eslint/js');
const globals = require('globals');

module.exports = [
	js.configs.recommended,
	{
		languageOptions: {
			ecmaVersion: 2017,
			sourceType: 'script',
			// Only globals the framework itself provides. Keep this file as is in projects:
			// declare project-specific globals in a `/* global name */` comment in the JS file that uses them,
			// and mark functions called from outside (e.g. a Google Maps `callback=`) with `/* exported name */`.
			globals: {
				...globals.browser,
				jQuery: 'readonly',
				$: 'readonly',
				nc_params: 'readonly', // Localized in includes/class-resources.php.
			},
		},
		rules: {
			'curly': 'error',
			'quotes': [ 'error', 'single', { avoidEscape: true } ],
		},
	},
];
