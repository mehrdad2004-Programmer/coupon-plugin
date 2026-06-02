// assets/js/edit.js

let allProducts = [];

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const editGroupId = urlParams.get('id');
    
    if(!editGroupId) {
        console.error('Group ID not found in URL');
        return;
    }
    
    fetchGroupName(editGroupId);
    fetchGroupProducts(editGroupId);
    loadProductsToSelect();
    
    const addProductBtn = document.getElementById('add-product-btn');
    const closeModalBtn = document.getElementById('close-product-modal');
    const modalOverlay = document.getElementById('product-modal-overlay');
    const searchInput = document.getElementById('search-product');
    const addProductForm = document.getElementById('add-product-form');
    
    if(addProductBtn) addProductBtn.addEventListener('click', showProductModal);
    if(closeModalBtn) closeModalBtn.addEventListener('click', closeProductModal);
    if(modalOverlay) modalOverlay.addEventListener('click', closeProductModal);
    if(searchInput) searchInput.addEventListener('input', searchProducts);
    if(addProductForm) addProductForm.addEventListener('submit', function(e) {
        addProductToGroup(e, editGroupId);
    });
});

function fetchGroupName(groupId) {
    fetch(`${BASEURL}v1/get_groups`, {
        method: 'GET',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${bearerToken}`
        }
    })
    .then(response => response.json())
    .then(data => {
        if(data.statuscode === 200) {
            const group = data.data.find(g => g.ID == groupId);
            if(group && group.post_title) {
                document.getElementById('group_name_display').textContent = group.post_title;
            }
        }
    })
    .catch(error => console.error('Error fetching group name:', error));
}

function loadProductsToSelect() {
    const productSelect = document.getElementById('product-select');
    if(!productSelect) return;
    
    productSelect.innerHTML = '<option value="">در حال بارگذاری...</option>';
    
    fetch(`${BASEURL}v1/get_products`, {
        method: 'GET',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${bearerToken}`
        }
    })
    .then(response => response.json())
    .then(data => {
        if(data.statuscode === 200) {
            allProducts = data.msg;
            updateProductDropdown(allProducts);
        } else {
            productSelect.innerHTML = '<option value="">خطا در بارگذاری محصولات</option>';
        }
    })
    .catch(error => {
        console.error('Error:', error);
        productSelect.innerHTML = '<option value="">خطا در بارگذاری محصولات</option>';
    });
}

function updateProductDropdown(products) {
    const productSelect = document.getElementById('product-select');
    if(!productSelect) return;
    
    if(products.length === 0) {
        productSelect.innerHTML = '<option value="">هیچ محصولی یافت نشد</option>';
        return;
    }
    
    let options = '<option value="">-- انتخاب محصول --</option>';
    products.forEach(product => {
        options += `<option value="${product.ID}">${product.ID} - ${product.post_title}</option>`;
    });
    productSelect.innerHTML = options;
}

function fetchGroupProducts(groupId) {
    const tbody = document.querySelector('.products-table tbody');
    if(!tbody) return;
    
    tbody.innerHTML = '<tr><td colspan="6">در حال بارگذاری...<\/td><\/tr>';
    
    fetch(`${BASEURL}v1/get_products_in_group?group_id=${groupId}`, {
        method: 'GET',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${bearerToken}`
        }
    })
    .then(response => response.json())
    .then(data => {
        if(data.statuscode === 200) {
            if(data.data.products && data.data.products.length > 0) {
                displayProducts(data.data.products, data.data.discount);
            } else {
                tbody.innerHTML = '<tr><td colspan="6">هیچ محصولی یافت نشد<\/td><\/tr>';
            }
        } else {
            tbody.innerHTML = '<tr><td colspan="6">هیچ محصولی یافت نشد<\/td><\/tr>';
        }
    })
    .catch(error => {
        console.error('Error:', error);
        tbody.innerHTML = '<tr><td colspan="6">خطا در دریافت اطلاعات<\/td><\/tr>';
    });
}

function displayProducts(products, groupDiscount) {
    const tbody = document.querySelector('.products-table tbody');
    if(!tbody) return;
    
    let html = '';
    products.forEach((product, index) => {
        const productId = product.ID || product.id || '-';
        const productName = product.post_title || product.title || '-';
        // Use product's own discount amount or group default
        const discountAmount = product.discount_amount || (groupDiscount ? groupDiscount.amount : 0);
        const discountType = groupDiscount && groupDiscount.type === 'percent' ? 'درصد' : 'درصد';
        
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${productId}</td>
                <td>${productName}</td>
                <td>${discountAmount}%</td>
                <td>${discountType}</td>
                <td>
                    <button class="delete-product-from-group button button-small" data-id="${productId}" data-name="${productName}">حذف</button>
                </td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
    
    document.querySelectorAll('.delete-product-from-group').forEach(btn => {
        btn.addEventListener('click', function() {
            const productId = this.getAttribute('data-id');
            const productName = this.getAttribute('data-name');
            deleteProductFromGroup(productId, productName);
        });
    });
}

function deleteProductFromGroup(productId, productName) {
    if(!confirm(`آیا از حذف محصول "${productName}" از این گروه اطمینان دارید؟`)) {
        return;
    }
    
    const urlParams = new URLSearchParams(window.location.search);
    const groupId = urlParams.get('id');
    
    fetch(`${BASEURL}v1/delete_products_from_group`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${bearerToken}`
        },
        body: JSON.stringify({
            group_id: parseInt(groupId),
            delete_type: 'specific',
            product_ids: [parseInt(productId)]
        })
    })
    .then(response => response.json())
    .then(data => {
        if(data.statuscode === 200) {
            alert(`محصول "${productName}" با موفقیت از گروه حذف شد`);
            fetchGroupProducts(groupId);
        } else {
            alert('خطا: ' + data.msg);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('خطا در ارتباط با سرور');
    });
}

function showProductModal() {
    document.getElementById('add-product-modal').style.display = 'block';
    document.getElementById('product-modal-overlay').style.display = 'block';
    loadProductsToSelect();
}

function closeProductModal() {
    document.getElementById('add-product-modal').style.display = 'none';
    document.getElementById('product-modal-overlay').style.display = 'none';
    document.getElementById('add-product-form').reset();
}

function searchProducts() {
    const searchTerm = document.getElementById('search-product').value.toLowerCase();
    const rows = document.querySelectorAll('.products-table tbody tr');
    
    rows.forEach(row => {
        const productName = row.querySelector('td:nth-child(3)')?.textContent.toLowerCase() || '';
        if(productName.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function addProductToGroup(e, groupId) {
    e.preventDefault();
    
    const productId = document.getElementById('product-select').value;
    const amount = document.querySelector('input[name="amount"]').value;
    const discountType = document.querySelector('select[name="discount_type"]').value;
    
    if(!productId) {
        alert('لطفا محصول را انتخاب کنید');
        return;
    }
    
    const data = {
        group_id: parseInt(groupId),
        products: [{ 
            id: parseInt(productId), 
            amount: parseInt(amount)
        }],
        discount_type: discountType
    };
    
    console.log('Sending data:', data);
    
    fetch(`${BASEURL}v1/add_products_to_group`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${bearerToken}`
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Response:', data);
        if(data.statuscode === 201) {
            closeProductModal();
            fetchGroupProducts(groupId);
            alert('محصول با موفقیت اضافه شد');
        } else {
            alert('خطا: ' + data.msg);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('خطا در ارتباط با سرور');
    });
}