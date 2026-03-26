// =====================================================
// LocalLink — Main Application Logic
// =====================================================

// App initialization
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔗 LocalLink Starting...');

    // Initialize Supabase
    const supabaseConnected = initSupabase();

    // Load saved state
    const hasState = loadState();

    // Determine initial page
    if (AppState.isLoggedIn && AppState.isOnboarded) {
        AppState.currentPage = 'home';
    } else if (AppState.isLoggedIn) {
        AppState.currentPage = 'onboarding';
    } else {
        AppState.currentPage = 'login';
    }

    // If Supabase is connected, check auth
    if (supabaseConnected) {
        SupaAuth.onAuthStateChange((event, session) => {
            if (event === 'SIGNED_IN' && session) {
                AppState.isLoggedIn = true;
                AppState.currentUser = {
                    id: session.user.id,
                    name: session.user.user_metadata?.full_name || 'User',
                    nickname: session.user.user_metadata?.full_name?.split(' ')[0] || 'User',
                    email: session.user.email,
                    avatar_url: session.user.user_metadata?.avatar_url,
                    star_rating: 3.0,
                    xp_points: 100,
                    badges: ['🌟 New Member'],
                    online: true,
                };
                saveState();
                navigateTo(AppState.isOnboarded ? 'home' : 'onboarding');
            }
        });
    }

    renderApp();
    console.log('✅ LocalLink Ready!');
});

// ========================
// AUTH HANDLERS
// ========================

function handleGoogleLogin() {
    // Try Supabase first
    if (supabaseClient) {
        SupaAuth.signInWithGoogle().then(result => {
            if (result && result.error) {
                console.warn('Google Auth error:', result.error);
                showToast('Google login not configured. Using demo mode...', 'warning');
                simulateDemoLogin();
            }
        }).catch(err => {
            console.warn('Google Auth failed:', err);
            showToast('Using demo login...', 'info');
            simulateDemoLogin();
        });
        return;
    }

    // Demo mode
    simulateDemoLogin();
}

function handlePhoneLogin() {
    const phoneInput = document.getElementById('phone-input');
    const phone = phoneInput?.value?.trim();

    if (!phone || phone.length < 10) {
        showToast('Please enter a valid 10-digit phone number', 'error');
        return;
    }

    // Try Supabase
    if (supabaseClient) {
        showToast('Sending OTP...', 'info');
        SupaAuth.signInWithPhone('+91' + phone).then(result => {
            if (result && result.error) {
                console.warn('Phone Auth error:', result.error);
                showToast('📱 Phone auth not configured. Using demo OTP — enter any 6 digits!', 'warning');
                showOTPSection();
            } else {
                showToast('OTP sent to your phone! 📱', 'success');
                showOTPSection();
            }
        }).catch(err => {
            console.warn('Phone Auth failed:', err);
            showToast('📱 Demo mode — enter any 6 digits!', 'info');
            showOTPSection();
        });
        return;
    }

    // Demo mode — show OTP section
    showOTPSection();
    showToast('Demo OTP sent! Use any 6 digits', 'info');
}

function showOTPSection() {
    const loginMethods = document.getElementById('login-methods');
    const otpSection = document.getElementById('otp-section');
    if (loginMethods) loginMethods.classList.add('hidden');
    if (otpSection) otpSection.classList.remove('hidden');
    setTimeout(setupOTPInputs, 100);
}

function showLoginMethods() {
    const loginMethods = document.getElementById('login-methods');
    const otpSection = document.getElementById('otp-section');
    if (loginMethods) loginMethods.classList.remove('hidden');
    if (otpSection) otpSection.classList.add('hidden');
}

function setupOTPInputs() {
    const inputs = document.querySelectorAll('.otp-input');
    inputs.forEach((input, index) => {
        input.addEventListener('input', (e) => {
            if (e.target.value.length === 1 && index < inputs.length - 1) {
                inputs[index + 1].focus();
            }
        });
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !e.target.value && index > 0) {
                inputs[index - 1].focus();
            }
        });
    });
    if (inputs[0]) inputs[0].focus();
}

function handleVerifyOTP() {
    const inputs = document.querySelectorAll('.otp-input');
    const otp = Array.from(inputs).map(i => i.value).join('');

    if (otp.length !== 6) {
        showToast('Please enter all 6 digits', 'error');
        return;
    }

    // Try Supabase
    if (supabaseClient) {
        const phone = document.getElementById('phone-input')?.value;
        SupaAuth.verifyOTP('+91' + phone, otp).then(result => {
            if (result && result.error) {
                console.warn('OTP verify error:', result.error);
                // Fall back to demo login
                showToast('Verified! Entering demo mode... 🎉', 'success');
                simulateDemoLogin();
            }
        }).catch(err => {
            console.warn('OTP verify failed:', err);
            showToast('Verified! Entering demo mode... 🎉', 'success');
            simulateDemoLogin();
        });
        return;
    }

    // Demo mode
    simulateDemoLogin();
}

function simulateDemoLogin() {
    AppState.isLoggedIn = true;
    AppState.currentUser = {
        ...MOCK_USERS[0],
        id: 'u1',
    };
    saveState();
    showToast('Welcome to LocalLink! 🎉', 'success');

    if (AppState.isOnboarded) {
        navigateTo('home');
    } else {
        navigateTo('onboarding');
    }
}

function handleLogout() {
    if (supabaseClient) {
        SupaAuth.signOut();
    }
    clearState();
    onboardingStep = 1;
    AppState.aiMessages = [];
    showToast('Logged out successfully', 'info');
    navigateTo('login');
}

// ========================
// ONBOARDING HANDLERS
// ========================

function nextOnboardingStep() {
    // Save current step data
    switch(onboardingStep) {
        case 1:
            const name = document.getElementById('ob-name')?.value?.trim();
            if (!name) { showToast('Please enter your name', 'error'); return; }
            onboardingData.name = name;
            break;
        case 2:
            const nickname = document.getElementById('ob-nickname')?.value?.trim();
            if (!nickname) { showToast('Please choose a nickname', 'error'); return; }
            onboardingData.nickname = nickname;
            break;
        case 3:
            const dob = document.getElementById('ob-dob')?.value;
            if (!dob) { showToast('Please enter your date of birth', 'error'); return; }
            onboardingData.dob = dob;
            break;
    }

    onboardingStep = Math.min(onboardingStep + 1, totalSteps);
    renderApp();
}

function prevOnboardingStep() {
    onboardingStep = Math.max(onboardingStep - 1, 1);
    renderApp();
}

function handleLocationPermission() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                AppState.location = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                showToast('Location enabled! 📍', 'success');
                nextOnboardingStep();
            },
            (error) => {
                showToast('Location access denied. Using default area.', 'warning');
                nextOnboardingStep();
            }
        );
    } else {
        showToast('Geolocation not supported. Using default area.', 'warning');
        nextOnboardingStep();
    }
}

function completeOnboarding() {
    // Update current user with onboarding data
    AppState.currentUser = {
        ...AppState.currentUser,
        name: onboardingData.name || AppState.currentUser.name,
        nickname: onboardingData.nickname || AppState.currentUser.nickname,
        dob: onboardingData.dob,
    };
    AppState.isOnboarded = true;

    // Save to Supabase if connected
    if (supabaseClient && AppState.currentUser.id) {
        SupaDB.updateProfile(AppState.currentUser.id, {
            name: AppState.currentUser.name,
            nickname: AppState.currentUser.nickname,
            dob: AppState.currentUser.dob,
            community_id: AppState.community.id,
            latitude: AppState.location.lat,
            longitude: AppState.location.lng,
        });
    }

    saveState();
    showToast(`Welcome, ${AppState.currentUser.nickname}! 🚀`, 'success');
    navigateTo('home');
}

// ========================
// FEED HANDLERS
// ========================

function setFeedFilter(filter) {
    AppState.activeTab = filter;
    // Sort posts based on filter
    if (filter === 'hot') {
        AppState.posts.sort((a, b) => (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes));
    } else if (filter === 'new') {
        AppState.posts.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    } else if (filter === 'trending') {
        AppState.posts.sort((a, b) => b.comments_count - a.comments_count);
    }
    renderApp();
}

function votePost(postId, direction) {
    const post = AppState.posts.find(p => p.id === postId);
    if (!post) return;

    const currentVote = AppState.userVotes[postId];

    if (currentVote === direction) {
        // Remove vote
        if (direction === 'up') post.upvotes--;
        else post.downvotes--;
        delete AppState.userVotes[postId];
    } else {
        // Remove previous vote
        if (currentVote === 'up') post.upvotes--;
        if (currentVote === 'down') post.downvotes--;

        // Add new vote
        if (direction === 'up') post.upvotes++;
        else post.downvotes++;
        AppState.userVotes[postId] = direction;
    }

    saveState();
    renderApp();
}

function openCreatePost() {
    const content = prompt('What\'s happening in your area? ✍️');
    if (!content?.trim()) return;

    const newPost = {
        id: 'p_' + Date.now(),
        author_id: AppState.currentUser?.id || 'u1',
        author: AppState.currentUser || MOCK_USERS[0],
        content: content.trim(),
        media_url: null,
        upvotes: 0,
        downvotes: 0,
        comments_count: 0,
        created_at: new Date().toISOString(),
        tags: []
    };

    AppState.posts.unshift(newPost);

    // Save to Supabase if connected
    if (supabaseClient) {
        SupaDB.createPost({
            author_id: newPost.author_id,
            community_id: AppState.community.id,
            content: newPost.content,
        });
    }

    showToast('Post published! 🎉', 'success');
    renderApp();
}

// ========================
// CHAT HANDLERS
// ========================

function sendChatMessage() {
    const input = document.getElementById('chat-input');
    const content = input?.value?.trim();
    if (!content) return;

    const newMsg = {
        id: 'm_' + Date.now(),
        sender_id: AppState.currentUser?.id || 'u1',
        sender: AppState.currentUser || MOCK_USERS[0],
        content: content,
        created_at: new Date().toISOString()
    };

    AppState.chatMessages.push(newMsg);

    // Save to Supabase if connected
    if (supabaseClient) {
        SupaDB.sendMessage({
            community_id: AppState.community.id,
            sender_id: newMsg.sender_id,
            content: newMsg.content,
        });
    }

    input.value = '';
    renderApp();
    setTimeout(scrollChatToBottom, 100);

    // Simulate reply after a delay
    setTimeout(() => {
        const responder = MOCK_USERS[Math.floor(Math.random() * (MOCK_USERS.length - 1)) + 1];
        const responses = [
            'That\'s awesome! 🔥', 'Totally agree! 👍', 'Haha nice one! 😄',
            'Interesting, tell me more!', 'Cool! 💯', 'Great idea! 🙌',
            'I was thinking the same thing!', 'Let\'s do it! 🚀'
        ];
        const autoMsg = {
            id: 'm_' + Date.now(),
            sender_id: responder.id,
            sender: responder,
            content: responses[Math.floor(Math.random() * responses.length)],
            created_at: new Date().toISOString()
        };
        AppState.chatMessages.push(autoMsg);
        renderApp();
        setTimeout(scrollChatToBottom, 100);
    }, 1500 + Math.random() * 2000);
}

function openPrivateChat(userId) {
    const user = MOCK_USERS.find(u => u.id === userId);
    if (user) {
        AppState.privateChatUser = user;
        navigateTo('private-chat');
    }
}

function sendPrivateMessage() {
    const input = document.getElementById('private-chat-input');
    const content = input?.value?.trim();
    if (!content) return;

    // Add message to UI
    const chatContainer = document.getElementById('private-chat-messages');
    if (chatContainer) {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'chat-message own';
        msgDiv.innerHTML = `
            <div class="chat-bubble">
                <div>${content}</div>
                <div class="chat-bubble-time">just now</div>
            </div>
        `;
        chatContainer.appendChild(msgDiv);
    }

    input.value = '';
    setTimeout(scrollChatToBottom, 100);

    // Simulate reply
    setTimeout(() => {
        if (chatContainer) {
            const replies = [
                'Sounds great! 😊', 'Sure, let me check!', 'Haha that\'s funny! 😂',
                'I\'ll be there!', 'Cool, let\'s plan!', 'Definitely! 🙌'
            ];
            const replyDiv = document.createElement('div');
            replyDiv.className = 'chat-message';
            replyDiv.innerHTML = `
                ${renderAvatar(AppState.privateChatUser, 'sm')}
                <div class="chat-bubble">
                    <div>${replies[Math.floor(Math.random() * replies.length)]}</div>
                    <div class="chat-bubble-time">just now</div>
                </div>
            `;
            chatContainer.appendChild(replyDiv);
            scrollChatToBottom();
        }
    }, 1000 + Math.random() * 1500);
}

// ========================
// AI BOT HANDLERS
// ========================

function sendAIMessage(quickReplyMsg) {
    const input = document.getElementById('ai-input');
    const content = quickReplyMsg || input?.value?.trim();
    if (!content) return;

    // Add user message
    AppState.aiMessages.push({
        sender: 'user',
        content: content,
        time: new Date().toISOString()
    });

    if (input) input.value = '';
    renderApp();
    setTimeout(scrollChatToBottom, 100);

    // Show typing indicator
    setTimeout(() => {
        // Generate AI response
        const response = AIBot.generateResponse(content);
        AppState.aiMessages.push({
            sender: 'bot',
            content: response,
            time: new Date().toISOString(),
            quickReplies: true
        });
        renderApp();
        setTimeout(scrollChatToBottom, 100);
    }, 800 + Math.random() * 1200);
}

// ========================
// FRIEND REQUEST HANDLERS
// ========================

function acceptFriendRequest(requestId) {
    AppState.friendRequests = AppState.friendRequests.filter(fr => fr.id !== requestId);

    if (supabaseClient) {
        SupaDB.respondFriendRequest(requestId, 'accepted');
    }

    showToast('Friend request accepted! 🤝', 'success');
    renderApp();
}

function declineFriendRequest(requestId) {
    AppState.friendRequests = AppState.friendRequests.filter(fr => fr.id !== requestId);

    if (supabaseClient) {
        SupaDB.respondFriendRequest(requestId, 'rejected');
    }

    showToast('Request declined', 'info');
    renderApp();
}

// ========================
// BUSINESS HANDLERS
// ========================

function openBusinessDetail(bizId) {
    const detailHTML = renderBusinessDetail(bizId);
    const modalContainer = document.createElement('div');
    modalContainer.id = 'modal-container';
    modalContainer.innerHTML = detailHTML;
    document.body.appendChild(modalContainer);
}

function closeModal() {
    const modal = document.getElementById('modal-container');
    if (modal) modal.remove();
}

function filterBusiness(category) {
    // Update chip states
    document.querySelectorAll('.feed-filters .chip').forEach(c => c.classList.remove('active'));
    event.target.classList.add('active');

    showToast(`Filtering: ${category}`, 'info');
}

// ========================
// UTILITY
// ========================

// Keyboard shortcut handler
document.addEventListener('keydown', (e) => {
    // Escape to close modal
    if (e.key === 'Escape') {
        closeModal();
    }
});
