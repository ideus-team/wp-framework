module.exports = {
	options: {
		overrideConfigFile: '<%= gruntPluginsDir %>' + '/eslint.config.js',
		fix: false, // Autofix problems when possible.
	},

	src: '<%= sourceJSMy %>',
};
