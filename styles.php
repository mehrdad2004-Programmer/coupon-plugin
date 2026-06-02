<?php
// styles.php

// Import main page style (only on main page)
function coupon_main_page_style($hook) {
    if($hook == 'toplevel_page_coupon' && !isset($_GET['action'])) {
        wp_enqueue_style(
            "main-page-style",
            plugin_dir_url(__FILE__) . "assets/css/main.css",
            array(),
            "1.0",
            "all"
        );
    }
}
add_action("admin_enqueue_scripts", "coupon_main_page_style");

// Import edit page style (only on edit page)
function coupon_edit_page_style($hook) {
    if($hook == 'toplevel_page_coupon' && isset($_GET['action']) && $_GET['action'] == 'edit') {
        wp_enqueue_style(
            "edit-page-style",
            plugin_dir_url(__FILE__) . "assets/css/edit.css",
            array(),
            "1.0",
            "all"
        );
    }
}
add_action("admin_enqueue_scripts", "coupon_edit_page_style");

// Import report page style (only on report page)
function coupon_report_page_style($hook) {
    if($hook == 'toplevel_page_coupon' && isset($_GET['action']) && $_GET['action'] == 'report') {
        wp_enqueue_style(
            "report-page-style",
            plugin_dir_url(__FILE__) . "assets/css/report.css",
            array(),
            "1.0",
            "all"
        );
    }
}
add_action("admin_enqueue_scripts", "coupon_report_page_style");