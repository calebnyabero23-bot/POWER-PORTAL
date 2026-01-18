document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const loginScreen = document.getElementById('login-screen');
    const portalScreen = document.getElementById('portal-screen');
    const sidebar = document.getElementById('sidebar');

    // Navigation Switcher
    window.showPage = (pageId) => {
        document.getElementById('home-page').classList.add('hidden');
        document.getElementById('payment-page').classList.add('hidden');
        
        document.getElementById(pageId + '-page').classList.remove('hidden');
        sidebar.classList.remove('active');
        window.scrollTo(0,0);
    };

    // Login Logic
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const regValue = document.getElementById('reg-id').value;
        
        // Pass data to dashboard
        document.getElementById('u-reg').textContent = regValue;
        document.getElementById('u-name').textContent = regValue; // Placeholder for name
        
        loginScreen.classList.add('hidden');
        portalScreen.classList.remove('hidden');
    });

    // Sidebar Toggle
    document.getElementById('sidebar-toggle').addEventListener('click', (e) => {
        e.stopPropagation();
        sidebar.classList.toggle('active');
    });

    // Payment Button click
    document.getElementById('pay-btn').addEventListener('click', () => {
        showPage('payment');
    });

    // Close sidebar on body click
    document.addEventListener('click', (e) => {
        if(sidebar.classList.contains('active') && !sidebar.contains(e.target) && e.target.id !== 'sidebar-toggle') {
            sidebar.classList.remove('active');
        }
    });

    // Logout
    document.getElementById('logout-btn').addEventListener('click', () => {
        location.reload();
    });
});