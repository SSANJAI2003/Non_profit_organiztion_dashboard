// NGOs Management JavaScript

// Sample NGO data
let ngos = [
    {
        id: 1,
        name: 'Hope Foundation',
        category: 'education',
        regNo: 'NGO-2023-001',
        country: 'usa',
        state: 'NY',
        city: 'New York',
        email: 'contact@hope.org',
        phone: '+1-555-0101',
        status: 'active',
        registered: '2023-01-15',
        description: 'Providing education to underprivileged children',
        orgType: 'Trust',
        typeOfNeed: 'Education',
        amountNeeded: 0,
        documentProof: 'assets/sample-docs/poverty-relief-proof.pdf',
        categories: ['Education']
    },
    {
        id: 2,
        name: 'Green Earth Initiative',
        category: 'environment',
        regNo: 'NGO-2023-002',
        country: 'uk',
        state: '',
        city: 'London',
        email: 'info@greenearth.org',
        phone: '+44-20-1234',
        status: 'active',
        registered: '2023-02-20',
        description: 'Environmental conservation and awareness',
        orgType: 'Society',
        typeOfNeed: 'Environment',
        amountNeeded: 0,
        documentProof: '',
        categories: ['Environment']
    },
    {
        id: 3,
        name: 'Health For All',
        category: 'health',
        regNo: 'NGO-2023-003',
        country: 'india',
        state: 'MH',
        city: 'Mumbai',
        email: 'contact@healthforall.org',
        phone: '+91-22-5678',
        status: 'active',
        registered: '2023-03-10',
        description: 'Free healthcare services for rural areas',
        orgType: 'Trust',
        typeOfNeed: 'Healthcare',
        amountNeeded: 25000,
        documentProof: '',
        categories: ['Healthcare']
    },
    {
        id: 4,
        name: 'Poverty Relief Network',
        category: 'poverty',
        regNo: 'NGO-2023-004',
        country: 'canada',
        state: 'ON',
        city: 'Toronto',
        email: 'info@prn.org',
        phone: '+1-416-9876',
        status: 'pending',
        registered: '2025-11-20',
        description: 'Supporting families in need',
        orgType: 'Trust',
        typeOfNeed: 'Food & Nutrition',
        amountNeeded: 50000,
        documentProof: 'assets/sample-docs/poverty-relief-proof.pdf',
        categories: ['Food & Nutrition', 'Poverty Relief']
    },
    {
        id: 5,
        name: 'Animal Rescue Society',
        category: 'animal',
        regNo: 'NGO-2023-005',
        country: 'usa',
        state: 'CA',
        city: 'Los Angeles',
        email: 'rescue@animals.org',
        phone: '+1-310-5555',
        status: 'active',
        registered: '2023-05-05',
        description: 'Rescuing and rehabilitating animals',
        orgType: 'Society',
        typeOfNeed: 'Animal Welfare',
        amountNeeded: 10000,
        documentProof: '',
        categories: ['Animal Welfare']
    }
];

let editingNGOId = undefined;

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    loadNGOs();
    setupFilters();
    setActiveNav('ngo.html');
});

// Load and display NGOs
function loadNGOs() {
    const tbody = document.getElementById('ngosTableBody');
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const statusFilter = document.getElementById('statusFilter')?.value || '';
    const sectorFilter = document.getElementById('sectorFilter')?.value || '';
    const countryFilter = document.getElementById('countryFilter')?.value || '';

    let filteredNGOs = ngos.filter(ngo => {
        const matchesSearch = ngo.name.toLowerCase().includes(searchTerm) ||
            ngo.email.toLowerCase().includes(searchTerm);
        const matchesStatus = !statusFilter || ngo.status === statusFilter;
        const matchesSector = !sectorFilter || ngo.category === sectorFilter;
        const matchesCountry = !countryFilter || ngo.country === countryFilter;

        return matchesSearch && matchesStatus && matchesSector && matchesCountry;
    });

    tbody.innerHTML = filteredNGOs.map(ngo => `
        <tr class="table__row">
            <td class="table__cell">
                <div style="font-weight: 600;">${ngo.name || ''}</div>
                <div style="font-size: 0.875rem; color: var(--text-secondary);">${ngo.email || ''}</div>
            </td>
            <td class="table__cell">${formatCategory(ngo.category) || ''}</td>
            <td class="table__cell">${ngo.city || ''}, ${formatCountry(ngo.country) || ''}</td>
            <td class="table__cell">${formatDate(ngo.registered) || ''}</td>
            <td class="table__cell">
                <span class="badge badge--${ngo.status === 'active' ? 'success' : ngo.status === 'pending' ? 'warning' : 'danger'}">
                    ${(ngo.status ? ngo.status.charAt(0).toUpperCase() + ngo.status.slice(1) : '')}
                </span>
            </td>
            <td class="table__cell" style="text-align: center;">
                <button class="btn btn--icon btn--ghost-info" onclick="viewProof(${ngo.id})" title="View Activity Proof">
                    <i class="fas fa-file-shield" style="font-size: 1.1rem; color: var(--primary-color);"></i>
                </button>
            </td>
            <td class="table__cell">
                <div style="display: flex; justify-content: center; gap: var(--space-2);">
                    <button class="btn btn--icon btn--ghost-secondary" onclick="viewNGO(${ngo.id})" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn--icon btn--ghost-primary" onclick="editNGO(${ngo.id})" title="Edit NGO">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn--icon btn--ghost-danger" onclick="deleteNGO(${ngo.id})" title="Delete NGO">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');

    updateStats();
}

// Setup filter listeners
function setupFilters() {
    ['searchInput', 'statusFilter', 'sectorFilter', 'countryFilter'].forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('input', loadNGOs);
            element.addEventListener('change', loadNGOs);
        }
    });
}

// Update statistics
function updateStats() {
    document.getElementById('totalNGOs').textContent = ngos.length;
    document.getElementById('activeNGOs').textContent = ngos.filter(n => n.status === 'active').length;
    document.getElementById('pendingNGOs').textContent = ngos.filter(n => n.status === 'pending').length;

    const uniqueCountries = [...new Set(ngos.map(n => n.country))].length;
    document.getElementById('countries').textContent = uniqueCountries;
}

// Open add NGO modal
function openAddNGOModal() {
    editingNGOId = null;
    document.getElementById('modalTitle').textContent = 'Add New NGO';
    document.getElementById('ngoForm').reset();
    document.getElementById('ngoModal').classList.add('active');
}

// Edit NGO
function editNGO(id) {
    const ngo = ngos.find(n => n.id === id);
    if (!ngo) return;

    editingNGOId = id;
    document.getElementById('modalTitle').textContent = 'Edit NGO';
    document.getElementById('ngoName').value = ngo.name;
    document.getElementById('ngoCategory').value = ngo.category;
    document.getElementById('ngoRegNo').value = ngo.regNo;
    document.getElementById('ngoCountry').value = ngo.country;
    document.getElementById('ngoCity').value = ngo.city;
    document.getElementById('ngoEmail').value = ngo.email;
    document.getElementById('ngoPhone').value = ngo.phone || '';
    document.getElementById('ngoDescription').value = ngo.description || '';

    document.getElementById('ngoModal').classList.add('active');
}

// Save NGO
function saveNGO() {
    const form = document.getElementById('ngoForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const ngoData = {
        name: document.getElementById('ngoName').value,
        category: document.getElementById('ngoCategory').value,
        regNo: document.getElementById('ngoRegNo').value,
        country: document.getElementById('ngoCountry').value,
        city: document.getElementById('ngoCity').value,
        email: document.getElementById('ngoEmail').value,
        phone: document.getElementById('ngoPhone').value,
        description: document.getElementById('ngoDescription').value,
        status: 'pending',
        registered: new Date().toISOString().split('T')[0]
    };

    if (editingNGOId) {
        const index = ngos.findIndex(n => n.id === editingNGOId);
        ngos[index] = { ...ngos[index], ...ngoData };
    } else {
        ngoData.id = Math.max(...ngos.map(n => n.id), 0) + 1;
        ngos.push(ngoData);
    }

    closeNGOModal();
    loadNGOs();
}

// Delete NGO
function deleteNGO(id) {
    ngos = ngos.filter(n => n.id !== id);
    loadNGOs();
    showNotification('NGO deleted successfully!', 'success');
}

// View NGO details
function viewNGO(id) {
    const ngo = ngos.find(n => n.id === id);
    if (!ngo) return;
    // Populate viewer modal
    const modal = document.getElementById('viewerModal');
    const title = document.getElementById('viewerModalTitle');
    const body = document.getElementById('viewerModalBody');
    title.textContent = `NGO: ${ngo.name}`;
    // Build a detailed, scrollable view resembling the registration form
    body.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:12px;max-height:70vh;overflow:auto;padding-right:8px;">
            <div>
                <h3 style="margin:0 0 6px 0;">Organization Information</h3>
                <p style="margin:0"><strong>Organization Name:</strong> ${ngo.name}</p>
                <p style="margin:0"><strong>Contact Email:</strong> ${ngo.email}</p>
                <p style="margin:0"><strong>Phone:</strong> ${ngo.phone || '-'}</p>
                <p style="margin:0"><strong>Organization Type:</strong> ${ngo.orgType || '-'}</p>
                <p style="margin:0"><strong>Type of Need:</strong> ${ngo.typeOfNeed || '-'}</p>
                <p style="margin:0"><strong>Amount Needed:</strong> ${ngo.amountNeeded ? '$' + ngo.amountNeeded.toLocaleString() : '-'}</p>
            </div>
            <div>
                <h3 style="margin:6px 0 6px 0;">Location</h3>
                <p style="margin:0"><strong>City:</strong> ${ngo.city || '-'}</p>
                <p style="margin:0"><strong>State:</strong> ${ngo.state || '-'}</p>
                <p style="margin:0"><strong>Country:</strong> ${formatCountry(ngo.country)}</p>
            </div>
            <div>
                <h3 style="margin:6px 0 6px 0;">Categories of Need</h3>
                <p style="margin:0;color:var(--text-secondary);">${(ngo.categories || []).join(', ') || '-'}</p>
            </div>
            <div>
                <h3 style="margin:6px 0 6px 0;">Description</h3>
                <div style="padding:8px;background:var(--bg-secondary);border-radius:8px;color:var(--text-secondary);">${ngo.description || '—'}</div>
            </div>
            ${ngo.documentProof ? (`<div>
                <h3 style="margin:6px 0 6px 0;">Document Proof</h3>
                <div style="height:48vh;border:1px solid var(--border-color);border-radius:8px;overflow:hidden;">
                    <iframe src="${ngo.documentProof}" style="width:100%;height:100%;border:0;" title="${ngo.name} Document Proof"></iframe>
                </div>
                <div style="margin-top:8px;display:flex;gap:8px;">
                    <a href="${ngo.documentProof}" class="btn btn--primary" download>Download Document</a>
                    <a href="${ngo.documentProof}" target="_blank" class="btn btn--outline">Open in new tab</a>
                </div>
            </div>`) : ''}
        </div>
    `;
    modal.style.display = 'flex';
    modal.classList.add('active');
}

// Close modal
function closeNGOModal() {
    document.getElementById('ngoModal').classList.remove('active');
}

// Viewer modal close handlers
document.addEventListener('click', function (e) {
    if (e.target && (e.target.id === 'viewerModalClose' || e.target.id === 'viewerModalCloseBtn')) {
        const m = document.getElementById('viewerModal');
        m.classList.remove('active');
        m.style.display = 'none';
    }
});
// Close viewer modal when clicking overlay
document.addEventListener('click', function (e) {
    const m = document.getElementById('viewerModal');
    if (m && e.target === m) {
        m.classList.remove('active');
        m.style.display = 'none';
    }
});

// Helper functions
function formatCategory(category) {
    const categories = {
        education: 'Education',
        health: 'Healthcare',
        environment: 'Environment',
        poverty: 'Poverty Relief',
        animal: 'Animal Welfare'
    };
    return categories[category] || category;
}

function formatCountry(country) {
    const countries = {
        usa: 'USA',
        uk: 'UK',
        india: 'India',
        canada: 'Canada'
    };
    return countries[country] || country;
}

// View Proof Activity
function viewProof(id) {
    const ngo = ngos.find(n => n.id === id);
    if (!ngo) return;

    const modal = document.getElementById('proofModal');
    const body = document.getElementById('proofModalBody');

    // Sample activity data based on the image
    const activity = {
        userName: 'Admin User',
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
        visibility: 'Public',
        text: ngo.description || 'today provide food for 50 child',
        image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60' // Sample charity image
    };

    body.innerHTML = `
        <div class="activity-card">
            <!-- User Header -->
            <div class="activity-card__header">
                <div class="activity-card__user">
                    <div class="activity-card__avatar">
                        <i class="fas fa-user" style="font-size: 1.5rem;"></i>
                    </div>
                    <div>
                        <div class="activity-card__name">${activity.userName}</div>
                        <div class="activity-card__meta">${activity.date} • ${activity.visibility}</div>
                    </div>
                </div>
            </div>

            <!-- Content -->
            <div class="activity-card__body">
                <p class="activity-card__text">${activity.text}</p>
                <div class="activity-card__image-wrapper">
                    <img src="${activity.image}" alt="Activity Proof" class="activity-card__image">
                </div>
            </div>
        </div>
    `;

    modal.style.display = 'flex';
    modal.classList.add('active');
}

function closeProofModal() {
    const modal = document.getElementById('proofModal');
    modal.classList.remove('active');
    modal.style.display = 'none';
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
