// =====================================================
// LocalLink — Mock Data for Demo Mode
// =====================================================

const MOCK_USERS = [
    { id: 'u1', name: 'Arjun Kumar', nickname: 'ArjunK', avatar_url: null, star_rating: 4.5, xp_points: 2450, badges: ['🔥 Trendsetter', '⭐ Top Contributor'], community_id: 'c1', latitude: 13.0827, longitude: 80.2707, online: true, bio: 'Tech enthusiast & foodie' },
    { id: 'u2', name: 'Priya Sharma', nickname: 'PriyaS', avatar_url: null, star_rating: 4.8, xp_points: 3200, badges: ['👑 Community Leader', '🍕 Foodie King'], community_id: 'c1', latitude: 13.0845, longitude: 80.2715, online: true, bio: 'Love exploring local food spots!' },
    { id: 'u3', name: 'Rahul Dev', nickname: 'RDev', avatar_url: null, star_rating: 3.9, xp_points: 1800, badges: ['🏏 Sports Fan', '📸 Photographer'], community_id: 'c1', latitude: 13.0810, longitude: 80.2690, online: false, bio: 'Cricket lover, weekend photographer' },
    { id: 'u4', name: 'Ananya Reddy', nickname: 'AnanyaR', avatar_url: null, star_rating: 4.2, xp_points: 2100, badges: ['🎨 Creative Mind', '🌟 Rising Star'], community_id: 'c1', latitude: 13.0835, longitude: 80.2730, online: true, bio: 'Digital artist and coffee addict' },
    { id: 'u5', name: 'Karthik Raj', nickname: 'KarthikR', avatar_url: null, star_rating: 4.0, xp_points: 1950, badges: ['💻 Tech Guru', '🎮 Gamer'], community_id: 'c1', latitude: 13.0820, longitude: 80.2680, online: true, bio: 'Full-stack dev by day, gamer by night' },
    { id: 'u6', name: 'Deepa Nair', nickname: 'DeepaN', avatar_url: null, star_rating: 4.6, xp_points: 2800, badges: ['📚 Bookworm', '🧘 Wellness Guru'], community_id: 'c1', latitude: 13.0850, longitude: 80.2695, online: false, bio: 'Yoga instructor & book reviewer' },
    { id: 'u7', name: 'Vikram Singh', nickname: 'VikramS', avatar_url: null, star_rating: 3.7, xp_points: 1500, badges: ['🏃 Fitness Freak'], community_id: 'c1', latitude: 13.0815, longitude: 80.2720, online: true, bio: 'Morning runner, evening foodie' },
    { id: 'u8', name: 'Sneha Patel', nickname: 'SnehaP', avatar_url: null, star_rating: 4.3, xp_points: 2250, badges: ['🎵 Music Lover', '🌍 Explorer'], community_id: 'c1', latitude: 13.0840, longitude: 80.2705, online: false, bio: 'Music teacher, world traveler' },
];

const MOCK_COMMUNITY = {
    id: 'c1',
    name: 'T. Nagar Hub',
    description: 'Your local community in T. Nagar area — connect, chat, and discover!',
    latitude: 13.0827,
    longitude: 80.2707,
    radius_km: 2,
    member_count: 247,
    online_count: 42
};

const MOCK_POSTS = [
    {
        id: 'p1',
        author_id: 'u2',
        author: MOCK_USERS[1],
        content: 'Anyone up for cricket this evening at the Anna Park? 🏏 We need 4 more players! DM me if you\'re in.',
        media_url: null,
        upvotes: 24,
        downvotes: 2,
        comments_count: 12,
        created_at: new Date(Date.now() - 1800000).toISOString(),
        tags: ['sports', 'cricket']
    },
    {
        id: 'p2',
        author_id: 'u4',
        author: MOCK_USERS[3],
        content: 'Just discovered this amazing biryani place on Usman Road! 🍛 The chicken biryani is absolutely fire. Must try for all food lovers! Price: ₹180 only 🔥',
        media_url: 'food',
        upvotes: 56,
        downvotes: 3,
        comments_count: 28,
        created_at: new Date(Date.now() - 3600000).toISOString(),
        tags: ['food', 'review']
    },
    {
        id: 'p3',
        author_id: 'u5',
        author: MOCK_USERS[4],
        content: 'Power cut expected tomorrow from 10 AM to 2 PM in T. Nagar area. Plan accordingly! ⚡\n\nSource: TANGEDCO official notice.',
        media_url: null,
        upvotes: 89,
        downvotes: 1,
        comments_count: 15,
        created_at: new Date(Date.now() - 7200000).toISOString(),
        tags: ['alert', 'utility']
    },
    {
        id: 'p4',
        author_id: 'u6',
        author: MOCK_USERS[5],
        content: 'Free yoga session this Saturday at 6 AM in our community park! 🧘‍♀ All levels welcome. Bring your own mat. Let\'s start the weekend right! 💪',
        media_url: null,
        upvotes: 42,
        downvotes: 0,
        comments_count: 19,
        created_at: new Date(Date.now() - 14400000).toISOString(),
        tags: ['events', 'wellness']
    },
    {
        id: 'p5',
        author_id: 'u1',
        author: MOCK_USERS[0],
        content: 'Has anyone tried the new bubble tea shop near Panagal Park? Saw a huge crowd there today 🧋',
        media_url: null,
        upvotes: 31,
        downvotes: 4,
        comments_count: 22,
        created_at: new Date(Date.now() - 21600000).toISOString(),
        tags: ['food', 'question']
    },
    {
        id: 'p6',
        author_id: 'u3',
        author: MOCK_USERS[2],
        content: 'Caught the most beautiful sunset from our terrace today 🌅 T. Nagar, you beauty!',
        media_url: 'sunset',
        upvotes: 67,
        downvotes: 1,
        comments_count: 8,
        created_at: new Date(Date.now() - 36000000).toISOString(),
        tags: ['photography', 'nature']
    }
];

const MOCK_MESSAGES = [
    { id: 'm1', sender_id: 'u2', sender: MOCK_USERS[1], content: 'Good morning everyone! ☀️', created_at: new Date(Date.now() - 3600000).toISOString() },
    { id: 'm2', sender_id: 'u5', sender: MOCK_USERS[4], content: 'Morning! Any plans for the weekend?', created_at: new Date(Date.now() - 3500000).toISOString() },
    { id: 'm3', sender_id: 'u4', sender: MOCK_USERS[3], content: 'Thinking of checking out that new cafe on South Usman Road 🍵', created_at: new Date(Date.now() - 3400000).toISOString() },
    { id: 'm4', sender_id: 'u1', sender: MOCK_USERS[0], content: 'Count me in! What time?', created_at: new Date(Date.now() - 3300000).toISOString() },
    { id: 'm5', sender_id: 'u7', sender: MOCK_USERS[6], content: 'Did anyone see the stray dog near the temple? It needs help 🐕', created_at: new Date(Date.now() - 3000000).toISOString() },
    { id: 'm6', sender_id: 'u6', sender: MOCK_USERS[5], content: 'I can contact the animal rescue. Let me call them.', created_at: new Date(Date.now() - 2900000).toISOString() },
    { id: 'm7', sender_id: 'u2', sender: MOCK_USERS[1], content: 'That\'s great Deepa! You\'re the best 💯', created_at: new Date(Date.now() - 2800000).toISOString() },
    { id: 'm8', sender_id: 'u3', sender: MOCK_USERS[2], content: 'Anyone watching the IPL match tonight? 🏏', created_at: new Date(Date.now() - 1800000).toISOString() },
    { id: 'm9', sender_id: 'u5', sender: MOCK_USERS[4], content: 'CSK vs MI! Definitely watching ⭐', created_at: new Date(Date.now() - 1700000).toISOString() },
    { id: 'm10', sender_id: 'u4', sender: MOCK_USERS[3], content: 'Let\'s watch together at the community centre!', created_at: new Date(Date.now() - 1600000).toISOString() },
    { id: 'm11', sender_id: 'u1', sender: MOCK_USERS[0], content: 'Great idea Ananya! I\'ll bring snacks 🍿', created_at: new Date(Date.now() - 1000000).toISOString() },
    { id: 'm12', sender_id: 'u7', sender: MOCK_USERS[6], content: 'Traffic is crazy on Usman Road right now. Avoid if possible! 🚗', created_at: new Date(Date.now() - 600000).toISOString() },
];

const MOCK_BUSINESSES = [
    { id: 'b1', name: 'Chai Junction', category: 'Cafe & Tea', icon: '☕', description: 'Best chai in T. Nagar! Hot samosas and filter coffee too.', rating: 4.6, review_count: 128, verified: true, offer: 'Buy 1 Get 1 Free on weekdays!', address: '23, South Usman Road', distance: '0.5 km' },
    { id: 'b2', name: 'Fitness Hub', category: 'Gym & Fitness', icon: '💪', description: 'Modern gym with personal training. AC, cardio, weights, and yoga classes.', rating: 4.3, review_count: 85, verified: true, offer: '20% off on annual membership', address: '15, Bazullah Road', distance: '0.8 km' },
    { id: 'b3', name: 'Book Nook', category: 'Bookstore', icon: '📚', description: 'Indie bookstore with rare finds. Book exchange program available.', rating: 4.8, review_count: 67, verified: false, offer: null, address: '8, GN Chetty Road', distance: '1.1 km' },
    { id: 'b4', name: 'Spice Garden', category: 'Restaurant', icon: '🍛', description: 'Authentic South Indian cuisine. Famous for their thali and biryanis.', rating: 4.5, review_count: 312, verified: true, offer: 'Flat ₹100 off on orders above ₹500', address: '44, Thyagaraya Road', distance: '0.3 km' },
    { id: 'b5', name: 'Style Studio', category: 'Salon & Spa', icon: '💇', description: 'Unisex salon with premium services. Hair, skin, and nail care.', rating: 4.1, review_count: 95, verified: true, offer: 'Free haircut with any color service', address: '12, Panagal Park Road', distance: '0.6 km' },
    { id: 'b6', name: 'TechFix Pro', category: 'Electronics Repair', icon: '🔧', description: 'Mobile, laptop & gadget repair. Same-day service available.', rating: 4.4, review_count: 203, verified: true, offer: null, address: '31, Ranganathan Street', distance: '0.4 km' },
    { id: 'b7', name: 'Green Basket', category: 'Organic Grocery', icon: '🥬', description: 'Fresh organic vegetables and fruits. Direct from local farms.', rating: 4.7, review_count: 156, verified: false, offer: '10% off on first order', address: '5, Habibullah Road', distance: '0.9 km' },
    { id: 'b8', name: 'Pixel Art Studio', category: 'Photography', icon: '📸', description: 'Professional photography & videography. Weddings, events, portraits.', rating: 4.9, review_count: 42, verified: true, offer: 'Portfolio shoot at ₹2999', address: '17, North Usman Road', distance: '1.3 km' },
];

const MOCK_REVIEWS = [
    { id: 'r1', business_id: 'b1', author: MOCK_USERS[1], rating: 5, content: 'Best chai in the area! The masala chai is absolutely perfect. Staff is super friendly too. ☕❤️', created_at: new Date(Date.now() - 86400000).toISOString() },
    { id: 'r2', business_id: 'b1', author: MOCK_USERS[3], rating: 4, content: 'Great tea and ambience. A bit crowded during evening hours but totally worth the wait.', created_at: new Date(Date.now() - 172800000).toISOString() },
    { id: 'r3', business_id: 'b4', author: MOCK_USERS[0], rating: 5, content: 'The mutton biryani here is legendary! Been coming for 3 years and the quality hasn\'t dropped. 🍛🔥', created_at: new Date(Date.now() - 259200000).toISOString() },
    { id: 'r4', business_id: 'b2', author: MOCK_USERS[6], rating: 4, content: 'Good equipment and trainers. The new cardio section is excellent. Just wish they had more parking space.', created_at: new Date(Date.now() - 345600000).toISOString() },
];

const MOCK_DM_LIST = [
    { user: MOCK_USERS[1], lastMessage: 'Sure, see you at 5! 🏏', time: '2m ago', unread: 2 },
    { user: MOCK_USERS[3], lastMessage: 'That design looks amazing!', time: '15m ago', unread: 0 },
    { user: MOCK_USERS[4], lastMessage: 'Have you tried the new IDE?', time: '1h ago', unread: 1 },
    { user: MOCK_USERS[5], lastMessage: 'Yoga session was great today', time: '3h ago', unread: 0 },
    { user: MOCK_USERS[6], lastMessage: 'Let\'s plan the run tomorrow', time: '5h ago', unread: 0 },
];

const MOCK_FRIEND_REQUESTS = [
    { id: 'fr1', sender: MOCK_USERS[7], status: 'pending', created_at: new Date(Date.now() - 3600000).toISOString() },
    { id: 'fr2', sender: MOCK_USERS[2], status: 'pending', created_at: new Date(Date.now() - 7200000).toISOString() },
];

const MOCK_ACHIEVEMENTS = [
    { icon: '🏆', name: 'First Post', unlocked: true, desc: 'Created your first community post' },
    { icon: '💬', name: 'Chatterbox', unlocked: true, desc: 'Sent 100 messages in community chat' },
    { icon: '⭐', name: 'Rising Star', unlocked: true, desc: 'Reached 4+ star rating' },
    { icon: '🤝', name: 'Connector', unlocked: true, desc: 'Made 10 friends on LocalLink' },
    { icon: '🍕', name: 'Food Explorer', unlocked: true, desc: 'Reviewed 5 local restaurants' },
    { icon: '📸', name: 'Shutterbug', unlocked: false, desc: 'Share 20 photos in community' },
    { icon: '🏃', name: 'Event Organizer', unlocked: false, desc: 'Create and host a community event' },
    { icon: '👑', name: 'Community Legend', unlocked: false, desc: 'Reach #1 on the leaderboard' },
    { icon: '🌟', name: 'Weekly Champion', unlocked: false, desc: 'Top contributor for a week' },
];

const MOCK_LEADERBOARD = [
    { rank: 1, user: MOCK_USERS[1], xp: 3200 },
    { rank: 2, user: MOCK_USERS[5], xp: 2800 },
    { rank: 3, user: MOCK_USERS[0], xp: 2450 },
    { rank: 4, user: MOCK_USERS[7], xp: 2250 },
    { rank: 5, user: MOCK_USERS[3], xp: 2100 },
    { rank: 6, user: MOCK_USERS[4], xp: 1950 },
    { rank: 7, user: MOCK_USERS[2], xp: 1800 },
    { rank: 8, user: MOCK_USERS[6], xp: 1500 },
];
