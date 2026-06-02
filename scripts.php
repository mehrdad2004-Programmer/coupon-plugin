<?php

    function coupon_config_script()
    {
        // Add JavaScript
        wp_enqueue_script(
            "coupon-config-script",
            plugin_dir_url(__FILE__) . "assets/js/CONFIG.js",
            array('jquery'), // Dependencies
            "1.0",
            true // Load in footer
        );
    }
    add_action("admin_enqueue_scripts", "coupon_config_script");
    

    function coupon_main_page_script()
    {
        // Add JavaScript
        wp_enqueue_script(
            "main-page-script",
            plugin_dir_url(__FILE__) . "assets/js/main.js",
            array('jquery'), // Dependencies
            "1.0",
            true // Load in footer
        );
    }
    add_action("admin_enqueue_scripts", "coupon_main_page_script");
