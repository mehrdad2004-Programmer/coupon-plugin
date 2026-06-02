// assets/js/main.js

document.addEventListener('DOMContentLoaded', function() {
    fetchGroups();
    
    const addBtn = document.getElementById('add-group-btn');
    if(addBtn) {
        addBtn.addEventListener('click', showModal);
    }
    
    const closeBtn = document.getElementById('close-modal');
    const overlay = document.getElementById('modal-overlay');
    
    if(closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    if(overlay) {
        overlay.addEventListener('click', closeModal);
    }
    
    const form = document.getElementById('add-group-form');
    if(form) {
        form.addEventListener('submit', submitNewGroup);
    }
});

function showModal() {
    document.getElementById('add-group-modal').style.display = 'block';
    document.getElementById('modal-overlay').style.display = 'block';
}

function closeModal() {
    document.getElementById('add-group-modal').style.display = 'none';
    document.getElementById('modal-overlay').style.display = 'none';
    document.getElementById('add-group-form').reset();
}

function submitNewGroup(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
        group_name: formData.get('group_name'),
        prefix: formData.get('prefix'),
        length: parseInt(formData.get('length')),
        expiry_hours: parseInt(formData.get('expiry_hours'))
    };
    
    fetch(`${BASEURL}v1/insert_new_group`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${bearerToken}`
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        if(data.statuscode === 201) {
            closeModal();
            fetchGroups();
            alert('گروه با موفقیت ایجاد شد');
        } else {
            alert('خطا: ' + data.msg);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('خطا در ارتباط با سرور');
    });
}

function fetchGroups() {
    const tbody = document.querySelector('#group_table tbody');
    
    if(!tbody) return;
    
    tbody.innerHTML = '<tr><td colspan="7">در حال بارگذاری...<\/td><\/tr>';
    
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
            displayGroups(data.data);
        } else {
            tbody.innerHTML = '<tr><td colspan="7">خطا در دریافت اطلاعات<\/td><\/tr>';
        }
    })
    .catch(error => {
        console.error('Error:', error);
        tbody.innerHTML = '<tr><td colspan="7">خطا در ارتباط با سرور<\/td><\/tr>';
    });
}

function displayGroups(groups) {
    const tbody = document.querySelector('#group_table tbody');
    
    if(!tbody) return;
    
    if(groups.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7">هیچ گروهی یافت نشد<\/td><\/tr>';
        return;
    }
    
    let html = '';
    groups.forEach((group, index) => {
        html += `
            <tr>
                <td>${index + 1}<\/td>
                <td>${group.post_title || '-'}<\/td>
                <td>${group.ID || '-'}<\/td>
                <td>
                    <span class="api-key-text" id="api-key-${group.ID}">${group.auth_token || '-'}</span>
                    <button class="copy-key-btn" data-key="${group.auth_token}" data-id="${group.ID}">کپی</button>
                <\/td>
                <td>${group.prefix || '-'}<\/td>
                <td>${group.length || '-'}<\/td>
                <td>
                    <button class="edit-group" data-id="${group.ID}">ویرایش</button>
                    <button class="delete-group" data-id="${group.ID}">حذف</button>
                <\/td>
            <\/tr>
        `;
    });
    
    tbody.innerHTML = html;
    
    // Add click event to all copy buttons
    document.querySelectorAll('.copy-key-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const apiKey = this.getAttribute('data-key');
            copyToClipboard(apiKey);
        });
    });
}

function copyToClipboard(text) {
    // Method 1: Using navigator.clipboard
    if(navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            alert('API KEY با موفقیت کپی شد!');
        }).catch(() => {
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    alert('API KEY با موفقیت کپی شد!');
}