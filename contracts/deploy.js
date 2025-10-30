// Hardhat deployment script for KYC contract
// Place this in scripts/deploy.js after initializing Hardhat

const hre = require("hardhat");

async function main() {
  console.log("==========================================");
  console.log("  Deploying KYC Management Contract");
  console.log("==========================================\n");

  // Get the deployer account
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with account:", deployer.address);
  console.log("Account balance:", (await hre.ethers.provider.getBalance(deployer.address)).toString());
  console.log("");

  // Deploy the contract
  console.log("Deploying KYC contract...");
  const KYC = await hre.ethers.getContractFactory("KYC");
  const kyc = await KYC.deploy();
  
  await kyc.waitForDeployment();
  const address = await kyc.getAddress();
  
  console.log("✅ KYC contract deployed successfully!");
  console.log("");
  console.log("==========================================");
  console.log("  Deployment Information");
  console.log("==========================================");
  console.log("Contract Address:", address);
  console.log("Deployer (Owner):", deployer.address);
  console.log("Network:", hre.network.name);
  console.log("");
  
  // Verify initial state
  const owner = await kyc.owner();
  const isAdmin = await kyc.isAdmin(deployer.address);
  console.log("Contract Owner:", owner);
  console.log("Is Deployer Admin:", isAdmin);
  console.log("");
  
  console.log("==========================================");
  console.log("  Next Steps");
  console.log("==========================================");
  console.log("1. Update frontend/.env.local:");
  console.log(`   NEXT_PUBLIC_CONTRACT_ADDRESS=${address}`);
  console.log("");
  console.log("2. Restart your frontend server:");
  console.log("   cd frontend");
  console.log("   npm run dev");
  console.log("");
  
  if (hre.network.name !== "localhost" && hre.network.name !== "hardhat") {
    console.log("3. Verify contract on Etherscan:");
    console.log(`   npx hardhat verify --network ${hre.network.name} ${address}`);
    console.log("");
  }
  
  console.log("==========================================");
  console.log("");
  
  // Save deployment info to file
  const fs = require('fs');
  const deploymentInfo = {
    network: hre.network.name,
    contractAddress: address,
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    blockNumber: await hre.ethers.provider.getBlockNumber()
  };
  
  const deploymentPath = `deployments/${hre.network.name}.json`;
  fs.mkdirSync('deployments', { recursive: true });
  fs.writeFileSync(deploymentPath, JSON.stringify(deploymentInfo, null, 2));
  console.log(`Deployment info saved to: ${deploymentPath}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
