"use client";

import { Code2, Zap, Shield, Sparkles, ArrowRight, CheckCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#B75FFF] rounded-lg">
                <Code2 className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-[#B75FFF]">
                0G Smart Contract Studio
              </h1>
            </div>
            <Link
              href="/generate"
              className="btn-secondary text-sm"
            >
              Generate Contract
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#f5f0ff] border border-[#dcc5ff] rounded-full mb-6">
            <Zap className="w-4 h-4 text-[#B75FFF]" />
            <span className="text-sm font-medium text-[#7b17b3]">
              Powered by 0G Compute Network
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Generate Smart Contracts
            <br />
            <span className="text-[#B75FFF]">with AI</span>
          </h2>

          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Create secure, audited smart contracts in seconds using GPT-OSS-120B
            via the decentralized 0G Compute Network. No coding required.
          </p>

          <div className="flex items-center justify-center gap-4">
            <Link
              href="/generate"
              className="btn-primary inline-flex items-center gap-2"
            >
              Start Generating
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="https://0g.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Learn More
            </a>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="card text-center"
          >
            <div className="inline-flex p-3 bg-[#f5f0ff] rounded-lg mb-4">
              <Sparkles className="w-8 h-8 text-[#B75FFF]" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              AI-Powered Generation
            </h3>
            <p className="text-gray-600">
              Generate ERC20, ERC721, DeFi, DAO, and custom contracts using
              advanced AI models on the 0G network.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card text-center"
          >
            <div className="inline-flex p-3 bg-[#f5f0ff] rounded-lg mb-4">
              <Shield className="w-8 h-8 text-[#B75FFF]" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Security Audits
            </h3>
            <p className="text-gray-600">
              Automatic security analysis of generated contracts to identify
              vulnerabilities and best practices.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="card text-center"
          >
            <div className="inline-flex p-3 bg-[#f5f0ff] rounded-lg mb-4">
              <Zap className="w-8 h-8 text-[#B75FFF]" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Decentralized Compute
            </h3>
            <p className="text-gray-600">
              Powered by 0G's decentralized compute network for reliable,
              verifiable AI inference.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contract Types Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Supported Contract Types
          </h3>
          <p className="text-gray-600">
            Generate a wide variety of smart contracts for any use case
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "ERC20 Token",
            "ERC721 NFT",
            "ERC1155 Multi-Token",
            "DeFi Protocol",
            "DAO Governance",
            "Multisig Wallet",
            "Staking Contract",
            "Custom Logic",
          ].map((type, index) => (
            <motion.div
              key={type}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="p-4 bg-white border border-[#dcc5ff] rounded-lg text-center hover:border-[#B75FFF] transition-colors"
            >
              <CheckCircle className="w-6 h-6 text-[#B75FFF] mx-auto mb-2" />
              <span className="text-sm font-medium text-gray-700">{type}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-[#B75FFF] rounded-2xl p-12 text-center text-white"
        >
          <h3 className="text-3xl font-bold mb-4">
            Ready to Build Your Smart Contract?
          </h3>
          <p className="text-lg mb-8 opacity-90">
            Start generating secure, audited smart contracts in minutes
          </p>
          <Link
            href="/generate"
            className="inline-flex items-center gap-2 bg-white text-[#B75FFF] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Get Started Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-8">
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
