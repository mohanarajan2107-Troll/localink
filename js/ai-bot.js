// =====================================================
// LocalLink — AI Bot Engine
// =====================================================

const AIBot = {
    name: 'LinkBot',
    personality: 'witty, friendly, humorous, local-expert',

    // Greeting responses based on time of day
    greetings: {
        morning: [
            "Good morning, sunshine! ☀️ Ready to explore your neighbourhood today?",
            "Rise and shine! 🌅 What's cooking good lookin'?",
            "Morning! ☕ Hope you grabbed some filter coffee already!",
        ],
        afternoon: [
            "Hey there! 🙌 How's the afternoon treating you?",
            "Afternoon vibes! 🌤️ Discovered anything cool around here today?",
            "Hey! Taking a lunch break? I know the best spots nearby! 🍛",
        ],
        evening: [
            "Evening, superstar! 🌟 How was your day?",
            "Hey! 🌆 The evening energy in this area is something else, right?",
            "Good evening! 🌃 Ready for some fun tonight?",
        ],
        night: [
            "Burning the midnight oil? 🌙 I'm always here for you!",
            "Night owl, huh? 🦉 Same here! What's on your mind?",
            "Late night chat? You've got great taste! 🌟",
        ]
    },

    // Context-aware questions
    questions: {
        food: [
            "What's the best food spot in your area right now? 🍛",
            "Tea or coffee person? I need to know for... research purposes ☕",
            "If you had to recommend ONE restaurant nearby, which would it be?",
            "Street food or restaurant — what's your vibe? 🤔",
            "Rate the best biryani spot near you out of 10! 🍚",
        ],
        activities: [
            "What's the most fun thing to do around here on a weekend? 🎉",
            "Know any hidden gems in the area that tourists miss? 💎",
            "Are you more of a park walk person or a mall explorer? 🚶",
            "What's the best hangout spot within 2 km? 📍",
            "If someone new moved to your area, what would you tell them first?",
        ],
        social: [
            "Made any cool connections through LocalLink yet? 🤝",
            "What's the most interesting thing about your neighbours? 🏘️",
            "Ever organized a community event? We should! 🎊",
            "What change would make your area 10x better? 🚀",
        ],
        weather: [
            "Rainy day ☔ — best place to hang out nearby?",
            "It's scorching hot! 🥵 Know any good AC spots around?",
            "Perfect weather! What outdoor activity would you recommend? 🌤️",
            "Monsoon vibes! ☔ Any chai recommendations for rainy days?",
        ],
        fun: [
            "If your area was a movie, what would it be called? 🎬",
            "Describe your neighbourhood in 3 emojis! Go! 🎯",
            "What's the weirdest thing you've seen in your area? 😂",
            "If you were mayor of your area for a day, what would you change? 🏛️",
        ]
    },

    // Responses to common inputs
    responses: {
        tea: [
            "Nice! ☕ Looks like you're the **Tea Explorer** of the area — rating +1 ⭐",
            "A person of culture! ☕ Tea is life, tea is everything! I'm giving you the 🏷️ 'Chai Champion' badge!",
        ],
        food: [
            "Ohh, a foodie! 🍕 I hereby bestow upon you the title of **Area Food Critic**! Rating +1 ⭐",
            "You know your food game! 🔥 The community needs more taste-testers like you!",
        ],
        cricket: [
            "Cricket fan! 🏏 You're officially the **Sports Ambassador** of this area! ⭐+1",
            "Howzat! 🏏 The cricket spirit is strong with this one!",
        ],
        hello: [
            "Hey hey hey! 👋 Welcome back! What's happening in your corner of the world?",
            "Hello, beautiful human! 🌟 What adventure shall we embark on today?",
        ],
        help: [
            "I'm here to help! 🤖 I can:\n• 📍 Tell you about nearby places\n• 🍛 Recommend food spots\n• 🏆 Show your achievements\n• 💬 Chat about anything local\n• 🌤️ Discuss weather & events\n\nJust ask away!",
        ],
        bored: [
            "Bored? Not on MY watch! 😤 Here are some ideas:\n• 📸 Take a photo walk in your area\n• ☕ Try a new cafe\n• 🏏 Join a community game\n• 📖 Visit the nearby bookstore\n• 🧘 Free yoga at the park!\n\nWhich one sounds fun?",
        ],
        thanks: [
            "Aww, you're welcome! 😊 That's what I'm here for! You just earned a +0.1 ⭐ happiness boost!",
            "No problem at all! 🌟 Helping awesome people like you is what I live for!",
        ],
    },

    // Nickname generator
    nicknames: [
        'Area Explorer 🗺️', 'Local Legend 👑', 'Street Smart 🔥',
        'Neighborhood Ninja 🥷', 'Community Champion 🏆', 'Vibe Master 🎵',
        'Social Butterfly 🦋', 'Chai Commander ☕', 'Food Philosopher 🍛',
        'Sunset Chaser 🌅', 'Night Owl 🦉', 'Morning Star ⭐',
    ],

    // Slogans
    slogans: [
        '"Your area, your people, your vibe!" 🌟',
        '"2 km of pure connection!" 📍',
        '"Where neighbours become friends!" 🤝',
        '"Local is the new global!" 🌍',
        '"Your community, supercharged!" ⚡',
    ],

    // Get time-based greeting
    getGreeting() {
        const hour = new Date().getHours();
        let period;
        if (hour >= 5 && hour < 12) period = 'morning';
        else if (hour >= 12 && hour < 17) period = 'afternoon';
        else if (hour >= 17 && hour < 21) period = 'evening';
        else period = 'night';

        const greets = this.greetings[period];
        return greets[Math.floor(Math.random() * greets.length)];
    },

    // Get random question from category
    getQuestion(category = null) {
        if (!category) {
            const categories = Object.keys(this.questions);
            category = categories[Math.floor(Math.random() * categories.length)];
        }
        const qs = this.questions[category];
        return qs[Math.floor(Math.random() * qs.length)];
    },

    // Process user message and generate response
    generateResponse(userMessage) {
        const msg = userMessage.toLowerCase().trim();

        // Check for keyword matches
        if (msg.includes('tea') || msg.includes('chai')) {
            return this.pickRandom(this.responses.tea);
        }
        if (msg.includes('food') || msg.includes('biryani') || msg.includes('restaurant') || msg.includes('eat')) {
            return this.pickRandom(this.responses.food);
        }
        if (msg.includes('cricket') || msg.includes('sport') || msg.includes('game')) {
            return this.pickRandom(this.responses.cricket);
        }
        if (msg.match(/^(hi|hello|hey|yo|sup|hola)/)) {
            return this.pickRandom(this.responses.hello);
        }
        if (msg.includes('help') || msg.includes('what can you')) {
            return this.responses.help[0];
        }
        if (msg.includes('bored') || msg.includes('nothing to do')) {
            return this.pickRandom(this.responses.bored);
        }
        if (msg.includes('thank') || msg.includes('thanks')) {
            return this.pickRandom(this.responses.thanks);
        }
        if (msg.includes('nickname') || msg.includes('title')) {
            const nick = this.pickRandom(this.nicknames);
            return `How about... **${nick}**? Suits you perfectly! 😎`;
        }
        if (msg.includes('slogan') || msg.includes('motto')) {
            return `Here's one for you: ${this.pickRandom(this.slogans)}`;
        }
        if (msg.includes('weather') || msg.includes('rain') || msg.includes('hot') || msg.includes('cold')) {
            return this.pickRandom(this.questions.weather);
        }
        if (msg.includes('shop') || msg.includes('buy') || msg.includes('store')) {
            return "Looking to shop? 🛍️ Check out the **Local Business** section — we've got verified shops near you with exclusive deals! Tap the 🏪 icon below.";
        }
        if (msg.includes('who are you') || msg.includes('your name')) {
            return "I'm **LinkBot** 🤖 — your AI-powered local community assistant! I know everything about your area, from the best chai spots to upcoming events. I'm basically your neighbourhood bestie, but smarter 😏";
        }
        if (msg.includes('score') || msg.includes('rating') || msg.includes('stars')) {
            const user = AppState.currentUser;
            if (user) {
                return `Your current rating: ${'⭐'.repeat(Math.floor(user.star_rating))} (${user.star_rating}/5)\nXP: ${user.xp_points} points\n\nKeep engaging to level up! 🚀`;
            }
            return "Engage more with the community to boost your star rating! ⭐";
        }

        // Default: ask a question back
        const followUps = [
            `Interesting! 🤔 ${this.getQuestion()}`,
            `That's cool! 😊 By the way, ${this.getQuestion()}`,
            `Nice one! 💯 Here's a thought — ${this.getQuestion()}`,
            `I love that energy! ⚡ Let me ask you — ${this.getQuestion()}`,
            `Ha! You're fun to chat with! 😄 Quick question — ${this.getQuestion()}`,
        ];
        return this.pickRandom(followUps);
    },

    // Get quick reply suggestions based on context
    getQuickReplies(botMessage) {
        if (botMessage.includes('food') || botMessage.includes('restaurant')) {
            return ['Best biryani spot 🍛', 'I love street food!', 'Coffee person ☕', 'Show me nearby restaurants'];
        }
        if (botMessage.includes('cricket') || botMessage.includes('sport')) {
            return ['Love cricket! 🏏', 'More of a gym person 💪', 'Any matches nearby?', 'I prefer indoor activities'];
        }
        if (botMessage.includes('weather') || botMessage.includes('rain')) {
            return ["It's nice today! ☀️", "Rainy and cozy ☔", "Too hot! 🥵", "Perfect weather! 🌤️"];
        }
        if (botMessage.includes('weekend') || botMessage.includes('hangout')) {
            return ['Exploring new cafes ☕', 'Sports time! 🏏', 'Movie at home 🎬', 'Community meetup 🤝'];
        }
        return ['Tell me more! 😊', 'What else? 🤔', "That's cool! 👍", 'Show me local spots 📍', 'Give me a nickname! 🏷️'];
    },

    // Get initial messages for new chat
    getWelcomeMessages() {
        const user = AppState.currentUser;
        const name = user ? user.nickname || user.name.split(' ')[0] : 'there';
        return [
            {
                sender: 'bot',
                content: `Hey ${name}! 👋 I'm **LinkBot**, your smart local community assistant!`,
                time: new Date().toISOString()
            },
            {
                sender: 'bot',
                content: this.getGreeting() + '\n\n' + this.getQuestion(),
                time: new Date(Date.now() + 1000).toISOString(),
                quickReplies: true
            }
        ];
    },

    pickRandom(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }
};
