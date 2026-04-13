import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function analyzeTopic(topic: string) {
    const prompt = `You are an expert social analyst AI.

Given a topic, identify hidden, overlooked, or invisible problems that are rarely discussed.

For each problem:

1. Title
2. Description
3. Why society ignores it
4. Who is affected
5. Real-world impact
6. Practical solutions

Focus on deep, non-obvious insights. Avoid generic answers.

Topic: ${topic}

Return ONLY valid JSON.`;

    try {
        const response = await openai.chat.completions.create({
            model: 'gpt-4o',
            messages: [{ role: 'user', content: prompt }],
            response_format: { type: 'json_object' },
        });

        const content = response.choices[0].message?.content;
        if (!content) {
            throw new Error('No content returned from AI');
        }

        const data = JSON.parse(content);

        // Basic validation based on the requested format
        if (!data.hidden_problems || !Array.isArray(data.hidden_problems)) {
            throw new Error('Invalid response format from AI');
        }

        return data;
    } catch (error) {
        console.error('Error in analyzeTopic:', error);
        throw error;
    }
}
