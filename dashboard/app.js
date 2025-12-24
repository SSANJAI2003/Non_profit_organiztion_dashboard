// ===================================
// DATA MANAGEMENT
// ===================================
let appData = {
  ngos: [],
  donors: [],
  donations: [],
  monthlyTrend: [],
  categoryBreakdown: [],
  campaigns: []
};

let currentPage = 1;
const itemsPerPage = 10;
let filteredDonations = [];
let sortColumn = 'date';
let sortDirection = 'desc';

// ===================================
// INITIALIZATION
// ===================================
document.addEventListener('DOMContentLoaded', async () => {
  initializeTheme();
  initializeEventListeners();
  await loadData();
  renderDashboard();
});

// ===================================
// THEME MANAGEMENT
// ===================================
function initializeTheme() {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
}

// ===================================
// DATA LOADING
// ===================================
async function loadData() {
  try {
    const response = await fetch('sample-data.json');
    appData = await response.json();
    filteredDonations = [...appData.donations];
  } catch (error) {
    console.error('Error loading data:', error);
    // Fallback to empty data if file not found
    appData = { ngos: [], donors: [], donations: [], monthlyTrend: [], categoryBreakdown: [], campaigns: [] };
    filteredDonations = [];
  }
}

// ===================================
// EVENT LISTENERS
// ===================================
function initializeEventListeners() {
  // Theme toggle
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

  // Sidebar toggle
  document.querySelector('.header__menu-toggle')?.addEventListener('click', toggleSidebar);

  // User dropdown
  document.querySelector('.header__user-btn')?.addEventListener('click', toggleUserDropdown);

  // Close dropdowns when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header__user')) {
      document.querySelector('.header__user')?.classList.remove('active');
    }
  });

  // Table sorting
  document.querySelectorAll('.transactions-table th[data-sort]').forEach(th => {
    th.addEventListener('click', () => sortTable(th.dataset.sort));
  });

  // Pagination
  document.getElementById('prev-page')?.addEventListener('click', () => changePage(-1));
  document.getElementById('next-page')?.addEventListener('click', () => changePage(1));

  // Filters
  document.getElementById('apply-filters')?.addEventListener('click', applyFilters);

  // Export CSV
  document.getElementById('export-csv')?.addEventListener('click', exportToCSV);

  // Modal close buttons
  document.querySelectorAll('.modal__close').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.closest('.modal').id));
  });

  document.querySelectorAll('.modal__overlay').forEach(overlay => {
    overlay.addEventListener('click', () => closeModal(overlay.closest('.modal').id));
  });

  // Donor modal actions
  document.getElementById('donor-send-message')?.addEventListener('click', () => {
    alert('Message functionality would be implemented here');
  });

  document.getElementById('donor-mark-favorite')?.addEventListener('click', () => {
    alert('Favorite functionality would be implemented here');
  });

  // Confirm modal actions
  document.getElementById('confirm-cancel')?.addEventListener('click', () => closeModal('confirm-modal'));

  // Role filter
  document.getElementById('role-filter')?.addEventListener('change', handleRoleChange);

  // Sidebar persistence
  const sidebarState = localStorage.getItem('sidebarCollapsed');
  if (sidebarState === 'true') {
    document.querySelector('.sidebar')?.classList.remove('active');
  }
}

// ===================================
// UI INTERACTIONS
// ===================================
function toggleSidebar() {
  const sidebar = document.querySelector('.sidebar');
  sidebar?.classList.toggle('active');
  const isCollapsed = !sidebar?.classList.contains('active');
  localStorage.setItem('sidebarCollapsed', isCollapsed);
}

function toggleUserDropdown(e) {
  e.stopPropagation();
  document.querySelector('.header__user')?.classList.toggle('active');
}

function openModal(modalId) {
  document.getElementById(modalId)?.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
  document.getElementById(modalId)?.classList.remove('active');
  document.body.style.overflow = '';
}

function handleRoleChange(e) {
  const role = e.target.value;
  // Simulate role-based view changes
  const approveButtons = document.querySelectorAll('.btn-icon--approve, .btn-icon--reject');
  const exportButton = document.getElementById('export-csv');

  if (role === 'viewer') {
    approveButtons.forEach(btn => btn.style.display = 'none');
    if (exportButton) exportButton.style.display = 'none';
  } else {
    approveButtons.forEach(btn => btn.style.display = '');
    if (exportButton) exportButton.style.display = '';
  }
}

// ===================================
// DASHBOARD RENDERING
// ===================================
function renderDashboard() {
  renderKPIs();
  renderCharts();
  renderRecentActivity();
  renderApprovals();
  renderTransactions();
  populateCampaignFilter();
}

// ===================================
// KPI CARDS
// ===================================
function renderKPIs() {
  const totalNGOs = appData.ngos?.length || 0;
  const activeDonors = appData.donors?.filter(d => d.status === 'active').length || 0;
  const monthlyDonations = appData.donations?.reduce((sum, d) => {
    const donationDate = new Date(d.date);
    const now = new Date();
    if (donationDate.getMonth() === now.getMonth() && donationDate.getFullYear() === now.getFullYear()) {
      return sum + d.amount;
    }
    return sum;
  }, 0) || 0;
  const campaignsRunning = appData.campaigns?.length || 0;

  animateValue('total-ngos', 0, totalNGOs, 1000);
  animateValue('active-donors', 0, activeDonors, 1000);
  animateValue('monthly-donations', 0, monthlyDonations, 1000, '$');
  animateValue('campaigns-running', 0, campaignsRunning, 1000);

  renderSparklines();
}

function animateValue(selector, start, end, duration, prefix = '') {
  const element = document.querySelector(`[data-kpi="${selector}"]`);
  if (!element) return;

  const range = end - start;
  const increment = range / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
      current = end;
      clearInterval(timer);
    }
    element.textContent = prefix + Math.floor(current).toLocaleString();
  }, 16);
}

function renderSparklines() {
  // Simple SVG sparklines
  const sparklineData = {
    'sparkline-ngos': [10, 12, 15, 18, 22, 28, 32],
    'sparkline-donors': [50, 55, 60, 58, 65, 70, 75],
    'sparkline-donations': [15000, 18000, 22000, 19000, 25000, 28000, 32000],
    'sparkline-campaigns': [5, 5, 6, 6, 7, 7, 7]
  };

  Object.entries(sparklineData).forEach(([id, data]) => {
    const container = document.getElementById(id);
    if (!container) return;

    const width = container.offsetWidth || 200;
    const height = 40;
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;

    const points = data.map((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - min) / range) * height;
      return `${x},${y}`;
    }).join(' ');

    container.innerHTML = `
      <svg width="${width}" height="${height}" style="display: block;">
        <polyline points="${points}" fill="none" stroke="currentColor" stroke-width="2" opacity="0.5"/>
      </svg>
    `;
  });
}

// ===================================
// CHARTS
// ===================================
function renderCharts() {
  renderTrendChart();
  renderCategoryChart();
}

function renderTrendChart() {
  const canvas = document.getElementById('donations-trend-chart');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const data = appData.monthlyTrend || [];

  if (data.length === 0) return;

  // Set canvas size
  canvas.width = canvas.offsetWidth;
  canvas.height = 300;

  const padding = 40;
  const width = canvas.width - padding * 2;
  const height = canvas.height - padding * 2;

  const maxValue = Math.max(...data.map(d => d.amount));
  const minValue = Math.min(...data.map(d => d.amount));
  const range = maxValue - minValue || 1;

  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Get theme colors
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const textColor = isDark ? '#cbd5e1' : '#6b7280';
  const lineColor = isDark ? '#6366f1' : '#6366f1';
  const gridColor = isDark ? '#334155' : '#e5e7eb';

  // Draw grid lines
  ctx.strokeStyle = gridColor;
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i++) {
    const y = padding + (height / 5) * i;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(canvas.width - padding, y);
    ctx.stroke();
  }

  // Draw line
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 3;
  ctx.beginPath();

  data.forEach((point, index) => {
    const x = padding + (width / (data.length - 1)) * index;
    const y = padding + height - ((point.amount - minValue) / range) * height;

    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });

  ctx.stroke();

  // Draw points
  ctx.fillStyle = lineColor;
  data.forEach((point, index) => {
    const x = padding + (width / (data.length - 1)) * index;
    const y = padding + height - ((point.amount - minValue) / range) * height;

    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Draw labels
  ctx.fillStyle = textColor;
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'center';

  data.forEach((point, index) => {
    if (index % 2 === 0) {
      const x = padding + (width / (data.length - 1)) * index;
      ctx.fillText(point.month.split(' ')[0], x, canvas.height - 10);
    }
  });
}

function renderCategoryChart() {
  const canvas = document.getElementById('donations-category-chart');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const data = appData.categoryBreakdown || [];

  if (data.length === 0) return;

  canvas.width = canvas.offsetWidth;
  canvas.height = 300;

  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = Math.min(centerX, centerY) - 40;
  const innerRadius = radius * 0.6;

  const total = data.reduce((sum, item) => sum + item.amount, 0);

  const colors = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#3b82f6'];

  let currentAngle = -Math.PI / 2;

  data.forEach((item, index) => {
    const sliceAngle = (item.amount / total) * Math.PI * 2;

    // Draw slice
    ctx.fillStyle = colors[index % colors.length];
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
    ctx.arc(centerX, centerY, innerRadius, currentAngle + sliceAngle, currentAngle, true);
    ctx.closePath();
    ctx.fill();

    // Draw label
    const labelAngle = currentAngle + sliceAngle / 2;
    const labelRadius = radius + 20;
    const labelX = centerX + Math.cos(labelAngle) * labelRadius;
    const labelY = centerY + Math.sin(labelAngle) * labelRadius;

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    ctx.fillStyle = isDark ? '#cbd5e1' : '#6b7280';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(item.category, labelX, labelY);

    currentAngle += sliceAngle;
  });

  // Draw center text
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  ctx.fillStyle = isDark ? '#f1f5f9' : '#111827';
  ctx.font = 'bold 24px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('$' + total.toLocaleString(), centerX, centerY);
}

// ===================================
// RECENT ACTIVITY
// ===================================
function renderRecentActivity() {
  const container = document.getElementById('recent-activity-list');
  if (!container) return;

  const recentDonations = [...(appData.donations || [])].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  container.innerHTML = recentDonations.map(donation => {
    const donor = appData.donors?.find(d => d.id === donation.donorId);
    const initials = donation.donorName.split(' ').map(n => n[0]).join('');

    return `
      <div class="activity-item">
        <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%236366f1'/%3E%3Ctext x='20' y='26' text-anchor='middle' fill='white' font-size='16' font-family='Arial'%3E${initials}%3C/text%3E%3C/svg%3E" alt="${donation.donorName}" class="activity-item__avatar">
        <div class="activity-item__content">
          <div class="activity-item__name">${donation.donorName}</div>
          <div class="activity-item__action">donated <span class="activity-item__amount">$${donation.amount.toLocaleString()}</span> to ${donation.campaign}</div>
          <div class="activity-item__time">${formatTimeAgo(donation.date)}</div>
        </div>
      </div>
    `;
  }).join('');
}

function formatTimeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);

  if (diffInSeconds < 60) return 'Just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  return `${Math.floor(diffInSeconds / 86400)} days ago`;
}

// ===================================
// APPROVALS
// ===================================
function renderApprovals() {
  const tbody = document.querySelector('#approvals-table tbody');
  const badge = document.getElementById('pending-count');

  if (!tbody) return;

  const pendingNGOs = appData.ngos?.filter(ngo => ngo.status === 'pending') || [];

  if (badge) badge.textContent = pendingNGOs.length;

  tbody.innerHTML = pendingNGOs.map(ngo => `
    <tr>
      <td>${ngo.name}</td>
      <td>${ngo.type}</td>
      <td>${new Date(ngo.registrationDate).toLocaleDateString()}</td>
      <td>
        <div class="approval-actions">
          <button class="btn-icon btn-icon--approve" onclick="handleApproval(${ngo.id}, 'approve')" aria-label="Approve ${ngo.name}">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </button>
          <button class="btn-icon btn-icon--reject" onclick="handleApproval(${ngo.id}, 'reject')" aria-label="Reject ${ngo.name}">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

function handleApproval(ngoId, action) {
  const ngo = appData.ngos?.find(n => n.id === ngoId);
  if (!ngo) return;

  const modal = document.getElementById('confirm-modal');
  const modalBody = document.getElementById('confirm-modal-body');
  const modalTitle = document.getElementById('confirm-modal-title');
  const confirmBtn = document.getElementById('confirm-action');

  modalTitle.textContent = action === 'approve' ? 'Approve NGO' : 'Reject NGO';
  modalBody.innerHTML = `
    <p>Are you sure you want to ${action} <strong>${ngo.name}</strong>?</p>
  `;

  confirmBtn.onclick = () => {
    // Simulate approval/rejection
    ngo.status = action === 'approve' ? 'approved' : 'rejected';
    closeModal('confirm-modal');
    renderApprovals();
    alert(`${ngo.name} has been ${action}ed successfully!`);
  };

  openModal('confirm-modal');
}

// ===================================
// TRANSACTIONS TABLE
// ===================================
function renderTransactions() {
  const tbody = document.getElementById('transactions-tbody');
  if (!tbody) return;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const pageData = filteredDonations.slice(startIndex, endIndex);

  tbody.innerHTML = pageData.map(donation => `
    <tr onclick="showDonorDetails(${donation.donorId})">
      <td>${donation.id}</td>
      <td>${donation.donorName}</td>
      <td>$${donation.amount.toLocaleString()}</td>
      <td>${donation.campaign}</td>
      <td>${new Date(donation.date).toLocaleDateString()}</td>
      <td><span class="status-badge status-badge--${donation.status}">${donation.status}</span></td>
    </tr>
  `).join('');

  updatePagination();
}

function sortTable(column) {
  if (sortColumn === column) {
    sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
  } else {
    sortColumn = column;
    sortDirection = 'asc';
  }

  filteredDonations.sort((a, b) => {
    let aVal = a[column];
    let bVal = b[column];

    if (column === 'amount') {
      aVal = parseFloat(aVal);
      bVal = parseFloat(bVal);
    } else if (column === 'date') {
      aVal = new Date(aVal);
      bVal = new Date(bVal);
    }

    if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  // Update sort indicators
  document.querySelectorAll('.transactions-table th[data-sort]').forEach(th => {
    th.removeAttribute('data-sort-direction');
  });
  document.querySelector(`.transactions-table th[data-sort="${column}"]`)?.setAttribute('data-sort-direction', sortDirection);

  currentPage = 1;
  renderTransactions();
}

function updatePagination() {
  const totalPages = Math.ceil(filteredDonations.length / itemsPerPage);

  document.getElementById('current-page').textContent = currentPage;
  document.getElementById('total-pages').textContent = totalPages;

  document.getElementById('prev-page').disabled = currentPage === 1;
  document.getElementById('next-page').disabled = currentPage === totalPages;
}

function changePage(delta) {
  const totalPages = Math.ceil(filteredDonations.length / itemsPerPage);
  const newPage = currentPage + delta;

  if (newPage >= 1 && newPage <= totalPages) {
    currentPage = newPage;
    renderTransactions();
  }
}

// ===================================
// FILTERS
// ===================================
function applyFilters() {
  const dateFrom = document.getElementById('date-from')?.value;
  const dateTo = document.getElementById('date-to')?.value;
  const status = document.getElementById('status-filter')?.value;
  const campaign = document.getElementById('campaign-filter')?.value;

  filteredDonations = appData.donations.filter(donation => {
    if (dateFrom && new Date(donation.date) < new Date(dateFrom)) return false;
    if (dateTo && new Date(donation.date) > new Date(dateTo)) return false;
    if (status && donation.status !== status) return false;
    if (campaign && donation.campaign !== campaign) return false;
    return true;
  });

  currentPage = 1;
  renderTransactions();
}

function populateCampaignFilter() {
  const select = document.getElementById('campaign-filter');
  if (!select) return;

  const campaigns = appData.campaigns || [];

  campaigns.forEach(campaign => {
    const option = document.createElement('option');
    option.value = campaign.name;
    option.textContent = campaign.name;
    select.appendChild(option);
  });
}

// ===================================
// DONOR DETAILS MODAL
// ===================================
function showDonorDetails(donorId) {
  const donor = appData.donors?.find(d => d.id === donorId);
  if (!donor) return;

  const modalBody = document.getElementById('donor-modal-body');
  modalBody.innerHTML = `
    <div style="display: grid; gap: 1rem;">
      <div>
        <strong>Name:</strong> ${donor.name}
      </div>
      <div>
        <strong>Email:</strong> ${donor.email}
      </div>
      <div>
        <strong>Phone:</strong> ${donor.phone}
      </div>
      <div>
        <strong>Total Donated:</strong> $${donor.totalDonated.toLocaleString()}
      </div>
      <div>
        <strong>Number of Donations:</strong> ${donor.donationCount}
      </div>
      <div>
        <strong>Member Since:</strong> ${new Date(donor.joinDate).toLocaleDateString()}
      </div>
      <div>
        <strong>Status:</strong> <span class="status-badge status-badge--${donor.status}">${donor.status}</span>
      </div>
    </div>
  `;

  openModal('donor-modal');
}

// ===================================
// CSV EXPORT
// ===================================
function exportToCSV() {
  const headers = ['ID', 'Donor', 'Amount', 'Campaign', 'Date', 'Status'];
  const rows = filteredDonations.map(d => [
    d.id,
    d.donorName,
    d.amount,
    d.campaign,
    d.date,
    d.status
  ]);

  let csv = headers.join(',') + '\n';
  rows.forEach(row => {
    csv += row.map(cell => `"${cell}"`).join(',') + '\n';
  });

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `transactions-${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// Make functions globally accessible
window.handleApproval = handleApproval;
window.showDonorDetails = showDonorDetails;
