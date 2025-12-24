// Common UI Components - Velzon Style
// Handles header, sidebar, and theme management

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function () {
    // Auth.checkAuth() is already called in auth.js, so we don't need to call it here again
    // unless we want to enforce it on DOMContentLoaded as well. 
    // Given auth.js runs immediately, it's safer to rely on that.

    // Initialize UI components
    initializeHeader();
    initializeSidebar();
    initializeTheme();
    initializeProfile();
});

// Helper to get user data safely using Auth module if available
function getUserData() {
    if (typeof Auth !== 'undefined' && Auth.getUser) {
        return Auth.getUser();
    }
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

// Initialize Header - Velzon Style
function initializeHeader() {
    const headerContainer = document.getElementById('header-container');
    if (!headerContainer) return;

    // Enforce header class for consistency
    if (!headerContainer.classList.contains('header')) {
        headerContainer.classList.add('header');
    }

    const user = getUserData();
    const userNameElement = document.getElementById('headerUserName');
    const menuUserName = document.getElementById('menuUserName');
    const menuUserEmail = document.getElementById('menuUserEmail');

    // Update User Info
    if (user) {
        if (userNameElement) userNameElement.textContent = user.name;
        if (menuUserName) menuUserName.textContent = user.name;
        if (menuUserEmail) menuUserEmail.textContent = user.email;
    }

    // Toggle User Menu
    const userMenuBtn = document.getElementById('userMenuBtn');
    const userMenu = document.getElementById('userMenu');

    if (userMenuBtn && userMenu) {
        // Remove existing listeners to prevent duplicates if called multiple times
        const newBtn = userMenuBtn.cloneNode(true);
        userMenuBtn.parentNode.replaceChild(newBtn, userMenuBtn);

        newBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            userMenu.classList.toggle('active');
            // Close notification menu if open
            const notificationMenu = document.getElementById('notificationMenu');
            if (notificationMenu) notificationMenu.classList.remove('active');
        });

        // Close when clicking outside
        document.addEventListener('click', function (e) {
            if (!userMenu.contains(e.target) && !newBtn.contains(e.target)) {
                userMenu.classList.remove('active');
            }
        });
    }

    // Toggle Notifications
    const notificationBtn = document.getElementById('notificationBtn');
    const notificationMenu = document.getElementById('notificationMenu');

    if (notificationBtn && notificationMenu) {
        // Create clone to remove old listeners
        const newNotifBtn = notificationBtn.cloneNode(true);
        notificationBtn.parentNode.replaceChild(newNotifBtn, notificationBtn);

        newNotifBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            notificationMenu.classList.toggle('active');
            // Close user menu if open
            if (userMenu) userMenu.classList.remove('active');
        });

        document.addEventListener('click', function (e) {
            if (!notificationMenu.contains(e.target) && !newNotifBtn.contains(e.target)) {
                notificationMenu.classList.remove('active');
            }
        });
    }

    // Sidebar Toggle Logic
    const sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle) {
        // Clone to remove old listeners
        const newToggle = sidebarToggle.cloneNode(true);
        sidebarToggle.parentNode.replaceChild(newToggle, sidebarToggle);
        newToggle.addEventListener('click', toggleSidebar);
    }
}

function toggleSidebar() {
        const sidebar = document.querySelector('.layout__sidebar');
        const overlay = document.getElementById('sidebarOverlay');
        if (window.innerWidth <= 768) {
            // Mobile: toggle sidebar and overlay
            sidebar.classList.toggle('active');
            overlay.classList.toggle('active');
            // Prevent body scroll when sidebar is open
            if (sidebar.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        } else {
            // Desktop: expand/collapse sidebar
            document.body.classList.toggle('sidebar-expanded');
            localStorage.setItem('sidebarExpanded', document.body.classList.contains('sidebar-expanded'));
        }
        // Close sidebar when overlay is clicked (mobile)
        if (overlay) {
            overlay.onclick = function() {
                sidebar.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            };
        }
}

// Restore sidebar state
const savedSidebarState = localStorage.getItem('sidebarExpanded');
if (savedSidebarState === 'true') {
    document.body.classList.add('sidebar-expanded');
}

// Initialize Sidebar
function initializeSidebar() {
    // Note: HTML is now static. This function sets the active link only.

    // Determine current page from URL
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    setActiveNav(currentPage);
}

// Set active navigation
function setActiveNav(page) {
    const links = document.querySelectorAll('.sidebar__nav-link');
    links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === page) {
            link.classList.add('active');
        }
    });
}

// Theme Management
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    // Update active theme button if on settings page
    const themeButtons = document.querySelectorAll('.theme-option');
    themeButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-theme') === theme) {
            btn.classList.add('active');
        }
    });
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

// Logout function
function logout() {
    // Direct logout for now, or use a modal if needed
    localStorage.removeItem('user');
    window.location.href = 'login.html';
}

// Update user profile
function updateUserProfile(data) {
    const currentUser = getUserData();
    const updatedUser = { ...currentUser, ...data };
    localStorage.setItem('user', JSON.stringify(updatedUser));

    // Refresh header to show updated info
    initializeHeader();
}

// Profile page initialization (migrated from inline script in profile.html)
function initializeProfile() {
    // Only run on pages that have profile elements
    const profileForm = document.getElementById('profileForm');
    const passwordForm = document.getElementById('passwordForm');
    if (!profileForm && !passwordForm && document.getElementById('profileName') == null) return;

    // Set active nav if profile data-page is used
    try { setActiveNav('profile'); } catch (e) { /* noop if not present */ }

    const user = getUserData();
    if (user) {
        const nameEl = document.getElementById('profileName');
        const emailEl = document.getElementById('profileEmail');
        if (nameEl) nameEl.textContent = user.name || 'Admin User';
        if (emailEl) emailEl.textContent = user.email || 'admin@nonprofit.org';

        const fields = ['firstName','lastName','phone','location','email','bio'];
        fields.forEach(id => {
            const el = document.getElementById(id);
            if (el && user[id]) el.value = user[id];
        });
    }

    if (profileForm) {
        profileForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const userData = {
                firstName: document.getElementById('firstName') ? document.getElementById('firstName').value : '',
                lastName: document.getElementById('lastName') ? document.getElementById('lastName').value : '',
                name: (document.getElementById('firstName') ? document.getElementById('firstName').value : '') + ' ' + (document.getElementById('lastName') ? document.getElementById('lastName').value : ''),
                email: document.getElementById('email') ? document.getElementById('email').value : '',
                phone: document.getElementById('phone') ? document.getElementById('phone').value : '',
                location: document.getElementById('location') ? document.getElementById('location').value : '',
                bio: document.getElementById('bio') ? document.getElementById('bio').value : ''
            };

            // Update via local helper and also call Auth if available
            try { updateUserProfile(userData); } catch (err) { console.warn(err); }
            if (typeof Auth !== 'undefined' && Auth.updateProfile) {
                try { Auth.updateProfile(userData); } catch (e) { console.warn('Auth.updateProfile failed', e); }
            }
            showNotification('✓ Profile updated successfully!');
        });
    }

    if (passwordForm) {
        passwordForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const current = document.getElementById('currentPassword') ? document.getElementById('currentPassword').value : '';
            const newPass = document.getElementById('newPassword') ? document.getElementById('newPassword').value : '';
            const confirm = document.getElementById('confirmPassword') ? document.getElementById('confirmPassword').value : '';

            if (newPass !== confirm) {
                showNotification('❌ Passwords do not match!', 'danger');
                return;
            }
            if (newPass.length < 6) {
                showNotification('❌ Password must be at least 6 characters!', 'danger');
                return;
            }

            // In a real app we'd call Auth.changePassword, but here just clear the form
            if (typeof Auth !== 'undefined' && Auth.changePassword) {
                try { Auth.changePassword(current, newPass); } catch (e) { console.warn('changePassword failed', e); }
            }
            passwordForm.reset();
            showNotification('✓ Password updated successfully!');
        });
    }

    // Notification preferences save button (if present)
    const notifSaveBtn = document.getElementById('saveNotificationsBtn');
    if (notifSaveBtn) {
        notifSaveBtn.addEventListener('click', function () {
            showNotification('✓ Notification preferences saved!');
        });
    }
}

// Show notification
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 24px;
        background-color: ${type === 'success' ? 'var(--color-success)' : 'var(--color-danger)'};
        color: white;
        padding: 16px 24px;
        border-radius: 6px;
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        font-family: var(--font-family);
        font-size: 14px;
        font-weight: 500;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Clear all notifications
function clearAllNotifications() {
    const notificationList = document.getElementById('notificationList');
    const notificationCount = document.getElementById('notificationCount');

    if (notificationList) {
        notificationList.innerHTML = '<div style="padding: 20px; text-align: center; color: var(--text-secondary);">No notifications</div>';
    }

    if (notificationCount) {
        notificationCount.textContent = '0';
        notificationCount.style.display = 'none';
    }

    showNotification('All notifications cleared', 'success');
}


// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Search functionality
function initializeSearch() {
    // Wait for header to be initialized
    setTimeout(() => {
        const searchInput = document.querySelector('.header__search-input');
        if (!searchInput) return;

        searchInput.addEventListener('input', function (e) {
            const searchTerm = e.target.value.toLowerCase().trim();

            if (searchTerm === '') {
                // Reset all hidden elements
                document.querySelectorAll('[data-search-hidden]').forEach(el => {
                    el.style.display = '';
                    el.removeAttribute('data-search-hidden');
                });
                return;
            }

            // Search in tables
            const tableRows = document.querySelectorAll('.table tbody tr');
            tableRows.forEach(row => {
                const text = row.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    row.style.display = '';
                    row.removeAttribute('data-search-hidden');
                } else {
                    row.style.display = 'none';
                    row.setAttribute('data-search-hidden', 'true');
                }
            });

            // Search in cards
            const cards = document.querySelectorAll('.card');
            cards.forEach(card => {
                const text = card.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    card.style.display = '';
                    card.removeAttribute('data-search-hidden');
                } else {
                    card.style.display = 'none';
                    card.setAttribute('data-search-hidden', 'true');
                }
            });

            // Search in KPI cards
            const kpiCards = document.querySelectorAll('.kpi-card');
            kpiCards.forEach(card => {
                const text = card.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    card.style.display = '';
                    card.removeAttribute('data-search-hidden');
                } else {
                    card.style.display = 'none';
                    card.setAttribute('data-search-hidden', 'true');
                }
            });
        });

        // Add clear button functionality
        searchInput.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                this.value = '';
                this.dispatchEvent(new Event('input'));
            }
        });
    }, 100);
}

// Initialize search when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSearch);
} else {
    initializeSearch();
}
