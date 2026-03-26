// =====================================================
// LocalLink — Router & Navigation
// =====================================================

function navigateTo(page) {
    AppState.previousPage = AppState.currentPage;
    AppState.currentPage = page;
    renderApp();

    // Scroll to top on page change
    window.scrollTo(0, 0);

    // Auto-scroll chat to bottom
    if (page === 'chat' || page === 'ai' || page === 'private-chat') {
        setTimeout(scrollChatToBottom, 100);
    }
}

function renderApp() {
    const app = document.getElementById('app');
    let html = '';

    switch (AppState.currentPage) {
        case 'login':
            html = renderLoginPage();
            break;
        case 'onboarding':
            html = renderOnboardingPage();
            break;
        case 'home':
            html = renderHomePage();
            break;
        case 'chat':
            html = renderChatPage();
            break;
        case 'dms':
            html = renderDMsPage();
            break;
        case 'private-chat':
            html = renderPrivateChatPage();
            break;
        case 'ai':
            html = renderAIBotPage();
            break;
        case 'map':
            html = renderMapPage();
            break;
        case 'business':
            html = renderBusinessPage();
            break;
        case 'profile':
            html = renderProfilePage();
            break;
        case 'leaderboard':
            html = renderLeaderboardPage();
            break;
        default:
            html = renderHomePage();
    }

    app.innerHTML = html;

    // Re-attach OTP handlers if on login page
    if (AppState.currentPage === 'login') {
        setTimeout(setupOTPInputs, 100);
    }
}

function scrollChatToBottom() {
    const containers = ['chat-messages', 'ai-messages', 'private-chat-messages'];
    containers.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.scrollTop = el.scrollHeight;
    });
}
