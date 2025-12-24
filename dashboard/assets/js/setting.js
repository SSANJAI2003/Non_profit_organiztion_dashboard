document.addEventListener('DOMContentLoaded', function () {
    // Initial navigation highlight
    if (typeof setActiveNav === 'function') {
        setActiveNav('settings.html');
    }

    // Add listeners to Save buttons
    const saveButtons = document.querySelectorAll('.settings-section .btn--primary');
    saveButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            if (typeof showNotification === 'function') {
                showNotification('✓ Settings saved successfully!', 'success');
            }
        });
    });

    // Add listeners to Export buttons
    const exportButtons = document.querySelectorAll('.export-btn');
    exportButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            if (typeof showNotification === 'function') {
                showNotification('⌛ Export started... Your file will be ready shortly.', 'success');
            }
        });
    });
});

function switchSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.settings-section');
    sections.forEach(section => section.style.display = 'none');

    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.settings-nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Show selected section
    const targetSection = document.getElementById(sectionName + '-section');
    if (targetSection) {
        targetSection.style.display = 'block';
    }

    // Add active class to the clicked button using event correctly
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    } else if (event && event.target) {
        event.target.classList.add('active');
    }
}