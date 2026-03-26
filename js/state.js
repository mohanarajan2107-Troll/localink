// =====================================================
// LocalLink — Application State Management
// =====================================================

const AppState = {
    // Auth state
    isLoggedIn: false,
    isOnboarded: false,
    currentUser: null,

    // Location
    location: { lat: 13.0827, lng: 80.2707 },
    community: MOCK_COMMUNITY,

    // UI state
    currentPage: 'login',
    previousPage: null,
    activeTab: 'hot',
    sidebarOpen: false,

    // Data
    posts: [...MOCK_POSTS],
    messages: [...MOCK_MESSAGES],
    businesses: [...MOCK_BUSINESSES],
    nearbyUsers: MOCK_USERS.filter(u => u.id !== 'u1'),
    dmList: [...MOCK_DM_LIST],
    friendRequests: [...MOCK_FRIEND_REQUESTS],
    leaderboard: [...MOCK_LEADERBOARD],

    // Chat
    chatMessages: [...MOCK_MESSAGES],
    privateChatUser: null,
    privateChatMessages: [],

    // AI Bot
    aiMessages: [],

    // Notifications
    notifications: [],
    toasts: [],

    // Post votes tracking
    userVotes: {},
};

// State persistence with localStorage
function saveState() {
    const saveData = {
        isLoggedIn: AppState.isLoggedIn,
        isOnboarded: AppState.isOnboarded,
        currentUser: AppState.currentUser,
        userVotes: AppState.userVotes,
    };
    localStorage.setItem('locallink_state', JSON.stringify(saveData));
}

function loadState() {
    try {
        const saved = localStorage.getItem('locallink_state');
        if (saved) {
            const data = JSON.parse(saved);
            Object.assign(AppState, data);
            return true;
        }
    } catch (e) {
        console.warn('Failed to load state:', e);
    }
    return false;
}

function clearState() {
    localStorage.removeItem('locallink_state');
    AppState.isLoggedIn = false;
    AppState.isOnboarded = false;
    AppState.currentUser = null;
}

// Toast notification system
function showToast(message, type = 'info', duration = 4000) {
    const id = 'toast_' + Date.now();
    const toast = { id, message, type };
    AppState.toasts.push(toast);
    renderToasts();

    setTimeout(() => {
        AppState.toasts = AppState.toasts.filter(t => t.id !== id);
        renderToasts();
    }, duration);
}

function renderToasts() {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };

    container.innerHTML = AppState.toasts.map(t => `
        <div class="toast toast-${t.type}" id="${t.id}">
            <span class="toast-icon">${icons[t.type]}</span>
            <span class="toast-message">${t.message}</span>
            <span class="toast-close" onclick="dismissToast('${t.id}')">✕</span>
        </div>
    `).join('');
}

function dismissToast(id) {
    AppState.toasts = AppState.toasts.filter(t => t.id !== id);
    renderToasts();
}

// Time formatting helper
function timeAgo(dateString) {
    const now = new Date();
    const date = new Date(dateString);
    const seconds = Math.floor((now - date) / 1000);

    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
    return date.toLocaleDateString();
}

// Get user initials
function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
}

// Generate avatar colors deterministically
function getAvatarColor(name) {
    const colors = [
        'linear-gradient(135deg, #00B8D9, #8B5CF6)',
        'linear-gradient(135deg, #EC4899, #F97316)',
        'linear-gradient(135deg, #10B981, #3B82F6)',
        'linear-gradient(135deg, #F59E0B, #EF4444)',
        'linear-gradient(135deg, #8B5CF6, #EC4899)',
        'linear-gradient(135deg, #3B82F6, #00B8D9)',
        'linear-gradient(135deg, #F97316, #F59E0B)',
        'linear-gradient(135deg, #10B981, #00B8D9)',
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
}
