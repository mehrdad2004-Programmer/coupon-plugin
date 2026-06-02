<?php
// pages/report.php

function report_group_page() {
    $groupId = isset($_GET['id']) ? intval($_GET['id']) : 0;
    ?>
    <div class="wrap">
        <div id="group_box">
            <div class="report-header">
                <h3>گزارش تخفیف‌های گروه - <span id="group_name_display"><?php echo $groupId; ?></span></h3>
                <a href="?page=coupon" class="button">بازگشت</a>
            </div>
            <hr>
            
            <div class="report-section">
                <div class="report-filters">
                    <h4>لیست کدهای تخفیف</h4>
                    <div class="filter-group">
                        <input type="text" id="search-product-id" placeholder="جستجو بر اساس شناسه محصول..." class="regular-text" />
                        <input type="text" id="search-product-name" placeholder="جستجو بر اساس نام محصول..." class="regular-text" />
                        <select id="filter-status">
                            <option value="all">همه</option>
                            <option value="active">فعال</option>
                            <option value="used">استفاده شده</option>
                            <option value="expired">منقضی شده</option>
                        </select>
                        <button id="apply-filters" class="button">اعمال فیلتر</button>
                        <button id="reset-filters" class="button">حذف فیلتر</button>
                    </div>
                </div>
                
                <table class="wp-list-table widefat fixed striped report-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>کد تخفیف</th>
                            <th>شناسه محصول</th>
                            <th>نام محصول</th>
                            <th>مقدار تخفیف</th>
                            <th>نوع تخفیف</th>
                            <th>تاریخ انقضا</th>
                            <th>وضعیت</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td colspan="8">در حال بارگذاری...<\/td><\/tr>
                    </tbody>
                </table>
            </div>
            
            <div class="summary-section">
                <h4>گزارش خلاصه محصولات</h4>
                <table class="wp-list-table widefat fixed striped summary-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>شناسه محصول</th>
                            <th>نام محصول</th>
                            <th>تعداد کل کدها</th>
                            <th>تعداد استفاده شده</th>
                            <th>تعداد استفاده نشده</th>
                            <th>تعداد منقضی شده</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td colspan="7">در حال بارگذاری...<\/td><\/tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
    <?php
}
?>