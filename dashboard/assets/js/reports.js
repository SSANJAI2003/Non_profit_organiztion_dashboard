document.addEventListener('DOMContentLoaded', function () {
    if (typeof setActiveNav === 'function') {
        setActiveNav('reports.html');
    }

    // Initialize with default view
    updateReportView();
});

const reportData = {
    financial: {
        kpis: [
            { icon: '💰', label: 'Total Revenue', value: '$587,320', trend: '<span>↑</span> 23% YoY', trendClass: 'positive' },
            { icon: '💸', label: 'Total Expenses', value: '$124,500', trend: '<span>↓</span> 5% vs last month', trendClass: 'positive' },
            { icon: '💵', label: 'Net Income', value: '$462,820', trend: '<span>↑</span> 18% margin', trendClass: 'positive' },
            { icon: '📈', label: 'ROI', value: '340%', trend: '<span>↑</span> 12% increase', trendClass: 'positive' }
        ],
        charts: [
            { title: 'Monthly Revenue Trend', content: '📊 Chart: Revenue trend over 12 months' },
            { title: 'Expense Breakdown', content: '📉 Chart: Expenses by category' }
        ],
        tableTitle: 'Recent Transactions',
        tableHeaders: ['Transaction ID', 'Date', 'Description', 'Category', 'Amount', 'Status'],
        tableRows: [
            ['TXN-001', '2025-11-25', 'Donation from Corp Inc', 'Donation', '$5,000', '<span class="badge badge--success">Completed</span>'],
            ['TXN-002', '2025-11-24', 'Office Supplies', 'Expense', '-$250', '<span class="badge badge--success">Completed</span>'],
            ['TXN-003', '2025-11-23', 'Grant Received', 'Grant', '$25,000', '<span class="badge badge--success">Completed</span>']
        ]
    },
    donors: {
        kpis: [
            { icon: '👥', label: 'Active Donors', value: '892', trend: '<span>↑</span> 15% growth', trendClass: 'positive' },
            { icon: '👤', label: 'New Donors', value: '145', trend: '<span>↑</span> 32 this month', trendClass: 'positive' },
            { icon: '🔄', label: 'Retention Rate', value: '78%', trend: '<span>→</span> Stable', trendClass: '' },
            { icon: '💎', label: 'Avg Donation', value: '$450', trend: '<span>↑</span> $50 increase', trendClass: 'positive' }
        ],
        charts: [
            { title: 'Donor Growth', content: '📈 Chart: New vs Returning Donors' },
            { title: 'Donation Frequency', content: '📊 Chart: Donations per month' }
        ],
        tableTitle: 'Top Donors',
        tableHeaders: ['Donor Name', 'Type', 'Total Donated', 'Last Donation', 'Campaigns', 'Status'],
        tableRows: [
            ['John Doe', 'Individual', '$12,500', '2025-11-20', '3', '<span class="badge badge--success">Active</span>'],
            ['Tech Corp', 'Corporate', '$50,000', '2025-11-15', '5', '<span class="badge badge--success">Active</span>'],
            ['Sarah Smith', 'Individual', '$8,200', '2025-11-18', '2', '<span class="badge badge--success">Active</span>']
        ]
    },
    campaigns: {
        kpis: [
            { icon: '🎯', label: 'Active Campaigns', value: '8', trend: '<span>→</span> 5 active', trendClass: '' },
            { icon: '💰', label: 'Total Raised', value: '$345,000', trend: '<span>↑</span> 85% of goal', trendClass: 'positive' },
            { icon: '📊', label: 'Success Rate', value: '92%', trend: '<span>↑</span> Top tier', trendClass: 'positive' },
            { icon: '⏳', label: 'Avg Duration', value: '45 Days', trend: '<span>→</span> On track', trendClass: '' }
        ],
        charts: [
            { title: 'Campaign Progress', content: '📊 Chart: Funds raised vs Goal' },
            { title: 'Campaign Engagement', content: '📈 Chart: Social shares & views' }
        ],
        tableTitle: 'Campaign Performance',
        tableHeaders: ['Campaign', 'Goal', 'Raised', 'Progress', 'Donors', 'Status'],
        tableRows: [
            ['Children Education', '$32,000', '<span class="text-success">$18,500</span>', '<div style="width:100%;height:8px;background:var(--bg-secondary);border-radius:10px"><div style="width:58%;height:100%; background-color: var(--color-danger);border-radius: var(--radius-full);"></div></div>', '234', '<span class="badge badge--success">Active</span>'],
            ['Clean Water', '$50,000', '<span class="text-success">$42,500</span>', '<div style="width:100%;height:8px;background:var(--bg-secondary);border-radius:10px"><div style="width:85%;height:100%;background:var(--color-success);border-radius: var(--radius-full);"></div></div>', '456', '<span class="badge badge--success">Active</span>'],
            ['Healthcare Access', '$25,000', '<span class="text-success">$11,250</span>', '<div style="width:100%;height:8px;background:var(--bg-secondary);border-radius:10px"><div style="width:45%;height:100%;background:var(--color-warning);border-radius: var(--radius-full);"></div></div>', '178', '<span class="badge badge--success">Active</span>']
        ]
    },
    impact: {
        kpis: [
            { icon: '🌍', label: 'Lives Impacted', value: '12.5K', trend: '<span>↑</span> Direct impact', trendClass: 'positive' },
            { icon: '🏘️', label: 'Communities', value: '24', trend: '<span>↑</span> 3 new regions', trendClass: 'positive' },
            { icon: '✅', label: 'Projects Done', value: '45', trend: '<span>↑</span> 12 this year', trendClass: 'positive' },
            { icon: '🤝', label: 'Volunteers', value: '350', trend: '<span>↑</span> 50 new', trendClass: 'positive' }
        ],
        charts: [
            { title: 'Impact by Region', content: '🗺️ Map: Impact distribution' },
            { title: 'Beneficiary Demographics', content: '📊 Chart: Age & Gender breakdown' }
        ],
        tableTitle: 'Project Impact',
        tableHeaders: ['Project', 'Region', 'Beneficiaries', 'Outcome', 'Completion', 'Status'],
        tableRows: [
            ['School Build', 'Africa', '500 Kids', 'Education Access', '100%', '<span class="badge badge--success">Completed</span>'],
            ['Water Well', 'Asia', '2000 People', 'Clean Water', '100%', '<span class="badge badge--success">Completed</span>'],
            ['Medical Camp', 'South America', '1500 Patients', 'Healthcare', '100%', '<span class="badge badge--success">Completed</span>']
        ]
    }
};

function updateReportView() {
    const type = document.getElementById('reportType').value;
    const data = reportData[type];

    if (!data) return;

    // Update KPIs
    data.kpis.forEach((kpi, index) => {
        const i = index + 1;
        document.getElementById(`kpi${i}-icon`).textContent = kpi.icon;
        document.getElementById(`kpi${i}-label`).textContent = kpi.label;
        document.getElementById(`kpi${i}-value`).textContent = kpi.value;
        const trendEl = document.getElementById(`kpi${i}-trend`);
        trendEl.innerHTML = kpi.trend;
        trendEl.className = `kpi-card__trend ${kpi.trendClass}`;
    });

    // Update Charts
    data.charts.forEach((chart, index) => {
        const i = index + 1;
        document.getElementById(`chart${i}-title`).textContent = chart.title;
        document.getElementById(`chart${i}-body`).innerHTML = `<p class="m-0">${chart.content}</p>`;
    });

    // Update Table
    document.getElementById('table-title').textContent = data.tableTitle;

    // Update Table Headers
    const thead = document.getElementById('table-head');
    thead.innerHTML = `<tr>${data.tableHeaders.map(h => `<th class="table__header">${h}</th>`).join('')}</tr>`;

    // Update Table Rows
    const tbody = document.getElementById('table-body');
    tbody.innerHTML = data.tableRows.map(row => `
        <tr class="table__row">
            ${row.map((cell, i) => `<td class="table__cell ${i === 0 ? 'font-semibold' : ''}">${cell}</td>`).join('')}
        </tr>
    `).join('');
}

function exportReport() {
    const type = document.getElementById('reportType').value;
    const format = document.getElementById('exportFormat').value;
    const start = document.getElementById('startDate').value;
    const end = document.getElementById('endDate').value;

    alert(`Exporting ${type} report as ${format.toUpperCase()}\nPeriod: ${start} to ${end}\n\n✓ Report will be downloaded shortly...`);
}
