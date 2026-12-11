<?php
/**
 * Main template.
 *
 * @package WP-framework
 * @since 2.0.0
 */

/**
 * Exit if accessed directly (e.g. the theme folder URL).
 */
if ( ! defined( 'ABSPATH' ) ) {
	http_response_code( 403 );
	die( 'No script kiddies please!' );
}

get_header();
?>

<main class="l-contentText">

	<?php
	while ( have_posts() ) :
		the_post();
		?>

		<section class="b-contentText">
			<h2 class="b-contentText__title"><?php the_title(); ?></h2>
			<div class="b-contentText__content b-text"><?php the_content(); ?></div>
		</section>

	<?php endwhile; ?>

	<?php nc_pagenavi(); ?>

</main>

<?php get_footer(); ?>
