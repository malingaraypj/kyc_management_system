# KYC Management DApp

A decentralized KYC (Know Your Customer) management system built with Solidity smart contracts and Next.js frontend.

## Features

### Role-Based Access Control

#### Owner/Admin
- Add and remove admins
- Register new banks
- Add customer KYC records
- Manage authorization requests from banks
- Grant/revoke bank access to customer data

#### Bank
- Request access to customer KYC data
- Update KYC verification status (Accept/Reject/Revoke)
- Add remarks and verification details
- View authorized customer records

#### Public
- Search and view basic customer KYC information
- Check KYC status
- View verification history (if authorized)

### Key Features
- **Blockchain Security**: All records stored on Ethereum blockchain
- **IPFS Integration**: Document hashes stored on IPFS
- **Verifiable Credentials**: Support for VC hash storage
- **Audit Trail**: Complete KYC history tracking
- **Multi-signature Workflow**: Admin approval required for bank access

## Tech Stack

### Smart Contract
- Solidity ^0.8.24
- Hardhat/Foundry for development
- Custom error handling
- Event-driven architecture

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- wagmi v2 for Web3 integration
- viem for Ethereum interactions
- TanStack Query for state management

## Project Structure

```
blockchain_fullstack_dapp/
├── contracts/
│   └── KYC.sol                 # Main KYC smart contract
├── frontend/
│   ├── app/
│   │   ├── page.tsx           # Home page with role detection
│   │   ├── admin/
│   │   │   └── page.tsx       # Admin dashboard
│   │   ├── bank/
│   │   │   └── page.tsx       # Bank dashboard
│   │   └── customer/
│   │       └── page.tsx       # Customer lookup
│   ├── components/
│   │   ├── providers.tsx      # Web3 providers
│   │   └── wallet-connect.tsx # Wallet connection component
│   └── lib/
│       ├── contract.ts        # Contract ABI and address
│       └── wagmi.ts           # Wagmi configuration
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- MetaMask or another Web3 wallet
- Access to Ethereum network (local/testnet/mainnet)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd blockchain_fullstack_dapp
```

2. **Install frontend dependencies**
```bash
cd frontend
npm install
```

3. **Configure environment**
```bash
cp .env.example .env.local
```

Edit `.env.local` and add your contract address:
```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourContractAddress
```

4. **Deploy the smart contract**

Using Hardhat:
```bash
# Install Hardhat
npm install --save-dev hardhat

# Initialize Hardhat project in contracts directory
npx hardhat

# Deploy script
npx hardhat run scripts/deploy.js --network localhost
```

Using Foundry:
```bash
# Install Foundry
curl -L https://foundry.paradigm.xyz | bash
foundryup

# Compile
forge build

# Deploy
forge create contracts/KYC.sol:KYC --private-key <your-private-key>
```

5. **Run the development server**
```bash
cd frontend
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage Guide

### For Admins

1. **Connect Wallet**: Connect your admin wallet (must be added by owner)
2. **Add Banks**: Register bank addresses with names
3. **Add Customers**: Register customers with KYC ID, PAN, and documents
4. **Manage Requests**: Approve or reject bank access requests

### For Banks

1. **Connect Wallet**: Connect your bank wallet (must be registered by admin)
2. **Request Access**: Submit request to access customer KYC data
3. **Update KYC**: After approval, update customer verification status
4. **Add Remarks**: Provide verification details and comments

### For Public Users

1. **Search Customers**: Enter KYC ID to search
2. **View Status**: See basic customer information and KYC status
3. **Check History**: View verification history (if authorized)

## Smart Contract Functions

### Admin Functions
- `addAdmin(address)` - Add new admin
- `removeAdmin(address)` - Remove admin
- `addBank(string, address)` - Register new bank
- `addCustomer(...)` - Register new customer
- `manageRequest(string, address, bool)` - Approve/reject access requests
- `addAuth(string, address)` - Grant bank authorization
- `revokeAuth(string, address)` - Revoke bank authorization

### Bank Functions
- `addRequest(string)` - Request customer access
- `removeRequest(string)` - Cancel access request
- `updateKycStatus(...)` - Update customer KYC verification
- `updateRecord(...)` - Update customer records

### View Functions
- `getCustomerDetails(string)` - Get customer information
- `getCustomerRecordsCount(string)` - Get document count
- `getKycHistoryCount(string)` - Get history count
- `isCustomerRegistered(string)` - Check if customer exists
- `isBankAuthorized(string, address)` - Check authorization

## KYC Status Codes

- `0` - Not Initiated
- `1` - Accepted
- `2` - Rejected
- `3` - Revoked

## Security Considerations

1. **Private Keys**: Never commit private keys or mnemonic phrases
2. **Environment Variables**: Keep `.env.local` out of version control
3. **Contract Verification**: Verify contract on Etherscan after deployment
4. **Access Control**: Only authorized addresses can perform admin/bank functions
5. **IPFS Hashes**: Store sensitive documents on IPFS, only hashes on-chain

## Development

### Running Tests
```bash
# Smart contract tests (Hardhat)
npx hardhat test

# Smart contract tests (Foundry)
forge test
```

### Building for Production
```bash
cd frontend
npm run build
npm start
```

## Network Configuration

### Local Development (Hardhat)
```javascript
// hardhat.config.js
networks: {
  localhost: {
    url: "http://127.0.0.1:8545"
  }
}
```

### Testnet (Sepolia)
Update wagmi config to use Sepolia RPC endpoint and deploy contract to Sepolia.

### Mainnet
Configure mainnet RPC and deploy with proper gas settings.

## Troubleshooting

### Wallet Connection Issues
- Ensure MetaMask is installed
- Check network matches contract deployment
- Verify contract address in `.env.local`

### Transaction Failures
- Check you have sufficient ETH for gas
- Verify you have correct role permissions
- Ensure customer/bank already registered

### Contract Read Errors
- Verify contract address is correct
- Check you're on the right network
- Ensure you have authorization for protected functions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License

## Support

For issues and questions, please open an issue on GitHub.
