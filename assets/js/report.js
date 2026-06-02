// assets/js/report.js

let allDiscountCodes = [];

document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const groupId = urlParams.get('id');
    
    if(!groupId) {
        console.error('Group ID not found in URL');
        return;
    }
    
    fetchGroupName(groupId);
    fetchDiscountCodes(groupId);
    
    const applyFiltersBtn = document.getElementById('apply-filters');
    const resetFiltersBtn = document.getElementById('reset-filters');
    
    if(applyFiltersBtn) applyFiltersBtn.addEventListener('click', applyFilters);
    if(resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetFilters);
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

function fetchDiscountCodes(groupId) {
    const tbody = document.querySelector('.report-table tbody');
    const summaryTbody = document.querySelector('.summary-table tbody');
    if(!tbody) return;
    
    tbody.innerHTML = '<tr><td colspan="8">در حال بارگذاری...<\/td><\/tr>';
    if(summaryTbody) summaryTbody.innerHTML = '<tr><td colspan="7">در حال بارگذاری...<\/td><\/tr>';
    
    fetch(`${BASEURL}v1/get_discount_codes_by_group?group_id=${groupId}&filter=all`, {
        method: 'GET',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${bearerToken}`
        }
    })
    .then(response => response.json())
    .then(data => {
        if(data.statuscode === 200) {
            allDiscountCodes = data.data.codes;
            displayDiscountCodes(allDiscountCodes);
            displaySummaryReport(allDiscountCodes);
        } else {
            tbody.innerHTML = '<tr><td colspan="8">هیچ کد تخفیفی یافت نشد<\/td><\/tr>';
            if(summaryTbody) summaryTbody.innerHTML = '<tr><td colspan="7">هیچ داده‌ای یافت نشد<\/td><\/tr>';
            allDiscountCodes = [];
        }
    })
    .catch(error => {
        console.error('Error:', error);
        tbody.innerHTML = '<tr><td colspan="8">خطا در دریافت اطلاعات<\/td><\/tr>';
        if(summaryTbody) summaryTbody.innerHTML = '<tr><td colspan="7">خطا در دریافت اطلاعات<\/td><\/tr>';
        allDiscountCodes = [];
    });
}

function displayDiscountCodes(codes) {
    const tbody = document.querySelector('.report-table tbody');
    if(!tbody) return;
    
    if(!codes || codes.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8">هیچ کد تخفیفی یافت نشد<\/td><\/tr>';
        return;
    }
    
    let html = '';
    codes.forEach((code, index) => {
        const statusClass = code.status === 'active' ? 'status-active' : (code.status === 'used' ? 'status-used' : 'status-expired');
        const statusText = code.status === 'active' ? 'فعال' : (code.status === 'used' ? 'استفاده شده' : 'منقضی شده');
        
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${code.token || '-'}</td>
                <td>${code.product ? code.product.id : '-'}</td>
                <td>${code.product ? code.product.name : '-'}</td>
                <td>${code.amount || '-'}</td>
                <td>${code.discount_type === 'percent' ? 'درصد' : 'مبلغ ثابت'}</td>
                <td>${code.expiry_date || '-'}</td>
                <td class="${statusClass}">${statusText}</td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
}

function displaySummaryReport(codes) {
    const summaryTbody = document.querySelector('.summary-table tbody');
    if(!summaryTbody) return;
    
    if(!codes || codes.length === 0) {
        summaryTbody.innerHTML = '<tr><td colspan="7">هیچ داده‌ای یافت نشد<\/td><\/tr>';
        return;
    }
    
    // Group by product
    const productStats = {};
    
    codes.forEach(code => {
        const productId = code.product ? code.product.id : 'unknown';
        const productName = code.product ? code.product.name : 'نامشخص';
        
        if(!productStats[productId]) {
            productStats[productId] = {
                id: productId,
                name: productName,
                total: 0,
                used: 0,
                unused: 0,
                expired: 0
            };
        }
        
        productStats[productId].total++;
        
        if(code.status === 'used') {
            productStats[productId].used++;
        } else if(code.status === 'expired') {
            productStats[productId].expired++;
        } else if(code.status === 'active') {
            productStats[productId].unused++;
        }
    });
    
    let html = '';
    let index = 1;
    for(const productId in productStats) {
        const stat = productStats[productId];
        html += `
            <tr>
                <td>${index++}</td>
                <td>${stat.id}</td>
                <td>${stat.name}</td>
                <td>${stat.total}</td>
                <td>${stat.used}</td>
                <td>${stat.unused}</td>
                <td>${stat.expired}</td>
            </tr>
        `;
    }
    
    summaryTbody.innerHTML = html;
}

function applyFilters() {
    const productId = document.getElementById('search-product-id').value.trim();
    const productName = document.getElementById('search-product-name').value.trim().toLowerCase();
    const status = document.getElementById('filter-status').value;
    
    let filteredCodes = [...allDiscountCodes];
    
    if(productId) {
        filteredCodes = filteredCodes.filter(code => 
            code.product && code.product.id.toString().includes(productId)
        );
    }
    
    if(productName) {
        filteredCodes = filteredCodes.filter(code => 
            code.product && code.product.name.toLowerCase().includes(productName)
        );
    }
    
    if(status !== 'all') {
        filteredCodes = filteredCodes.filter(code => code.status === status);
    }
    
    displayDiscountCodes(filteredCodes);
    
    if(filteredCodes.length === 0) {
        const tbody = document.querySelector('.report-table tbody');
        if(tbody) {
            tbody.innerHTML = '<tr><td colspan="8">هیچ نتیجه‌ای یافت نشد<\/td><\/tr>';
        }
    }
}

function resetFilters() {
    document.getElementById('search-product-id').value = '';
    document.getElementById('search-product-name').value = '';
    document.getElementById('filter-status').value = 'all';
    
    displayDiscountCodes(allDiscountCodes);
}