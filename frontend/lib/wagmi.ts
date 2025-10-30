import { http, createConfig } from 'wagmi'
import { mainnet, sepolia, hardhat, localhost } from 'wagmi/chains'
import { injected, walletConnect } from 'wagmi/connectors'

// Configure chains
export const chains = [localhost, sepolia, mainnet, hardhat] as const

// Create wagmi config
export const config = createConfig({
  chains: [localhost, sepolia, mainnet, hardhat],
  connectors: [
    injected(),
  ],
  transports: {
    [localhost.id]: http(),
    [sepolia.id]: http(),
    [mainnet.id]: http(),
    [hardhat.id]: http(),
  },
})
