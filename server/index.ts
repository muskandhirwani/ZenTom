import express from 'express';
import cors from 'cors';

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Mock AI Logic
const generateResponse = (text: string) => {
    const lower = text.toLowerCase();

    // Gen Z / Therapy Persona
    if (lower.includes('stress') || lower.includes('anxiety')) {
        return "Bestie, that sounds heavy, no cap. Let's take a beat and breathe. In... and out... You got this, on god.";
    }
    if (lower.includes('job') || lower.includes('work')) {
        return "The grind is real, but don't let it flop your vibe. You're the main character, remember that. What's one W you took today?";
    }
    if (lower.includes('love') || lower.includes('relationship') || lower.includes('breakup')) {
        return "Oof, relationships are chaotic energy sometimes. If it's toxic, we yeet. If it's valid, we communicate. Spill the tea, I'm listening.";
    }
    if (lower.includes('sad') || lower.includes('lonely')) {
        return "Sending you virtual hugs. It's okay to not be okay sometimes. Your feelings are valid.";
    }

    return "I'm listening, bestie. Spill the tea or just vent. I'm here for it.";
};

app.post('/api/chat', (req, res) => {
    const { message } = req.body;
    // Simulate thinking delay
    setTimeout(() => {
        const response = generateResponse(message || "");
        res.json({ response });
    }, 1500);
});

app.listen(port, () => {
    console.log(`ZenTom Server running at http://localhost:${port}`);
});
