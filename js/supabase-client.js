// =====================================================
// LocalLink — Supabase Client Configuration
// =====================================================

// IMPORTANT: Replace these with your actual Supabase project credentials
const SUPABASE_URL = 'https://ahkywidkvxykygsvnlix.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFoa3l3aWRrdnh5a3lnc3ZubGl4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ1MjU1MjQsImV4cCI6MjA5MDEwMTUyNH0.D8n1gp-mbevj4bVmTh-wPLKXzAoUD1brSXFMu8As6Ws';

let supabaseClient = null;

// Initialize Supabase client
function initSupabase() {
    if (typeof supabase !== 'undefined' && SUPABASE_URL !== 'https://YOUR_PROJECT_ID.supabase.co') {
        supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        console.log('✅ Supabase connected');
        return true;
    }
    console.log('⚠️ Running in demo mode (no Supabase connection)');
    return false;
}

// Auth functions
const SupaAuth = {
    async signInWithGoogle() {
        if (!supabaseClient) return { data: null, error: 'Demo mode' };
        return await supabaseClient.auth.signInWithOAuth({
            provider: 'google',
            options: { redirectTo: window.location.origin }
        });
    },

    async signInWithPhone(phone) {
        if (!supabaseClient) return { data: null, error: 'Demo mode' };
        return await supabaseClient.auth.signInWithOtp({ phone });
    },

    async verifyOTP(phone, token) {
        if (!supabaseClient) return { data: null, error: 'Demo mode' };
        return await supabaseClient.auth.verifyOtp({
            phone,
            token,
            type: 'sms'
        });
    },

    async signOut() {
        if (!supabaseClient) return;
        return await supabaseClient.auth.signOut();
    },

    async getUser() {
        if (!supabaseClient) return null;
        const { data } = await supabaseClient.auth.getUser();
        return data?.user || null;
    },

    onAuthStateChange(callback) {
        if (!supabaseClient) return;
        supabaseClient.auth.onAuthStateChange(callback);
    }
};

// Database functions
const SupaDB = {
    // Profiles
    async getProfile(userId) {
        if (!supabaseClient) return null;
        const { data } = await supabaseClient
            .from('profiles')
            .select('*')
            .eq('id', userId)
            .single();
        return data;
    },

    async updateProfile(userId, updates) {
        if (!supabaseClient) return null;
        const { data } = await supabaseClient
            .from('profiles')
            .upsert({ id: userId, ...updates, updated_at: new Date().toISOString() });
        return data;
    },

    async getNearbyUsers(lat, lng, radiusKm = 2) {
        if (!supabaseClient) return [];
        // Using PostGIS function for radius search
        const { data } = await supabaseClient.rpc('get_nearby_users', {
            user_lat: lat,
            user_lng: lng,
            radius_km: radiusKm
        });
        return data || [];
    },

    // Posts
    async getPosts(communityId, filter = 'hot', limit = 20) {
        if (!supabaseClient) return [];
        let query = supabaseClient
            .from('posts')
            .select('*, profiles(name, nickname, avatar_url)')
            .eq('community_id', communityId)
            .limit(limit);

        if (filter === 'hot') query = query.order('upvotes', { ascending: false });
        else if (filter === 'new') query = query.order('created_at', { ascending: false });

        const { data } = await query;
        return data || [];
    },

    async createPost(post) {
        if (!supabaseClient) return null;
        const { data } = await supabaseClient.from('posts').insert(post).select().single();
        return data;
    },

    async votePost(postId, userId, voteType) {
        if (!supabaseClient) return null;
        const { data } = await supabaseClient.from('votes').upsert({
            post_id: postId,
            user_id: userId,
            vote_type: voteType
        });
        return data;
    },

    // Messages
    async getMessages(communityId, limit = 50) {
        if (!supabaseClient) return [];
        const { data } = await supabaseClient
            .from('messages')
            .select('*, profiles(name, nickname, avatar_url)')
            .eq('community_id', communityId)
            .order('created_at', { ascending: true })
            .limit(limit);
        return data || [];
    },

    async sendMessage(message) {
        if (!supabaseClient) return null;
        const { data } = await supabaseClient.from('messages').insert(message).select().single();
        return data;
    },

    // Private Messages
    async getPrivateMessages(userId1, userId2) {
        if (!supabaseClient) return [];
        const { data } = await supabaseClient
            .from('private_messages')
            .select('*, sender:profiles!sender_id(name, nickname, avatar_url)')
            .or(`and(sender_id.eq.${userId1},receiver_id.eq.${userId2}),and(sender_id.eq.${userId2},receiver_id.eq.${userId1})`)
            .order('created_at', { ascending: true });
        return data || [];
    },

    async sendPrivateMessage(message) {
        if (!supabaseClient) return null;
        const { data } = await supabaseClient.from('private_messages').insert(message).select().single();
        return data;
    },

    // Friend Requests
    async sendFriendRequest(senderId, receiverId) {
        if (!supabaseClient) return null;
        const { data } = await supabaseClient.from('friend_requests').insert({
            sender_id: senderId,
            receiver_id: receiverId,
            status: 'pending'
        });
        return data;
    },

    async respondFriendRequest(requestId, status) {
        if (!supabaseClient) return null;
        const { data } = await supabaseClient
            .from('friend_requests')
            .update({ status })
            .eq('id', requestId);
        return data;
    },

    async getFriendRequests(userId) {
        if (!supabaseClient) return [];
        const { data } = await supabaseClient
            .from('friend_requests')
            .select('*, sender:profiles!sender_id(*)')
            .eq('receiver_id', userId)
            .eq('status', 'pending');
        return data || [];
    },

    async getFriends(userId) {
        if (!supabaseClient) return [];
        const { data } = await supabaseClient
            .from('friend_requests')
            .select('*, sender:profiles!sender_id(*), receiver:profiles!receiver_id(*)')
            .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
            .eq('status', 'accepted');
        return data || [];
    },

    // Businesses
    async getBusinesses(communityId) {
        if (!supabaseClient) return [];
        const { data } = await supabaseClient
            .from('businesses')
            .select('*')
            .eq('community_id', communityId)
            .order('rating', { ascending: false });
        return data || [];
    },

    async getBusinessReviews(businessId) {
        if (!supabaseClient) return [];
        const { data } = await supabaseClient
            .from('reviews')
            .select('*, profiles(name, nickname, avatar_url)')
            .eq('business_id', businessId)
            .order('created_at', { ascending: false });
        return data || [];
    },

    async createReview(review) {
        if (!supabaseClient) return null;
        const { data } = await supabaseClient.from('reviews').insert(review).select().single();
        return data;
    },

    // Achievements
    async getUserAchievements(userId) {
        if (!supabaseClient) return [];
        const { data } = await supabaseClient
            .from('achievements')
            .select('*')
            .eq('user_id', userId);
        return data || [];
    },

    // Leaderboard
    async getLeaderboard(communityId, limit = 10) {
        if (!supabaseClient) return [];
        const { data } = await supabaseClient
            .from('profiles')
            .select('id, name, nickname, avatar_url, star_rating, xp_points')
            .eq('community_id', communityId)
            .order('xp_points', { ascending: false })
            .limit(limit);
        return data || [];
    }
};

// Real-time subscriptions
const SupaRealtime = {
    subscribeToCommunityChat(communityId, callback) {
        if (!supabaseClient) return null;
        return supabaseClient
            .channel(`community-chat-${communityId}`)
            .on('postgres_changes',
                { event: 'INSERT', schema: 'public', table: 'messages', filter: `community_id=eq.${communityId}` },
                (payload) => callback(payload.new)
            )
            .subscribe();
    },

    subscribeToPrivateMessages(userId, callback) {
        if (!supabaseClient) return null;
        return supabaseClient
            .channel(`private-messages-${userId}`)
            .on('postgres_changes',
                { event: 'INSERT', schema: 'public', table: 'private_messages', filter: `receiver_id=eq.${userId}` },
                (payload) => callback(payload.new)
            )
            .subscribe();
    },

    subscribeToPosts(communityId, callback) {
        if (!supabaseClient) return null;
        return supabaseClient
            .channel(`community-posts-${communityId}`)
            .on('postgres_changes',
                { event: '*', schema: 'public', table: 'posts', filter: `community_id=eq.${communityId}` },
                (payload) => callback(payload)
            )
            .subscribe();
    },

    unsubscribe(channel) {
        if (channel && supabaseClient) {
            supabaseClient.removeChannel(channel);
        }
    }
};
