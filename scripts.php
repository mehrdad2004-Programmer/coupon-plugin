<?php
// scripts.php

// Load CONFIG.js on all plugin pages
function coupon_config_script($hook) {
    if($hook == 'toplevel_page_coupon') {
        wp_enqueue_script(
            "coupon-config-script",
            plugin_dir_url(__FILE__) . "assets/js/CONFIG.js",
            array(),
            "1.0",
            true
        );
    }
}
add_action("admin_enqueue_scripts", "coupon_config_script");

// Load main.js only on main page
function coupon_main_page_script($hook) {
    if($hook == 'toplevel_page_coupon' && !isset($_GET['action'])) {
        wp_enqueue_script(
            "main-page-script",
            plugin_dir_url(__FILE__) . "assets/js/main.js",
            array('coupon-config-script'),
            "1.0",
            true
        );
    }
}
add_action("admin_enqueue_scripts", "coupon_main_page_script");

// Load edit.js only on edit page
function edit_main_page_script($hook) {
    if($hook == 'toplevel_page_coupon' && isset($_GET['action']) && $_GET['action'] == 'edit') {
        wp_enqueue_script(
            "edit-page-script",
            plugin_dir_url(__FILE__) . "assets/js/edit.js",
            array('coupon-config-script'),
            "1.0",
            true
        );
    }
}
add_action("admin_enqueue_scripts", "edit_main_page_script");

// Load report.js only on report page
function report_main_page_script($hook) {
    if($hook == 'toplevel_page_coupon' && isset($_GET['action']) && $_GET['action'] == 'report') {
        wp_enqueue_script(
            "report-page-script",
            plugin_dir_url(__FILE__) . "assets/js/report.js",
            array('coupon-config-script'),
            "1.0",
            true
        );
    }
}
add_action("admin_enqueue_scripts", "report_main_page_script");