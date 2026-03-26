// =====================================================
// LocalLink — Reusable UI Components
// =====================================================

// SVG Icons
const Icons = {
    home: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
    chat: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>',
    map: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>',
    store: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9z"></path><path d="M3 9l1.5-4.5A2 2 0 0 1 6.4 3h11.2a2 2 0 0 1 1.9 1.5L21 9"></path><line x1="12" y1="3" x2="12" y2="9"></line></svg>',
    user: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
    bot: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8" y2="16"></line><line x1="16" y1="16" x2="16" y2="16"></line></svg>',
    send: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>',
    heart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>',
    arrowUp: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>',
    arrowDown: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>',
    comment: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>',
    share: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>',
    bookmark: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>',
    bell: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>',
    search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>',
    plus: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>',
    image: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>',
    video: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>',
    smile: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>',
    settings: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>',
    logout: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>',
    back: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>',
    check: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    x: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
    more: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>',
    pin: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
    trophy: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>',
    users: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
    google: '<svg width="20" height="20" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>',
    phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',
    star: '★',
    starEmpty: '☆',
};

// Component: Avatar
function renderAvatar(user, size = 'md', showOnline = false) {
    const initials = getInitials(user.name);
    const bgColor = getAvatarColor(user.name);
    const onlineClass = showOnline && user.online ? 'avatar-online' : '';
    return `<div class="avatar avatar-${size} ${onlineClass}" style="background:${bgColor}">${initials}</div>`;
}

// Component: Star Rating
function renderStars(rating, interactive = false) {
    let html = '<div class="star-rating">';
    for (let i = 1; i <= 5; i++) {
        const filled = i <= Math.floor(rating);
        const cls = filled ? 'star filled' : 'star';
        html += `<span class="${cls}" ${interactive ? `onclick="handleStarClick(${i})"` : ''}>${Icons.star}</span>`;
    }
    html += `</div>`;
    return html;
}

// Component: Badge
function renderBadge(text, variant = 'cyan') {
    return `<span class="badge badge-${variant}">${text}</span>`;
}

// Component: Verified Badge
function renderVerified() {
    return `<span class="badge badge-verified" title="Verified">✓ Verified</span>`;
}

// Component: Particles Background
function renderParticles() {
    let particles = '';
    for (let i = 0; i < 10; i++) {
        particles += `<div class="particle"></div>`;
    }
    return `<div class="particles-bg">${particles}</div>`;
}

// Component: Network Background
function renderNetworkBg() {
    const dots = [];
    const lines = [];
    for (let i = 0; i < 15; i++) {
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        dots.push({ x, y });
    }
    // Connect nearby dots
    for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
            const dist = Math.hypot(dots[i].x - dots[j].x, dots[i].y - dots[j].y);
            if (dist < 35) {
                lines.push({ x1: dots[i].x + '%', y1: dots[i].y + '%', x2: dots[j].x + '%', y2: dots[j].y + '%' });
            }
        }
    }

    return `
        <div class="network-bg">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                ${lines.map((l, i) => `<line class="network-line" x1="${l.x1}" y1="${l.y1}" x2="${l.x2}" y2="${l.y2}" style="animation-delay:${i * 0.2}s"/>`).join('')}
                ${dots.map(d => `<circle class="network-dot" cx="${d.x}%" cy="${d.y}%" r="1.5"/>`).join('')}
            </svg>
        </div>
    `;
}

// Component: Navbar
function renderNavbar() {
    return `
        <nav class="navbar" id="navbar">
            <div class="nav-brand" onclick="navigateTo('home')">
                <div class="nav-brand-icon">L</div>
                <span class="nav-brand-text">LocalLink</span>
            </div>
            <div class="nav-search search-bar">
                <span class="search-icon">${Icons.search}</span>
                <input type="text" placeholder="Search community..." id="nav-search-input">
            </div>
            <div class="nav-actions">
                <button class="btn-icon-sm btn-ghost relative" onclick="showToast('Notifications coming soon!', 'info')" id="nav-notifications">
                    ${Icons.bell}
                    <span class="notif-dot"></span>
                </button>
                <button class="btn-icon-sm btn-ghost" onclick="navigateTo('profile')" id="nav-profile">
                    ${AppState.currentUser ? renderAvatar(AppState.currentUser, 'xs') : Icons.user}
                </button>
            </div>
        </nav>
    `;
}

// Component: Sidebar
function renderSidebar() {
    const community = AppState.community;
    const onlineUsers = AppState.nearbyUsers.filter(u => u.online);

    return `
        <aside class="sidebar" id="sidebar">
            <div class="sidebar-section">
                <div class="glass-card-static p-4 mb-4">
                    <h4 style="font-size:1rem; margin-bottom:4px;">📍 ${community.name}</h4>
                    <p class="text-sm text-muted">${community.description}</p>
                    <div class="flex gap-4 mt-3">
                        <div>
                            <div style="font-weight:700; color:var(--cyan-400)">${community.member_count}</div>
                            <div class="text-xs text-muted">Members</div>
                        </div>
                        <div>
                            <div style="font-weight:700; color:var(--green-500)">${community.online_count}</div>
                            <div class="text-xs text-muted">Online</div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="sidebar-section">
                <div class="sidebar-title">Navigation</div>
                <div class="sidebar-item ${AppState.currentPage === 'home' ? 'active' : ''}" onclick="navigateTo('home')">
                    <span class="sidebar-icon">🏠</span> Home Feed
                </div>
                <div class="sidebar-item ${AppState.currentPage === 'chat' ? 'active' : ''}" onclick="navigateTo('chat')">
                    <span class="sidebar-icon">💬</span> Community Chat
                </div>
                <div class="sidebar-item ${AppState.currentPage === 'map' ? 'active' : ''}" onclick="navigateTo('map')">
                    <span class="sidebar-icon">📍</span> Area Map
                </div>
                <div class="sidebar-item ${AppState.currentPage === 'business' ? 'active' : ''}" onclick="navigateTo('business')">
                    <span class="sidebar-icon">🏪</span> Local Business
                </div>
                <div class="sidebar-item ${AppState.currentPage === 'ai' ? 'active' : ''}" onclick="navigateTo('ai')">
                    <span class="sidebar-icon">🤖</span> AI Assistant
                </div>
                <div class="sidebar-item ${AppState.currentPage === 'leaderboard' ? 'active' : ''}" onclick="navigateTo('leaderboard')">
                    <span class="sidebar-icon">🏆</span> Leaderboard
                </div>
            </div>

            <div class="sidebar-section">
                <div class="sidebar-title">Online Now (${onlineUsers.length})</div>
                <div class="online-users-list">
                    ${onlineUsers.map(u => `
                        <div class="online-user-item" onclick="openPrivateChat('${u.id}')">
                            <span class="online-dot"></span>
                            ${renderAvatar(u, 'xs')}
                            <span class="truncate">${u.nickname}</span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="sidebar-section" style="margin-top:auto; padding-top:16px; border-top: 1px solid var(--glass-border);">
                <div class="sidebar-item" onclick="handleLogout()">
                    <span class="sidebar-icon">🚪</span> Logout
                </div>
            </div>
        </aside>
    `;
}

// Component: Bottom Navigation
function renderBottomNav() {
    const page = AppState.currentPage;
    return `
        <nav class="bottom-nav" id="bottom-nav">
            <div class="bottom-nav-item ${page === 'home' ? 'active' : ''}" onclick="navigateTo('home')" id="bnav-home">
                <span class="bottom-nav-icon">${Icons.home}</span>
                <span class="bottom-nav-label">Home</span>
            </div>
            <div class="bottom-nav-item ${page === 'chat' || page === 'dms' ? 'active' : ''}" onclick="navigateTo('chat')" id="bnav-chat">
                <span class="bottom-nav-icon">${Icons.chat}</span>
                <span class="bottom-nav-label">Chat</span>
            </div>
            <div class="bottom-nav-item" onclick="navigateTo('ai')" id="bnav-ai">
                <div class="bottom-nav-center">🤖</div>
            </div>
            <div class="bottom-nav-item ${page === 'business' ? 'active' : ''}" onclick="navigateTo('business')" id="bnav-business">
                <span class="bottom-nav-icon">${Icons.store}</span>
                <span class="bottom-nav-label">Local</span>
            </div>
            <div class="bottom-nav-item ${page === 'profile' ? 'active' : ''}" onclick="navigateTo('profile')" id="bnav-profile">
                <span class="bottom-nav-icon">${Icons.user}</span>
                <span class="bottom-nav-label">Profile</span>
            </div>
        </nav>
    `;
}
