// Donors Management JavaScript
let donors = [
    { id: 1, firstName: 'John', lastName: 'Doe', email: 'john.doe@email.com', phone: '+1-555-0101', type: 'individual', totalDonated: 5250, lastDonation: '2025-11-25', status: 'active', address: '123 Main St, New York, NY', city: 'New York', state: 'NY', country: 'usa', donationType: 'One-Time', donationAmount: 5250, areasOfInterest: ['Education'], message: 'Happy to help', subscribed: true, notes: 'Regular monthly donor' },
    { id: 2, firstName: 'Tech Corp', lastName: 'Foundation', email: 'contact@techcorp.org', phone: '+1-555-0202', type: 'corporate', totalDonated: 50000, lastDonation: '2025-11-23', status: 'active', address: '456 Business Ave, San Francisco, CA', city: 'San Francisco', state: 'CA', country: 'usa', donationType: 'Corporate', donationAmount: 50000, areasOfInterest: ['General'], message: '', subscribed: false, notes: 'Annual corporate sponsor' },
    { id: 3, firstName: 'Jane', lastName: 'Smith', email: 'jane.smith@email.com', phone: '+1-555-0303', type: 'individual', totalDonated: 2500, lastDonation: '2025-11-20', status: 'active', address: '789 Oak Rd, Boston, MA', city: 'Boston', state: 'MA', country: 'usa', donationType: 'Recurring', donationAmount: 100, areasOfInterest: ['Education'], message: 'Support education campaigns', subscribed: true, notes: 'Prefers education campaigns' },
    { id: 4, firstName: 'Global', lastName: 'Charity Inc', email: 'info@globalcharity.org', phone: '+1-555-0404', type: 'foundation', totalDonated: 100000, lastDonation: '2025-11-18', status: 'active', address: '321 Charity Ln, Chicago, IL', city: 'Chicago', state: 'IL', country: 'usa', donationType: 'Grant', donationAmount: 100000, areasOfInterest: ['Healthcare','Education'], message: '', subscribed: false, notes: 'Major donor, quarterly contributions' },
    { id: 5, firstName: 'Michael', lastName: 'Johnson', email: 'michael.j@email.com', phone: '+1-555-0505', type: 'individual', totalDonated: 1200, lastDonation: '2025-10-15', status: 'inactive', address: '654 Elm St, Seattle, WA', city: 'Seattle', state: 'WA', country: 'usa', donationType: 'One-Time', donationAmount: 1200, areasOfInterest: ['Environment'], message: 'Keep up the good work', subscribed: false, notes: 'Last donated 2 months ago' }
];

let editingDonorId = undefined;

document.addEventListener('DOMContentLoaded', () => {
    loadDonors();
    setupFilters();
    setActiveNav('donors.html');
});

function loadDonors() {
    const tbody = document.getElementById('donorsTableBody');
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const typeFilter = document.getElementById('typeFilter')?.value || '';
    const statusFilter = document.getElementById('statusFilter')?.value || '';
    const sortFilter = document.getElementById('sortFilter')?.value || 'recent';

    let filteredDonors = donors.filter(donor => {
        const fullName = `${donor.firstName} ${donor.lastName}`.toLowerCase();
        const matchesSearch = fullName.includes(searchTerm) || donor.email.toLowerCase().includes(searchTerm);
        const matchesType = !typeFilter || donor.type === typeFilter;
        const matchesStatus = !statusFilter || donor.status === statusFilter;
        return matchesSearch && matchesType && matchesStatus;
    });

    // Sort
    filteredDonors.sort((a, b) => {
        if (sortFilter === 'amount') return b.totalDonated - a.totalDonated;
        if (sortFilter === 'name') return `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`);
        return new Date(b.lastDonation) - new Date(a.lastDonation);
    });

    tbody.innerHTML = filteredDonors.map(donor => `
        <tr class="table__row">
            <td class="table__cell">
                <div style="font-weight: 600;">${donor.firstName || ''} ${donor.lastName || ''}</div>
                <div style="font-size: 0.875rem; color: var(--text-secondary);">${donor.email || ''}</div>
            </td>
            <td class="table__cell">${formatType(donor.type) || ''}</td>
            <td class="table__cell" style="font-weight: 600; color: var(--color-success);">$${(donor.totalDonated || 0).toLocaleString()}</td>
            <td class="table__cell">${formatDate(donor.lastDonation) || ''}</td>
            <td class="table__cell">
                <span class="badge badge--${donor.status === 'active' ? 'success' : 'danger'}">
                    ${(donor.status ? donor.status.charAt(0).toUpperCase() + donor.status.slice(1) : '')}
                </span>
            </td>
            <td class="table__cell">
                <div style="display: flex; justify-content: flex-end; gap: var(--space-2);">
                    <button class="btn btn--icon btn--ghost-secondary" onclick="viewDonor(${donor.id})" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn--icon btn--ghost-primary" onclick="editDonor(${donor.id})" title="Edit Donor">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn--icon btn--ghost-danger" onclick="deleteDonor(${donor.id})" title="Delete Donor">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');

    updateStats();
}

function setupFilters() {
    ['searchInput', 'typeFilter', 'statusFilter', 'sortFilter'].forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('input', loadDonors);
            element.addEventListener('change', loadDonors);
        }
    });
}

function updateStats() {
    document.getElementById('totalDonors').textContent = donors.length.toLocaleString();
    document.getElementById('activeDonors').textContent = donors.filter(d => d.status === 'active').length;
    const total = donors.reduce((sum, d) => sum + d.totalDonated, 0);
    document.getElementById('totalDonated').textContent = '$' + (total / 1000).toFixed(0) + 'K';
    document.getElementById('avgDonation').textContent = '$' + Math.round(total / donors.length);
}

function openDonorModal() {
    editingDonorId = null;
    document.getElementById('modalTitle').textContent = 'Add New Donor';
    document.getElementById('donorForm').reset();
    document.getElementById('donorModal').classList.add('active');
}

function editDonor(id) {
    const donor = donors.find(d => d.id === id);
    if (!donor) return;

    editingDonorId = id;
    document.getElementById('modalTitle').textContent = 'Edit Donor';
    document.getElementById('firstName').value = donor.firstName;
    document.getElementById('lastName').value = donor.lastName;
    document.getElementById('email').value = donor.email;
    document.getElementById('phone').value = donor.phone || '';
    document.getElementById('type').value = donor.type;
    document.getElementById('address').value = donor.address || '';
    document.getElementById('notes').value = donor.notes || '';

    document.getElementById('donorModal').classList.add('active');
}

function saveDonor() {
    const form = document.getElementById('donorForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const donorData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        type: document.getElementById('type').value,
        address: document.getElementById('address').value,
        notes: document.getElementById('notes').value,
        status: 'active',
        totalDonated: 0,
        lastDonation: new Date().toISOString().split('T')[0]
    };

    if (editingDonorId) {
        const index = donors.findIndex(d => d.id === editingDonorId);
        donors[index] = { ...donors[index], ...donorData };
    } else {
        donorData.id = Math.max(...donors.map(d => d.id), 0) + 1;
        donors.push(donorData);
    }

    closeDonorModal();
    loadDonors();
}

function deleteDonor(id) {
    donors = donors.filter(d => d.id !== id);
    loadDonors();
    showNotification('Donor deleted successfully!', 'success');
}

function viewDonor(id) {
    const donor = donors.find(d => d.id === id);
    if (!donor) return;
    // Populate viewer modal
    const modal = document.getElementById('viewerModal');
    const title = document.getElementById('viewerModalTitle');
    const body = document.getElementById('viewerModalBody');
    title.textContent = `Donor: ${donor.firstName} ${donor.lastName}`;
    body.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:12px;max-height:70vh;overflow:auto;padding-right:8px;">
            <div>
                <h3 style="margin:0 0 6px 0;">Personal Information</h3>
                <p style="margin:0"><strong>Name:</strong> ${donor.firstName} ${donor.lastName}</p>
                <p style="margin:0"><strong>Email:</strong> ${donor.email}</p>
                <p style="margin:0"><strong>Phone:</strong> ${donor.phone || '-'}</p>
                <p style="margin:0"><strong>Type:</strong> ${formatType(donor.type)}</p>
            </div>
            <div>
                <h3 style="margin:6px 0 6px 0;">Contact & Location</h3>
                <p style="margin:0"><strong>Address:</strong> ${donor.address || '-'}</p>
                <p style="margin:0"><strong>City:</strong> ${donor.city || '-'}</p>
                <p style="margin:0"><strong>State:</strong> ${donor.state || '-'}</p>
                <p style="margin:0"><strong>Country:</strong> ${donor.country || '-'}</p>
            </div>
            <div>
                <h3 style="margin:6px 0 6px 0;">Donation Details</h3>
                <p style="margin:0"><strong>Donation Type:</strong> ${donor.donationType || '-'}</p>
                <p style="margin:0"><strong>Donation Amount:</strong> ${donor.donationAmount ? '$' + donor.donationAmount.toLocaleString() : '-'}</p>
                <p style="margin:0"><strong>Total Donated:</strong> $${donor.totalDonated.toLocaleString()}</p>
                <p style="margin:0"><strong>Last Donation:</strong> ${formatDate(donor.lastDonation)}</p>
                <p style="margin:0"><strong>Areas of Interest:</strong> ${(donor.areasOfInterest || []).join(', ') || '-'}</p>
            </div>
            <div>
                <h3 style="margin:6px 0 6px 0;">Message & Preferences</h3>
                <p style="margin:0"><strong>Message:</strong></p>
                <div style="padding:8px;background:var(--bg-secondary);border-radius:8px;color:var(--text-secondary);">${donor.message || '—'}</div>
                <p style="margin:6px 0 0 0"><strong>Subscribed to newsletter:</strong> ${donor.subscribed ? 'Yes' : 'No'}</p>
            </div>
            <div>
                <h3 style="margin:6px 0 6px 0;">Notes</h3>
                <div style="padding:8px;background:var(--bg-secondary);border-radius:8px;color:var(--text-secondary);">${donor.notes || '—'}</div>
            </div>
        </div>
    `;
    modal.style.display = 'flex';
    modal.classList.add('active');
}

function closeDonorModal() {
    document.getElementById('donorModal').classList.remove('active');
}

// Viewer modal close handlers for donors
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

function formatType(type) {
    const types = { individual: 'Individual', corporate: 'Corporate', foundation: 'Foundation' };
    return types[type] || type;
}

function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
