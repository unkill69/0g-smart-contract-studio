"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Wallet, RefreshCw, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

interface AccountStatus {
  balance: string;
  providerAddress: string;
  isSetup: boolean;
}

export function AccountSetup() {
  const [status, setStatus] = useState<AccountStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [setupSteps, setSetupSteps] = useState<string[]>([]);
  const [showSetup, setShowSetup] = useState(false);

  const checkBalance = async () => {
    try {
      const res = await fetch("/api/account/balance");
      const data = await res.json();

      if (data.success) {
        setStatus({
          balance: data.balance,
          providerAddress: data.providerAddress,
          isSetup: parseFloat(data.balance) >= 0.01,
        });
      } else {
        throw new Error(data.error);
      }
    } catch (err: any) {
      console.error("Balance check failed:", err);
      toast.error("Failed to check balance");
    }
  };

  const setupAccount = async () => {
    setLoading(true);
    setSetupSteps([]);
    setShowSetup(true);

    try {
      const res = await fetch("/api/account/setup", {
        method: "POST",
      });
      const data = await res.json();

      if (data.success) {
        setSetupSteps(data.steps);
        setStatus({
          balance: data.account.totalBalance,
          providerAddress: data.account.providerAddress,
          isSetup: true,
        });
        toast.success("Account setup complete!");
      } else {
        setSetupSteps(data.steps || ["❌ Setup failed"]);
        throw new Error(data.error);
      }
    } catch (err: any) {
      console.error("Setup failed:", err);
      toast.error(err.message || "Account setup failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkBalance();
  }, []);

  if (!status) {
    return (
      <div className="card">
        <div className="flex items-center justify-center py-4">
          <Loader2 className="w-5 h-5 animate-spin text-[#B75FFF]" />
          <span className="ml-2 text-gray-600">Checking account status...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Wallet className="w-5 h-5 text-[#B75FFF]" />
          <h3 className="text-lg font-semibold text-gray-900">0G Account Status</h3>
        </div>
        <button
          onClick={checkBalance}
          className="btn-secondary text-sm"
          disabled={loading}
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
        </button>
      </div>

      <div className="space-y-3">
        {/* Balance Display */}
        <div className="flex items-center justify-between p-3 bg-[#f5f0ff] rounded-lg border border-[#dcc5ff]">
          <span className="text-sm font-medium text-[#7b17b3]">Balance:</span>
          <span className="text-lg font-bold text-[#B75FFF]">
            {status.balance} 0G
          </span>
        </div>

        {/* Provider Address */}
        <div className="flex items-center justify-between p-3 bg-[#f5f0ff] rounded-lg border border-[#dcc5ff]">
          <span className="text-sm font-medium text-[#7b17b3]">Provider:</span>
          <code className="text-xs text-[#B75FFF]">
            {status.providerAddress.slice(0, 6)}...{status.providerAddress.slice(-4)}
          </code>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-2 p-3 bg-[#f5f0ff] rounded-lg border border-[#dcc5ff]">
          {status.isSetup ? (
            <>
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="text-sm font-medium text-green-700">
                Account ready for compute
              </span>
            </>
          ) : (
            <>
              <AlertCircle className="w-5 h-5 text-[#B75FFF]" />
              <span className="text-sm font-medium text-[#7b17b3]">
                Low balance - setup required
              </span>
            </>
          )}
        </div>

        {/* Setup Button */}
        {!status.isSetup && (
          <button
            onClick={setupAccount}
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                Setting up account...
              </>
            ) : (
              "Setup Account (Add 1 0G)"
            )}
          </button>
        )}

        {/* Setup Steps */}
        {showSetup && setupSteps.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg"
          >
            <h4 className="text-sm font-semibold text-blue-900 mb-2">
              Setup Progress:
            </h4>
            <div className="space-y-1">
              {setupSteps.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-sm text-blue-800"
                >
                  {step}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Info */}
        <div className="mt-4 p-3 bg-[#f5f0ff] border border-[#dcc5ff] rounded-lg">
          <p className="text-xs text-[#7b17b3]">
            <strong>Note:</strong> You need at least 0.01 0G in your account to use the compute network.
            The setup will automatically add 1 0G if your balance is low.
          </p>
        </div>
      </div>
    </div>
  );
}
