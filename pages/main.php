<?php
function main(){
    ?>
    <!--add html here-->
    <div id="group_box">
        <div style="direction:rtl; display: flex; justify-content: space-between; align-items: center;">
            <h3>گروهای تخفیف</h3>
            <button id="add-group-btn" class="button button-primary">
                + افزودن گروه جدید
            </button>
        </div>
        <div>
            <hr>
        </div>
        <div id="group_table">
            
            <table class="wp-list-table widefat fixed striped" id="group_table">
                <thead id="group_table_th">
                    <tr>
                        <th>#</th>
                        <th>نام گروه</th>
                        <th>شناسه گروه</th>
                        <th>API KEY</th>
                        <th>پیشوند</th>
                        <th>طول کد</th>
                        <th>عملیات</th>
                    </tr>
                </thead>
                <tbody>
                    <!-- Rows will go here -->
                </tbody>
            </table>
             
        </div>
    </div>

    <!-- Modal for adding new group -->
    <div id="add-group-modal" style="display:none; position:fixed; top:50%; left:50%; transform:translate(-50%,-50%); background:#fff; padding:20px; border-radius:8px; z-index:1000; width:400px;">
        <h3>افزودن گروه جدید</h3>
        <form id="add-group-form">
            <div>
                <div>
                    <label>نام گروه:</label>
                </div>
                <div>
                    <input type="text" name="group_name" class="regular-text" required />
                </div>
            </div>
            
            <div>
                <div>
                    <label>پیشوند:</label>
                </div>
                <div>
                    <input type="text" name="prefix" class="regular-text" required />
                </div>
            </div>
            
            <div>
                <div>
                    <label>طول کد:</label>
                </div>
                <div>
                    <input type="number" name="length" value="8" required />
                </div>
            </div>
            
            <div>
                <div>
                    <label>اعتبار (ساعت):</label>
                </div>
                <div>
                    <input type="number" name="expiry_hours" value="48" required />
                </div>
            </div>
            
            <div style="text-align: left; margin-top: 20px;">
                <button type="button" id="close-modal" class="button">انصراف</button>
                <button type="submit" class="button button-primary">ذخیره</button>
            </div>
        </form>
    </div>
    <div id="modal-overlay" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); z-index:999;"></div>

    <?php
}
?>