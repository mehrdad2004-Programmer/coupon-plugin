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

// Include scripts and styles
require_once __DIR__ . "/scripts.php";
require_once __DIR__ . "/styles.php";

// Add menu to admin sidebar
function show_in_sidebar(){
    add_menu_page(
        "Coupon",
        "Coupon",
        "manage_options",
        "coupon",
        "coupon_page",
        "dashicons-tickets",
        25
    );
}
add_action("admin_menu", "show_in_sidebar");


// Router function
function coupon_page(){
    if(isset($_GET['action']) && $_GET['action'] == 'edit' && isset($_GET['id'])) {
        // Load edit page
        require_once __DIR__ . "/pages/edit.php";
        edit_group_page();
    } 
    elseif(isset($_GET['action']) && $_GET['action'] == 'report' && isset($_GET['id'])) {
        // Load report page
        require_once __DIR__ . "/pages/report.php";
        report_group_page();
    }
    else {
        // Load main page
        require_once __DIR__ . "/pages/main.php";
        main();
    }
}