<?php

/**
 * Plugin Name: Coupon
 * Description: creating coupons based on native woocomerce
 * Version: 1.0
 * Author: Startabad IT | Mehrdad Kalateh Arabi
 */


// preventing direct access
if(!defined("ABSPATH")){
    exit;
}

//add plugin to menu
function show_in_sidebar(){
    add_menu_page(
        "Coupon",
        "Coupon",
        "manage_options",
        "coupon",
        "coupon",
        "dashicons-tickets",
        25
    );
}
add_action("admin_menu", "show_in_sidebar");