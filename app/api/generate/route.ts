import { NextResponse } from "next/server";
import { init0GClient } from "@/lib/0gClient";
import { generateContractPrompt } from "@/lib/prompts";
import { extractJSON } from "@/lib/utils";

export async function POST(req: Request) {
  try {
    const { template, network, settings } = await req.json();

    // Validate input
    if (!template || !network || !settings) {
      return NextResponse.json(
        { error: "Missing required fields: template, network, settings" },
        { status: 400 }
      );
    }

    // Initialize 0G client
    const { broker, openai, providerAddress } = await init0GClient();

    // Generate prompt
    const prompt = generateContractPrompt(template, network, settings);
    const messages = [{ role: "user" as const, content: prompt }];

    // Get request headers from broker
    const headers = await broker.inference.getRequestHeaders(
      providerAddress,
      JSON.stringify(messages)
    );

    // Call GPT-OSS-120B via 0G Compute
    const completion = await openai.chat.completions.create(
      {
        model: "phala/gpt-oss-120b",
        temperature: 0.2,
        messages,
      },
      { headers }
    );

    const response = completion.choices[0].message.content ?? "";

    // Process response with broker
    await broker.inference.processResponse(
      providerAddress,
      response,
      completion.id
    );

    // Extract and parse JSON from response
    const parsed = extractJSON(response);

    return NextResponse.json(parsed);
  } catch (err: any) {
    console.error("Error generating contract:", err);
    return NextResponse.json(
      { error: err.message || "Failed to generate contract" },
      { status: 500 }
    );
  }
}
