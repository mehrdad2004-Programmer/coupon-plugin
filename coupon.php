<?php

/**
 * Plugin Name: Coupon
 * Description: creating coupons based on native woocomerce
 * Version: 1.0
 * Author: Startabad IT | Mehrdad Kalateh Arabi
 */


//import component files
require_once __DIR__ . "/pages/main.php";


//import styles (css files)
require_once __DIR__ . "/styles.php";

//import scripts (js files)
require_once __DIR__ . "/scripts.php";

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
        "coupon_page", //main function to be executed to show information
        "dashicons-tickets",
        25
    );
}
add_action("admin_menu", "show_in_sidebar");


function coupon_page(){
    // all the components will be implemented here
    main();
}
