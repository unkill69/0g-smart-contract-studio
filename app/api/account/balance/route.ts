import { NextResponse } from "next/server";
import { init0GClient } from "@/lib/0gClient";
import { ethers } from "ethers";

export async function GET(req: Request) {
  try {
    const { broker, providerAddress } = await init0GClient();
    
    // Try to get account balance (account might not exist yet)
    try {
      const account = await broker.ledger.getLedger();
      const balance = ethers.formatEther(account.totalBalance);
      
      return NextResponse.json({
        success: true,
        balance,
        balanceWei: account.totalBalance.toString(),
        providerAddress,
        accountExists: true,
      });
    } catch (error) {
      // Account doesn't exist yet
      return NextResponse.json({
        success: true,
        balance: "0",
        balanceWei: "0",
        providerAddress,
        accountExists: false,
      });
    }
  } catch (err: any) {
    console.error("❌ Balance check error:", err);
    return NextResponse.json(
      { 
        success: false,
        error: err.message || "Failed to check balance"
      },
      { status: 500 }
    );
  }
}
