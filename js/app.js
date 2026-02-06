// ===== STATUS UPDATE =====
function updateStatus(btn, status) {
    const card = btn.closest('.complaint-card');
    const badge = card.querySelector('.status-badge');
    badge.className = 'status-badge ' + (status === 'Resolved' ? 'resolved' : 'in-progress');
    badge.innerHTML = '<span class="status-dot"></span>' + status;
    if (status === 'Resolved') {
        btn.textContent = '✓ Resolved';
        btn.disabled = true;
        btn.style.opacity = '.5';
    } else if (status === 'In Progress') {
        btn.textContent = 'Mark Resolved';
        btn.setAttribute('onclick', "updateStatus(this,'Resolved')");
    }
}

// ===== TOAST =====
function showToast(msg) {
    const t = document.createElement('div');
    t.style.cssText = 'position:fixed;bottom:24px;right:24px;background:var(--fg);color:var(--bg);padding:14px 24px;border-radius:12px;font-size:.875rem;font-weight:500;z-index:300;animation:fadeUp .3s ease-out;box-shadow:var(--shadow-lg)';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; setTimeout(() => t.remove(), 300) }, 3000);
}

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) { e.target.style.animationPlayState = 'running'; }
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.animate-fade-up').forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
});
