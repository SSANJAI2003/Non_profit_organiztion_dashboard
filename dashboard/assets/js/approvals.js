// approvals.js
// Handles dynamic population and actions for NGO and Donor approval tables

document.addEventListener('DOMContentLoaded', function () {
    // Sample data for demonstration (replace with real data source in production)
    const ngoApprovals = [
        {
            id: 1,
            organizationName: 'Poverty Relief Network',
            email: 'povertyrelief@email.com',
            phone: '+91 9876543210',
            type: 'Trust',
            typeOfNeed: 'Food & Nutrition',
            amountNeeded: 50000,
            city: 'Chennai',
            state: 'Tamil Nadu',
            country: 'India',
            documentProof: 'assets/sample-docs/poverty-relief-proof.pdf',
        },
        // Add more sample NGOs as needed
    ];

    const donorApprovals = [
        {
            id: 1,
            firstName: 'John',
            lastName: 'Doe',
            email: 'john.doe@email.com',
            phone: '+91 9123456780',
            address: '123 Main St',
            city: 'Bangalore',
            state: 'Karnataka',
            country: 'India',
            donationType: 'One-Time',
            donationAmount: 10000,
            areasOfInterest: ['Education', 'Healthcare'],
        },
        // Add more sample donors as needed
    ];

    // Populate NGO Approval Table (table only, with icons)
    const ngoBody = document.getElementById('ngoApprovalBody');
    ngoBody.innerHTML = '';
    ngoApprovals.forEach(ngo => {
        const row = document.createElement('tr');
        row.className = 'table__row';
        // attach document path so view handler can access it
        row.setAttribute('data-doc', ngo.documentProof || '');

        row.innerHTML = `
            <td class="table__cell">${ngo.organizationName}</td>
            <td class="table__cell">${ngo.email}</td>
            <td class="table__cell">${ngo.phone}</td>
            <td class="table__cell">${ngo.type}</td>
            <td class="table__cell">${ngo.typeOfNeed}</td>
            <td class="table__cell">${ngo.amountNeeded}</td>
            <td class="table__cell">
                <a href="${ngo.documentProof}" download class="btn btn--icon btn--ghost-primary" title="Download Document Proof">
                    <i class="fas fa-download"></i>
                </a>
                <a href="${ngo.documentProof}" target="_blank" class="btn btn--icon btn--ghost-info" title="Open in new tab">
                    <i class="fas fa-external-link-alt"></i>
                </a>
            </td>
            <td class="table__cell">
            <div style="display: flex; justify-content: flex-end; gap: var(--space-2);">
                <button class="btn btn--icon btn--ghost-secondary" onclick="showNGODetails(${ngo.id})" title="View NGO"><i class="fas fa-eye"></i></button>
                <button class="btn btn--icon btn--ghost-secondary" onclick="approveNGOTask(${ngo.id})" title="Approve NGO"><i class="fas fa-check"></i></button>
                <button class="btn btn--icon btn--ghost-secondary" onclick="rejectNGOTask(${ngo.id})" title="Reject NGO"><i class="fas fa-trash-alt"></i></button>
            </div>
            </td>
        `;
        ngoBody.appendChild(row);
    });

    // (Removed card-based rendering for NGO)

    // Populate Donor Approval Table (table only, with icons)
    const donorBody = document.getElementById('donorApprovalBody');
    donorBody.innerHTML = '';
    donorApprovals.forEach(donor => {
        const row = document.createElement('tr');
        row.className = 'table__row';
        row.innerHTML = `
            <td class="table__cell">${donor.firstName}</td>
            <td class="table__cell">${donor.lastName}</td>
            <td class="table__cell">${donor.email}</td>
            <td class="table__cell">${donor.phone}</td>
            <td class="table__cell">${donor.donationType}</td>
            <td class="table__cell">${donor.donationAmount}</td>
            <td class="table__cell">${donor.areasOfInterest.join(', ')}</td>
            <td class="table__cell">
            <div style="display: flex; justify-content: flex-end; gap: var(--space-2);">
                <button class="btn btn--icon btn--ghost-secondary" onclick="showDonorDetails(${donor.id})" title="View Donor"><i class="fas fa-eye"></i></button>
                <button class="btn btn--icon btn--ghost-secondary" onclick="approveDonorTask(${donor.id})" title="Approve Donor"><i class="fas fa-check"></i></button>
                <button class="btn btn--icon btn--ghost-secondary" onclick="rejectDonorTask(${donor.id})" title="Reject Donor"><i class="fas fa-trash-alt"></i></button>
            </div>
            </td>
        `;
        donorBody.appendChild(row);
    });

    // (Removed card-based rendering for Donor)
});

// Approval/Reject functions for NGO
function approveNGOTask(id) {
    showNotification('NGO approved successfully!', 'success');
    // Remove row or update status in real implementation
}
function rejectNGOTask(id) {
    showNotification('NGO rejected. Notification sent to submitter.', 'error');
    // Remove row or update status in real implementation
}
// Approval/Reject functions for Donor
function approveDonorTask(id) {
    showNotification('Donor approved successfully!', 'success');
    // Remove row or update status in real implementation
}
function rejectDonorTask(id) {
    showNotification('Donor rejected. Notification sent to submitter.', 'error');
    // Remove row or update status in real implementation
}

// Modal and view helpers
function showNGODetails(id) {
    // find NGO by id from DOM dataset or sample data - recreate sample lookup
    const rows = document.querySelectorAll('#ngoApprovalBody .table__row');
    let content = '';
    for (let r of rows) {
        if (r.innerHTML.includes(`approveNGOTask(${id})`)) {
            const cols = r.querySelectorAll('.table__cell');
            const docPath = r.getAttribute('data-doc') || '';
            content = `
                <div style="display:flex;flex-direction:column;gap:12px;">
                    <div>
                        <p style="margin:0;"><strong>Organization Name:</strong> ${cols[0].textContent.trim()}</p>
                        <p style="margin:0;"><strong>Email:</strong> ${cols[1].textContent.trim()}</p>
                        <p style="margin:0;"><strong>Phone:</strong> ${cols[2].textContent.trim()}</p>
                        <p style="margin:0;"><strong>Type:</strong> ${cols[3].textContent.trim()}</p>
                        <p style="margin:0;"><strong>Type of Need:</strong> ${cols[4].textContent.trim()}</p>
                        <p style="margin:0 0 6px 0;"><strong>Amount Needed:</strong> ${cols[5].textContent.trim()}</p>
                    </div>
                    ${docPath ? (`<div style="border-top:1px solid var(--border-color);padding-top:12px;">
                        <strong>Document Proof</strong>
                        <div style="margin-top:8px;height:60vh;">
                            <iframe src="${docPath}" style="width:100%;height:100%;border:0;" title="Document Proof"></iframe>
                        </div>
                    </div>`) : '<p><em>No document available.</em></p>'}
                </div>
            `;
            break;
        }
    }
    openDetailsModal('NGO Details', content);
}

function showDonorDetails(id) {
    const rows = document.querySelectorAll('#donorApprovalBody .table__row');
    let content = '';
    for (let r of rows) {
        if (r.innerHTML.includes(`approveDonorTask(${id})`)) {
            const cols = r.querySelectorAll('.table__cell');
            content = `
                <p><strong>Name:</strong> ${cols[0].textContent.trim()} ${cols[1].textContent.trim()}</p>
                <p><strong>Email:</strong> ${cols[2].textContent.trim()}</p>
                <p><strong>Phone:</strong> ${cols[3].textContent.trim()}</p>
                <p><strong>Donation Type:</strong> ${cols[4].textContent.trim()}</p>
                <p><strong>Donation Amount:</strong> ${cols[5].textContent.trim()}</p>
                <p><strong>Areas of Interest:</strong> ${cols[6].textContent.trim()}</p>
            `;
            break;
        }
    }
    openDetailsModal('Donor Details', content);
}

function openDetailsModal(title, htmlContent) {
    const modal = document.getElementById('detailsModal');
    const titleEl = document.getElementById('detailsModalTitle');
    const body = document.getElementById('detailsModalBody');
    titleEl.textContent = title;
    body.innerHTML = htmlContent || '<p>No details available.</p>';
    modal.classList.add('active');
    modal.querySelector('.modal').style.transform = 'scale(1)';
}

function closeDetailsModal() {
    const modal = document.getElementById('detailsModal');
    modal.classList.remove('active');
}

// Wire modal close buttons
document.addEventListener('click', function (e) {
    if (e.target && (e.target.id === 'detailsModalClose' || e.target.id === 'detailsModalCloseBtn')) {
        closeDetailsModal();
    }
});

// Close modal on overlay click
document.addEventListener('click', function (e) {
    const modal = document.getElementById('detailsModal');
    if (e.target === modal) closeDetailsModal();
});

// Export table to CSV (named .csv for Excel compatibility)
function exportTableToExcel(tableId) {
    const table = document.getElementById(tableId);
    if (!table) return showNotification('Table not found for export', 'error');
    const rows = Array.from(table.querySelectorAll('thead tr, tbody tr'));
    const csv = rows.map(r => {
        const cols = Array.from(r.querySelectorAll('th, td')).map(td => '"' + td.textContent.replace(/"/g, '""').trim() + '"');
        return cols.join(',');
    }).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const ts = new Date().toISOString().slice(0,19).replace(/[:T]/g, '-');
    a.download = tableId + '-' + ts + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showNotification('Export started — check your downloads', 'success');
}
