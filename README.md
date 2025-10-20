# ⚡ 0G Smart Contract Studio

**AI-Powered Smart Contract Builder & Auditor**
Built entirely on **Next.js**, powered by the **0G Compute Network** and **GPT-OSS-120B**, with no separate backend required.


---

## 🚀 Overview

**0G Smart Contract Studio** is a decentralized web application that lets developers **generate**, **audit**, and **analyze** smart contracts directly through the **0G Compute Network** — without running any backend server.

It connects to **@0glabs/0g-serving-broker** to access decentralized AI inference powered by **GPT-OSS-120B**, providing trustless contract generation and auditing within your browser.

---

## 🧠 Core Features

### 💡 Smart Contract Generation

* Generate **ERC20**, **ERC721**, **ERC1155**, **DAO**, **DeFi**, **Multisig**, or **Custom** contracts
* Step-by-step parameter builder (name, symbol, decimals, supply, etc.)
* Auto-generates:

  * ✅ **Solidity code**
  * ⚙️ **Deployment script**
  * ⛽ **Gas estimation**
  * 🔒 **Security notes**

> After each generation, the app automatically provides **deployment steps**, **estimated gas costs**, and **a quick AI-based security summary**, so you can deploy confidently.

---

### 🧩 AI-Powered Smart Contract Audits

* On-demand auditing using **GPT-OSS-120B**
* Detects reentrancy, overflow, underflow, and logic flaws
* Returns risk level, score, and issue summary

---

### ⚙️ Fully Integrated with 0G Compute Network

* Runs decentralized inference via **@0glabs/0g-serving-broker@^0.5.4**
* 100% frontend-based — compute requests handled through **Next.js API Routes**

---

### 🪙 Wallet & Account Tools

* View 0G account balance
* Auto-setup and fund testnet accounts
* Manage private keys securely in `.env.local`

---

### 🖥️ Frontend-Only Architecture

* **Next.js 14 (App Router)**
* **TypeScript + TailwindCSS + Framer Motion**
* **Lucide Icons** for visual UI
* **Toast notifications** for async feedback

---

## 📁 Project Structure

```
0g-contract-studio/
├── app/
│   ├── page.tsx                 # Main UI
│   ├── layout.tsx               # Root layout
│   ├── globals.css              # Global styles
│   └── api/
│       ├── generate/route.ts    # Contract generation route (calls 0G Compute)
│       └── audit/route.ts       # Contract audit route
├── components/
│   ├── ContractForm.tsx         # User input for contract parameters
│   ├── ResultViewer.tsx         # Displays generated contract + summary
│   └── AuditViewer.tsx          # Displays AI audit results
├── lib/
│   ├── 0gClient.ts              # Broker initialization and setup
│   ├── prompts.ts               # Prompt templates for GPT-OSS-120B
│   ├── utils.ts                 # Utility helpers
│   └── types.ts                 # Shared TypeScript types
└── package.json
```

---

## ⚡ Quick Start

### 1️⃣ Install Dependencies

```bash
cd 0g-contract-studio
npm install
```

Core dependencies include:

* `@0glabs/0g-serving-broker@^0.5.4`
* `crypto-js@4.2.0`
* `@types/crypto-js@4.2.2`
* `ethers@6.15.0`

---

### 2️⃣ Environment Configuration

Create a `.env.local` file in the root:

```env
RPC_URL=https://evmrpc-testnet.0g.ai
PRIVATE_KEY=0xYOUR_PRIVATE_KEY_HERE
PROVIDER_GPT_OSS_120B=0xf07240Efa67755B5311bc75784a061eDB47165Dd
```

> ⚠️ **Security Tip:**
>
> * Never commit your `.env.local` file
> * Always use a **testnet wallet** for development

---

### 3️⃣ Run the App

```bash
npm run dev
```

Then open → [http://localhost:3000](http://localhost:3000)

---

## 🧩 How It Works

1. **User inputs contract parameters** (type, name, symbol, etc.)

2. The frontend calls **`/api/generate`**, which:

   * Connects to 0G Compute via `@0glabs/0g-serving-broker`
   * Requests inference from **GPT-OSS-120B**
   * Returns:

     * Solidity code
     * Deployment script
     * Gas estimate
     * Security notes

3. Optionally, users can audit the generated contract via **`/api/audit`**.

---

## 🔌 API Routes

### 🔨 `POST /api/generate`

**Request:**

```json
{
  "template": "ERC20",
  "network": "evm",
  "settings": {
    "name": "MyToken",
    "symbol": "MTK",
    "decimals": 18,
    "supply": "1000000"
  }
}
```

**Response:**

```json
{
  "solidity": [{ "path": "Contract.sol", "content": "..." }],
  "tests": [{ "path": "test.js", "content": "..." }],
  "deployScript": "...",
  "securityNotes": "...",
  "gasEstimate": "..."
}
```

---

### 🧮 `POST /api/audit`

**Request:**

```json
{
  "contractCode": "pragma solidity ^0.8.0; ..."
}
```

**Response:**

```json
{
  "issues": [
    {
      "name": "Reentrancy Risk",
      "severity": "High",
      "description": "...",
      "lines": "45-52"
    }
  ],
  "score": 85,
  "summary": "Overall assessment..."
}
```

---

## 🧱 Tech Stack

| Layer          | Technology                           |
| -------------- | ------------------------------------ |
| Framework      | **Next.js 14 (App Router)**          |
| Language       | **TypeScript**                       |
| Styling        | **TailwindCSS + Framer Motion**      |
| Blockchain SDK | **ethers.js v6**                     |
| Compute        | **@0glabs/0g-serving-broker v0.5.4** |
| AI Model       | **GPT-OSS-120B**                     |
| UI             | **Lucide Icons, Toast UI**           |

---

## 🔐 Security Practices

* Never share or commit private keys
* Use **testnet RPC URLs** only
* Review and verify contract output before mainnet deployment
* Disable logs in production

---

## 🧰 Build for Production

```bash
npm run build
npm start
```

---

## 🧑‍💻 Contributing

Pull Requests and feedback are welcome!
If you’re integrating a new template or model provider, please include a test JSON request for `/api/generate`.

---

## 🪞 References

* 🌐 [0G Network](https://0g.ai)
* 📘 [0G Compute SDK Docs](https://docs.0g.ai)
* 🧱 [Next.js Documentation](https://nextjs.org/docs)
* 💡 [Ethers.js v6 Docs](https://docs.ethers.org/v6/)

---


© 2025 — Built with ❤️ for the **0G Compute Ecosystem**
