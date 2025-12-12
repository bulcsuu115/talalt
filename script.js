// Global state
let currentUser = null;
let currentImageData = null;
let items = [];
let itemsSubscription = null;

// Initialize application
function init() {
    setupEventListeners();
    setDefaultDate();
    checkAuthState();
}

// Check authentication state on load
async function checkAuthState() {
    const session = await API.getSession();

    if (session) {
        currentUser = session.user;
        await handleSuccessfulAuth();
    } else {
        showAuthModal();
    }
}

// Setup event listeners
function setupEventListeners() {
    // Auth tabs
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.addEventListener('click', handleTabSwitch);
    });

    // Auth forms
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
    document.getElementById('registerForm').addEventListener('submit', handleRegister);

    // Main app
    document.getElementById('addItemForm').addEventListener('submit', handleAddItem);
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    document.getElementById('categoryFilter').addEventListener('change', handleSearch);
    document.getElementById('itemImage').addEventListener('change', handleImageUpload);
    document.getElementById('logoutMainBtn').addEventListener('click', handleLogoutClick);

    // Admin
    document.getElementById('adminBtn').addEventListener('click', openAdminModal);
    document.getElementById('closeAdminBtn').addEventListener('click', closeAdminModal);

    // Close modal on outside click
    document.getElementById('adminModal').addEventListener('click', (e) => {
        if (e.target.id === 'adminModal') {
            closeAdminModal();
        }
    });
}

// Auth tab switching
function handleTabSwitch(e) {
    const tab = e.target.dataset.tab;

    // Update tabs
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');

    // Update content
    document.querySelectorAll('.auth-tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tab + 'Tab').classList.add('active');
}

// Handle login
async function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    showNotification('Bejelentkezés...', 'success');

    const result = await API.login(email, password);

    if (result.success) {
        currentUser = result.data.user;
        await handleSuccessfulAuth();
        showNotification('Sikeres bejelentkezés!', 'success');
    } else {
        showNotification('Bejelentkezési hiba: ' + result.error, 'error');
    }
}

// Handle registration
async function handleRegister(e) {
    e.preventDefault();

    const name = document.getElementById('registerName').value.trim();
    const className = document.getElementById('registerClass').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const passwordConfirm = document.getElementById('registerPasswordConfirm').value;

    // Validation
    if (password !== passwordConfirm) {
        showNotification('A jelszavak nem egyeznek!', 'error');
        return;
    }

    if (password.length < 6) {
        showNotification('A jelszó legalább 6 karakter legyen!', 'error');
        return;
    }

    const classPattern = /^[0-9]{1,2}\.?[A-Za-z]$/;
    if (!classPattern.test(className)) {
        showNotification('Az osztály formátuma nem megfelelő! (pl. 9.A vagy 10B)', 'error');
        return;
    }

    showNotification('Regisztráció folyamatban...', 'success');

    const result = await API.register(email, password, name, className);

    if (result.success) {
        showNotification('Sikeres regisztráció! Kérlek, jelentkezz be.', 'success');
        // Switch to login tab
        document.querySelector('.auth-tab[data-tab="login"]').click();
        document.getElementById('registerForm').reset();
    } else {
        showNotification('Regisztrációs hiba: ' + result.error, 'error');
    }
}

// Handle successful authentication
async function handleSuccessfulAuth() {
    // Hide auth modal
    hideAuthModal();

    // Show main content
    document.getElementById('mainContent').style.display = 'block';

    // Update user profile
    updateUserProfile();

    // Pre-fill reporter info
    prefillReporterInfo();

    // Load items
    await loadItems();

    // Subscribe to real-time updates
    subscribeToItems();

    // Show admin button if user is admin
    if (currentUser && currentUser.email === 'admin@iskola.hu') {
        document.getElementById('adminBtn').style.display = 'flex';
    }
}

// Update user profile in header
function updateUserProfile() {
    if (!currentUser) return;

    const userProfile = document.getElementById('userProfile');
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');

    userName.textContent = currentUser.user_metadata?.name || currentUser.email;
    userEmail.textContent = currentUser.email;

    userProfile.style.display = 'flex';
}

// Pre-fill reporter info from user metadata
function prefillReporterInfo() {
    if (!currentUser) return;

    const metadata = currentUser.user_metadata;

    document.getElementById('reporterName').value = metadata?.name || '';
    document.getElementById('reporterClass').value = metadata?.class || '';
    document.getElementById('reporterEmail').value = currentUser.email;

    // Make these fields readonly since they're from the account
    document.getElementById('reporterName').readOnly = true;
    document.getElementById('reporterClass').readOnly = true;
    document.getElementById('reporterEmail').readOnly = true;
}

// Handle logout
async function handleLogoutClick() {
    const result = await API.logout();

    if (result.success) {
        await handleLogout();
        showNotification('Sikeresen kijelentkeztél', 'success');
    } else {
        showNotification('Hiba a kijelentkezés során', 'error');
    }
}

async function handleLogout() {
    currentUser = null;

    // Unsubscribe from real-time updates
    if (itemsSubscription) {
        itemsSubscription.unsubscribe();
        itemsSubscription = null;
    }

    // Hide main content
    document.getElementById('mainContent').style.display = 'none';

    // Hide user profile
    document.getElementById('userProfile').style.display = 'none';

    // Hide admin button
    document.getElementById('adminBtn').style.display = 'none';

    // Show auth modal
    showAuthModal();

    // Clear items
    items = [];
}

// Auth modal management
function showAuthModal() {
    document.getElementById('authModal').classList.add('active');
}

function hideAuthModal() {
    document.getElementById('authModal').classList.remove('active');
}

// Set default date to today
function setDefaultDate() {
    const dateInput = document.getElementById('itemDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
}

// Load items from database
async function loadItems() {
    const result = await API.getItems();

    if (result.success) {
        items = result.data;
        renderItems();
    } else {
        showNotification('Hiba a tárgyak betöltése során', 'error');
    }
}

// Subscribe to real-time item updates
function subscribeToItems() {
    itemsSubscription = API.subscribeToItems((payload) => {
        console.log('Real-time update:', payload);

        if (payload.eventType === 'INSERT') {
            items.unshift(payload.new);
            renderItems();
        } else if (payload.eventType === 'DELETE') {
            items = items.filter(i => i.id !== payload.old.id);
            renderItems();
        } else if (payload.eventType === 'UPDATE') {
            const index = items.findIndex(i => i.id === payload.new.id);
            if (index !== -1) {
                items[index] = payload.new;
                renderItems();
            }
        }
    });
}

// Handle image upload
function handleImageUpload(e) {
    const file = e.target.files[0];
    const preview = document.getElementById('imagePreview');

    if (file) {
        if (!file.type.startsWith('image/')) {
            showNotification('Kérlek, csak képfájlt tölts fel!', 'error');
            e.target.value = '';
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            showNotification('A kép maximum 5MB lehet!', 'error');
            e.target.value = '';
            return;
        }

        const reader = new FileReader();
        reader.onload = function (event) {
            currentImageData = event.target.result;
            preview.innerHTML = `<img src="${currentImageData}" alt="Kép előnézet">`;
            preview.classList.add('show');
        };
        reader.readAsDataURL(file);
    } else {
        currentImageData = null;
        preview.innerHTML = '';
        preview.classList.remove('show');
    }
}

// Handle add item
async function handleAddItem(e) {
    e.preventDefault();

    if (!currentUser) {
        showNotification('Be kell jelentkezned!', 'error');
        return;
    }

    const itemData = {
        name: document.getElementById('itemName').value.trim(),
        category: document.getElementById('itemCategory').value,
        description: document.getElementById('itemDescription').value.trim(),
        location: document.getElementById('itemLocation').value.trim(),
        date: document.getElementById('itemDate').value,
        reporterName: document.getElementById('reporterName').value.trim(),
        reporterClass: document.getElementById('reporterClass').value.trim(),
        reporterEmail: document.getElementById('reporterEmail').value.trim(),
        reporterPhone: document.getElementById('reporterPhone').value.trim(),
        image: currentImageData
    };

    // Validation
    const errors = [];
    if (itemData.name.length < 3) errors.push('A tárgy neve legalább 3 karakter legyen!');
    if (itemData.description.length < 10) errors.push('A leírás legalább 10 karakter legyen!');
    if (itemData.location.length < 3) errors.push('A helyszín legalább 3 karakter legyen!');

    if (errors.length > 0) {
        showNotification(errors.join('<br>'), 'error');
        return;
    }

    showNotification('Tárgy mentése...', 'success');

    const result = await API.addItem(itemData);

    if (result.success) {
        e.target.reset();
        setDefaultDate();
        currentImageData = null;
        document.getElementById('imagePreview').innerHTML = '';
        document.getElementById('imagePreview').classList.remove('show');

        showNotification('Tárgy sikeresen bejelentve! Köszönjük!', 'success');

        // Pre-fill reporter info again
        prefillReporterInfo();

        // Scroll to search section
        document.querySelector('.search-section').scrollIntoView({ behavior: 'smooth' });
    } else {
        showNotification('Hiba a tárgy mentése során: ' + result.error, 'error');
    }
}

// Handle search
function handleSearch() {
    renderItems();
}

// Render items
function renderItems() {
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;

    let filteredItems = items.filter(item => {
        const matchesSearch =
            item.name.toLowerCase().includes(searchQuery) ||
            item.description.toLowerCase().includes(searchQuery) ||
            item.location.toLowerCase().includes(searchQuery) ||
            item.category.toLowerCase().includes(searchQuery);

        const matchesCategory = !categoryFilter || item.category === categoryFilter;

        return matchesSearch && matchesCategory;
    });

    filteredItems.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    const itemsList = document.getElementById('itemsList');

    if (filteredItems.length === 0) {
        itemsList.innerHTML = `
            <div class="empty-state">
                <span class="empty-icon">🔍</span>
                <p>Nincs találat a keresési feltételeknek megfelelően</p>
            </div>
        `;
        return;
    }

    itemsList.innerHTML = filteredItems.map(item => `
        <div class="item-card">
            <div class="item-header">
                <h4 class="item-name">${escapeHtml(item.name)}</h4>
                <span class="item-category">${escapeHtml(item.category)}</span>
            </div>
            <p class="item-description">${escapeHtml(item.description)}</p>
            ${item.image_url ? `
                <div class="item-image">
                    <img src="${item.image_url}" alt="${escapeHtml(item.name)}" onclick="openImageModal('${item.image_url}')">
                </div>
            ` : ''}
            <div class="item-details">
                <div class="item-detail">
                    <strong>📍 Helyszín:</strong> ${escapeHtml(item.location)}
                </div>
                <div class="item-detail">
                    <strong>📅 Dátum:</strong> ${formatDate(item.date)}
                </div>
                <div class="item-detail">
                    <strong>👤 Bejelentő:</strong> ${escapeHtml(item.reporter_name)} (${escapeHtml(item.reporter_class)})
                </div>
                <div class="item-detail">
                    <strong>📧 Email:</strong> <a href="mailto:${escapeHtml(item.reporter_email)}">${escapeHtml(item.reporter_email)}</a>
                </div>
                ${item.reporter_phone ? `
                    <div class="item-detail">
                        <strong>📞 Telefon:</strong> <a href="tel:${escapeHtml(item.reporter_phone)}">${escapeHtml(item.reporter_phone)}</a>
                    </div>
                ` : ''}
            </div>
        </div>
    `).join('');
}

// Open image modal
function openImageModal(imageSrc) {
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="image-modal-content">
            <span class="close-image-modal">&times;</span>
            <img src="${imageSrc}" alt="Nagy kép">
        </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.className === 'close-image-modal') {
            document.body.removeChild(modal);
        }
    });
}

// Admin modal
function openAdminModal() {
    document.getElementById('adminModal').classList.add('active');
    renderAdminItems();
}

function closeAdminModal() {
    document.getElementById('adminModal').classList.remove('active');
}

async function renderAdminItems() {
    const totalItems = document.getElementById('totalItems');
    totalItems.textContent = items.length;

    const adminItemsList = document.getElementById('adminItemsList');

    if (items.length === 0) {
        adminItemsList.innerHTML = `
            <div class="empty-state">
                <span class="empty-icon">📦</span>
                <p>Még nincsenek bejelentett tárgyak</p>
            </div>
        `;
        return;
    }

    const sortedItems = [...items].sort((a, b) =>
        new Date(b.created_at) - new Date(a.created_at)
    );

    adminItemsList.innerHTML = sortedItems.map(item => `
        <div class="admin-item-card">
            <div class="admin-item-info">
                <div class="admin-item-name">${escapeHtml(item.name)} - ${escapeHtml(item.category)}</div>
                <div class="admin-item-meta">
                    ${formatDate(item.date)} • ${escapeHtml(item.location)} • ${escapeHtml(item.reporter_name)} • ${escapeHtml(item.reporter_email)}
                </div>
            </div>
            <button class="delete-btn" onclick="deleteItem('${item.id}')">
                🗑️ Törlés
            </button>
        </div>
    `).join('');
}

// Delete item
async function deleteItem(itemId) {
    if (!confirm('Biztosan törölni szeretnéd ezt a tárgyat?')) {
        return;
    }

    const result = await API.deleteItem(itemId);

    if (result.success) {
        showNotification('Tárgy sikeresen törölve!', 'success');
        // Real-time subscription will handle UI update
    } else {
        showNotification('Hiba a törlés során: ' + result.error, 'error');
    }
}

// Utility functions
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.innerHTML = message;
    notification.className = `notification ${type}`;
    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 4000);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('hu-HU', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', init);
