"use client";
import { useState } from "react";
import { Copy, Check, FileCode, TestTube, Rocket, Shield, Fuel } from "lucide-react";
import type { GeneratedContract } from "@/lib/types";

interface ResultViewerProps {
  data: GeneratedContract;
}

export default function ResultViewer({ data }: ResultViewerProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (text: string, index: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  if (data.raw) {
    return (
      <div className="p-6 border border-gray-200 rounded-xl bg-white shadow-sm">
        <h2 className="font-semibold text-xl text-gray-900 mb-4">Generated Output</h2>
        <pre className="text-sm bg-gray-50 p-4 rounded-lg overflow-x-auto whitespace-pre-wrap">
          {data.raw}
        </pre>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Solidity Files */}
      {data.solidity && data.solidity.length > 0 && (
        <div className="p-6 border border-gray-200 rounded-xl bg-white shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <FileCode className="w-6 h-6 text-[#B75FFF]" />
            <h2 className="font-semibold text-xl text-gray-900">Smart Contract Code</h2>
          </div>
          {data.solidity.map((file, idx) => (
            <div key={idx} className="mb-4 last:mb-0">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">{file.path}</span>
                <button
                  onClick={() => handleCopy(file.content, idx)}
                  className="flex items-center gap-1 text-sm text-gray-600 hover:text-[#B75FFF] transition-colors"
                >
                  {copiedIndex === idx ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <pre className="text-sm bg-gray-50 p-4 rounded-lg overflow-x-auto">
                <code>{file.content}</code>
              </pre>
            </div>
          ))}
        </div>
      )}

      {/* Test Files */}
      {data.tests && data.tests.length > 0 && (
        <div className="p-6 border border-gray-200 rounded-xl bg-white shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <TestTube className="w-6 h-6 text-purple-500" />
            <h2 className="font-semibold text-xl text-gray-900">Test Files</h2>
          </div>
          {data.tests.map((file, idx) => (
            <div key={idx} className="mb-4 last:mb-0">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">{file.path}</span>
                <button
                  onClick={() => handleCopy(file.content, 1000 + idx)}
                  className="flex items-center gap-1 text-sm text-gray-600 hover:text-purple-500 transition-colors"
                >
                  {copiedIndex === 1000 + idx ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <pre className="text-sm bg-gray-50 p-4 rounded-lg overflow-x-auto">
                <code>{file.content}</code>
              </pre>
            </div>
          ))}
        </div>
      )}

      {/* Additional Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {data.deployScript && (
          <div className="p-4 border border-gray-200 rounded-xl bg-white shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Rocket className="w-5 h-5 text-blue-500" />
              <h3 className="font-semibold text-gray-900">Deployment</h3>
            </div>
            <p className="text-sm text-gray-600 whitespace-pre-wrap">{data.deployScript}</p>
          </div>
        )}

        {data.securityNotes && (
          <div className="p-4 border border-gray-200 rounded-xl bg-white shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-green-500" />
              <h3 className="font-semibold text-gray-900">Security Notes</h3>
            </div>
            <p className="text-sm text-gray-600 whitespace-pre-wrap">{data.securityNotes}</p>
          </div>
        )}

        {data.gasEstimate && (
          <div className="p-4 border border-gray-200 rounded-xl bg-white shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Fuel className="w-5 h-5 text-orange-500" />
              <h3 className="font-semibold text-gray-900">Gas Estimate</h3>
            </div>
            <p className="text-sm text-gray-600 whitespace-pre-wrap">{data.gasEstimate}</p>
          </div>
        )}
      </div>
    </div>
  );
}
