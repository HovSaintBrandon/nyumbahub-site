// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 10);
});
// ===== MOBILE MENU =====
function toggleMobile() {
    const m = document.getElementById('mobileMenu');
    m.classList.toggle('open');
}
function closeMobile() {
    const m = document.getElementById('mobileMenu');
    if (m) m.classList.remove('open');
}
// ===== DASHBOARD DROPDOWN =====
let dashOpen = false;
function toggleDashMenu() {
    dashOpen = !dashOpen;
    document.getElementById('dashMenu').classList.toggle('hidden', !dashOpen);
}
document.addEventListener('click', e => {
    if (!e.target.closest('#dashBtn') && !e.target.closest('#dashMenu')) {
        dashOpen = false;
        const menu = document.getElementById('dashMenu');
        if (menu) menu.classList.add('hidden');
    }
});
// ===== PAGE NAVIGATION =====
function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const el = document.getElementById('page-' + id);
    if (el) { el.classList.add('active'); window.scrollTo({ top: 0, behavior: 'smooth' }); }
}
function openDashboard(role) {
    dashOpen = false;
    const menu = document.getElementById('dashMenu');
    if (menu) menu.classList.add('hidden');
    showPage(role);
}
// ===== PERSONA TABS =====
function switchPersona(index, btn) {
    document.querySelectorAll('.persona-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.persona-card').forEach(c => c.classList.remove('active'));
    const card = document.getElementById('persona-' + index);
    if (card) card.classList.add('active');
}
