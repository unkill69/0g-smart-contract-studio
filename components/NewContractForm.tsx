"use client";

import { useState } from "react";

interface ContractSpec {
  name: string;
  type: string;
  features: string[];
  parameters: Record<string, string>;
  description: string;
}

interface NewContractFormProps {
  spec: ContractSpec;
  onSpecChange: (newSpec: Partial<ContractSpec>) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

const featuresByType: Record<string, string[]> = {
  ERC20: ["mintable", "burnable", "pausable", "permit", "votes"],
  ERC721: ["mintable", "burnable", "enumerable", "uri-storage", "royalties"],
  ERC1155: ["mintable", "burnable", "pausable", "supply-tracking"],
  DeFi: ["staking", "rewards", "liquidity-pool", "yield-farming", "time-lock"],
  DAO: ["voting", "treasury", "proposals", "time-lock", "delegation"],
  Multisig: ["multi-signature", "time-lock", "recovery", "daily-limit"],
  Custom: ["ownable", "pausable", "upgradeable", "access-control"],
};

export function NewContractForm({
  spec,
  onSpecChange,
  onGenerate,
  isGenerating,
}: NewContractFormProps) {
  const handleFeatureToggle = (feature: string) => {
    const newFeatures = spec.features.includes(feature)
      ? spec.features.filter((f) => f !== feature)
      : [...spec.features, feature];
    onSpecChange({ features: newFeatures });
  };

  const handleParameterChange = (key: string, value: string) => {
    onSpecChange({
      parameters: {
        ...spec.parameters,
        [key]: value,
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Contract Details */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Contract Details
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contract Name *
            </label>
            <input
              type="text"
              value={spec.name}
              onChange={(e) => onSpecChange({ name: e.target.value })}
              placeholder="e.g., MyToken, NFTCollection"
              className="input"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={spec.description}
              onChange={(e) => onSpecChange({ description: e.target.value })}
              placeholder="Describe your contract's purpose and functionality"
              rows={3}
              className="textarea"
            />
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Features</h3>
        <div className="grid grid-cols-2 gap-2">
          {featuresByType[spec.type]?.map((feature) => (
            <label key={feature} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={spec.features.includes(feature)}
                onChange={() => handleFeatureToggle(feature)}
                className="rounded border-gray-300 text-[#B75FFF] focus:ring-[#B75FFF]"
              />
              <span className="ml-2 text-sm text-gray-700 capitalize">
                {feature.replace("-", " ")}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Parameters */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Parameters</h3>
        <div className="space-y-4">
          {spec.type === "ERC20" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Token Name
                </label>
                <input
                  type="text"
                  value={spec.parameters.tokenName || ""}
                  onChange={(e) =>
                    handleParameterChange("tokenName", e.target.value)
                  }
                  placeholder="My Token"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Symbol
                </label>
                <input
                  type="text"
                  value={spec.parameters.symbol || ""}
                  onChange={(e) =>
                    handleParameterChange("symbol", e.target.value)
                  }
                  placeholder="MTK"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Initial Supply
                </label>
                <input
                  type="text"
                  value={spec.parameters.initialSupply || ""}
                  onChange={(e) =>
                    handleParameterChange("initialSupply", e.target.value)
                  }
                  placeholder="1000000"
                  className="input"
                />
              </div>
            </>
          )}

          {spec.type === "ERC721" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Collection Name
                </label>
                <input
                  type="text"
                  value={spec.parameters.collectionName || ""}
                  onChange={(e) =>
                    handleParameterChange("collectionName", e.target.value)
                  }
                  placeholder="My NFT Collection"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Symbol
                </label>
                <input
                  type="text"
                  value={spec.parameters.symbol || ""}
                  onChange={(e) =>
                    handleParameterChange("symbol", e.target.value)
                  }
                  placeholder="MNC"
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Base URI
                </label>
                <input
                  type="text"
                  value={spec.parameters.baseURI || ""}
                  onChange={(e) =>
                    handleParameterChange("baseURI", e.target.value)
                  }
                  placeholder="https://api.example.com/metadata/"
                  className="input"
                />
              </div>
            </>
          )}

          {!["ERC20", "ERC721"].includes(spec.type) && (
            <p className="text-sm text-gray-500">
              No additional parameters required for {spec.type}
            </p>
          )}
        </div>
      </div>

      {/* Generate Button */}
      <button
        onClick={onGenerate}
        disabled={!spec.name.trim() || isGenerating}
        className="btn-primary w-full"
      >
        {isGenerating ? "Generating..." : "Generate Contract"}
      </button>
    </div>
  );
}
