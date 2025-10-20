export interface ContractFile {
  path: string;
  content: string;
}

export interface GeneratedContract {
  solidity?: ContractFile[];
  tests?: ContractFile[];
  deployScript?: string;
  securityNotes?: string;
  gasEstimate?: string;
  raw?: string;
}

export interface AuditIssue {
  name: string;
  severity: "Critical" | "High" | "Medium" | "Low" | "Info";
  description: string;
  lines: string;
}

export interface AuditResult {
  issues?: AuditIssue[];
  score?: number;
  summary?: string;
  raw?: string;
}

export interface ContractFormData {
  template: string;
  network: string;
  name: string;
  symbol: string;
  decimals?: number;
  supply?: string;
}
