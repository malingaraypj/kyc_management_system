'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAccount, useReadContract } from 'wagmi'
import { KYC_ABI, KYC_CONTRACT_ADDRESS } from '@/lib/contract'
import { WalletConnect } from '@/components/wallet-connect'

const KYC_STATUS = {
  0: { label: 'Not Initiated', color: 'text-gray-400 bg-gray-500/10 border-gray-500/30' },
  1: { label: 'Accepted', color: 'text-green-400 bg-green-500/10 border-green-500/30' },
  2: { label: 'Rejected', color: 'text-red-400 bg-red-500/10 border-red-500/30' },
  3: { label: 'Revoked', color: 'text-orange-400 bg-orange-500/10 border-orange-500/30' },
}

export default function CustomerPage() {
  const { address } = useAccount()
  const [kycId, setKycId] = useState('')
  const [searchKycId, setSearchKycId] = useState('')

  const { data: customerDetails, isLoading, error } = useReadContract({
    address: KYC_CONTRACT_ADDRESS,
    abi: KYC_ABI,
    functionName: 'getCustomerDetails',
    args: searchKycId ? [searchKycId] : undefined,
  })

  const { data: recordsCount } = useReadContract({
    address: KYC_CONTRACT_ADDRESS,
    abi: KYC_ABI,
    functionName: 'getCustomerRecordsCount',
    args: searchKycId ? [searchKycId] : undefined,
  })

  const { data: historyCount } = useReadContract({
    address: KYC_CONTRACT_ADDRESS,
    abi: KYC_ABI,
    functionName: 'getKycHistoryCount',
    args: searchKycId ? [searchKycId] : undefined,
  })

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSearchKycId(kycId)
  }

  const kycStatus = customerDetails?.[3] !== undefined 
    ? KYC_STATUS[Number(customerDetails[3]) as keyof typeof KYC_STATUS]
    : null

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-4">
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                KYC Management
              </Link>
              <span className="px-3 py-1 text-xs bg-green-500/20 text-green-400 rounded-full border border-green-500/30">
                Customer Lookup
              </span>
            </div>
            <WalletConnect />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-200 mb-2">Customer Lookup</h1>
          <p className="text-slate-400">Search and view customer KYC information</p>
        </div>

        {/* Search Form */}
        <div className="max-w-2xl mb-8">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <form onSubmit={handleSearch} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Customer KYC ID
                </label>
                <input
                  type="text"
                  value={kycId}
                  onChange={(e) => setKycId(e.target.value)}
                  placeholder="Enter KYC ID to search"
                  className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
              >
                Search Customer
              </button>
            </form>
          </div>
        </div>

        {/* Results */}
        {searchKycId && (
          <div className="max-w-4xl">
            {isLoading && (
              <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-slate-600 border-t-green-400"></div>
                <p className="text-slate-400 mt-4">Loading customer details...</p>
              </div>
            )}

            {error && (
              <div className="bg-slate-800 border border-red-500/30 rounded-xl p-8">
                <div className="flex items-center gap-3 mb-4">
                  <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <h3 className="text-lg font-semibold text-red-400">Error Loading Customer</h3>
                </div>
                <p className="text-slate-400 text-sm">
                  {error.message.includes('CustomerNotFound') 
                    ? 'Customer not found. Please check the KYC ID and try again.'
                    : error.message.includes('NotAuthorized')
                    ? 'You are not authorized to view this customer\'s details.'
                    : 'An error occurred while loading customer details.'}
                </p>
              </div>
            )}

            {!isLoading && !error && customerDetails && (
              <div className="space-y-6">
                {/* Customer Details Card */}
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold text-slate-200">Customer Details</h2>
                    {kycStatus && (
                      <span className={`px-3 py-1 text-sm rounded-lg border ${kycStatus.color}`}>
                        {kycStatus.label}
                      </span>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1">KYC ID</label>
                      <p className="text-slate-200 font-mono text-sm">{customerDetails[0]}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1">Name</label>
                      <p className="text-slate-200">{customerDetails[1]}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1">PAN</label>
                      <p className="text-slate-200 font-mono text-sm">{customerDetails[2]}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-400 mb-1">VC Hash</label>
                      <p className="text-slate-200 font-mono text-xs break-all">{customerDetails[4]}</p>
                    </div>
                  </div>
                </div>

                {/* Statistics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-500/10 rounded-lg">
                        <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm">Documents</p>
                        <p className="text-2xl font-bold text-slate-200">
                          {recordsCount ? recordsCount.toString() : '0'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-purple-500/10 rounded-lg">
                        <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm">History Entries</p>
                        <p className="text-2xl font-bold text-slate-200">
                          {historyCount ? historyCount.toString() : '0'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Info Box */}
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-6">
                  <div className="flex gap-3">
                    <svg className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <h4 className="text-blue-400 font-medium mb-1">Authorized Access Required</h4>
                      <p className="text-slate-400 text-sm">
                        To view complete customer records and history, you must be authorized by an admin or be an admin yourself.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
