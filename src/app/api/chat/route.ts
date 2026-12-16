import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { streamText, convertToModelMessages } from "ai";
import { systemPrompt } from "../../../lib/systemPrompt";
import { ratelimit } from "../../../lib/rateLimit";

const DAILY_LIMIT = 12;

const google = createGoogleGenerativeAI({
  apiKey:
    process.env.GOOGLE_GENERATIVE_AI_API_KEY ??
    process.env.GEMINI_API_KEY ??
    process.env.GOOGLE_API_KEY,
});

function getClientIp(req: Request) {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "anonymous";
}

export async function GET(req: Request) {
  try {
    const { remaining, reset, limit } = await ratelimit.getRemaining(getClientIp(req));
    const safeLimit = limit ?? DAILY_LIMIT;

    return Response.json(
      { remaining, reset, limit: safeLimit },
      {
        headers: {
          "Cache-Control": "no-store",
          "X-RateLimit-Remaining": String(remaining),
          "X-RateLimit-Reset": String(reset),
          "X-RateLimit-Limit": String(safeLimit),
        },
      },
    );
  } catch (error) {
    console.error("BATCOM quota API error:", error);
    return Response.json({ error: "Unable to read the question quota." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const { messages } = await req.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return Response.json({ error: "Invalid messages." }, { status: 400 });
    }

    const { success, remaining, reset, limit } = await ratelimit.limit(ip);
    const safeLimit = limit ?? DAILY_LIMIT;

    if (!success) {
      return Response.json(
        { error: `You have reached your daily limit of ${safeLimit} questions.` },
        {
          status: 429,
          headers: {
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": String(reset),
            "X-RateLimit-Limit": String(safeLimit),
          },
        },
      );
    }

    const result = streamText({
      model: google("gemini-3.1-flash-lite"),
      system: systemPrompt,
      messages: await convertToModelMessages(messages),
      maxOutputTokens: 1200,
      temperature: 0.3,
      providerOptions: {
        google: { thinkingConfig: { thinkingBudget: 0 } },
      },
      onError: ({ error }) => console.error("BATCOM stream error:", error),
    });

    return result.toUIMessageStreamResponse({
      headers: {
        "X-RateLimit-Remaining": String(remaining),
        "X-RateLimit-Reset": String(reset),
        "X-RateLimit-Limit": String(safeLimit),
      },
      onError: (error) => {
        console.error("BATCOM UI stream error:", error);
        return "BATCOM could not complete that request.";
      },
    });
  } catch (error) {
    console.error("BATCOM API error:", error);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}