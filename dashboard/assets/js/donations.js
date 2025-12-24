// Donations Management
let donations = [
    { id: 'TXN-001', donorName: 'John Doe', amount: 5250, method: 'card', campaign: 'education', date: '2025-11-25', status: 'completed', notes: 'Monthly donation' },
    { id: 'TXN-002', donorName: 'Tech Corp Foundation', amount: 50000, method: 'bank', campaign: 'general', date: '2025-11-23', status: 'completed', notes: 'Annual sponsorship' },
    { id: 'TXN-003', donorName: 'Jane Smith', amount: 2500, method: 'paypal', campaign: 'health', date: '2025-11-20', status: 'pending', notes: 'Awaiting confirmation' },
    { id: 'TXN-004', donorName: 'Global Charity Inc', amount: 100000, method: 'bank', campaign: 'general', date: '2025-11-18', status: 'completed', notes: 'Major donor contribution' },
    { id: 'TXN-005', donorName: 'Michael Johnson', amount: 750, method: 'card', campaign: 'environment', date: '2025-11-15', status: 'failed', notes: 'Payment declined' }
];

document.addEventListener('DOMContentLoaded', () => {
    loadDonations();
    setupFilters();
    setActiveNav('donations.html');
});

function loadDonations() {
    const tbody = document.getElementById('donationsTableBody');
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const statusFilter = document.getElementById('statusFilter')?.value || '';
    const methodFilter = document.getElementById('methodFilter')?.value || '';
    const dateFilter = document.getElementById('dateFilter')?.value || 'all';

    let filtered = donations.filter(d => {
        const matchesSearch = d.donorName.toLowerCase().includes(searchTerm) || d.id.toLowerCase().includes(searchTerm);
        const matchesStatus = !statusFilter || d.status === statusFilter;
        const matchesMethod = !methodFilter || d.method === methodFilter;
        let matchesDate = true;
        if (dateFilter && dateFilter !== 'all') {
            const today = new Date();
            const donationDate = new Date(d.date);
            if (dateFilter === 'today') {
                matchesDate = donationDate.toDateString() === today.toDateString();
            } else if (dateFilter === 'week') {
                const weekAgo = new Date(today);
                weekAgo.setDate(today.getDate() - 7);
                matchesDate = donationDate >= weekAgo && donationDate <= today;
            } else if (dateFilter === 'month') {
                matchesDate = (donationDate.getMonth() === today.getMonth() && donationDate.getFullYear() === today.getFullYear());
            }
        }
        return matchesSearch && matchesStatus && matchesMethod && matchesDate;
    });

    tbody.innerHTML = filtered.map(d => `
        <tr class="table__row">
            <td class="table__cell" style="font-family: monospace; font-weight: 600;">${d.id || ''}</td>
            <td class="table__cell">${d.donorName || ''}</td>
            <td class="table__cell" style="font-weight: 700; color: var(--color-success);">$${(d.amount || 0).toLocaleString()}</td>
            <td class="table__cell">${formatMethod(d.method) || ''}</td>
            <td class="table__cell">${formatDate(d.date) || ''}</td>
            <td class="table__cell">
                <span class="badge badge--${d.status === 'completed' ? 'success' : d.status === 'pending' ? 'warning' : 'danger'}">
                    ${(d.status ? d.status.charAt(0).toUpperCase() + d.status.slice(1) : '')}
                </span>
            </td>
            <td class="table__cell">
                <div style="display: flex; justify-content: flex-end; gap: var(--space-2);">
                    <button class="btn btn--icon btn--ghost-secondary" onclick="viewDonation('${d.id}')" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn--icon btn--ghost-primary" onclick="downloadReceipt('${d.id}')" title="Download Receipt">
                        <i class="fas fa-download"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function setupFilters() {
    ['searchInput', 'statusFilter', 'methodFilter', 'dateFilter'].forEach(id => {
        document.getElementById(id)?.addEventListener('change', loadDonations);
        document.getElementById(id)?.addEventListener('input', loadDonations);
    });
}

function openDonationModal() {
    document.getElementById('donationForm').reset();
    document.getElementById('donationModal').classList.add('active');
}

function saveDonation() {
    const form = document.getElementById('donationForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const newDonation = {
        id: 'TXN-' + String(donations.length + 1).padStart(3, '0'),
        donorName: document.getElementById('donorName').value,
        amount: parseFloat(document.getElementById('amount').value),
        method: document.getElementById('method').value,
        campaign: document.getElementById('campaign').value || 'general',
        date: new Date().toISOString().split('T')[0],
        status: 'completed',
        notes: document.getElementById('notes').value
    };

    donations.unshift(newDonation);
    closeDonationModal();
    loadDonations();
}

function viewDonation(id) {
    const d = donations.find(don => don.id === id);
    if (!d) return;
    openDonationDetailsModal(d);
}

function openDonationDetailsModal(donation) {
    const body = document.getElementById('donationDetailsBody');
    if (!body) return;
    body.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:12px;">
            <div><strong>Transaction ID:</strong> ${donation.id}</div>
            <div><strong>Donor:</strong> ${donation.donorName}</div>
            <div><strong>Amount:</strong> $${(donation.amount || 0).toLocaleString()}</div>
            <div><strong>Method:</strong> ${formatMethod(donation.method)}</div>
            <div><strong>Campaign:</strong> ${donation.campaign || 'General'}</div>
            <div><strong>Date:</strong> ${formatDate(donation.date)}</div>
            <div><strong>Status:</strong> ${donation.status}</div>
            <div><strong>Notes:</strong> ${donation.notes || '—'}</div>
        </div>
    `;
    document.getElementById('donationDetailsModal')?.classList.add('active');
}

function closeDonationDetailsModal() {
    document.getElementById('donationDetailsModal')?.classList.remove('active');
}

function downloadReceipt(id) {
    showNotification(`Downloading receipt for transaction ${id}...`, 'info');
}

function closeDonationModal() {
    document.getElementById('donationModal').classList.remove('active');
}

function formatMethod(method) {
    const methods = { card: 'Credit Card', bank: 'Bank Transfer', paypal: 'PayPal', cash: 'Cash' };
    return methods[method] || method;
}

function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
