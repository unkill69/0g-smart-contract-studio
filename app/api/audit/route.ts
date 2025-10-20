import { NextResponse } from "next/server";
import { init0GClient } from "@/lib/0gClient";
import { generateAuditPrompt } from "@/lib/prompts";
import { extractJSON } from "@/lib/utils";

export async function POST(req: Request) {
  try {
    const { contractCode } = await req.json();

    // Validate input
    if (!contractCode) {
      return NextResponse.json(
        { error: "Missing required field: contractCode" },
        { status: 400 }
      );
    }

    // Initialize 0G client
    const { broker, openai, providerAddress } = await init0GClient();

    // Generate audit prompt
    const prompt = generateAuditPrompt(contractCode);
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
        temperature: 0.3,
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
    console.error("Error auditing contract:", err);
    return NextResponse.json(
      { error: err.message || "Failed to audit contract" },
      { status: 500 }
    );
  }
}
