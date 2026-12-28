### 2.35.0
* Require Node.js 22.22.3+, 24.15+ or 26+ for the theme build (`engines` in package.json), as cssnano 10 needs it
* Update packages:
	* cssnano 10: rejects options in the old format, so update them if a project customized `dev/grunt/postcss.js`. Minified CSS now uses `:is()` in selectors
	* Sass 2.3: compound selectors written without whitespace between them (e.g. `[class]a`) are now errors
* Remove cssnano options that had no effect (`convertValues` and `zindex`)
* Improve the Grunt build:
	* Remove the built `scripts.js` in the `clean` task
	* Remove the `console` stub for old browsers (`dev/src/js/plugins/console.js`)
	* Make the `start` and `start-dev` npm scripts work outside Windows
* Update MU plugins:
	* Cyr to Lat Enhanced 3.7.5
	* Disable Emojis 1.9.3: the `disable_emojis*()` functions are replaced with the `EmojiModule` class
	* Disable Comments 1.2.0: the comments REST API is no longer disabled, as notes in the block editor (WordPress 6.9+) need it. The `Disable_Comments_MU` class is renamed to `Disable_WP_Comments`

### 2.34.1
* Update packages (Sass 2)

### 2.34.0
* Deny direct access to theme PHP files:
	* Return 403 for direct requests to PHP files in `wp-content/themes` via a rule in .htaccess
	* Exit with 403 in the theme's index.php and functions.php when loaded outside WordPress, for servers that ignore .htaccess
* Stop sending emails via WP Mail SMTP in the local config (`WPMS_ON` and `WPMS_DO_NOT_SEND` in wp-config.local.php)
* Fix whitespace around the site name link in the footer copyright
* Update packages

### 2.33.0
* Require Node.js 22 or later for the theme build (`engines` in package.json, enforced by `engine-strict` in .npmrc)
* Replace JSHint and JSCS with ESLint:
	* Config is in `dev/grunt/config/eslint.config.js`: `eslint:recommended`, `curly` and single quotes rules
	* Undefined variables are now errors (`no-undef`): don't edit the config in projects, declare the globals your scripts use in a `/* global name */` comment at the top of the JS file, and mark functions called from outside (e.g. a Google Maps `callback=`) with `/* exported name */`
* Replace grunt-contrib-imagemin with a custom `images` task based on sharp and SVGO:
	* Compress PNG losslessly and SVG with SVGO's default preset
	* Compress JPEG with mozjpeg at quality 82 (lossy, previously lossless)
	* Copy WebP and AVIF unchanged, and any image the optimizer can't make smaller
	* Settings are in `dev/grunt/images.js`
* Pin patched versions of vulnerable transitive dependencies via `overrides` in package.json
* Update packages

### 2.32.2
* Fix YouTube and Vimeo URL parsing in nc_determine_video_url():
	* Find the YouTube video ID after `v=` anywhere in the query string, case-insensitively, and skip `embed/videoseries` playlists
	* Find the Vimeo video ID after named path segments (channels, groups) and in showcase/album video URLs, and skip showcases, albums and events without a video ID
* Cache failed requests in nc_remote_api_get() for up to an hour, so the API isn't requested on every page view
* Check the Vimeo API response type in nc_get_vimeo_thumb()
* Update packages

### 2.32.1
* Bring framework PHP code to WordPress Coding Standards:
	* Escape output in breadcrumbs, pagination, comments.php, footer.php, the_slug(), nc_excerpt() and admin bar environment color
	* Unslash and sanitize `$_SERVER` and `$_POST` input
	* Stop overriding the global `$post` in breadcrumbs
	* Check the `manage_options` capability instead of the administrator role when disabling indexing
	* Fix docblocks and comments

### 2.32.0
* Fix breadcrumbs:
	* Fix markup in archives and on paginated pages (nested `<li>`, page suffix in author archive URL, missing space after `rel="nofollow"`)
	* JSON-encode ld+json values
	* Mark up the current item as schema.org ListItem and number positions from 1
	* Fix priority terms, post type archive link on taxonomy pages and empty post type archives
* Fix navigation menu:
	* Fix infinite loop in sub_menu
	* Fix _nc_label leaking to the following menu items
	* Use the current menu item flag for anchor links (works with query strings and subdirectory installs)
	* Fix undefined index notice when adding js-modal class
	* Escape classes and description in Walker_Nav_Menu
* Fix repeated resizing in OTF Regenerate Thumbnails
* Apply HTML5 slash fixer to HTML responses only (fixes RSS feeds)
* Fix nc_pagenavi() breaking pagination URLs
* Fix 'Newer Entries' typo in nc_page_nav()
* Make environment detection in wp-config.php safe for WP-CLI and allow the WP_ENVIRONMENT_TYPE environment variable
* Define WP_SITEURL / WP_HOME from HTTP_HOST on staging (as on local and development)
* Fix nc_check_turnstile() and nc_check_spam()
* Fix nc_determine_video_url(), nc_get_vimeo_thumb() and nc_get_youtube_thumb()
* Fix ACF URL field validation
* Close REST API for guests in maintenance mode
* Hide REST users list from guests
* Fix attachment redirect for files on CDN
* Output admin bar environment color only with the admin bar
* Apply one-year login session only with "Remember Me"
* Load AJAX files from both child and parent theme
* Fix nc_insert_after_paragraph() with a numeric string paragraph number
* Fix "One response" heading in comments.php
* Run dev build on config changes in Grunt dev mode
* Fix footer Organization microdata name
* Update packages

### 2.31.2
* Remove old comments
* Update packages

### 2.31.1
* Update nonce error message
* Update packages

### 2.31.0
* Fix nc_check_turnstile()
* Add nc_include_svg() function to inline svg
* Update packages

### 2.30.3
* Update packages

### 2.30.2
* Fix robots_txt priority
* Update packages

### 2.30.1
* Update packages

### 2.30.0
* Add nc_check_turnstile() function
* Optimize AJAX_Example class
* Update packages

### 2.29.2
* Fix Sass code

### 2.29.1
* Fix Sass code
* Update packages

### 2.29.0
* Optimize nc_determine_video_url() function
* Remove babel
* Update SCSS
* Update sass package
* Update browserslist rules
* Update packages

### 2.28.2
* Fix changelog
* Fix WPCS compliance
* Update packages

### 2.28.1
* Improve remote API data fetching robustness
* Update packages

### 2.28.0
* Update OTF Regenerate Thumbnails plugin:
	* Refactor: Enforce strict WordPress Coding Standards (WPCS), including tab indentation, proper spacing, and separating the plugin header from the DocBlock.
	* Style: Update variable naming conventions from camelCase to snake_case (e.g., $imagePath to $image_path).
	* Enhancement: Add avif to the list of supported image extensions for modern WordPress compatibility.
	* Refactor: Replace native PHP functions getimagesize() and basename() with WordPress-native wp_getimagesize() and wp_basename().
	* Fix: Replace loose comparisons (==) with strict comparisons (===), add true to in_array(), and cast dimensions to (int).
	* Fix: Add safety checks for get_attached_file(), $original_size, and $image_data to prevent PHP 8.0+ TypeError and warnings when physical files are missing or corrupted.
	* Fix: Convert file extensions to lowercase (strtolower) before validation to correctly process uppercase extensions (e.g., .JPG).
	* Fix: Separate original $image_path and target $target_path variables to avoid mutating the path string during custom array size processing.
	* Security/Fix: Add preg_quote() to the regular expression for preg_replace to safely handle file extensions during path generation.
	* Fix: Ensure image_make_intermediate_size() always uses the original attached file as the source instead of the non-existent target path.
	* Fix: Add a physical file_exists() check for standard named sizes to force on-the-fly regeneration if the physical file was deleted from the disk but the database metadata still exists.

### 2.27.6
* Update packages
* Update Cyr to Lat Enhanced MU plugin

### 2.27.5
* Update packages

### 2.27.4
* Update packages

### 2.27.3
* Update packages

### 2.27.2
* Fix CF7 .hidden-fields-container visibility
* Update packages

### 2.27.1
* Update packages

### 2.27.0
* https://fakeimg.pl → https://placehold.co
* Update MU plugins
* Add some comments
* Update packages

### 2.26.4
* Update packages

### 2.26.3
* Update packages

### 2.26.2
* Update packages

### 2.26.1
* Update packages

### 2.26.0
* Do not add maintenance status to admin bar if user is not admin
* Update packages

### 2.25.1
* Fix removing `grunt-spritesmith`

### 2.25.0
* Remove `grunt-spritesmith` & `grunt-shell`

### 2.24.1
* Update packages

### 2.24.0
* Escape tag attributes in header
* Add author to custom post type supports
* Turn on source maps generation
* Update packages

### 2.23.0
* Update removing WP Block
* Fix SCSS generation
* Turn off source maps generation
* Check if jquery file exists
* Update packages

### 2.22.1
* Add aria-label to logo
* Update packages

### 2.22.0
* Add custom text to nc_excerpt function
* Update packages

### 2.21.7
* Fix codestyle
* Update packages

### 2.21.6
* Fix .-height_low height for ACF WYSIWYG field
* Update packages

### 2.21.5
* Update changelog

### 2.21.4
* Fix WPCS
* Set menu_position for custom post type
* Update packages

### 2.21.3
* Update .gitignore
* Update packages

### 2.21.2
* Fix some comments

### 2.21.1
* Update .gitignore
* Update packages

### 2.21.0
* Disable the UI for registering options pages from the ACF admin
* Move disabling the custom post type and taxonomies feature in the ACF admin from Must Use Plugins to theme
* Update packages

### 2.20.1
* Add @since to new methods

### 2.20.0
* Custom URL validation for ACF text field with name 'url'

### 2.19.4
* Fix ACF activity check

### 2.19.3
* Update packages

### 2.19.2
* Prevent grunt-contrib-imagemin from removing viewBox

### 2.19.1
* Add missing icon.svg

### 2.19.0
* Update default favicons
* Fix local config
* Add avif to image formats
* Fix links to schema.org
* Refactor \iDeus\Theme\Navigation()
* Update packages

### 2.18.1
* Fix maintenance mode

### 2.18.0
* Refactor nc_remote_api_get()
* Update packages

### 2.17.0
* Add maintenance mode
* Update nc_determine_video_url()
* Remove unnecessary code
* Fix WPCS compliance

### 2.16.1
* Fix loops modification
* Update packages

### 2.16.0
* Fix error translation loading for the acf
* Speculation rules configuration
* Update packages

### 2.15.3
* Update packages
* Update MU plugins

### 2.15.2
* Fix errors in AJAX
* Update packages

### 2.15.1
* Small refactor custom taxonomies example
* Update packages

### 2.15.0
* Restricting access to the Contact Form 7 administration panel
* Change capabilities for ACF options pages
* Update packages

### 2.14.2
* Update methods names in Post_Type & Taxonomy
* Update packages

### 2.14.1
* Fix WPCS
* Update packages

### 2.14.0
* Refactor custom taxonomies & post types
* Update packages

### 2.13.0
* Rename preconnect_googlefonts method to resource_hints
* Add _update.cmd
* grunt-postcss → @lodder/grunt-postcss
* Update packages

### 2.12.6
* Refactor Resources class
* Add ExpiresByType for mp4
* Update packages

### 2.12.5
* Revert to sass version 1.78.0

### 2.12.4
* Update packages
* Fix Sass update issues

### 2.12.3
* Update packages
* Fix Sass update issues

### 2.12.2
* Fix Wordpress → WordPress
* Update development config

### 2.12.1
* Update packages

### 2.12.0
* Fix debug mode
* Update configs
* Update packages

### 2.11.0
* Change Disable Comments plugin to Disable Comments (Must Use version)
* Update packages

### 2.10.6
* Update packages
* Update deprecated SCSS-code

### 2.10.5
* Fix codestyle
* Add a folder for video files
* Update packages

### 2.10.4
* Fix comments
* Fix WPCS
* Update packages

### 2.10.3
* Fix register_post_type() labels
* Update changelog
* Update packages

### 2.10.2
* Fix WPCS
* Update packages

### 2.10.1
* Update packages

### 2.10.0
* Remove Appearance > Patterns from menu
* Update configs
* Hide the Advanced Custom Fields menu on production
* Update main style.css
* Update packages

### 2.9.4
* Update packages

### 2.9.3
* Update packages

### 2.9.2
* Update packages

### 2.9.1
* Update packages

### 2.9.0
* Disable 'Unsafe email config is used without sufficient protection' check
* Fix SCSS codestyle
* Update packages

### 2.8.0
* Add font-stretch to font-face mixin
* Rename default logo
* Remove some SCSS comments
* Update packages

### 2.7.1
* Update packages

### 2.7.0
* Add environment color for admin bar
* Update packages

### 2.6.4
* Update packages

### 2.6.3
* iDeus\Theme\Resources: remove_global_css() → disable_global_css()
* Update comments
* Update packages

### 2.6.2
* Update arguments in wp_register_script()
* Update packages

### 2.6.1
* Fix flush buffer notice
* Update packages

### 2.6.0
* Fix trailing slash on void elements

### 2.5.5
* Disable Gutenberg CSS
* Fix some grammatical error

### 2.5.4
* Escape some output
* Update packages

### 2.5.3
* Disabling ACF shortcode
* Theme version is now equal to WP-framework version
* Update packages

### 2.5.2
* Remove old code from _install.cmd
* Update packages

### 2.5.1
* Fix jQuery version
* Update packages

### 2.5.0
* Spaces → Tabs
* Using Akismet in Custom Forms
* Fix WPCS
* Fix documentation
* Update packages

### 2.4.5
* Fix header logo link
* Update packages

### 2.4.4
* Replace dart-sass to sass

### 2.4.3
* Fix CRLF → LF
* Exit if functions.php accessed directly
* Update MU plugins
* Update packages

### 2.4.2
* Update packages

### 2.4.1
* Fix microdata error

### 2.4.0
* Add menu link anchor

### 2.3.0
* Fix README.md
* Update metadata in style.css
* Fix variable names
* Add login page css
* Update packages

### 2.2.5
* Update packages
* Remove Russian language from README.md

### 2.2.4
* Fix errors if ACF plugin is disabled

### 2.2.3
* Update changelog

### 2.2.2
* Update jQuery to 3.7.1
* Update some comments

### 2.2.1
* Update packages
* Fix some comments

### 2.2.0
* Remove "Default empty option for CF7 select" method, we can use 'first_as_label' attribute for it
* Refactor functions.php
* Refactor \iDeus\Theme\Resources()
* Fix nc_remote_api_get()
* Refactor AJAX (go to OOP)

### 2.1.0
* Replace Contact Form 7 constants with filters
* Move submenu to theme
* Remove ACF_PRO_LICENSE constant
* Change esversion in jshint config to 8
* Refactor MU plugin

### 2.0.2
* Default empty option for CF7 select
* Fix some methods description
* Fix codestyles

### 2.0.1
* Fix nc_test() visibility

### 2.0.0
* Go to OOP
