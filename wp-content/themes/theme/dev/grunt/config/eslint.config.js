const js      = require('@eslint/js');
const globals = require('globals');

module.exports = [
	js.configs.recommended,
	{
		languageOptions: {
			ecmaVersion: 2017,
			sourceType: 'script',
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
