const { OpenAI } = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || 'dummy-key-for-demo',
});

// Demo Data Ecosystem
const DEMO_ARCHETYPES = [
    {
        archetype: "The Systems Architect",
        strengthCluster: ["Scalability", "Infrastructure Design", "Pattern Recognition"],
        skillGaps: ["User Empathy", "Visual Design", "Rapid Prototyping"],
        nextMoves: [
            "Lead a migration project to microservices",
            "Contribute to open-source system tools",
            "Mentor junior devs on architectural patterns"
        ],
        evolutionSummary: "You see the world in components and flows. Your growth lies in connecting these rigid structures to the fluid needs of actual users.",
        growthScore: {
            explorationExecution: 30, // High execution
            depthBreadth: 85, // High depth
            consistencyIndex: 92
        }
    },
    {
        archetype: "The Product Pioneer",
        strengthCluster: ["User Centricity", "Rapid Prototyping", "Feature Strategy"],
        skillGaps: ["System Performance", "Security Compliance", "DevOps Pipelines"],
        nextMoves: [
            "Deep dive into database optimization",
            "Automate your deployment workflow",
            "Refactor a legacy codebase for performance"
        ],
        evolutionSummary: "You build what people want, fast. To level up, you must master the invisible foundation that makes those products scale.",
        growthScore: {
            explorationExecution: 88, // High exploration
            depthBreadth: 40, // High breadth
            consistencyIndex: 65
        }
    },
    {
        archetype: "The Algorithmic Alchemist",
        strengthCluster: ["Optimization", "Complex Logic", "Data Structures"],
        skillGaps: ["Communication", "Stakeholder Management", "UI/UX"],
        nextMoves: [
            "Present a technical topic to a non-technical audience",
            "Collaborate with a designer on a frontend feature",
            "Write documentation for your complex modules"
        ],
        evolutionSummary: "You turn code into gold, optimizing every cycle. Your next challenge is to translate that brilliance into human impact.",
        growthScore: {
            explorationExecution: 50,
            depthBreadth: 95,
            consistencyIndex: 80
        }
    }
];

const generateAnalysis = async (systemPrompt, userPayload, retries = 1) => {
    try {
        const completion = await openai.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPayload }
            ],
            model: "gpt-4o",
            response_format: { type: "json_object" },
        });

        const content = completion.choices[0].message.content;
        return JSON.parse(content);
    } catch (error) {
        if (retries > 0) {
            console.warn(`Analysis failed, retrying... (${retries} attempts left)`);
            return generateAnalysis(systemPrompt, userPayload, retries - 1);
        }
        throw error;
    }
};

exports.analyzeProfile = async (req, res) => {
    const { skills, projects, learningFocus, goal } = req.body;

    // --- DEMO MODE CHECK ---
    // If no API key is present, OR if the user types "demo" in any field, use Demo Mode.
    const isDemoInput = [skills, projects, learningFocus, goal].some(f => f?.toLowerCase().includes('demo'));

    if (!process.env.OPENAI_API_KEY || isDemoInput) {
        console.log("Running in DEMO MODE");

        // Simulating processing delay for realism
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Select a random archetype for variety
        const randomArchetype = DEMO_ARCHETYPES[Math.floor(Math.random() * DEMO_ARCHETYPES.length)];

        return res.json(randomArchetype);
    }

    // --- REAL AI MODE ---
    const payload = `
User Data:
Skills: ${skills}
Projects: ${projects}
Current Focus: ${learningFocus}
Career Goal: ${goal}
    `;

    const systemPrompt = `
You are a career intelligence AI.
Based on the user's input:
1. Identify their Learning Personality Archetype
2. Identify Strength Clusters
3. Detect Missing Complementary Skills
4. Suggest 3 High-Leverage Growth Moves
5. Write a short Evolution Summary
6. Estimate:
   - Exploration vs Execution (score 1-100)
   - Depth vs Breadth (score 1-100)
   - Consistency Index (score 1-100)

Return ONLY valid JSON in this format:
{
  "archetype": "",
  "strengthCluster": [],
  "skillGaps": [],
  "nextMoves": [],
  "evolutionSummary": "",
  "growthScore": {
      "explorationExecution": 0,
      "depthBreadth": 0,
      "consistencyIndex": 0
  }
}
    `;

    try {
        const analysis = await generateAnalysis(systemPrompt, payload);
        res.json(analysis);
    } catch (error) {
        console.error("AI Analysis Failed:", error.message);
        // Fallback to demo mode on error
        const randomArchetype = DEMO_ARCHETYPES[0];
        res.json(randomArchetype);
    }
};
