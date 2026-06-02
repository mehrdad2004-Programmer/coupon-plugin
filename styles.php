<?php

    // imporing main page style
    function coupon_main_page_style(){
        wp_enqueue_style(
            "main-page-style",
            plugin_dir_url(__FILE__) . "assets/css/main.css",
            array(),
            "1.0",
            "all"
        );
    }
    add_action("admin_enqueue_scripts", "coupon_main_page_style");

