import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(req) {
  try {
    const { text } = await req.json();

    if (!text) {
      return Response.json({ error: 'No text provided.' }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash-lite' });

    const result = await model.generateContent(`
      You are an AI assistant inside a premium document workspace.

      Analyze the uploaded PDF and generate a concise,
      natural and professional summary.

      Structure:
      Overview
      Key Insights
      Important Takeaways

      Document:
      ${text}
    `);

    const response = await result.response;

    return Response.json({ summary: response.text() });
  } catch (error) {
    console.error('PDF SUMMARY ERROR:', error);
    return Response.json({ error: 'Failed to summarize PDF.' }, { status: 500 });
  }
}