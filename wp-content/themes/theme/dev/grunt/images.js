module.exports = {
	options: {
		// Lossless.
		png: {
			compressionLevel: 9,
			adaptiveFiltering: true,
		},
		// Lossy: re-encoded with mozjpeg at this quality.
		jpeg: {
			mozjpeg: true,
			quality: 82,
		},
		gif: {
			effort: 10,
		},
		// Copied unchanged: re-encoding is lossy, and lossless re-encoding of a lossy file makes it bigger.
		// Set to encoder options (e.g. `{ quality: 82, effort: 6 }`) to compress.
		webp: false,
		// Copied unchanged, see webp. Example options: `{ quality: 60, effort: 6 }`.
		avif: false,
		// SVGO config: https://svgo.dev/docs/preset-default/ (keeps viewBox by default).
		svgo: {
			multipass: true,
			plugins: [
				'preset-default',
			],
		},
	},

	main: {
		files: [{
			expand: true,
			cwd: '<%= sourceIMGDir %>' + '/',
			src: '**/*' + '<%= sourceIMGFormats %>',
			dest: '<%= destIMGDir %>' + '/',
		}],
	},
};
