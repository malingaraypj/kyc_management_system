'use client'

import Link from 'next/link'
import { WalletConnect } from '@/components/wallet-connect'
import { useAccount, useReadContract } from 'wagmi'
import { KYC_ABI, KYC_CONTRACT_ADDRESS } from '@/lib/contract'

export default function Home() {
  const { address, isConnected } = useAccount()

  const { data: isAdmin } = useReadContract({
    address: KYC_CONTRACT_ADDRESS,
    abi: KYC_ABI,
    functionName: 'isAdmin',
    args: address ? [address] : undefined,
  })

  const { data: isBank } = useReadContract({
    address: KYC_CONTRACT_ADDRESS,
    abi: KYC_ABI,
    functionName: 'isBank',
    args: address ? [address] : undefined,
  })

  const { data: owner } = useReadContract({
    address: KYC_CONTRACT_ADDRESS,
    abi: KYC_ABI,
    functionName: 'owner',
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                KYC Management
              </h1>
            </div>
            <WalletConnect />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!isConnected ? (
          <div className="text-center py-20">
            <div className="mb-8">
              <svg className="mx-auto h-24 w-24 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-slate-200 mb-4">
              Welcome to KYC Management System
            </h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto">
              Connect your wallet to access the KYC management platform. Different features are available based on your role.
            </p>
          </div>
        ) : (
          <div>
            {/* Role Badge */}
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-sm text-slate-300">
                  Role: {address === owner ? 'Owner' : isAdmin ? 'Admin' : isBank ? 'Bank' : 'Public'}
                </span>
              </div>
            </div>

            {/* Dashboard Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Admin Panel */}
              {isAdmin && (
                <Link href="/admin" className="group">
                  <div className="p-6 bg-slate-800 border border-slate-700 rounded-xl hover:border-blue-500 transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/20">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-blue-500/10 rounded-lg">
                        <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                      </div>
                      <svg className="w-5 h-5 text-slate-500 group-hover:text-blue-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-200 mb-2">Admin Panel</h3>
                    <p className="text-slate-400 text-sm">
                      Manage banks, customers, and authorization requests
                    </p>
                  </div>
                </Link>
              )}

              {/* Bank Panel */}
              {isBank && (
                <Link href="/bank" className="group">
                  <div className="p-6 bg-slate-800 border border-slate-700 rounded-xl hover:border-purple-500 transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/20">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-purple-500/10 rounded-lg">
                        <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      </div>
                      <svg className="w-5 h-5 text-slate-500 group-hover:text-purple-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-200 mb-2">Bank Panel</h3>
                    <p className="text-slate-400 text-sm">
                      Request access, update KYC status, and manage customer records
                    </p>
                  </div>
                </Link>
              )}

              {/* Customer Lookup */}
              <Link href="/customer" className="group">
                <div className="p-6 bg-slate-800 border border-slate-700 rounded-xl hover:border-green-500 transition-all duration-200 hover:shadow-lg hover:shadow-green-500/20">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-green-500/10 rounded-lg">
                      <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <svg className="w-5 h-5 text-slate-500 group-hover:text-green-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-200 mb-2">Customer Lookup</h3>
                  <p className="text-slate-400 text-sm">
                    Search and view customer KYC information
                  </p>
                </div>
              </Link>
            </div>

            {/* Info Cards */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-slate-800/50 border border-slate-700 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-slate-400">Security</h4>
                    <p className="text-lg font-semibold text-slate-200">Blockchain</p>
                  </div>
                </div>
                <p className="text-sm text-slate-500 mt-2">
                  Secured by smart contracts on Ethereum
                </p>
              </div>

              <div className="p-6 bg-slate-800/50 border border-slate-700 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-slate-400">Privacy</h4>
                    <p className="text-lg font-semibold text-slate-200">IPFS Storage</p>
                  </div>
                </div>
                <p className="text-sm text-slate-500 mt-2">
                  Documents stored securely on IPFS
                </p>
              </div>

              <div className="p-6 bg-slate-800/50 border border-slate-700 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-slate-400">Compliance</h4>
                    <p className="text-lg font-semibold text-slate-200">Verified</p>
                  </div>
                </div>
                <p className="text-sm text-slate-500 mt-2">
                  Verifiable credentials support
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
