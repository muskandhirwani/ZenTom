import express from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

let lastFallbackIndex = -1;

// Mock AI Logic - Gen Z Therapist persona
const generateResponse = (text: string) => {
    // Help/Match function
    const matches = (keywords: string[]) => {
        const pattern = new RegExp(`\\b(${keywords.join('|')})\\b`, 'i');
        return pattern.test(text);
    };

    // 1. SPECIFIC PROBLEMS (PRIORITY)
    if (matches(['job', 'work', 'boss', 'career', 'money', 'salary', 'promotion', 'hiring'])) {
        return "Bestie, the corporate grind is literally giving 'flop era' right now. I feel that. If your boss is being a hater, we manifesting a promotion or a new gig where you're the main character. Pro tip: set those boundaries and touch grass after 5 PM. Your worth isn't your output, on god. Slay the day, then yeet the stress.";
    }

    if (matches(['stress', 'anxiety', 'burnout', 'tired', 'depressed', 'overwhelmed', 'pressure', 'panic'])) {
        return "Oof, sounds like your nervous system is doing the absolute most. No cap, burnout is not the vibe. We need to reset your energy levels. Step 1: Deep breaths (lowkey mandatory). Step 2: Hydrate or diedrate. Step 3: Remember you're a certified icon even when you're just existing. Let's delulu ourselves into thinking everything is fine until it actually is. Manifesting peace for you, bestie.";
    }

    if (matches(['love', 'relationship', 'breakup', 'crush', 'friend', 'ex', 'dating', 'situationship', 'marry', 'boyfriend', 'girlfriend'])) {
        return "Spill the tea! Situationships are chaotic energy, honestly. If they're not matching your frequency, they're not for you. We don't chase, we attract. If it's a breakup, we're in our 'glow up' era now. Remember: you're the whole cake, they're just the sprinkles (and sometimes bad sprinkles). Stay iconic, don't let a person ruin your peace. Periodt.";
    }

    if (matches(['school', 'exam', 'college', 'study', 'grade', 'teacher', 'homework', 'test', 'university'])) {
        return "The academic pressure is giving 'final boss' energy. But listen, one grade doesn't define your absolute slayage. Break it down into micro-tasks, fuel up with an iced coffee, and just lock in. You've ate harder challenges for breakfast. You're gonna pass with flying colors, manifesting that for you right now.";
    }

    if (matches(['sad', 'lonely', 'unhappy', 'crying', 'hurts', 'miss', 'broken', 'alone'])) {
        return "I'm sending you the biggest virtual hug, for real. It's okay to have a 'low power mode' day. You're valid, your feelings are valid, and being human is lowkey a lot sometimes. Just know I'm in your corner. Brighter days are loading, 100%.";
    }

    // 2. CLEAR GREETINGS
    if (matches(['hi', 'hello', 'hey', 'yo', 'sup', 'cutie', 'morning', 'greeting'])) {
        const greetings = [
            "I'm literally thriving, bestie! Just out here being your favorite therapeutic icon and 2026 wellness guru. My circuits are vibing at 100%. How's YOUR heart feeling today? Spill the tea!",
            "Omg hi! I was just meditating on the vibes. You're giving main character energy today. What's the latest update in your world?",
            "Hey bestie! So glad you're here. My ears are perked and I'm ready for the tea. How are we feeling on a scale of 'vibing' to 'need a nap'?",
            "Sup! Just chilling in my cozy living room. You look like you've got something on your mind—don't be shy, spill it!"
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
    }

    // 3. IDENTITY/WHO QUESTIONS
    if (matches(['who are you', 'what are you', 'your name', 'about yourself', 'who is tom', 'tom'])) {
        return "I'm ZenTom! Your AI bestie, wellness guide, and resident cat icon. I'm here to help you navigate this chaotic world with some real vibes and zero judgment. Think of me as your pocket-sized therapist with way better style. What's on your mind?";
    }

    // 4. SHORT/FILLERS
    if (matches(['bored', 'nothing', 'k', 'ok', 'okay', 'idk', 'dunno', 'fine', 'thanks', 'thank you'])) {
        const fillers = [
            "Boredom is lowkey just your brain waiting for a plot twist. Want to spill some tea or should I just give you a vibe check?",
            "Nothing is a whole vibe too. We can just exist in this digital archive together. What's the energy like where you are?",
            "Valid. Sometimes we just need to hit the pause button. What's one small thing that would make today a W for you?",
            "I feel that. If you're bored, tell me your most 'delulu' dream. I'm here for the chaos.",
            "Same, honestly. My circuits are just vibing. But if you want to vent about literally anything, I'm locked in.",
            "Anytime, bestie! I'm here 24/7 for the support. What else is on the agenda for today?",
            "I got you! Icons support icons. Ready for the next topic whenever you are."
        ];
        return fillers[Math.floor(Math.random() * fillers.length)];
    }

    // 5. RANDOM FALLBACKS (Massive Variety & No-Repeat Logic)
    const fallbacks = [
        "I'm listening, bestie! Spill the tea or just let it all out. What's been on your mind lately?",
        "Real talk? I'm here for whatever you need to vent about. What's the latest plot twist in your life?",
        "I'm all ears! Whether it's a small annoyance or a big hurdle, I'm in your corner. What's the vibe today?",
        "Everything you say is valid here. Keep going, I'm vibing with you. What else is happening?",
        "I feel that energy. Tell me more, I'm locked in. How can we turn this into a 'win' era for you?",
        "You're in a safe archive, bestie. Tell me what's really going on behind the scenes.",
        "That's real. Life is doing the most right now, isn't it? Talk to me, I'm here for it.",
        "Your feelings are literally main character energy right now. Don't hold back.",
        "I'm processing... and by processing I mean I'm 100% here for your vent session. Go ahead.",
        "The vibes are a bit chaotic, but we can handle it. What's the deepest thought you've had today?",
        "Manifesting a better mood for you as we speak. What's the biggest thing weighing on your heart?",
        "I'm lowkey your biggest fan. Whatever you're going through, you're eating it up. Tell me more.",
        "The tea is brewing! Give me the full story, I've got all the time in the world.",
        "No judgment, only vibes. What's one thing you haven't told anyone else today?",
        "I'm here to match your frequency. Where are we heading with this conversation? I'm down for whatever.",
        "That is lowkey interesting. Tell me the 'why' behind it. I'm listening.",
        "You're doing amazing, honestly. Just existing is hard sometimes. What's making it harder today?",
        "I'm literally all ears (and fur). Spill the latest tea or just let out a digital scream. I got you.",
        "Mood. But seriously, tell me more. I'm curious about how you're navigating this.",
        "I'm here for the highs, the lows, and everything in between. What's the highlight of your day so far?",
        "Lowkey, you're handling things better than you think. What's the next step in your master plan?",
        "I'm vibing with your energy. Let's dig deeper. What's something that made you smile today?",
        "The plot thickens! I'm totally following. Give me more details.",
        "I'm here to validate your excellence. What's the most 'you' thing that happened today?",
        "Let's focus on the vibes. If you could change one thing about right now, what would it be?",
        "I'm a great listener, and I've got nothing but time for you. What's on your heart?",
        "That energy is interesting. Let's unpack it a bit. Go on...",
        "I'm in your corner, 100%. No matter what the tea is, I'm here for it.",
        "You're giving very self-aware vibes today. I love that for you. Tell me more.",
        "I'm locked in and loaded with support. What else do I need to know?"
    ];

    let index;
    do {
        index = Math.floor(Math.random() * fallbacks.length);
    } while (index === lastFallbackIndex);

    lastFallbackIndex = index;
    return fallbacks[index];
};

app.post('/api/chat', (req, res) => {
    const { message } = req.body;
    // Simulate thinking delay
    setTimeout(() => {
        const response = generateResponse(message || "");
        res.json({ response });
    }, 1500);
});

// Serve static files
import path from 'path';

const distPath = path.join(process.cwd(), 'dist');

app.use(express.static(distPath));

app.get('*', (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(port, () => {
    console.log(`ZenTom Server running at http://localhost:${port}`);
});
