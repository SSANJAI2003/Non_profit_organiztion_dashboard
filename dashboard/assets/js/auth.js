
// Authentication Module
const Auth = {
    // Check if user is logged in
    checkAuth() {
        const user = localStorage.getItem('user');
        if (!user) {
            window.location.href = 'login.html';
            return false;
        }
        return true;
    },

    // Get current user data
    getUser() {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            try {
                return JSON.parse(userStr);
            } catch (e) {
                console.error('Error parsing user data:', e);
                return null;
            }
        }
        return null;
    },

    // Logout user
    logout() {
        localStorage.removeItem('user');
        window.location.href = 'login.html';
    },

    // Update user profile
    updateProfile(userData) {
        const currentUser = this.getUser();
        if (currentUser) {
            const updatedUser = { ...currentUser, ...userData };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            return true;
        }
        return false;
    }
};

// Auto-check authentication on page load (except login page)
if (!window.location.pathname.includes('login.html')) {
    Auth.checkAuth();
}
