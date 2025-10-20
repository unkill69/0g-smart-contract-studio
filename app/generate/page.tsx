"use client";
import { Code2, Zap } from "lucide-react";
import { ContractGenerator } from "@/components/ContractGenerator";
import { AccountSetup } from "@/components/AccountSetup";
import { Toaster } from "react-hot-toast";
import Link from "next/link";

export default function GeneratePage() {

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="p-2 bg-[#B75FFF] rounded-lg">
                <Code2 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-[#B75FFF]">
                  0G Smart Contract Studio
                </h1>
                <p className="text-gray-600 text-sm mt-1">
                  Generate and audit smart contracts using GPT-OSS-120B via 0G Compute
                </p>
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Info Banner */}
        <div className="p-4 bg-[#f5f0ff] border border-[#dcc5ff] rounded-xl flex items-start gap-3">
          <Zap className="w-5 h-5 text-[#B75FFF] flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="text-gray-800 font-medium mb-1">
              Powered by 0G Compute Network
            </p>
            <p className="text-gray-600">
              This app connects directly to the 0G decentralized compute network using{" "}
              <code className="bg-white px-1.5 py-0.5 rounded text-[#B75FFF]">
                @0glabs/0g-serving-broker
              </code>{" "}
              to generate and audit smart contracts with GPT-OSS-120B.
            </p>
          </div>
        </div>

        {/* Account Setup */}
        <AccountSetup />

        {/* Contract Generator */}
        <ContractGenerator />
      </div>

      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#fff",
            color: "#363636",
          },
          success: {
            iconTheme: {
              primary: "#10b981",
              secondary: "#fff",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#fff",
            },
          },
        }}
      />

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-600">
          <p>
            Built with Next.js, TypeScript, and{" "}
            <a
              href="https://0g.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B75FFF] hover:text-[#a347e6] font-medium"
            >
              0G Labs
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}
