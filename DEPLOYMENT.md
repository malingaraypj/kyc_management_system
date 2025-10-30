# Deployment Guide

## Smart Contract Deployment

### Option 1: Deploy with Hardhat

1. **Install Hardhat**
```bash
npm install --save-dev hardhat @nomicfoundation/hardhat-toolbox
```

2. **Initialize Hardhat project**
```bash
npx hardhat init
```

3. **Create deployment script**

Create `scripts/deploy.js`:
```javascript
const hre = require("hardhat");

async function main() {
  console.log("Deploying KYC contract...");
  
  const KYC = await hre.ethers.getContractFactory("KYC");
  const kyc = await KYC.deploy();
  
  await kyc.waitForDeployment();
  const address = await kyc.getAddress();
  
  console.log(`KYC contract deployed to: ${address}`);
  console.log(`Update your .env.local with:`);
  console.log(`NEXT_PUBLIC_CONTRACT_ADDRESS=${address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
```

4. **Configure hardhat.config.js**
```javascript
require("@nomicfoundation/hardhat-toolbox");
require('dotenv').config();

module.exports = {
  solidity: "0.8.24",
  networks: {
    localhost: {
      url: "http://127.0.0.1:8545"
    },
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL || "",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : []
    }
  }
};
```

5. **Deploy to localhost**
```bash
# Terminal 1: Start local node
npx hardhat node

# Terminal 2: Deploy
npx hardhat run scripts/deploy.js --network localhost
```

6. **Deploy to Sepolia testnet**
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

### Option 2: Deploy with Foundry

1. **Install Foundry**
```bash
curl -L https://foundry.paradigm.xyz | bash
foundryup
```

2. **Initialize Foundry project**
```bash
forge init
```

3. **Move contract**
```bash
cp contracts/KYC.sol src/
```

4. **Compile**
```bash
forge build
```

5. **Deploy to localhost**
```bash
# Terminal 1: Start Anvil
anvil

# Terminal 2: Deploy
forge create src/KYC.sol:KYC \
  --rpc-url http://localhost:8545 \
  --private-key 0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80
```

6. **Deploy to Sepolia**
```bash
forge create src/KYC.sol:KYC \
  --rpc-url $SEPOLIA_RPC_URL \
  --private-key $PRIVATE_KEY \
  --verify \
  --etherscan-api-key $ETHERSCAN_API_KEY
```

## Frontend Deployment

### Deploy to Vercel

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
cd frontend
vercel
```

4. **Set environment variables in Vercel dashboard**
- `NEXT_PUBLIC_CONTRACT_ADDRESS`: Your deployed contract address

5. **Deploy to production**
```bash
vercel --prod
```

### Deploy to Netlify

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Build the project**
```bash
cd frontend
npm run build
```

3. **Deploy**
```bash
netlify deploy
```

4. **Set environment variables in Netlify dashboard**
- `NEXT_PUBLIC_CONTRACT_ADDRESS`: Your deployed contract address

5. **Deploy to production**
```bash
netlify deploy --prod
```

## Environment Configuration

### Local Development
```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3
```

### Sepolia Testnet
```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourSepoliaContractAddress
```

### Mainnet (Production)
```env
NEXT_PUBLIC_CONTRACT_ADDRESS=0xYourMainnetContractAddress
```

## Post-Deployment Steps

1. **Update contract address**
   - Copy the deployed contract address
   - Update `.env.local` in frontend
   - Redeploy frontend if hosted

2. **Verify contract on Etherscan**
```bash
npx hardhat verify --network sepolia DEPLOYED_CONTRACT_ADDRESS
```

3. **Test contract functions**
   - Connect wallet to dapp
   - Test admin functions
   - Test bank functions
   - Test customer lookup

4. **Setup initial data**
   - Add admin addresses
   - Register banks
   - Add test customers

## Network RPC URLs

### Testnets
- **Sepolia**: `https://sepolia.infura.io/v3/YOUR_INFURA_KEY`
- **Goerli**: `https://goerli.infura.io/v3/YOUR_INFURA_KEY`

### Mainnet
- **Ethereum**: `https://mainnet.infura.io/v3/YOUR_INFURA_KEY`

### Get Infura Key
1. Sign up at https://infura.io
2. Create new project
3. Copy project ID

### Get Testnet ETH
- **Sepolia Faucet**: https://sepoliafaucet.com
- **Goerli Faucet**: https://goerlifaucet.com

## Security Checklist

- [ ] Never commit private keys
- [ ] Use environment variables for sensitive data
- [ ] Verify contract on Etherscan
- [ ] Test all functions on testnet first
- [ ] Audit smart contract before mainnet deployment
- [ ] Set up monitoring for contract events
- [ ] Keep admin keys in secure hardware wallet
- [ ] Document all admin addresses
- [ ] Set up multi-sig for owner functions (production)

## Troubleshooting

### Contract deployment fails
- Check you have sufficient ETH for gas
- Verify network configuration
- Ensure RPC URL is correct

### Frontend can't connect to contract
- Verify contract address in `.env.local`
- Check network matches contract deployment
- Ensure ABI is correct and up-to-date

### Transactions fail
- Check wallet is on correct network
- Verify you have the required role
- Ensure sufficient gas limit

## Monitoring

### Contract Events
Set up event listeners for:
- `BankAdded`
- `CustomerAdded`
- `RequestAdded`
- `KycStatusUpdated`

### Frontend Analytics
- User wallet connections
- Transaction success/failure rates
- Most used features
- Error tracking

## Maintenance

### Regular Tasks
- Monitor contract for unusual activity
- Backup critical data
- Update dependencies
- Review and rotate admin keys
- Update documentation
- Monitor gas prices and optimize

### Emergency Procedures
1. If vulnerability found:
   - Pause contract operations if possible
   - Notify all users
   - Deploy fixed version
   - Migrate data if necessary

2. If admin key compromised:
   - Transfer ownership immediately
   - Revoke compromised admin
   - Audit all recent transactions
   - Notify affected parties
