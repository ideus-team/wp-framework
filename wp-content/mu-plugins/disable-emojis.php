<?php

/*
Plugin Name: Disable Emojis (GDPR friendly)
Plugin URI:  https://geek.hellyer.kiwi/plugins/disable-emojis/
Description: Disable Emojis (GDPR friendly)
Version:     1.9.3
Author:      Ryan Hellyer
Author URI:  https://geek.hellyer.kiwi/
License:     GPL2

------------------------------------------------------------------------
Copyright Ryan Hellyer

This program is free software; you can redistribute it and/or modify
it under the terms of the GNU General Public License as published by
the Free Software Foundation; either version 2 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU General Public License for more details.

You should have received a copy of the GNU General Public License
along with this program; if not, write to the Free Software
Foundation, Inc., 59 Temple Place, Suite 330, Boston, MA 02111-1307 USA

*/

declare(strict_types=1);

namespace RyanHellyer\DisableEmojis;

class EmojiModule
{
    public function __construct()
    {
        add_action('init', [$this, 'disableEmojis']);
    }

    public function disableEmojis(): void
    {
        remove_action('wp_head', 'print_emoji_detection_script', 7);
        remove_action('admin_print_scripts', 'print_emoji_detection_script');
        remove_action('wp_print_styles', 'print_emoji_styles');
        remove_action('admin_print_styles', 'print_emoji_styles');
        remove_filter('the_content_feed', 'wp_staticize_emoji');
        remove_filter('comment_text_rss', 'wp_staticize_emoji');
        remove_filter('wp_mail', 'wp_staticize_emoji_for_email');
        add_filter('tiny_mce_plugins', [$this, 'disableEmojisTinymce']);
        add_filter('wp_resource_hints', [$this, 'disableEmojisRemoveDnsPrefetch'], 10, 2);
    }

    /**
     * @param string[] $plugins
     * @return string[]
     */
    public function disableEmojisTinymce(array $plugins): array
    {
        return array_diff($plugins, ['wpemoji']);
    }

    /**
     * @param string[] $urls
     * @return string[]
     */
    public function disableEmojisRemoveDnsPrefetch(array $urls, string $relation_type): array
    {
        if ($relation_type === 'dns-prefetch') {
            $emoji_svg_url_bit = 'https://s.w.org/images/core/emoji/';
            foreach ($urls as $key => $url) {
                if (strpos($url, $emoji_svg_url_bit) !== false) {
                    unset($urls[$key]);
                }
            }
        }

        return $urls;
    }
}

new EmojiModule();
