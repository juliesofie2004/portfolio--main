const frame = document.querySelector('.mobile-frame');
const desktopFrame = document.querySelector('.desktop-frame');
const menu = document.querySelector('#mobilmenu');
const opener = document.querySelector('[data-menu-open]');
const closer = menu.querySelector('[data-menu-close]');
const mobileMain = frame.querySelector('[data-responsive-main]');
const desktopMain = desktopFrame.querySelector('[data-responsive-main]');
const desktopLayout = window.matchMedia('(min-width: 960px)');
const fullWidthHome = document.body.classList.contains('home-page');

function fitFrames() {
    const width = document.documentElement.clientWidth;
    const mobileScale = width / 402;
    const desktopScale = width / 1512;
    frame.style.setProperty('--mobile-scale', fullWidthHome ? mobileScale : Math.min(1.25, mobileScale));
    desktopFrame.style.setProperty('--desktop-scale', fullWidthHome ? desktopScale : Math.min(1, desktopScale));

    if (mobileMain && desktopMain) {
        mobileMain.hidden = desktopLayout.matches;
        desktopMain.hidden = !desktopLayout.matches;
    }
}

function setMenuOpen(open) {
    menu.hidden = !open;
    opener.setAttribute('aria-expanded', String(open));
    (open ? closer : opener).focus();
}

fitFrames();
window.addEventListener('resize', fitFrames);
opener.addEventListener('click', () => setMenuOpen(true));
closer.addEventListener('click', () => setMenuOpen(false));

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
        setMenuOpen(false);
    }
});

const desktopNavigation = desktopFrame.querySelector('.desktop-navigation');
let openDropdownButton;

function closeDesktopDropdown() {
    if (!openDropdownButton) return;
    document.getElementById(openDropdownButton.getAttribute('aria-controls')).hidden = true;
    openDropdownButton.setAttribute('aria-expanded', 'false');
    openDropdownButton = undefined;
}

desktopNavigation.addEventListener('click', (event) => {
    const button = event.target.closest('[data-desktop-toggle]');
    if (!button) return;

    const wasOpen = button === openDropdownButton;
    closeDesktopDropdown();
    if (wasOpen) return;

    document.getElementById(button.getAttribute('aria-controls')).hidden = false;
    button.setAttribute('aria-expanded', 'true');
    openDropdownButton = button;
});

document.addEventListener('click', (event) => {
    if (!desktopNavigation.contains(event.target)) closeDesktopDropdown();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && openDropdownButton) {
        openDropdownButton.focus();
        closeDesktopDropdown();
    }
});
