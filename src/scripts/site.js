/* ==========================================================================
   Cabe Robertson, portfolio interactions
   Theme toggle, mobile nav, photo strip, contents highlight, command palette,
   back to top, clipboard
   ========================================================================== */
(() => {
    'use strict';

    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Theme ---------- */
    const applyTheme = (theme) => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem('theme', theme);
        window.dispatchEvent(new CustomEvent('themechange'));
    };

    // Follow the OS while the visitor has not made a choice of their own. Once
    // they press the toggle, localStorage holds the answer and the system
    // preference stops overriding it.
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
    systemDark.addEventListener?.('change', (e) => {
        if (localStorage.getItem('theme')) return;
        document.documentElement.dataset.theme = e.matches ? 'dark' : 'light';
        window.dispatchEvent(new CustomEvent('themechange'));
    });

    const toggleTheme = () => {
        const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
        applyTheme(current === 'dark' ? 'light' : 'dark');
    };

    $('#theme-toggle')?.addEventListener('click', toggleTheme);

    /* ---------- Mobile nav ---------- */
    const burger = $('#nav-burger');
    const navLinks = $('#nav-links');
    burger?.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        burger.setAttribute('aria-expanded', String(open));
    });

    /* ---------- Photo strip ----------
       The strip is an ordinary scrolling element, so touch, trackpad and
       keyboard already work. The buttons move it by most of a screen and go
       inactive at either end. */
    const strip = $('.strip');
    if (strip) {
        const [prev, next] = [$('[data-strip="-1"]'), $('[data-strip="1"]')];
        const sync = () => {
            prev.disabled = strip.scrollLeft < 8;
            next.disabled = strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 8;
        };
        [prev, next].forEach((btn) => btn.addEventListener('click', () => {
            strip.scrollBy({ left: Number(btn.dataset.strip) * strip.clientWidth * 0.7, behavior: reducedMotion ? 'auto' : 'smooth' });
        }));
        strip.addEventListener('scroll', sync, { passive: true });
        window.addEventListener('resize', sync);
        window.addEventListener('load', sync);
        sync();
    }

    /* ---------- Contents list: mark the section being read ---------- */
    const tocLinks = $$('.doc-toc a[href^="#"]');
    if (tocLinks.length && 'IntersectionObserver' in window) {
        const byId = new Map(tocLinks.map((a) => [a.getAttribute('href').slice(1), a]));
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                tocLinks.forEach((a) => a.removeAttribute('aria-current'));
                byId.get(e.target.id)?.setAttribute('aria-current', 'true');
            });
        }, { rootMargin: '-15% 0px -70% 0px' });
        byId.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    }

    /* ---------- Back to top ---------- */
    const backBtn = $('#back-to-top');
    if (backBtn) {
        window.addEventListener('scroll', () => {
            backBtn.classList.toggle('visible', window.scrollY > 500);
        }, { passive: true });
        backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }));
    }

    /* ---------- Copy-to-clipboard chips ---------- */
    $$('[data-copy]').forEach((btn) => {
        btn.addEventListener('click', async (e) => {
            e.preventDefault();
            e.stopPropagation();
            try {
                await navigator.clipboard.writeText(btn.dataset.copy);
                const old = btn.textContent;
                btn.textContent = 'Copied';
                setTimeout(() => { btn.textContent = old; }, 1400);
            } catch { /* clipboard unavailable */ }
        });
    });

    /* ---------- Footer year ---------- */
    const yearEl = $('#year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ---------- Command palette ---------- */
    const icon = (path) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
    const icons = {
        home: icon('<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>'),
        briefcase: icon('<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>'),
        cpu: icon('<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/>'),
        zap: icon('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),
        mail: icon('<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>'),
        file: icon('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>'),
        link: icon('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
        moon: icon('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'),
        github: icon('<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>'),
    };

    // Root-relative on purpose: these run from /projects/*.html
    // too, where a bare "index.html" would resolve inside the
    // subdirectory and 404.
    const go = (path) => () => location.assign(path);

    const commands = [
        { label: 'Go to Home', icon: icons.home, keywords: 'home index about', run: go('/index.html') },
        { label: 'Go to Experience', icon: icons.briefcase, keywords: 'experience work internship jobs timeline leadership ieee', run: go('/experience.html') },
        { label: 'Go to Projects', icon: icons.cpu, keywords: 'projects portfolio arduino fpga robot face tracking', run: go('/projects.html') },
        { label: 'Go to Skills', icon: icons.zap, keywords: 'skills tools languages python matlab vhdl', run: go('/skills.html') },
        { label: 'CrashGuard documentation', icon: icons.zap, keywords: 'crashguard crash guard myosa in progress wip esp32 ble twilio claude accelerometer emergency detection', run: go('/crashguard.html') },
        { label: 'Go to Contact', icon: icons.mail, keywords: 'contact connect reach', run: go('/contact.html') },
        { label: 'Filter projects: defense & aerospace', icon: icons.cpu, keywords: 'lens filter defense aerospace rf electronic warfare uas itar clearance', run: go('/projects.html?lens=defense') },
        { label: 'Filter projects: physical AI & robotics', icon: icons.cpu, keywords: 'lens filter physical ai robotics robot isaac sim synthetic data simulation autonomous motor', run: go('/projects.html?lens=robotics') },
        { label: 'Filter projects: neurotech & BCI', icon: icons.cpu, keywords: 'lens filter neurotech bci eeg biopotential brain computer interface', run: go('/projects.html?lens=neurotech') },
        { label: 'Resume Tailor (job posting to LaTeX resume)', icon: icons.file, keywords: 'resume tailor job posting latex ats cover application tool', run: go('/resume-tailor.html') },
        { label: 'Download Resume (PDF)', icon: icons.file, keywords: 'resume cv pdf download', run: () => window.open('/Cabe_Robertson_Resume.pdf', '_blank') },
        { label: 'Email Cabe', icon: icons.mail, keywords: 'email mail message caberobertson gmail', run: go('mailto:caberobertson@gmail.com') },
        { label: 'Open LinkedIn', icon: icons.link, keywords: 'linkedin social network connect', run: () => window.open('https://www.linkedin.com/in/caberobertson/', '_blank') },
        { label: 'View site source on GitHub', icon: icons.github, keywords: 'github source code repository', run: () => window.open('https://github.com/caberobertson/caberobertson.github.io', '_blank') },
        { label: 'Toggle light / dark theme', icon: icons.moon, keywords: 'theme dark light mode toggle appearance', run: toggleTheme },
    ];

    // Build the palette DOM once and reuse it on every page
    const overlay = document.createElement('div');
    overlay.className = 'cmdk-overlay';
    overlay.innerHTML = `
        <div class="cmdk" role="dialog" aria-modal="true" aria-label="Command palette">
            <input type="text" placeholder="Type a command or search…" aria-label="Search commands" />
            <div class="cmdk-list" role="listbox"></div>
            <div class="cmdk-footer">
                <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
                <span><kbd>↵</kbd> select</span>
                <span><kbd>esc</kbd> close</span>
            </div>
        </div>`;
    document.body.appendChild(overlay);

    const input = $('input', overlay);
    const list = $('.cmdk-list', overlay);
    let filtered = commands;
    let selected = 0;

    const render = () => {
        list.innerHTML = '';
        if (!filtered.length) {
            list.innerHTML = '<div class="cmdk-empty">No matching commands</div>';
            return;
        }
        filtered.forEach((cmd, i) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cmdk-item' + (i === selected ? ' selected' : '');
            btn.innerHTML = `<span class="cmdk-icon">${cmd.icon}</span><span>${cmd.label}</span>`;
            btn.addEventListener('click', () => { closePalette(); cmd.run(); });
            list.appendChild(btn);
        });
        list.children[selected]?.scrollIntoView({ block: 'nearest' });
    };

    // Where focus was before the dialog opened, so Escape returns the visitor
    // to the control they were on rather than dumping them at the top of the
    // document.
    let lastFocused = null;

    const openPalette = () => {
        lastFocused = document.activeElement;
        filtered = commands;
        selected = 0;
        input.value = '';
        render();
        overlay.classList.add('open');
        input.focus();
    };

    const closePalette = () => {
        if (!overlay.classList.contains('open')) return;
        overlay.classList.remove('open');
        // Restoring is unconditional: if the command navigates, the document
        // unloads and this is a no-op; if it opens a new tab or flips the
        // theme, the visitor is back on the control they came from.
        if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
        lastFocused = null;
    };

    // aria-modal tells assistive tech the rest of the page is inert, but it
    // does not stop Tab from walking out of the dialog into the page behind
    // it. Cycle focus between the first and last focusable elements instead.
    const trapFocus = (e) => {
        const focusable = [input, ...$$('.cmdk-item', overlay)];
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    };

    input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        filtered = q
            ? commands.filter((c) => (c.label + ' ' + c.keywords).toLowerCase().includes(q))
            : commands;
        selected = 0;
        render();
    });

    overlay.addEventListener('click', (e) => { if (e.target === overlay) closePalette(); });

    document.addEventListener('keydown', (e) => {
        const isOpen = overlay.classList.contains('open');
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            isOpen ? closePalette() : openPalette();
            return;
        }
        if (!isOpen) return;
        if (e.key === 'Escape') closePalette();
        if (e.key === 'ArrowDown') { e.preventDefault(); selected = Math.min(selected + 1, filtered.length - 1); render(); }
        if (e.key === 'ArrowUp') { e.preventDefault(); selected = Math.max(selected - 1, 0); render(); }
        if (e.key === 'Tab') trapFocus(e);
        if (e.key === 'Enter' && filtered[selected]) { closePalette(); filtered[selected].run(); }
    });

    $('#cmdk-btn')?.addEventListener('click', openPalette);
})();
