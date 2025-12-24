document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Simple validation (in production, this would be server-side)
    if (email === 'admin@nonprofit.org' && password === 'admin123') {
        // Store user data
        const user = {
            name: 'Admin User',
            email: email,
            role: 'Administrator'
        };
        localStorage.setItem('user', JSON.stringify(user));

        // Redirect to dashboard
        window.location.href = 'index.html';
    } else {
        alert('Invalid credentials. Please use the demo credentials provided.');
    }
});
