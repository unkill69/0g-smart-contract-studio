"use client";
import { useState } from "react";
import { Shield, Loader2, AlertTriangle, CheckCircle, Info } from "lucide-react";
import { getSeverityColor } from "@/lib/utils";
import type { AuditResult } from "@/lib/types";

interface AuditViewerProps {
  contractCode?: string;
  onResult: (result: AuditResult) => void;
}

export default function AuditViewer({ contractCode, onResult }: AuditViewerProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [auditResult, setAuditResult] = useState<AuditResult | null>(null);

  const handleAudit = async () => {
    if (!contractCode) {
      setError("No contract code available to audit");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contractCode }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to audit contract");
      }

      setAuditResult(data);
      onResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "Critical":
      case "High":
        return <AlertTriangle className="w-5 h-5" />;
      case "Medium":
        return <Info className="w-5 h-5" />;
      case "Low":
      case "Info":
        return <CheckCircle className="w-5 h-5" />;
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Audit Button */}
      {!auditResult && (
        <div className="p-6 border border-gray-200 rounded-xl bg-white shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-6 h-6 text-green-500" />
            <h2 className="font-semibold text-xl text-gray-900">Security Audit</h2>
          </div>
          <p className="text-gray-600 mb-4">
            Run an AI-powered security audit on your generated contract using GPT-OSS-120B via 0G Compute.
          </p>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm mb-4">
              {error}
            </div>
          )}

          <button
            onClick={handleAudit}
            disabled={loading || !contractCode}
            className="w-full bg-gradient-to-r from-green-500 to-teal-600 text-white px-6 py-3 rounded-lg hover:from-green-600 hover:to-teal-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-all flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Auditing with 0G Compute...
              </>
            ) : (
              <>
                <Shield className="w-5 h-5" />
                Run Security Audit
              </>
            )}
          </button>
        </div>
      )}

      {/* Audit Results */}
      {auditResult && (
        <div className="p-6 border border-gray-200 rounded-xl bg-white shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield className="w-6 h-6 text-green-500" />
              <h2 className="font-semibold text-xl text-gray-900">Audit Results</h2>
            </div>
            {auditResult.score !== undefined && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Security Score:</span>
                <span className={`text-2xl font-bold ${
                  auditResult.score >= 80 ? "text-green-600" :
                  auditResult.score >= 60 ? "text-yellow-600" :
                  "text-red-600"
                }`}>
                  {auditResult.score}/100
                </span>
              </div>
            )}
          </div>

          {auditResult.summary && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Summary</h3>
              <p className="text-sm text-blue-800">{auditResult.summary}</p>
            </div>
          )}

          {auditResult.issues && auditResult.issues.length > 0 ? (
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">Issues Found</h3>
              {auditResult.issues.map((issue, idx) => (
                <div
                  key={idx}
                  className={`p-4 border rounded-lg ${getSeverityColor(issue.severity)}`}
                >
                  <div className="flex items-start gap-3">
                    {getSeverityIcon(issue.severity)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold">{issue.name}</h4>
                        <span className="text-xs px-2 py-1 rounded-full bg-white border">
                          {issue.severity}
                        </span>
                      </div>
                      <p className="text-sm mb-2">{issue.description}</p>
                      {issue.lines && (
                        <p className="text-xs opacity-75">Lines: {issue.lines}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center">
              <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-green-800 font-medium">No issues found!</p>
            </div>
          )}

          {auditResult.raw && (
            <details className="text-sm">
              <summary className="cursor-pointer text-gray-600 hover:text-gray-900">
                View Raw Response
              </summary>
              <pre className="mt-2 bg-gray-50 p-4 rounded-lg overflow-x-auto whitespace-pre-wrap">
                {auditResult.raw}
              </pre>
            </details>
          )}

          <button
            onClick={() => {
              setAuditResult(null);
              setError(null);
            }}
            className="text-sm text-gray-600 hover:text-gray-900 underline"
          >
            Run Another Audit
          </button>
        </div>
      )}
    </div>
  );
}
