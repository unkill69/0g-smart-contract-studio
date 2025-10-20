"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { ContractTypeSelector } from "./ContractTypeSelector";
import { NewContractForm } from "./NewContractForm";
import ResultViewer from "./ResultViewer";
import AuditViewer from "./AuditViewer";
import type { GeneratedContract, AuditResult } from "@/lib/types";

interface ContractSpec {
  name: string;
  type: string;
  features: string[];
  parameters: Record<string, string>;
  description: string;
}

export function ContractGenerator() {
  const [step, setStep] = useState<"configure" | "generating" | "generated">(
    "configure"
  );
  const [spec, setSpec] = useState<ContractSpec>({
    name: "",
    type: "ERC20",
    features: [],
    parameters: {},
    description: "",
  });
  const [generatedContract, setGeneratedContract] =
    useState<GeneratedContract | null>(null);
  const [audit, setAudit] = useState<AuditResult | null>(null);

  const handleSpecChange = (newSpec: Partial<ContractSpec>) => {
    setSpec((prev) => ({ ...prev, ...newSpec }));
  };

  const handleGenerate = async () => {
    if (!spec.name.trim()) {
      toast.error("Please enter a contract name");
      return;
    }

    console.log("🚀 Starting contract generation");
    setStep("generating");

    try {
      // Build settings from spec
      const settings: Record<string, any> = {
        name: spec.parameters.tokenName || spec.parameters.collectionName || spec.name,
        symbol: spec.parameters.symbol || spec.name.substring(0, 3).toUpperCase(),
        decimals: 18,
        supply: spec.parameters.initialSupply || "1000000",
        features: spec.features,
        description: spec.description,
      };

      if (spec.parameters.baseURI) {
        settings.baseURI = spec.parameters.baseURI;
      }

      console.log("📦 Request settings:", settings);

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          template: spec.type,
          network: "evm",
          settings,
        }),
      });

      console.log("📥 Response status:", res.status);
      const data = await res.json();
      console.log("📄 Response data:", data);

      if (!res.ok) {
        throw new Error(data.error || "Failed to generate contract");
      }

      setGeneratedContract(data);
      setStep("generated");
      toast.success("Contract generated successfully!");
    } catch (error: any) {
      console.error("❌ Generation error:", error);
      toast.error(error.message || "Failed to generate contract");
      setStep("configure");
    }
  };

  const handleReset = () => {
    setStep("configure");
    setGeneratedContract(null);
    setAudit(null);
    setSpec({
      name: "",
      type: "ERC20",
      features: [],
      parameters: {},
      description: "",
    });
  };

  return (
    <div className="space-y-8">
      {/* Progress indicator */}
      <div className="flex items-center justify-center">
        <div className="flex items-center space-x-4">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
              step === "configure"
                ? "bg-[#B75FFF] text-white"
                : "bg-[#ede5ff] text-[#B75FFF]"
            }`}
          >
            1
          </div>
          <div
            className={`h-1 w-16 ${
              step !== "configure" ? "bg-[#B75FFF]" : "bg-gray-200"
            }`}
          />
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
              step === "generating"
                ? "bg-[#B75FFF] text-white"
                : step === "generated"
                ? "bg-[#ede5ff] text-[#B75FFF]"
                : "bg-gray-200 text-gray-500"
            }`}
          >
            2
          </div>
          <div
            className={`h-1 w-16 ${
              step === "generated" ? "bg-[#B75FFF]" : "bg-gray-200"
            }`}
          />
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
              step === "generated"
                ? "bg-[#B75FFF] text-white"
                : "bg-gray-200 text-gray-500"
            }`}
          >
            3
          </div>
        </div>
      </div>

      {/* Step content */}
      <motion.div
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        {step === "configure" && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-8">
              <ContractTypeSelector
                selectedType={spec.type}
                onTypeChange={(type) => handleSpecChange({ type })}
              />

              <NewContractForm
                spec={spec}
                onSpecChange={handleSpecChange}
                onGenerate={handleGenerate}
                isGenerating={false}
              />
            </div>

            <div className="lg:pl-8">
              <div className="sticky top-8">
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Contract Preview
                  </h3>
                  {spec.name ? (
                    <div className="space-y-4">
                      <div>
                        <span className="text-sm font-medium text-gray-500">
                          Name:
                        </span>
                        <p className="text-gray-900">{spec.name}</p>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-500">
                          Type:
                        </span>
                        <p className="text-gray-900">{spec.type}</p>
                      </div>
                      {spec.features.length > 0 && (
                        <div>
                          <span className="text-sm font-medium text-gray-500">
                            Features:
                          </span>
                          <div className="mt-1 flex flex-wrap gap-1">
                            {spec.features.map((feature) => (
                              <span key={feature} className="badge badge-primary">
                                {feature.replace("-", " ")}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {spec.description && (
                        <div>
                          <span className="text-sm font-medium text-gray-500">
                            Description:
                          </span>
                          <p className="text-gray-900 text-sm">
                            {spec.description}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm">
                      Configure your contract to see a preview
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === "generating" && (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="relative">
              <div className="h-16 w-16 animate-spin rounded-full border-4 border-[#dcc5ff] border-t-[#B75FFF]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-8 w-8 rounded-full bg-[#B75FFF]" />
              </div>
            </div>
            <h3 className="mt-6 text-lg font-semibold text-gray-900">
              Generating your smart contract
            </h3>
            <p className="mt-2 text-gray-600 text-center max-w-md">
              Our AI is analyzing your requirements and generating secure,
              optimized code using GPT-OSS-120B. This may take a few moments.
            </p>
            <div className="mt-4 text-sm text-gray-500">
              Powered by 0G Compute Network
            </div>
          </div>
        )}

        {step === "generated" && generatedContract && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">
                Generated Contract
              </h2>
              <button onClick={handleReset} className="btn-secondary">
                Generate New Contract
              </button>
            </div>

            <ResultViewer data={generatedContract} />

            {generatedContract.solidity &&
              generatedContract.solidity[0]?.content && (
                <AuditViewer
                  contractCode={generatedContract.solidity[0].content}
                  onResult={setAudit}
                />
              )}
          </div>
        )}
      </motion.div>
    </div>
  );
}
