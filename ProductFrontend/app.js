const API_URL = 'http://localhost:5000/api/products';

// State management
let products = [];
let isEditing = false;

// DOM Elements
const tbody = document.getElementById('product-tbody');
const createForm = document.getElementById('create-form');
const editForm = document.getElementById('edit-form');
const searchInput = document.getElementById('search-input');
const productCount = document.getElementById('product-count');
const apiStatus = document.getElementById('api-status');
const statusText = apiStatus.querySelector('.status-text');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    
    // Add event listeners
    createForm.addEventListener('submit', handleCreate);
    editForm.addEventListener('submit', handleUpdate);
});

// ==========================================
// 1. GET - Fetch all products
// ==========================================
async function loadProducts() {
    updateApiStatus('checking', 'Đang kết nối API...');
    
    try {
        const response = await axios.get(API_URL);
        products = response.data;
        
        updateApiStatus('online', 'API Online');
        renderTable(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        updateApiStatus('offline', 'API Offline (Kiểm tra backend đã chạy chưa)');
        
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center" style="color: var(--danger)">
                    <strong>Không thể kết nối đến API!</strong><br>
                    Vui lòng đảm bảo bạn đã chạy: <code>dotnet run</code> trong thư mục ProductApi.
                </td>
            </tr>
        `;
    }
}

// ==========================================
// 2. POST - Create new product
// ==========================================
async function handleCreate(e) {
    e.preventDefault();
    
    const newProduct = {
        name: document.getElementById('new-name').value,
        price: parseFloat(document.getElementById('new-price').value),
        description: document.getElementById('new-description').value,
        quantity: parseInt(document.getElementById('new-quantity').value) || 0
    };
    
    const btn = document.getElementById('btn-create');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<span class="loader-sm"></span> Đang xử lý...';
    btn.disabled = true;
    
    try {
        await axios.post(API_URL, newProduct);
        showToast('Thêm sản phẩm thành công!', 'success');
        createForm.reset();
        await loadProducts(); // Reload table
    } catch (error) {
        console.error('Error creating product:', error);
        showToast('Lỗi: Không thể thêm sản phẩm.', 'error');
    } finally {
        btn.innerHTML = originalText;
        btn.disabled = false;
    }
}

// ==========================================
// 3. PUT - Update existing product
// ==========================================
async function handleUpdate(e) {
    e.preventDefault();
    
    const id = parseInt(document.getElementById('edit-id').value);
    const updatedProduct = {
        id: id,
        name: document.getElementById('edit-name').value,
        price: parseFloat(document.getElementById('edit-price').value),
        description: document.getElementById('edit-description').value,
        quantity: parseInt(document.getElementById('edit-quantity').value) || 0
    };
    
    try {
        await axios.put(`${API_URL}/${id}`, updatedProduct);
        showToast('Cập nhật thành công!', 'success');
        closeEditModal();
        await loadProducts(); // Reload table
    } catch (error) {
        console.error('Error updating product:', error);
        showToast('Lỗi: Không thể cập nhật sản phẩm.', 'error');
    }
}

// ==========================================
// 4. DELETE - Delete product
// ==========================================
async function deleteProduct(id) {
    if (!confirm('Bạn có chắc chắn muốn xóa sản phẩm này không?')) return;
    
    try {
        await axios.delete(`${API_URL}/${id}`);
        showToast('Đã xóa sản phẩm.', 'success');
        await loadProducts(); // Reload table
    } catch (error) {
        console.error('Error deleting product:', error);
        showToast('Lỗi: Không thể xóa sản phẩm.', 'error');
    }
}

// ==========================================
// UI Helpers
// ==========================================

function renderTable(dataToRender) {
    productCount.textContent = `${dataToRender.length} sản phẩm`;
    
    if (dataToRender.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" class="text-center" style="padding: 3rem; color: #64748b;">
                    Không có sản phẩm nào.
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = dataToRender.map(p => `
        <tr>
            <td class="id-col">#${p.id}</td>
            <td class="font-medium">${p.name}</td>
            <td class="text-sm text-muted">${p.description || '-'}</td>
            <td class="price">${formatCurrency(p.price)}</td>
            <td>
                <span class="quantity-badge ${p.quantity === 0 ? 'out-of-stock' : ''}">
                    ${p.quantity}
                </span>
            </td>
            <td class="text-sm text-muted">${formatDate(p.createdAt)}</td>
            <td class="actions">
                <button class="action-btn edit-btn" onclick="openEditModal(${p.id})" title="Sửa">
                    ✎
                </button>
                <button class="action-btn delete-btn" onclick="deleteProduct(${p.id})" title="Xóa">
                    🗑
                </button>
            </td>
        </tr>
    `).join('');
}

function filterProducts() {
    const term = searchInput.value.toLowerCase();
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(term) || 
        (p.description && p.description.toLowerCase().includes(term))
    );
    renderTable(filtered);
}

// Modal management
function openEditModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    document.getElementById('edit-id').value = product.id;
    document.getElementById('edit-name').value = product.name;
    document.getElementById('edit-price').value = product.price;
    document.getElementById('edit-description').value = product.description;
    document.getElementById('edit-quantity').value = product.quantity;
    
    document.getElementById('edit-modal').style.display = 'flex';
}

function closeEditModal() {
    document.getElementById('edit-modal').style.display = 'none';
    editForm.reset();
}

function closeModal(e) {
    if (e.target.id === 'edit-modal') closeEditModal();
}

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

function formatDate(dateString) {
    const d = new Date(dateString);
    return new Intl.DateTimeFormat('vi-VN', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit'
    }).format(d);
}

function updateApiStatus(status, text) {
    apiStatus.className = `api-status ${status}`;
    statusText.textContent = text;
}

let toastTimeout;
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.className = 'toast';
    }, 3000);
}
