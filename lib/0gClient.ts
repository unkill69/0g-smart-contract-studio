import { ethers } from "ethers";
import { createZGComputeNetworkBroker } from "@0glabs/0g-serving-broker";
import OpenAI from "openai";

const CONFIG = {
  RPC_URL: process.env.RPC_URL || "https://evmrpc-testnet.0g.ai",
  PRIVATE_KEY: process.env.PRIVATE_KEY || "",
  PROVIDER_ADDRESS: process.env.PROVIDER_GPT_OSS_120B || "0xf07240Efa67755B5311bc75784a061eDB47165Dd"
};

async function setupAccount(broker: any): Promise<void> {
  try {
    const account = await broker.ledger.getLedger();
    const currentBalance = parseFloat(ethers.formatEther(account.totalBalance));
    console.log(`Current account balance: ${currentBalance} 0G tokens`);
    
    if (currentBalance < 0.1) {
      console.log("Adding funds to account...");
      await broker.ledger.depositFund(1);
      console.log("Added 1 0G token to account");
    }
  } catch (error) {
    console.log("Creating new account with 1 0G token...");
    await broker.ledger.addLedger(1);
    console.log("Account created successfully");
  }
}

export async function init0GClient() {
  if (!CONFIG.PRIVATE_KEY) {
    throw new Error("Missing PRIVATE_KEY in environment variables");
  }

  const provider = new ethers.JsonRpcProvider(CONFIG.RPC_URL);
  const wallet = new ethers.Wallet(CONFIG.PRIVATE_KEY, provider);

  console.log("Initializing 0G Compute Network broker...");
  const broker = await createZGComputeNetworkBroker(wallet);
  
  // Setup account FIRST (before acknowledging provider)
  console.log("Setting up account...");
  await setupAccount(broker);
  
  // Now acknowledge provider
  console.log(`Acknowledging provider: ${CONFIG.PROVIDER_ADDRESS}`);
  await broker.inference.acknowledgeProviderSigner(CONFIG.PROVIDER_ADDRESS);
  console.log("Provider acknowledged successfully");

  // Get endpoint and create OpenAI client
  console.log("Setting up AI client...");
  const { endpoint } = await broker.inference.getServiceMetadata(CONFIG.PROVIDER_ADDRESS);
  const openai = new OpenAI({ baseURL: endpoint, apiKey: "" });
  
  console.log("0G client initialization complete");

  return { broker, openai, providerAddress: CONFIG.PROVIDER_ADDRESS };
}
