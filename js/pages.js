// =====================================================
// LocalLink — Page Renderers
// =====================================================

// ========================
// LOGIN PAGE
// ========================
function renderLoginPage() {
    return `
        <div class="login-page">
            ${renderParticles()}
            ${renderNetworkBg()}
            <div class="login-container anim-fade-in">
                <div class="login-logo">
                    <h1>LocalLink</h1>
                    <p class="tagline">Connect with your neighbourhood in real-time</p>
                </div>
                <div class="glass-card login-card">
                    <div class="login-methods" id="login-methods">
                        <button class="btn btn-google" onclick="handleGoogleLogin()" id="btn-google">
                            ${Icons.google}
                            Continue with Google
                        </button>

                        <div class="divider-text">or</div>

                        <div>
                            <div class="input-group">
                                <label class="input-label">Phone Number</label>
                                <div class="flex gap-2">
                                    <input type="text" class="input-field" value="+91" style="width:70px; text-align:center" readonly>
                                    <input type="tel" class="input-field" placeholder="Enter your phone number" id="phone-input" maxlength="10">
                                </div>
                            </div>
                            <button class="btn btn-primary w-full mt-4" onclick="handlePhoneLogin()" id="btn-phone-login">
                                ${Icons.phone} Send OTP
                            </button>
                        </div>
                    </div>

                    <div id="otp-section" class="hidden">
                        <p class="text-center text-muted mb-4">Enter the 6-digit OTP sent to your phone</p>
                        <div class="otp-group" id="otp-group">
                            <input type="text" class="otp-input" maxlength="1" data-index="0">
                            <input type="text" class="otp-input" maxlength="1" data-index="1">
                            <input type="text" class="otp-input" maxlength="1" data-index="2">
                            <input type="text" class="otp-input" maxlength="1" data-index="3">
                            <input type="text" class="otp-input" maxlength="1" data-index="4">
                            <input type="text" class="otp-input" maxlength="1" data-index="5">
                        </div>
                        <button class="btn btn-primary w-full" onclick="handleVerifyOTP()" id="btn-verify-otp">
                            Verify & Continue
                        </button>
                        <button class="btn btn-ghost w-full mt-2" onclick="showLoginMethods()">
                            ← Back to login
                        </button>
                    </div>

                    <p class="text-xs text-muted text-center mt-4">
                        By continuing, you agree to our Terms of Service and Privacy Policy
                    </p>
                </div>
            </div>
        </div>
    `;
}

// ========================
// ONBOARDING PAGE
// ========================
let onboardingStep = 1;
const totalSteps = 5;
const onboardingData = { name: '', nickname: '', dob: '', phone: '' };

function renderOnboardingPage() {
    return `
        <div class="onboarding-page">
            ${renderParticles()}
            <div class="onboarding-progress">
                <div class="flex justify-between items-center">
                    <span class="text-sm text-muted">Step ${onboardingStep} of ${totalSteps}</span>
                    <span class="text-sm" style="color:var(--cyan-400)">${Math.round((onboardingStep / totalSteps) * 100)}%</span>
                </div>
                <div class="progress-steps">
                    ${Array.from({length: totalSteps}, (_, i) => `
                        <div class="progress-step ${i + 1 < onboardingStep ? 'completed' : ''} ${i + 1 === onboardingStep ? 'current' : ''}"></div>
                    `).join('')}
                </div>
            </div>
            <div class="onboarding-content">
                <div class="glass-card onboarding-card" id="onboarding-card">
                    ${renderOnboardingStep()}
                </div>
            </div>
        </div>
    `;
}

function renderOnboardingStep() {
    switch(onboardingStep) {
        case 1:
            return `
                <h2 class="onboarding-step-title">What's your name? 👋</h2>
                <p class="onboarding-step-desc">Let your community know who you are</p>
                <div class="onboarding-form">
                    <div class="input-group">
                        <label class="input-label">Full Name</label>
                        <input type="text" class="input-field" placeholder="Enter your full name" id="ob-name" value="${onboardingData.name}">
                    </div>
                    <div class="onboarding-actions">
                        <button class="btn btn-primary flex-1" onclick="nextOnboardingStep()">Continue →</button>
                    </div>
                </div>
            `;
        case 2:
            return `
                <h2 class="onboarding-step-title">Choose a Nickname 😎</h2>
                <p class="onboarding-step-desc">This is how you'll appear in the community</p>
                <div class="onboarding-form">
                    <div class="input-group">
                        <label class="input-label">Nickname</label>
                        <input type="text" class="input-field" placeholder="e.g. CoolKid99, FoodieQueen" id="ob-nickname" value="${onboardingData.nickname}">
                    </div>
                    <div class="flex flex-wrap gap-2 mt-2">
                        ${['Explorer_' + Math.floor(Math.random()*999), 'Local_Star', 'AreaVibes', 'NeighbourPro'].map(s =>
                            `<span class="chip" onclick="document.getElementById('ob-nickname').value='${s}'">${s}</span>`
                        ).join('')}
                    </div>
                    <div class="onboarding-actions">
                        <button class="btn btn-secondary" onclick="prevOnboardingStep()">← Back</button>
                        <button class="btn btn-primary flex-1" onclick="nextOnboardingStep()">Continue →</button>
                    </div>
                </div>
            `;
        case 3:
            return `
                <h2 class="onboarding-step-title">When's your birthday? 🎂</h2>
                <p class="onboarding-step-desc">We'll celebrate with you! (Your age won't be public)</p>
                <div class="onboarding-form">
                    <div class="input-group">
                        <label class="input-label">Date of Birth</label>
                        <input type="date" class="input-field" id="ob-dob" value="${onboardingData.dob}" style="color-scheme:dark">
                    </div>
                    <div class="onboarding-actions">
                        <button class="btn btn-secondary" onclick="prevOnboardingStep()">← Back</button>
                        <button class="btn btn-primary flex-1" onclick="nextOnboardingStep()">Continue →</button>
                    </div>
                </div>
            `;
        case 4:
            return `
                <div class="location-permission-card">
                    <div class="location-icon-big">📍</div>
                    <h2 class="onboarding-step-title">Enable Location</h2>
                    <p class="onboarding-step-desc">We need your location to connect you with your local community within a 2km radius</p>
                    <div class="onboarding-form">
                        <button class="btn btn-primary w-full" onclick="handleLocationPermission()">
                            📍 Allow Location Access
                        </button>
                        <button class="btn btn-ghost w-full" onclick="nextOnboardingStep()">
                            Skip for now
                        </button>
                        <button class="btn btn-secondary" onclick="prevOnboardingStep()">← Back</button>
                    </div>
                </div>
            `;
        case 5:
            return `
                <div class="text-center">
                    <div style="font-size:4rem; margin-bottom:16px;" class="anim-bounce-in">🎉</div>
                    <h2 class="onboarding-step-title">You're all set!</h2>
                    <p class="onboarding-step-desc">Welcome to the ${AppState.community.name} community. Let's explore!</p>
                    <div class="glass-card-static p-4 mt-4 mb-4" style="text-align:left">
                        <div class="flex items-center gap-3 mb-3">
                            ${renderAvatar({name: onboardingData.name || 'User', online: true}, 'lg', true)}
                            <div>
                                <div style="font-weight:700; color:var(--white)">${onboardingData.name || 'User'}</div>
                                <div class="text-sm" style="color:var(--cyan-400)">@${onboardingData.nickname || 'user'}</div>
                            </div>
                        </div>
                        <div class="flex gap-2 flex-wrap">
                            ${renderBadge('🌟 New Member', 'cyan')}
                            ${renderBadge('📍 ' + AppState.community.name, 'purple')}
                        </div>
                    </div>
                    <button class="btn btn-primary btn-lg w-full" onclick="completeOnboarding()">
                        🚀 Enter LocalLink
                    </button>
                </div>
            `;
    }
}

// ========================
// HOME / COMMUNITY FEED
// ========================
function renderHomePage() {
    const posts = AppState.posts;
    const filter = AppState.activeTab;

    return `
        ${renderNavbar()}
        ${renderSidebar()}
        <div class="app-layout">
            <div class="main-content">
                <div class="feed-header">
                    <h2 style="font-size:1.375rem">📍 ${AppState.community.name}</h2>
                    <button class="btn btn-sm btn-secondary" onclick="navigateTo('map')">
                        ${Icons.map} Map
                    </button>
                </div>

                <div class="feed-filters">
                    ${['hot', 'new', 'trending', 'events'].map(f => `
                        <span class="chip ${filter === f ? 'active' : ''}" onclick="setFeedFilter('${f}')">
                            ${{hot:'🔥',new:'✨',trending:'📈',events:'🎉'}[f]} ${f.charAt(0).toUpperCase() + f.slice(1)}
                        </span>
                    `).join('')}
                </div>

                <div class="create-post glass-card" onclick="openCreatePost()" id="create-post-trigger">
                    ${AppState.currentUser ? renderAvatar(AppState.currentUser, 'md') : '<div class="avatar avatar-md" style="background:var(--gradient-primary)">U</div>'}
                    <div class="create-post-input">What's happening in your area?</div>
                    <div class="create-post-actions">
                        <button class="btn-icon-sm btn-ghost" title="Photo">${Icons.image}</button>
                        <button class="btn-icon-sm btn-ghost" title="Video">${Icons.video}</button>
                    </div>
                </div>

                <div class="stagger-children" id="posts-container">
                    ${posts.map(post => renderPostCard(post)).join('')}
                </div>
            </div>
        </div>
        ${renderBottomNav()}
    `;
}

function renderPostCard(post) {
    const userVote = AppState.userVotes[post.id] || null;
    const score = post.upvotes - post.downvotes;
    const mediaHTML = post.media_url ? `
        <div class="post-media">
            <div style="height:200px; background:var(--gradient-card); display:flex; align-items:center; justify-content:center; font-size:3rem">
                ${post.media_url === 'food' ? '🍛📸' : post.media_url === 'sunset' ? '🌅' : '📷'}
            </div>
        </div>
    ` : '';

    return `
        <article class="glass-card post-card anim-fade-in-up" id="post-${post.id}">
            <div class="post-header">
                ${renderAvatar(post.author, 'md', true)}
                <div class="post-user-info">
                    <div class="post-username">
                        ${post.author.nickname}
                        ${post.author.star_rating >= 4.5 ? '<span style="color:var(--amber-500);font-size:0.75rem">⭐</span>' : ''}
                    </div>
                    <div class="post-meta">
                        <span>📍 ${AppState.community.name}</span>
                        <span>•</span>
                        <span>${timeAgo(post.created_at)}</span>
                    </div>
                </div>
                <button class="btn-icon-sm btn-ghost">${Icons.more}</button>
            </div>

            <div class="post-content">${post.content}</div>
            ${mediaHTML}

            ${post.tags ? `<div class="flex gap-2 mb-3">${post.tags.map(t => `<span class="badge badge-cyan">#${t}</span>`).join('')}</div>` : ''}

            <div class="post-actions">
                <button class="post-action-btn ${userVote === 'up' ? 'voted-up' : ''}" onclick="votePost('${post.id}', 'up')">
                    ${Icons.arrowUp}
                    <span class="vote-count">${score}</span>
                    ${Icons.arrowDown.replace('onclick', '')}
                </button>
                <button class="post-action-btn" onclick="showToast('Comments coming soon!', 'info')">
                    ${Icons.comment}
                    <span>${post.comments_count}</span>
                </button>
                <button class="post-action-btn" onclick="showToast('Post shared!', 'success')">
                    ${Icons.share}
                    <span>Share</span>
                </button>
                <button class="post-action-btn" onclick="showToast('Post saved!', 'success')" style="margin-left:auto">
                    ${Icons.bookmark}
                </button>
            </div>
        </article>
    `;
}

// ========================
// CHAT PAGE
// ========================
function renderChatPage() {
    const messages = AppState.chatMessages;
    const currentUserId = AppState.currentUser?.id || 'u1';

    return `
        ${renderNavbar()}
        ${renderSidebar()}
        <div class="app-layout">
            <div class="main-content" style="padding:0; display:flex; flex-direction:column; height:calc(100vh - var(--nav-height) - var(--bottom-nav-height))">
                <div class="chat-header-bar">
                    <div class="flex items-center gap-3">
                        <h3 style="font-size:1.1rem">💬 Community Chat</h3>
                        ${renderBadge(`${AppState.community.online_count} online`, 'green')}
                    </div>
                    <div class="flex gap-2">
                        <button class="btn btn-sm btn-ghost" onclick="navigateTo('dms')">DMs</button>
                        <button class="btn-icon-sm btn-ghost">${Icons.users}</button>
                    </div>
                </div>

                <div class="chat-messages" id="chat-messages">
                    ${messages.map(msg => `
                        <div class="chat-message ${msg.sender_id === currentUserId ? 'own' : ''}" id="msg-${msg.id}">
                            ${msg.sender_id !== currentUserId ? renderAvatar(msg.sender, 'sm') : ''}
                            <div class="chat-bubble">
                                ${msg.sender_id !== currentUserId ? `<div class="chat-bubble-name">${msg.sender.nickname}</div>` : ''}
                                <div>${msg.content}</div>
                                <div class="chat-bubble-time">${timeAgo(msg.created_at)}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="chat-input-bar">
                    <button class="btn-icon-sm btn-ghost">${Icons.plus}</button>
                    <input type="text" placeholder="Type a message..." id="chat-input" onkeydown="if(event.key==='Enter')sendChatMessage()">
                    <button class="btn-icon-sm btn-ghost">${Icons.smile}</button>
                    <button class="btn-icon btn-primary" style="width:44px;height:44px" onclick="sendChatMessage()">
                        ${Icons.send}
                    </button>
                </div>
            </div>
        </div>
        ${renderBottomNav()}
    `;
}

// ========================
// DMs PAGE
// ========================
function renderDMsPage() {
    return `
        ${renderNavbar()}
        ${renderSidebar()}
        <div class="app-layout">
            <div class="main-content">
                <div class="flex justify-between items-center mb-4">
                    <h2 style="font-size:1.375rem">💌 Messages</h2>
                    <button class="btn btn-sm btn-secondary" onclick="navigateTo('chat')">Community Chat</button>
                </div>

                ${AppState.friendRequests.length > 0 ? `
                    <div class="glass-card mb-4" style="padding:0; overflow:hidden">
                        <div class="p-3" style="background:rgba(0,184,217,0.05); border-bottom:1px solid var(--glass-border)">
                            <h4 style="font-size:0.875rem; color:var(--cyan-400)">Friend Requests (${AppState.friendRequests.length})</h4>
                        </div>
                        ${AppState.friendRequests.map(fr => `
                            <div class="friend-request-card">
                                ${renderAvatar(fr.sender, 'md', true)}
                                <div style="flex:1">
                                    <div style="font-weight:600; color:var(--white)">${fr.sender.name}</div>
                                    <div class="text-xs text-muted">${timeAgo(fr.created_at)}</div>
                                </div>
                                <div class="friend-request-actions">
                                    <button class="btn btn-sm btn-primary" onclick="acceptFriendRequest('${fr.id}')">Accept</button>
                                    <button class="btn btn-sm btn-ghost" onclick="declineFriendRequest('${fr.id}')">Decline</button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                ` : ''}

                <div class="glass-card" style="padding:0; overflow:hidden">
                    <div class="dm-list">
                        ${AppState.dmList.map(dm => `
                            <div class="dm-item" onclick="openPrivateChat('${dm.user.id}')">
                                ${renderAvatar(dm.user, 'md', true)}
                                <div class="dm-info">
                                    <div class="dm-name">${dm.user.name}</div>
                                    <div class="dm-preview">${dm.lastMessage}</div>
                                </div>
                                <div class="dm-meta">
                                    <div class="dm-time">${dm.time}</div>
                                    ${dm.unread > 0 ? `<div class="dm-unread">${dm.unread}</div>` : ''}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
        ${renderBottomNav()}
    `;
}

// ========================
// PRIVATE CHAT PAGE
// ========================
function renderPrivateChatPage() {
    const chatUser = AppState.privateChatUser;
    if (!chatUser) return renderDMsPage();

    const messages = [
        { sender_id: chatUser.id, content: 'Hey! How are you?', created_at: new Date(Date.now() - 3600000).toISOString() },
        { sender_id: AppState.currentUser?.id || 'u1', content: 'Doing great! What\'s up?', created_at: new Date(Date.now() - 3500000).toISOString() },
        { sender_id: chatUser.id, content: 'Want to grab chai at Chai Junction later? ☕', created_at: new Date(Date.now() - 3400000).toISOString() },
        { sender_id: AppState.currentUser?.id || 'u1', content: 'Sounds perfect! What time?', created_at: new Date(Date.now() - 3300000).toISOString() },
        { sender_id: chatUser.id, content: 'How about 5 PM? They have that buy-1-get-1 offer today!', created_at: new Date(Date.now() - 1800000).toISOString() },
    ];

    const currentUserId = AppState.currentUser?.id || 'u1';

    return `
        ${renderNavbar()}
        ${renderSidebar()}
        <div class="app-layout">
            <div class="main-content" style="padding:0; display:flex; flex-direction:column; height:calc(100vh - var(--nav-height) - var(--bottom-nav-height))">
                <div class="chat-header-bar">
                    <div class="flex items-center gap-3">
                        <button class="btn-icon-sm btn-ghost" onclick="navigateTo('dms')">${Icons.back}</button>
                        ${renderAvatar(chatUser, 'sm', true)}
                        <div>
                            <div style="font-weight:600; font-size:0.938rem">${chatUser.name}</div>
                            <div class="text-xs" style="color:${chatUser.online ? 'var(--green-500)' : 'var(--gray-500)'}">${chatUser.online ? 'Online' : 'Offline'}</div>
                        </div>
                    </div>
                    <button class="btn-icon-sm btn-ghost">${Icons.more}</button>
                </div>

                <div class="chat-messages" id="private-chat-messages">
                    ${messages.map(msg => `
                        <div class="chat-message ${msg.sender_id === currentUserId ? 'own' : ''}">
                            ${msg.sender_id !== currentUserId ? renderAvatar(chatUser, 'sm') : ''}
                            <div class="chat-bubble">
                                <div>${msg.content}</div>
                                <div class="chat-bubble-time">${timeAgo(msg.created_at)}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="chat-input-bar">
                    <button class="btn-icon-sm btn-ghost">${Icons.image}</button>
                    <input type="text" placeholder="Message ${chatUser.nickname}..." id="private-chat-input" onkeydown="if(event.key==='Enter')sendPrivateMessage()">
                    <button class="btn-icon btn-primary" style="width:44px;height:44px" onclick="sendPrivateMessage()">
                        ${Icons.send}
                    </button>
                </div>
            </div>
        </div>
        ${renderBottomNav()}
    `;
}

// ========================
// AI BOT PAGE
// ========================
function renderAIBotPage() {
    // Initialize welcome messages if empty
    if (AppState.aiMessages.length === 0) {
        AppState.aiMessages = AIBot.getWelcomeMessages();
    }

    const messages = AppState.aiMessages;
    const lastBotMsg = messages.filter(m => m.sender === 'bot').pop();
    const quickReplies = lastBotMsg ? AIBot.getQuickReplies(lastBotMsg.content) : [];

    return `
        ${renderNavbar()}
        ${renderSidebar()}
        <div class="app-layout">
            <div class="main-content" style="padding:0; display:flex; flex-direction:column; height:calc(100vh - var(--nav-height) - var(--bottom-nav-height))">
                <div class="ai-bot-header">
                    <div class="ai-bot-avatar">🤖</div>
                    <div class="ai-bot-info">
                        <h4>LinkBot</h4>
                        <span><span class="online-dot" style="display:inline-block; width:6px; height:6px; margin-right:4px;"></span> Always online</span>
                    </div>
                    <div style="margin-left:auto; display:flex; gap:8px">
                        ${renderBadge('AI Powered', 'purple')}
                    </div>
                </div>

                <div class="ai-messages" id="ai-messages">
                    ${messages.map(msg => `
                        <div class="ai-message ${msg.sender === 'user' ? 'user' : ''}">
                            ${msg.sender === 'bot' ? '<div class="ai-bot-avatar" style="width:32px;height:32px;font-size:0.875rem;flex-shrink:0">🤖</div>' : ''}
                            <div class="ai-bubble">
                                ${msg.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>')}
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div style="padding:8px 16px 0; display:flex; flex-wrap:wrap; gap:6px" id="ai-quick-replies">
                    ${quickReplies.map(qr => `
                        <button class="ai-quick-reply" onclick="sendAIMessage('${qr.replace(/'/g, "\\'")}')">${qr}</button>
                    `).join('')}
                </div>

                <div class="ai-input-bar">
                    <input type="text" placeholder="Ask me anything..." id="ai-input" onkeydown="if(event.key==='Enter')sendAIMessage()">
                    <button class="btn-icon btn-primary" style="width:44px;height:44px" onclick="sendAIMessage()">
                        ${Icons.send}
                    </button>
                </div>
            </div>
        </div>
        ${renderBottomNav()}
    `;
}

// ========================
// MAP PAGE
// ========================
function renderMapPage() {
    const users = [
        { ...MOCK_USERS[0], x: 50, y: 50, isYou: true },
        { ...MOCK_USERS[1], x: 35, y: 30 },
        { ...MOCK_USERS[2], x: 65, y: 25 },
        { ...MOCK_USERS[3], x: 25, y: 55 },
        { ...MOCK_USERS[4], x: 70, y: 60 },
        { ...MOCK_USERS[5], x: 40, y: 75 },
        { ...MOCK_USERS[6], x: 60, y: 45 },
        { ...MOCK_USERS[7], x: 55, y: 70 },
    ];

    // Generate connection lines between nearby users
    const connections = [];
    for (let i = 0; i < users.length; i++) {
        for (let j = i + 1; j < users.length; j++) {
            const dist = Math.hypot(users[i].x - users[j].x, users[i].y - users[j].y);
            if (dist < 25) {
                connections.push({ x1: users[i].x, y1: users[i].y, x2: users[j].x, y2: users[j].y });
            }
        }
    }

    return `
        ${renderNavbar()}
        ${renderSidebar()}
        <div class="app-layout">
            <div class="main-content" style="padding:0">
                <div class="map-page">
                    <div class="map-canvas">
                        <div class="map-grid"></div>
                        <div class="map-radius">
                            <div class="map-radius-inner"></div>
                        </div>

                        <svg style="position:absolute; inset:0; width:100%; height:100%; z-index:5; pointer-events:none">
                            ${connections.map((c, i) => `
                                <line x1="${c.x1}%" y1="${c.y1}%" x2="${c.x2}%" y2="${c.y2}%"
                                    stroke="rgba(0,184,217,0.15)" stroke-width="1" stroke-dasharray="4,4"
                                    class="network-line" style="animation-delay:${i * 0.3}s"/>
                            `).join('')}
                        </svg>

                        ${users.map(u => `
                            <div class="map-user-pin" style="left:${u.x}%; top:${u.y}%; transform:translate(-50%,-50%)" onclick="${u.isYou ? '' : `openPrivateChat('${u.id}')`}">
                                ${u.online ? '<div class="map-pin-pulse"></div>' : ''}
                                <div class="map-pin-avatar ${u.isYou ? 'you' : ''}">${getInitials(u.name)}</div>
                                <span class="map-pin-name">${u.isYou ? '📍 You' : u.nickname}</span>
                            </div>
                        `).join('')}
                    </div>

                    <div class="map-info-card glass-card-static">
                        <div class="flex items-center gap-2 mb-2">
                            <span style="font-size:1.25rem">📍</span>
                            <h4 style="font-size:0.938rem">${AppState.community.name}</h4>
                        </div>
                        <p class="text-sm text-muted">2 km radius • ${MOCK_USERS.filter(u => u.online).length} users online</p>
                        <div class="flex gap-2 mt-3">
                            ${renderBadge(`${MOCK_USERS.length} nearby`, 'cyan')}
                            ${renderBadge('Live', 'green')}
                        </div>
                    </div>

                    <div class="map-controls">
                        <button class="btn btn-sm btn-secondary" onclick="showToast('Zoom in', 'info')">➕</button>
                        <button class="btn btn-sm btn-secondary" onclick="showToast('Zoom out', 'info')">➖</button>
                        <button class="btn btn-sm btn-primary" onclick="showToast('Centering on your location', 'info')">📍 My Location</button>
                    </div>
                </div>
            </div>
        </div>
        ${renderBottomNav()}
    `;
}

// ========================
// BUSINESS PAGE
// ========================
function renderBusinessPage() {
    const businesses = AppState.businesses;
    const categories = ['All', '☕ Cafe', '🍛 Restaurant', '💪 Fitness', '📚 Books', '💇 Salon', '🔧 Services', '📸 Studio'];

    return `
        ${renderNavbar()}
        ${renderSidebar()}
        <div class="app-layout">
            <div class="main-content">
                <div class="feed-header">
                    <h2 style="font-size:1.375rem">🏪 Local Businesses</h2>
                </div>

                <div class="search-bar mb-4">
                    <span class="search-icon">${Icons.search}</span>
                    <input type="text" placeholder="Search local businesses..." id="business-search">
                </div>

                <div class="feed-filters">
                    ${categories.map((c, i) => `
                        <span class="chip ${i === 0 ? 'active' : ''}" onclick="filterBusiness('${c}')">${c}</span>
                    `).join('')}
                </div>

                <div class="business-grid stagger-children" id="business-grid">
                    ${businesses.map(biz => renderBusinessCard(biz)).join('')}
                </div>
            </div>
        </div>
        ${renderBottomNav()}
    `;
}

function renderBusinessCard(biz) {
    return `
        <div class="glass-card business-card anim-fade-in-up" onclick="openBusinessDetail('${biz.id}')">
            <div class="business-card-image">
                <span>${biz.icon}</span>
            </div>
            <div class="business-card-body">
                <div class="business-card-name">
                    ${biz.name}
                    ${biz.verified ? '<span style="color:var(--cyan-400); font-size:0.875rem" title="Verified">✓</span>' : ''}
                </div>
                <div class="business-card-category">${biz.category} • ${biz.distance}</div>
                <div class="business-card-rating">
                    ${renderStars(biz.rating)}
                    <span class="text-sm text-muted">${biz.rating} (${biz.review_count})</span>
                </div>
                ${biz.offer ? `<div class="business-card-offer">🏷️ ${biz.offer}</div>` : ''}
            </div>
        </div>
    `;
}

// ========================
// BUSINESS DETAIL MODAL
// ========================
function renderBusinessDetail(bizId) {
    const biz = AppState.businesses.find(b => b.id === bizId);
    if (!biz) return '';

    const reviews = MOCK_REVIEWS.filter(r => r.business_id === bizId);

    return `
        <div class="modal-overlay" onclick="if(event.target===this)closeModal()">
            <div class="modal" style="max-width:560px">
                <div class="modal-header">
                    <div class="flex items-center gap-3">
                        <span style="font-size:2rem">${biz.icon}</span>
                        <div>
                            <h3 style="font-size:1.125rem; display:flex; align-items:center; gap:6px">
                                ${biz.name}
                                ${biz.verified ? renderVerified() : ''}
                            </h3>
                            <span class="text-sm text-muted">${biz.category}</span>
                        </div>
                    </div>
                    <button class="btn-icon-sm btn-ghost" onclick="closeModal()">${Icons.x}</button>
                </div>
                <div class="modal-body">
                    <p class="mb-4">${biz.description}</p>

                    <div class="flex items-center gap-4 mb-4">
                        <div class="flex items-center gap-2">
                            ${renderStars(biz.rating)}
                            <span style="font-weight:700; color:var(--white)">${biz.rating}</span>
                        </div>
                        <span class="text-sm text-muted">${biz.review_count} reviews</span>
                    </div>

                    <div class="flex gap-2 mb-4">
                        <span class="text-sm">📍 ${biz.address}</span>
                        <span class="text-sm text-muted">• ${biz.distance}</span>
                    </div>

                    ${biz.offer ? `
                        <div class="business-card-offer mb-4">🏷️ ${biz.offer}</div>
                    ` : ''}

                    <div class="divider mb-4"></div>

                    <h4 style="font-size:1rem; margin-bottom:12px">Reviews</h4>
                    ${reviews.length > 0 ? reviews.map(r => `
                        <div class="review-card">
                            <div class="review-header">
                                ${renderAvatar(r.author, 'sm')}
                                <div>
                                    <div style="font-weight:600; font-size:0.875rem">${r.author.name}</div>
                                    <div class="flex items-center gap-2">
                                        ${renderStars(r.rating)}
                                        <span class="text-xs text-muted">${timeAgo(r.created_at)}</span>
                                    </div>
                                </div>
                            </div>
                            <p class="review-text mt-2">${r.content}</p>
                        </div>
                    `).join('') : '<p class="text-muted text-sm">No reviews yet. Be the first!</p>'}
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="showToast('Opening directions...', 'info')">📍 Directions</button>
                    <button class="btn btn-primary" onclick="showToast('Review form coming soon!', 'info')">⭐ Write Review</button>
                </div>
            </div>
        </div>
    `;
}

// ========================
// PROFILE PAGE
// ========================
function renderProfilePage() {
    const user = AppState.currentUser || MOCK_USERS[0];

    return `
        ${renderNavbar()}
        ${renderSidebar()}
        <div class="app-layout">
            <div class="main-content">
                <div class="profile-page">
                    <div class="glass-card profile-header-card anim-fade-in">
                        <div class="profile-avatar-wrap">
                            <div class="profile-avatar">${getInitials(user.name)}</div>
                        </div>
                        <h2 class="profile-name">${user.name}</h2>
                        <div class="profile-nickname">@${user.nickname}</div>
                        <p class="text-sm text-muted">${user.bio || 'Living my best local life! 🌟'}</p>

                        <div class="flex justify-center gap-2 mt-3">
                            ${renderStars(user.star_rating)}
                            <span class="text-sm" style="color:var(--amber-500)">${user.star_rating}</span>
                        </div>

                        <div class="profile-badges">
                            ${(user.badges || []).map(b => `<span class="profile-badge">${b}</span>`).join('')}
                        </div>

                        <div class="profile-stats">
                            <div class="profile-stat">
                                <div class="profile-stat-value">${user.xp_points || 0}</div>
                                <div class="profile-stat-label">XP Points</div>
                            </div>
                            <div class="profile-stat">
                                <div class="profile-stat-value">${AppState.dmList.length}</div>
                                <div class="profile-stat-label">Friends</div>
                            </div>
                            <div class="profile-stat">
                                <div class="profile-stat-value">${AppState.posts.filter(p => p.author_id === user.id).length}</div>
                                <div class="profile-stat-label">Posts</div>
                            </div>
                        </div>
                    </div>

                    <div class="glass-card p-4 mt-4">
                        <h3 style="font-size:1.1rem; margin-bottom:12px">🏆 Achievements</h3>
                        <div class="achievements-grid">
                            ${MOCK_ACHIEVEMENTS.map(a => `
                                <div class="achievement-card ${a.unlocked ? '' : 'locked'}" title="${a.desc}">
                                    <div class="achievement-icon">${a.icon}</div>
                                    <div class="achievement-name">${a.name}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="glass-card mt-4" style="padding:0; overflow:hidden">
                        <div class="p-4" style="border-bottom:1px solid var(--glass-border)">
                            <h3 style="font-size:1.1rem">⚙️ Settings</h3>
                        </div>
                        <div class="sidebar-item" onclick="showToast('Edit profile coming soon!', 'info')" style="padding: 14px 16px">
                            <span>✏️</span> Edit Profile
                        </div>
                        <div class="sidebar-item" onclick="showToast('Privacy settings coming soon!', 'info')" style="padding: 14px 16px">
                            <span>🔒</span> Privacy Settings
                        </div>
                        <div class="sidebar-item" onclick="showToast('Notification settings coming soon!', 'info')" style="padding: 14px 16px">
                            <span>🔔</span> Notifications
                        </div>
                        <div class="sidebar-item" style="padding: 14px 16px; color:var(--red-500)" onclick="handleLogout()">
                            <span>🚪</span> Logout
                        </div>
                    </div>
                </div>
            </div>
        </div>
        ${renderBottomNav()}
    `;
}

// ========================
// LEADERBOARD PAGE
// ========================
function renderLeaderboardPage() {
    return `
        ${renderNavbar()}
        ${renderSidebar()}
        <div class="app-layout">
            <div class="main-content">
                <div style="max-width:600px; margin:0 auto">
                    <div class="feed-header">
                        <h2 style="font-size:1.375rem">🏆 Leaderboard</h2>
                        ${renderBadge(AppState.community.name, 'cyan')}
                    </div>

                    <div class="glass-card" style="padding:0; overflow:hidden">
                        <!-- Top 3 podium -->
                        <div class="p-6" style="background: var(--gradient-card); text-align:center">
                            <div class="flex justify-center items-end gap-4">
                                <!-- 2nd Place -->
                                <div class="text-center anim-fade-in-up" style="animation-delay:0.2s">
                                    ${renderAvatar(AppState.leaderboard[1].user, 'lg')}
                                    <div class="text-sm mt-2" style="font-weight:600">${AppState.leaderboard[1].user.nickname}</div>
                                    <div class="text-xs" style="color:silver">🥈 ${AppState.leaderboard[1].xp} XP</div>
                                </div>
                                <!-- 1st Place -->
                                <div class="text-center anim-fade-in-up" style="animation-delay:0.1s">
                                    <div style="font-size:1.5rem; margin-bottom:4px">👑</div>
                                    ${renderAvatar(AppState.leaderboard[0].user, 'xl')}
                                    <div class="text-sm mt-2" style="font-weight:700; color:var(--white)">${AppState.leaderboard[0].user.nickname}</div>
                                    <div class="text-xs" style="color:gold">🥇 ${AppState.leaderboard[0].xp} XP</div>
                                </div>
                                <!-- 3rd Place -->
                                <div class="text-center anim-fade-in-up" style="animation-delay:0.3s">
                                    ${renderAvatar(AppState.leaderboard[2].user, 'lg')}
                                    <div class="text-sm mt-2" style="font-weight:600">${AppState.leaderboard[2].user.nickname}</div>
                                    <div class="text-xs" style="color:#CD7F32">🥉 ${AppState.leaderboard[2].xp} XP</div>
                                </div>
                            </div>
                        </div>

                        <!-- Rest of leaderboard -->
                        ${AppState.leaderboard.slice(3).map(item => `
                            <div class="leaderboard-item">
                                <div class="leaderboard-rank">${item.rank}</div>
                                ${renderAvatar(item.user, 'sm', true)}
                                <div>
                                    <div style="font-weight:600; font-size:0.875rem">${item.user.name}</div>
                                    <div class="text-xs text-muted">@${item.user.nickname}</div>
                                </div>
                                <div class="leaderboard-score">${item.xp} XP</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
        ${renderBottomNav()}
    `;
}
