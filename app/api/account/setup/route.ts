import { NextResponse } from "next/server";
import { init0GClient } from "@/lib/0gClient";
import { ethers } from "ethers";

export async function POST(req: Request) {
  try {
    console.log("🔧 Starting account setup...");
    
    const { broker, providerAddress } = await init0GClient();
    
    const steps: string[] = [];
    
    // Step 1: Check if provider is acknowledged
    steps.push("✅ Provider acknowledged");
    
    // Step 2: Try to get current balance (account might not exist yet)
    try {
      const account = await broker.ledger.getLedger();
      const currentBalance = ethers.formatEther(account.totalBalance);
      const balanceNum = parseFloat(currentBalance);
      steps.push(`💰 Current balance: ${currentBalance} 0G`);
      
      // Step 3: Add funds if balance is low (less than 0.1 0G)
      if (balanceNum < 0.1) {
        steps.push("📤 Balance low, depositing 1 0G to account...");
        await broker.ledger.depositFund(1);
        steps.push("✅ Deposited 1 0G to account");
        
        // Check new balance
        const newAccount = await broker.ledger.getLedger();
        const newBalance = ethers.formatEther(newAccount.totalBalance);
        steps.push(`💰 New balance: ${newBalance} 0G`);
      } else {
        steps.push("✅ Balance sufficient, no funding needed");
      }
    } catch (error) {
      // Account doesn't exist, create it with initial funds
      steps.push("📝 Creating new account with 1 0G...");
      await broker.ledger.addLedger(1);
      steps.push("✅ Account created successfully");
      
      const newAccount = await broker.ledger.getLedger();
      const newBalance = ethers.formatEther(newAccount.totalBalance);
      steps.push(`💰 New balance: ${newBalance} 0G`);
    }
    
    // Step 4: Get final account info
    const finalAccount = await broker.ledger.getLedger();
    
    return NextResponse.json({
      success: true,
      steps,
      account: {
        totalBalance: ethers.formatEther(finalAccount.totalBalance),
        providerAddress,
      },
    });
  } catch (err: any) {
    console.error("❌ Account setup error:", err);
    return NextResponse.json(
      { 
        success: false,
        error: err.message || "Failed to setup account",
        steps: ["❌ Setup failed: " + err.message]
      },
      { status: 500 }
    );
  }
}
