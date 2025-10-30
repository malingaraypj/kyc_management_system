# Quick Start Guide

## 🚀 Your KYC DApp is Ready!

The development server is now running at **http://localhost:3000**

## What You Have

### ✅ Complete Fullstack DApp
- **Smart Contract**: Solidity-based KYC management system
- **Frontend**: Modern Next.js 14 application with Web3 integration
- **UI**: Beautiful, responsive design with Tailwind CSS
- **Web3**: wagmi + viem for blockchain interaction

### 🎯 Three User Dashboards

1. **Admin Dashboard** (`/admin`)
   - Add banks and customers
   - Manage authorization requests
   - Full system control

2. **Bank Dashboard** (`/bank`)
   - Request customer access
   - Update KYC verification status
   - Add remarks and verdicts

3. **Customer Lookup** (`/customer`)
   - Search customers by KYC ID
   - View verification status
   - Check history and records

## Next Steps

### 1. Deploy Smart Contract

You need to deploy the KYC smart contract before the dapp can function.

**Quick Deploy with Hardhat:**
```bash
# Install Hardhat
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox

# Initialize Hardhat
npx hardhat init

# Copy contract
cp contracts/KYC.sol contracts/

# Start local blockchain
npx hardhat node

# In another terminal, deploy
npx hardhat run scripts/deploy.js --network localhost
```

**Or use Foundry:**
```bash
# Install Foundry
curl -L https://foundry.paradigm.xyz | bash
foundryup

# Start local blockchain
anvil

# Deploy
forge create contracts/KYC.sol:KYC \
  --rpc-url http://localhost:8545 \
  --private-key 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
```

### 2. Update Contract Address

After deployment, copy the contract address and update:

```bash
# Edit frontend/.env.local
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourDeployedContractAddress
```

Then restart the dev server:
```bash
cd frontend
npm run dev
```

### 3. Connect Wallet

1. Install MetaMask browser extension
2. Connect to localhost network (Chain ID: 31337)
3. Import test accounts from Hardhat/Anvil
4. Connect wallet on the dapp

### 4. Test the Application

**As Owner/Admin:**
1. Navigate to Admin panel
2. Add a bank (use another test wallet address)
3. Add a customer with KYC ID and PAN

**As Bank:**
1. Switch to bank wallet in MetaMask
2. Navigate to Bank panel
3. Request access to customer
4. Admin approves request
5. Update customer KYC status

**As Public User:**
1. Navigate to Customer Lookup
2. Search by KYC ID
3. View customer details and status

## Project Structure

```
blockchain_fullstack_dapp/
├── contracts/
│   └── KYC.sol                    # Smart contract
├── frontend/
│   ├── app/
│   │   ├── page.tsx              # Home page
│   │   ├── admin/page.tsx        # Admin dashboard
│   │   ├── bank/page.tsx         # Bank dashboard
│   │   └── customer/page.tsx     # Customer lookup
│   ├── components/
│   │   ├── providers.tsx         # Web3 providers
│   │   └── wallet-connect.tsx    # Wallet button
│   └── lib/
│       ├── contract.ts           # Contract ABI
│       └── wagmi.ts              # Web3 config
├── README.md                      # Full documentation
├── DEPLOYMENT.md                  # Deployment guide
└── start.ps1                      # Startup script
```

## Common Issues

### "Cannot connect wallet"
- Ensure MetaMask is installed
- Check you're on the correct network (localhost/testnet)
- Contract must be deployed first

### "Transaction failed"
- Verify you have the correct role (admin/bank)
- Check you have enough ETH for gas
- Ensure customer/bank is registered

### "Customer not found"
- Customer must be added by admin first
- Check KYC ID spelling
- Use exact KYC ID as entered

## Features Overview

### Smart Contract Features
- ✅ Role-based access control (Owner, Admin, Bank)
- ✅ Customer KYC management
- ✅ Bank authorization workflow
- ✅ Document hash storage (IPFS integration)
- ✅ Verifiable credentials support
- ✅ Complete audit trail
- ✅ Custom error handling
- ✅ Event emissions for all actions

### Frontend Features
- ✅ Wallet connection (MetaMask)
- ✅ Role detection and routing
- ✅ Real-time blockchain data
- ✅ Transaction status feedback
- ✅ Form validation
- ✅ Responsive design
- ✅ Dark mode UI
- ✅ Error handling

## KYC Status Codes

- **0** - Not Initiated (gray)
- **1** - Accepted (green)
- **2** - Rejected (red)
- **3** - Revoked (orange)

## Test Data Example

### Test Customer
```
Name: John Doe
PAN: ABCDE1234F
KYC ID: KYC001
IPFS Aadhar: QmXXX... (optional)
IPFS PAN: QmYYY... (optional)
```

### Test Bank
```
Name: Test Bank
Address: 0x70997970C51812dc3A010C7d01b50e0d17dc79C8
```

## Useful Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Resources

- **Next.js Docs**: https://nextjs.org/docs
- **wagmi Docs**: https://wagmi.sh
- **Tailwind CSS**: https://tailwindcss.com
- **Hardhat Docs**: https://hardhat.org/docs
- **Foundry Book**: https://book.getfoundry.sh

## Support

For detailed documentation, see:
- `README.md` - Complete project documentation
- `DEPLOYMENT.md` - Deployment instructions

## What's Next?

1. ✅ Deploy smart contract to testnet (Sepolia)
2. ✅ Test all features thoroughly
3. ✅ Add your own customizations
4. ✅ Set up IPFS for document storage
5. ✅ Deploy frontend to Vercel/Netlify
6. ✅ Audit smart contract
7. ✅ Deploy to mainnet

---

**Happy Building! 🎉**

Your KYC Management DApp is ready for development and testing.
