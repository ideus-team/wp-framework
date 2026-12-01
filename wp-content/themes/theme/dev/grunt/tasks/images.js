/**
 * Grunt task: optimize images with sharp (PNG, JPEG, GIF, WebP, AVIF) and SVGO (SVG).
 *
 * Each file is written to its destination in the smallest form: if the optimized
 * version isn't smaller than the source, the source is copied unchanged.
 *
 * Options (see grunt/images.js):
 *   png, jpeg, gif, webp, avif - output options passed to the sharp encoder of that format,
 *                                or false to copy files of that format unchanged.
 *   svgo                       - SVGO config passed to optimize(), or false to copy SVG files unchanged.
 */

const fs    = require('fs');
const path  = require('path');
const sharp = require('sharp');
const svgo  = require('svgo');

/**
 * Sharp encoder names by file extension.
 */
const SHARP_FORMATS = {
	'.png':  'png',
	'.jpg':  'jpeg',
	'.jpeg': 'jpeg',
	'.gif':  'gif',
	'.webp': 'webp',
	'.avif': 'avif',
};

/**
 * Formats that can hold animation; all their frames are read and kept.
 */
const ANIMATED_FORMATS = [ 'gif', 'webp' ];

module.exports = function(grunt) {

	/**
	 * Optimize one image.
	 *
	 * @param {string} src     Source file path.
	 * @param {Object} options Task options.
	 * @return {Promise<Buffer|null>} Optimized file contents, or null for an unsupported or disabled format.
	 */
	async function optimize(src, options) {
		const ext = path.extname(src).toLowerCase();

		if ('.svg' === ext) {
			if (false === options.svgo) {
				return null;
			}

			const svg    = await fs.promises.readFile(src, 'utf8');
			const result = svgo.optimize(svg, Object.assign({ path: src }, options.svgo));

			return Buffer.from(result.data);
		}

		const format = SHARP_FORMATS[ext];

		if (!format || false === options[format]) {
			return null;
		}

		const input    = await fs.promises.readFile(src);
		const animated = ANIMATED_FORMATS.includes(format);

		return sharp(input, { animated: animated })[format](options[format]).toBuffer();
	}

	/**
	 * Format a byte count for the log.
	 *
	 * @param {number} bytes Byte count.
	 * @return {string} Human-readable size.
	 */
	function formatBytes(bytes) {
		if (bytes < 1024) {
			return bytes + ' B';
		}

		return (bytes / 1024).toFixed(2) + ' kB';
	}

	grunt.registerMultiTask('images', 'Optimize images with sharp and SVGO', function() {
		const done    = this.async();
		const options = this.options({
			png:  {},
			jpeg: {},
			gif:  {},
			webp: {},
			avif: {},
			svgo: {},
		});

		const files = [];

		this.files.forEach(function(file) {
			file.src.filter(function(src) {
				return grunt.file.isFile(src);
			}).forEach(function(src) {
				files.push({ src: src, dest: file.dest });
			});
		});

		(async function() {
			let totalBefore = 0;
			let totalAfter  = 0;
			let optimized   = 0;

			for (const file of files) {
				const before = fs.statSync(file.src).size;
				let output;

				try {
					output = await optimize(file.src, options);
				} catch (error) {
					grunt.fail.warn('Failed to optimize ' + file.src + ': ' + error.message);
					continue;
				}

				grunt.file.mkdir(path.dirname(file.dest));

				if (output && output.length < before) {
					await fs.promises.writeFile(file.dest, output);
					optimized++;
					totalAfter += output.length;
					grunt.verbose.ok(file.src + ': ' + formatBytes(before) + ' → ' + formatBytes(output.length));
				} else {
					grunt.file.copy(file.src, file.dest, { encoding: null });
					totalAfter += before;
					grunt.verbose.ok(file.src + ': copied unchanged');
				}

				totalBefore += before;
			}

			grunt.log.ok(
				files.length + ' images processed, ' + optimized + ' optimized: ' +
				formatBytes(totalBefore) + ' → ' + formatBytes(totalAfter) +
				' (saved ' + formatBytes(totalBefore - totalAfter) + ')'
			);
		})().then(done, function(error) {
			grunt.fail.warn(error);
			done(false);
		});
	});
};
