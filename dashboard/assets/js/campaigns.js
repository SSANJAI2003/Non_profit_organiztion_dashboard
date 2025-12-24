// Campaign Management JavaScript

// Sample Campaign Data
let campaigns = [
    {
        id: 1,
        orgName: 'Hope Foundation',
        title: 'Education for All',
        date: '2025-12-25',
        time: '10:00',
        status: 'upcoming',
        targetAmount: 50000,
        raisedAmount: 12000,
        image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
        description: 'Raising funds for new school building.'
    },
    {
        id: 2,
        orgName: 'Green Earth Initiative',
        title: 'Tree Plantation Drive',
        date: '2025-11-20',
        time: '08:30',
        status: 'completed',
        targetAmount: 10000,
        raisedAmount: 10500,
        image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
        description: 'Planting 1000 trees in the city park.'
    },
    {
        id: 3,
        orgName: 'Health For All',
        title: 'Blood Donation Camp',
        date: '2025-12-21',
        time: '09:00',
        status: 'active',
        targetAmount: 5000,
        raisedAmount: 2400,
        image: 'https://images.unsplash.com/photo-1536856789559-2cbc2a93796d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
        description: 'Annual blood donation drive.'
    }
];

let editingCampaignId = null;

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    loadCampaigns();
    setupFilters();
    setActiveNav('campaigns.html');
});

// Load and display campaigns
function loadCampaigns() {
    const tbody = document.getElementById('campaignsTableBody');
    const orgFilter = document.getElementById('orgFilter')?.value.toLowerCase() || '';

    let filteredCampaigns = campaigns.filter(campaign => {
        const matchesOrg = !orgFilter || (campaign.orgName && campaign.orgName.toLowerCase().includes(orgFilter));

        return matchesOrg;
    });

    tbody.innerHTML = filteredCampaigns.map(campaign => `
        <tr class="table__row">
            <td class="table__cell">
                <div style="font-weight: 600;">${campaign.orgName}</div>
            </td>
            <td class="table__cell">${campaign.title}</td>
            <td class="table__cell">${formatDate(campaign.date)}</td>
            <td class="table__cell">${campaign.time}</td>
            <td class="table__cell">
                <div style="display: flex; justify-content: center; gap: 8px;">
                    <button class="btn btn--icon btn--ghost-secondary" onclick="viewCampaign(${campaign.id})" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn--icon btn--ghost-success" onclick="approveCampaign(${campaign.id})" title="Approve Campaign">
                        <i class="fas fa-check-circle"></i>
                    </button>
                    <button class="btn btn--icon btn--ghost-danger" onclick="deleteCampaign(${campaign.id})" title="Delete Campaign">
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
    const element = document.getElementById('orgFilter');
    if (element) {
        element.addEventListener('input', loadCampaigns);
        element.addEventListener('change', loadCampaigns);
    }
}

// Update stats
function updateStats() {
    if (document.getElementById('totalCampaigns')) document.getElementById('totalCampaigns').textContent = campaigns.length;
    if (document.getElementById('activeCampaigns')) document.getElementById('activeCampaigns').textContent = campaigns.filter(c => c.status === 'active').length;
    if (document.getElementById('pendingCampaigns')) document.getElementById('pendingCampaigns').textContent = campaigns.filter(c => c.status === 'upcoming').length;
}

// Open Add Campaign Modal
function openAddCampaignModal() {
    editingCampaignId = null;
    document.getElementById('modalTitle').textContent = 'Add New Campaign';
    document.getElementById('campaignForm').reset();

    // Reset image preview
    const previewContainer = document.getElementById('imagePreviewContainer');
    const previewImage = document.getElementById('imagePreview');
    previewContainer.style.display = 'none';
    previewImage.src = '';

    document.getElementById('campaignModal').classList.add('active');
}

// Image Preview logic
function previewImage(event) {
    const file = event.target.files[0];
    const previewContainer = document.getElementById('imagePreviewContainer');
    const previewImage = document.getElementById('imagePreview');

    if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
            previewImage.src = e.target.result;
            previewContainer.style.display = 'block';
        }
        reader.readAsDataURL(file);
    }
}

// Approve Campaign (Replaces Edit)
function approveCampaign(id) {
    const campaign = campaigns.find(c => c.id === id);
    if (!campaign) return;

    if (confirm(`Are you sure you want to approve the campaign: "${campaign.title}"?`)) {
        showNotification('Campaign approved successfully!', 'success');
        // Logic for approval can be added here
    }
}

// Save Campaign
function saveCampaign() {
    const form = document.getElementById('campaignForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const campaignData = {
        title: document.getElementById('campaignTitle').value,
        orgName: document.getElementById('orgName').value,
        targetAmount: parseFloat(document.getElementById('targetAmount').value),
        raisedAmount: parseFloat(document.getElementById('raisedAmount').value),
        date: document.getElementById('campaignDate').value,
        time: document.getElementById('campaignTime').value,
        description: document.getElementById('campaignDescription').value,
        image: document.getElementById('imagePreview').src // Capture base64 or source
    };

    if (editingCampaignId) {
        const index = campaigns.findIndex(c => c.id === editingCampaignId);
        campaigns[index] = { ...campaigns[index], ...campaignData };
        showNotification('Campaign updated successfully!', 'success');
    } else {
        campaignData.id = Math.max(...campaigns.map(c => c.id), 0) + 1;
        campaigns.push(campaignData);
        showNotification('Campaign added successfully!', 'success');
    }

    closeCampaignModal();
    loadCampaigns();
}

// Delete Campaign
function deleteCampaign(id) {
    if (confirm('Are you sure you want to delete this campaign?')) {
        campaigns = campaigns.filter(c => c.id !== id);
        loadCampaigns();
        showNotification('Campaign deleted successfully!', 'success');
    }
}

// View Campaign Details
function viewCampaign(id) {
    const campaign = campaigns.find(c => c.id === id);
    if (!campaign) return;

    const body = document.getElementById('viewCampaignBody');
    body.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 20px;">
            <div>
                <label style="font-weight: 600; color: var(--text-secondary); font-size: 0.875rem; display: block; margin-bottom: 4px;">Campaign Title</label>
                <div style="font-size: 1.25rem; font-weight: 700; color: var(--text-primary);">${campaign.title}</div>
            </div>

            <div>
                <label style="font-weight: 600; color: var(--text-secondary); font-size: 0.875rem; display: block; margin-bottom: 4px;">Organization</label>
                <div style="font-weight: 600; color: var(--text-primary);">${campaign.orgName}</div>
            </div>

            <div>
                <label style="font-weight: 600; color: var(--text-secondary); font-size: 0.875rem; display: block; margin-bottom: 8px;">Campaign Image</label>
                <div style="width: 100%; border-radius: 12px; overflow: hidden; aspect-ratio: 16/9; background: var(--bg-secondary); border: 1px solid var(--border-light);">
                    <img src="${campaign.image || 'https://via.placeholder.com/800x450?text=No+Image'}" alt="Campaign" style="width: 100%; height: 100%; object-fit: cover;">
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                <div style="padding: 15px; background: var(--bg-secondary); border-radius: 10px; border-left: 4px solid var(--color-primary);">
                    <label style="font-weight: 600; color: var(--text-secondary); font-size: 0.75rem; text-transform: uppercase;">Target Amount ($)</label>
                    <div style="font-size: 1.25rem; font-weight: 700; color: var(--color-primary);">$${(campaign.targetAmount || 0).toLocaleString()}</div>
                </div>
                <div style="padding: 15px; background: var(--bg-secondary); border-radius: 10px; border-left: 4px solid var(--color-success);">
                    <label style="font-weight: 600; color: var(--text-secondary); font-size: 0.75rem; text-transform: uppercase;">Raised Amount ($)</label>
                    <div style="font-size: 1.25rem; font-weight: 700; color: var(--color-success);">$${(campaign.raisedAmount || 0).toLocaleString()}</div>
                </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 10px; border-top: 1px solid var(--border-light);">
                <div style="text-align: left; width: 100%;">
                    <label style="font-weight: 600; color: var(--text-secondary); font-size: 0.875rem;">Date & Time</label>
                    <div style="margin-top: 4px; font-weight: 500;">${formatDate(campaign.date)} • ${campaign.time}</div>
                </div>
            </div>

            <div>
                <label style="font-weight: 600; color: var(--text-secondary); font-size: 0.875rem; display: block; margin-bottom: 4px;">Description</label>
                <div style="line-height: 1.6; color: var(--text-secondary); font-size: 0.95rem;">${campaign.description || 'No description provided.'}</div>
            </div>
        </div>
    `;

    document.getElementById('viewCampaignModal').classList.add('active');
}

// Close Modals
function closeCampaignModal() {
    document.getElementById('campaignModal').classList.remove('active');
}

function closeViewModal() {
    document.getElementById('viewCampaignModal').classList.remove('active');
}

// Helper: Format Date
function formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
