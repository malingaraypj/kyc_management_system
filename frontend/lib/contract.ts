export const KYC_CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS as `0x${string}`;

export const KYC_ABI = [
  // Events
  {
    "anonymous": false,
    "inputs": [
      {"indexed": true, "internalType": "address", "name": "adminAddress", "type": "address"}
    ],
    "name": "AdminAdded",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {"indexed": true, "internalType": "address", "name": "adminAddress", "type": "address"}
    ],
    "name": "AdminRemoved",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {"indexed": true, "internalType": "string", "name": "kycId", "type": "string"},
      {"indexed": true, "internalType": "address", "name": "bank", "type": "address"}
    ],
    "name": "AuthAdded",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {"indexed": true, "internalType": "string", "name": "kycId", "type": "string"},
      {"indexed": true, "internalType": "address", "name": "bank", "type": "address"}
    ],
    "name": "AuthRevoked",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {"indexed": true, "internalType": "address", "name": "bankAddress", "type": "address"},
      {"indexed": false, "internalType": "string", "name": "name", "type": "string"},
      {"indexed": false, "internalType": "uint256", "name": "id", "type": "uint256"}
    ],
    "name": "BankAdded",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {"indexed": true, "internalType": "string", "name": "kycId", "type": "string"},
      {"indexed": false, "internalType": "string", "name": "name", "type": "string"},
      {"indexed": false, "internalType": "string", "name": "pan", "type": "string"}
    ],
    "name": "CustomerAdded",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {"indexed": true, "internalType": "string", "name": "kycId", "type": "string"},
      {"indexed": false, "internalType": "uint256", "name": "status", "type": "uint256"},
      {"indexed": false, "internalType": "string", "name": "remarks", "type": "string"}
    ],
    "name": "KycStatusUpdated",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {"indexed": true, "internalType": "address", "name": "from", "type": "address"},
      {"indexed": true, "internalType": "address", "name": "to", "type": "address"}
    ],
    "name": "OwnerChanged",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {"indexed": true, "internalType": "string", "name": "kycId", "type": "string"},
      {"indexed": false, "internalType": "string", "name": "recordType", "type": "string"},
      {"indexed": false, "internalType": "string", "name": "recordData", "type": "string"}
    ],
    "name": "RecordUpdated",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {"indexed": true, "internalType": "address", "name": "bank", "type": "address"},
      {"indexed": true, "internalType": "string", "name": "kycId", "type": "string"}
    ],
    "name": "RequestAdded",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {"indexed": true, "internalType": "address", "name": "bank", "type": "address"},
      {"indexed": true, "internalType": "string", "name": "kycId", "type": "string"},
      {"indexed": false, "internalType": "bool", "name": "approved", "type": "bool"}
    ],
    "name": "RequestManaged",
    "type": "event"
  },
  {
    "anonymous": false,
    "inputs": [
      {"indexed": true, "internalType": "address", "name": "bank", "type": "address"},
      {"indexed": true, "internalType": "string", "name": "kycId", "type": "string"}
    ],
    "name": "RequestRemoved",
    "type": "event"
  },
  // View Functions
  {
    "inputs": [],
    "name": "owner",
    "outputs": [{"internalType": "address", "name": "", "type": "address"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "address", "name": "", "type": "address"}],
    "name": "isAdmin",
    "outputs": [{"internalType": "bool", "name": "", "type": "bool"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "address", "name": "", "type": "address"}],
    "name": "isBank",
    "outputs": [{"internalType": "bool", "name": "", "type": "bool"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "string", "name": "_kycId", "type": "string"}],
    "name": "isCustomerRegistered",
    "outputs": [{"internalType": "bool", "name": "", "type": "bool"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "string", "name": "_pan", "type": "string"}],
    "name": "isPanRegistered",
    "outputs": [{"internalType": "bool", "name": "", "type": "bool"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getAllCustomersCount",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getAllBanksCount",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "string", "name": "_kycId", "type": "string"}],
    "name": "getCustomerDetails",
    "outputs": [
      {"internalType": "string", "name": "kycId", "type": "string"},
      {"internalType": "string", "name": "name", "type": "string"},
      {"internalType": "string", "name": "pan", "type": "string"},
      {"internalType": "uint256", "name": "kycStatus", "type": "uint256"},
      {"internalType": "bytes32", "name": "vcHash", "type": "bytes32"}
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "address", "name": "_address", "type": "address"}],
    "name": "getBankByAddress",
    "outputs": [
      {"internalType": "string", "name": "bName", "type": "string"},
      {"internalType": "address", "name": "addr", "type": "address"},
      {"internalType": "bool", "name": "isApproved", "type": "bool"}
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "string", "name": "_kycId", "type": "string"}],
    "name": "getCustomerRecordsCount",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "string", "name": "_kycId", "type": "string"},
      {"internalType": "uint256", "name": "index", "type": "uint256"}
    ],
    "name": "getCustomerRecord",
    "outputs": [
      {"internalType": "string", "name": "bName", "type": "string"},
      {"internalType": "string", "name": "data", "type": "string"},
      {"internalType": "uint256", "name": "time", "type": "uint256"}
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "string", "name": "_kycId", "type": "string"}],
    "name": "getKycHistoryCount",
    "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "string", "name": "_kycId", "type": "string"},
      {"internalType": "uint256", "name": "index", "type": "uint256"}
    ],
    "name": "getKycHistoryEntry",
    "outputs": [
      {"internalType": "string", "name": "bName", "type": "string"},
      {"internalType": "string", "name": "remarks", "type": "string"},
      {"internalType": "uint256", "name": "status", "type": "uint256"},
      {"internalType": "uint256", "name": "time", "type": "uint256"}
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "string", "name": "_kycId", "type": "string"},
      {"internalType": "address", "name": "_bankAddress", "type": "address"}
    ],
    "name": "isBankAuthorized",
    "outputs": [{"internalType": "bool", "name": "", "type": "bool"}],
    "stateMutability": "view",
    "type": "function"
  },
  // Write Functions - Admin
  {
    "inputs": [{"internalType": "address", "name": "_address", "type": "address"}],
    "name": "addAdmin",
    "outputs": [{"internalType": "bool", "name": "", "type": "bool"}],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "address", "name": "_address", "type": "address"}],
    "name": "removeAdmin",
    "outputs": [{"internalType": "bool", "name": "", "type": "bool"}],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "string", "name": "_bName", "type": "string"},
      {"internalType": "address", "name": "_addr", "type": "address"}
    ],
    "name": "addBank",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "string", "name": "_name", "type": "string"},
      {"internalType": "string", "name": "_pan", "type": "string"},
      {"internalType": "string", "name": "_kycId", "type": "string"},
      {"internalType": "string", "name": "_ipfsAadhar", "type": "string"},
      {"internalType": "string", "name": "_ipfsPan", "type": "string"},
      {"internalType": "bytes32", "name": "_vcHash", "type": "bytes32"}
    ],
    "name": "addCustomer",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "string", "name": "_kycId", "type": "string"},
      {"internalType": "address", "name": "_bankAddress", "type": "address"},
      {"internalType": "bool", "name": "response", "type": "bool"}
    ],
    "name": "manageRequest",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "string", "name": "_kycId", "type": "string"},
      {"internalType": "address", "name": "_bankAddress", "type": "address"}
    ],
    "name": "addAuth",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "string", "name": "_kycId", "type": "string"},
      {"internalType": "address", "name": "_bankAddress", "type": "address"}
    ],
    "name": "revokeAuth",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  // Write Functions - Bank
  {
    "inputs": [{"internalType": "string", "name": "_kycId", "type": "string"}],
    "name": "addRequest",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [{"internalType": "string", "name": "_kycId", "type": "string"}],
    "name": "removeRequest",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "string", "name": "_kycId", "type": "string"},
      {"internalType": "string", "name": "_bName", "type": "string"},
      {"internalType": "string", "name": "_remarks", "type": "string"},
      {"internalType": "uint256", "name": "_timeStamp", "type": "uint256"},
      {"internalType": "uint256", "name": "_verdict", "type": "uint256"},
      {"internalType": "bytes32", "name": "_vcHash", "type": "bytes32"}
    ],
    "name": "updateKycStatus",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "string", "name": "_kycId", "type": "string"},
      {"internalType": "string", "name": "_recordType", "type": "string"},
      {"internalType": "string", "name": "_recordData", "type": "string"}
    ],
    "name": "updateRecord",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
] as const;
