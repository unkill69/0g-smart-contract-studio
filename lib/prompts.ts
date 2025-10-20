export interface ContractSettings {
  name: string;
  symbol: string;
  decimals?: number;
  supply?: string;
  [key: string]: any;
}

export function generateContractPrompt(
  template: string,
  network: string,
  settings: ContractSettings
): string {
  return `
Generate a ${template} smart contract for ${network}.
Configuration:
${JSON.stringify(settings, null, 2)}

Requirements:
- Use Solidity ^0.8.0
- Include comprehensive comments
- Follow best practices and security patterns
- Include events for important state changes
- Add proper access control where needed

Return ONLY valid JSON in this exact format:
{
  "solidity": [{"path": "Contract.sol", "content": "..."}],
  "tests": [{"path": "test.js", "content": "..."}],
  "deployScript": "<deployment steps>",
  "securityNotes": "<summary of security considerations>",
  "gasEstimate": "<approximate gas cost>"
}
  `.trim();
}

export function generateAuditPrompt(contractCode: string): string {
  return `
You are a professional Solidity security auditor. Analyze the following smart contract code for vulnerabilities, security risks, and best practice violations.

Return ONLY valid JSON in this exact format:
{
  "issues": [
    {
      "name": "Issue name",
      "severity": "Critical|High|Medium|Low|Info",
      "description": "Detailed description",
      "lines": "Line numbers or range"
    }
  ],
  "score": <number 0-100>,
  "summary": "Overall security assessment"
}

Smart Contract Code:
${contractCode}
  `.trim();
}
