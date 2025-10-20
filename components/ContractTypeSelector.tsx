"use client";

import { motion } from "framer-motion";
import {
  Coins,
  Image,
  Box,
  TrendingUp,
  Users,
  Shield,
  Code2,
} from "lucide-react";

const contractTypes = [
  {
    type: "ERC20" as const,
    name: "ERC20 Token",
    description: "Fungible tokens for currencies, utility tokens, and governance",
    icon: Coins,
    color: "primary",
    examples: ["Utility Token", "Governance Token", "Reward Token"],
  },
  {
    type: "ERC721" as const,
    name: "ERC721 NFT",
    description: "Non-fungible tokens for art, collectibles, and unique assets",
    icon: Image,
    color: "purple",
    examples: ["Art Collection", "Gaming Assets", "Certificates"],
  },
  {
    type: "ERC1155" as const,
    name: "ERC1155 Multi-Token",
    description: "Multi-token standard for gaming, fractional ownership",
    icon: Box,
    color: "blue",
    examples: ["Gaming Items", "Fractional NFTs", "Multi-Assets"],
  },
  {
    type: "DeFi" as const,
    name: "DeFi Protocol",
    description: "Decentralized finance contracts for staking, yield farming",
    icon: TrendingUp,
    color: "success",
    examples: ["Staking Pool", "Yield Farm", "Liquidity Mining"],
  },
  {
    type: "DAO" as const,
    name: "DAO Governance",
    description: "Decentralized autonomous organization with voting and treasury",
    icon: Users,
    color: "warning",
    examples: ["Community DAO", "Investment DAO", "Protocol DAO"],
  },
  {
    type: "Multisig" as const,
    name: "Multisig Wallet",
    description: "Multi-signature wallet with time-locks and recovery",
    icon: Shield,
    color: "danger",
    examples: ["Team Wallet", "Treasury", "Escrow"],
  },
  {
    type: "Custom" as const,
    name: "Custom Contract",
    description: "Custom business logic contract with advanced features",
    icon: Code2,
    color: "gray",
    examples: ["Business Logic", "Marketplace", "Oracle"],
  },
];

const colorClasses = {
  primary: "border-[#dcc5ff] bg-[#f5f0ff] text-[#B75FFF] hover:border-[#caa5ff]",
  purple: "border-purple-200 bg-purple-50 text-purple-600 hover:border-purple-300",
  blue: "border-blue-200 bg-blue-50 text-blue-600 hover:border-blue-300",
  success: "border-green-200 bg-green-50 text-green-600 hover:border-green-300",
  warning: "border-yellow-200 bg-yellow-50 text-yellow-600 hover:border-yellow-300",
  danger: "border-red-200 bg-red-50 text-red-600 hover:border-red-300",
  gray: "border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-300",
};

const selectedColorClasses = {
  primary: "border-[#B75FFF] bg-[#ede5ff] ring-2 ring-[#B75FFF]",
  purple: "border-purple-500 bg-purple-100 ring-2 ring-purple-500",
  blue: "border-blue-500 bg-blue-100 ring-2 ring-blue-500",
  success: "border-green-500 bg-green-100 ring-2 ring-green-500",
  warning: "border-yellow-500 bg-yellow-100 ring-2 ring-yellow-500",
  danger: "border-red-500 bg-red-100 ring-2 ring-red-500",
  gray: "border-gray-500 bg-gray-100 ring-2 ring-gray-500",
};

interface ContractTypeSelectorProps {
  selectedType: string;
  onTypeChange: (type: string) => void;
}

export function ContractTypeSelector({
  selectedType,
  onTypeChange,
}: ContractTypeSelectorProps) {
  return (
    <div className="card">
      <h2 className="text-lg font-semibold text-gray-900 mb-6">
        Choose Contract Type
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {contractTypes.map((contractType, index) => (
          <motion.button
            key={contractType.type}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            onClick={() => onTypeChange(contractType.type)}
            className={`relative rounded-lg border-2 p-4 text-left transition-all hover:shadow-md ${
              selectedType === contractType.type
                ? selectedColorClasses[
                    contractType.color as keyof typeof selectedColorClasses
                  ]
                : `border-gray-200 bg-white hover:border-gray-300`
            }`}
          >
            <div className="flex items-start space-x-3">
              <div
                className={`rounded-lg p-2 ${
                  selectedType === contractType.type
                    ? "bg-white/50"
                    : colorClasses[contractType.color as keyof typeof colorClasses]
                        .split(" ")[1]
                }`}
              >
                <contractType.icon className="h-6 w-6" />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-gray-900">
                  {contractType.name}
                </h3>
                <p className="mt-1 text-xs text-gray-600">
                  {contractType.description}
                </p>

                <div className="mt-2 flex flex-wrap gap-1">
                  {contractType.examples.map((example) => (
                    <span
                      key={example}
                      className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-800"
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {selectedType === contractType.type && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-[#B75FFF] flex items-center justify-center"
              >
                <svg
                  className="h-4 w-4 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
