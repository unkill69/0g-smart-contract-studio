"use client";
import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import type { GeneratedContract } from "@/lib/types";

interface ContractFormProps {
  onResult: (result: GeneratedContract) => void;
}

export default function ContractForm({ onResult }: ContractFormProps) {
  const [template, setTemplate] = useState("ERC20");
  const [network, setNetwork] = useState("evm");
  const [name, setName] = useState("");
  const [symbol, setSymbol] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    console.log("🚀 Generate button clicked");
    
    if (!name || !symbol) {
      setError("Please fill in all required fields");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      console.log("📤 Sending request to /api/generate");
      const requestBody = {
        template,
        network,
        settings: {
          name,
          symbol,
          decimals: 18,
          supply: "1000000",
        },
      };
      console.log("📦 Request body:", requestBody);

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });

      console.log("📥 Response status:", res.status);
      const data = await res.json();
      console.log("📄 Response data:", data);

      if (!res.ok) {
        throw new Error(data.error || "Failed to generate contract");
      }

      console.log("✅ Success! Calling onResult");
      onResult(data);
    } catch (err: any) {
      console.error("❌ Error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 border border-gray-200 rounded-xl bg-white shadow-sm space-y-6">
      <div className="flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-pink-500" />
        <h2 className="font-semibold text-xl text-gray-900">Generate Smart Contract</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Token Name *
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., MyToken"
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Symbol *
          </label>
          <input
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
            placeholder="e.g., MTK"
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Template
          </label>
          <select
            value={template}
            onChange={(e) => setTemplate(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
          >
            <option value="ERC20">ERC20 Token</option>
            <option value="ERC721">ERC721 NFT</option>
            <option value="Vault">Vault</option>
            <option value="Multisig">Multisig Wallet</option>
            <option value="DAO">DAO Governor</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Network
          </label>
          <select
            value={network}
            onChange={(e) => setNetwork(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent outline-none"
          >
            <option value="evm">EVM Compatible</option>
            <option value="0g-chain">0G Chain</option>
          </select>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-pink-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-all flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Generating with 0G Compute...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Generate Contract
          </>
        )}
      </button>
    </div>
  );
}
