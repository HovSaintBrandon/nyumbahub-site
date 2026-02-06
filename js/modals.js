// ===== MODAL SYSTEM =====
const modalForms = {
    addAdmin: {
        title: 'Add New Admin',
        fields: [
            { label: 'Full Name', type: 'text', placeholder: 'e.g. John Doe' },
            { label: 'Email', type: 'email', placeholder: 'e.g. john@example.com' },
            { label: 'Phone', type: 'tel', placeholder: '+254 ...' },
        ]
    },
    addProperty: {
        title: 'Add New Property',
        fields: [
            { label: 'Property Name', type: 'text', placeholder: 'e.g. Sunset Apartments' },
            { label: 'Type', type: 'select', options: ['Residential', 'Commercial', 'Studio', 'Mixed'] },
            { label: 'Total Units', type: 'number', placeholder: 'e.g. 24' },
            { label: 'Address', type: 'text', placeholder: 'e.g. 123 Main St, Nairobi' },
        ]
    },
    addTenant: {
        title: 'Assign Tenant',
        fields: [
            { label: 'Tenant Name', type: 'text', placeholder: 'e.g. Jane Doe' },
            { label: 'Email', type: 'email', placeholder: 'e.g. jane@example.com' },
            { label: 'Phone', type: 'tel', placeholder: '+254 ...' },
            { label: 'Unit', type: 'select', options: ['A-102 (2BHK)', 'A-203 (1BHK)', 'B-105 (Studio)', 'C-301 (3BHK)'] },
            { label: 'Monthly Rent (KES)', type: 'number', placeholder: 'e.g. 35000' },
        ]
    },
    addAnnouncement: {
        title: 'New Announcement',
        fields: [
            { label: 'Title', type: 'text', placeholder: 'e.g. Maintenance Schedule' },
            { label: 'Message', type: 'textarea', placeholder: 'Write your announcement here...' },
        ]
    },
    addBill: {
        title: 'Generate Utility Bill',
        fields: [
            { label: 'Tenant', type: 'select', options: ['Sarah Akinyi - A-101', 'Michael Ouma - B-204', 'Faith Chebet - A-305'] },
            { label: 'Water (KES)', type: 'number', placeholder: 'e.g. 1200' },
            { label: 'Electricity (KES)', type: 'number', placeholder: 'e.g. 3500' },
            { label: 'Other Charges (KES)', type: 'number', placeholder: 'e.g. 0' },
        ]
    },
    addComplaint: {
        title: 'Report Maintenance Issue',
        fields: [
            { label: 'Issue Title', type: 'text', placeholder: 'e.g. Leaking Tap' },
            { label: 'Description', type: 'textarea', placeholder: 'Describe the issue in detail...' },
            { label: 'Priority', type: 'select', options: ['Low', 'Medium', 'High', 'Urgent'] },
        ]
    },
    moveOut: {
        title: 'Submit Move-Out Request',
        fields: [
            { label: 'Preferred Move-Out Date', type: 'date', placeholder: '' },
            { label: 'Reason', type: 'select', options: ['Relocation', 'End of Lease', 'Personal Reasons', 'Other'] },
            { label: 'Additional Notes', type: 'textarea', placeholder: 'Any additional information...' },
        ]
    }
};
function openModal(type) {
    const config = modalForms[type];
    if (!config) return;
    document.getElementById('modalTitle').textContent = config.title;
    let html = '';
    config.fields.forEach(f => {
        html += '<div class="form-group"><label>' + f.label + '</label>';
        if (f.type === 'textarea') {
            html += '<textarea placeholder="' + f.placeholder + '"></textarea>';
        } else if (f.type === 'select') {
            html += '<select>';
            f.options.forEach(o => html += '<option>' + o + '</option>');
            html += '</select>';
        } else {
            html += '<input type="' + f.type + '" placeholder="' + (f.placeholder || '') + '">';
        }
        html += '</div>';
    });
    document.getElementById('modalBody').innerHTML = html;
    document.getElementById('modalOverlay').classList.add('open');
}
function closeModal(e) {
    if (e && e.target !== document.getElementById('modalOverlay')) return;
    document.getElementById('modalOverlay').classList.remove('open');
}
function submitModal() {
    // Simulate success
    const title = document.getElementById('modalTitle').textContent;
    document.getElementById('modalOverlay').classList.remove('open');
    if (typeof showToast === 'function') {
        showToast(title + ' — Submitted successfully!');
    }
}
