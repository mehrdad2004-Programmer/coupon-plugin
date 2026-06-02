<?php
// pages/edit.php

function edit_group_page() {
    $groupId = isset($_GET['id']) ? intval($_GET['id']) : 0;
    ?>
    <div class="wrap">
        <div id="group_box">
            <div class="edit-header">
                <h3>ویرایش گروه - <span id="group_name_display"><?php echo $groupId; ?></span></h3>
                <a href="?page=coupon" class="button">بازگشت</a>
            </div>
            <hr>
            
            <!-- Products Section -->
            <div class="products-section">
                <div class="products-header">
                    <h4>محصولات مرتبط</h4>
                    <div class="products-actions">
                        <input type="text" id="search-product" placeholder="جستجوی محصول..." class="regular-text search-input" />
                        <button id="add-product-btn" class="button button-primary">+ افزودن محصول</button>
                    </div>
                </div>
                
                <table class="wp-list-table widefat fixed striped products-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>شناسه محصول</th>
                            <th>نام محصول</th>
                            <th>مقدار تخفیف</th>
                            <th>نوع تخفیف</th>
                            <th>عملیات</th>
                        </tr>
                    </thead>
                    <tbody>
                        <!-- Products will be loaded here -->
                    </tbody>
                </table>
            </div>
        </div>
        
        <!-- Modal for adding product -->
        <div id="add-product-modal" class="edit-modal">
            <h3>افزودن محصول به گروه</h3>
            <form id="add-product-form">
                <input type="hidden" name="group_id" value="<?php echo $groupId; ?>" />
                <div class="modal-field">
                    <label>انتخاب محصول:</label>
                    <select name="product_id" id="product-select" class="regular-text" required style="width:100%;">
                        <option value="">-- بارگذاری محصولات --</option>
                    </select>
                </div>
                <div class="modal-field">
                    <label>مقدار تخفیف:</label>
                    <input type="number" name="amount" value="20" required />
                </div>
                <div class="modal-field">
                    <label>نوع تخفیف:</label>
                    <select name="discount_type">
                        <option value="percent">درصد</option>
                        <option value="fixed">مبلغ ثابت</option>
                    </select>
                </div>
                <div class="modal-buttons">
                    <button type="button" id="close-product-modal" class="button">انصراف</button>
                    <button type="submit" class="button button-primary">ذخیره</button>
                </div>
            </form>
        </div>
        <div id="product-modal-overlay" class="modal-overlay"></div>
    </div>
    <?php
}
?>