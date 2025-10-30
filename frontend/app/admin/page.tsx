'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { KYC_ABI, KYC_CONTRACT_ADDRESS } from '@/lib/contract'
import { WalletConnect } from '@/components/wallet-connect'

export default function AdminPage() {
  const { address } = useAccount()
  const [activeTab, setActiveTab] = useState<'bank' | 'customer' | 'requests'>('bank')
  
  // Bank form state
  const [bankName, setBankName] = useState('')
  const [bankAddress, setBankAddress] = useState('')
  
  // Customer form state
  const [customerName, setCustomerName] = useState('')
  const [customerPan, setCustomerPan] = useState('')
  const [customerKycId, setCustomerKycId] = useState('')
  const [ipfsAadhar, setIpfsAadhar] = useState('')
  const [ipfsPan, setIpfsPan] = useState('')
  
  const { writeContract, data: hash, isPending, error } = useWriteContract()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  const handleAddBank = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!bankName || !bankAddress) return
    
    writeContract({
      address: KYC_CONTRACT_ADDRESS,
      abi: KYC_ABI,
      functionName: 'addBank',
      args: [bankName, bankAddress as `0x${string}`],
    })
  }

  const handleAddCustomer = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!customerName || !customerPan || !customerKycId) return
    
    writeContract({
      address: KYC_CONTRACT_ADDRESS,
      abi: KYC_ABI,
      functionName: 'addCustomer',
      args: [
        customerName,
        customerPan,
        customerKycId,
        ipfsAadhar || '',
        ipfsPan || '',
        '0x0000000000000000000000000000000000000000000000000000000000000000' as `0x${string}`
      ],
    })
  }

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
              <span className="px-3 py-1 text-xs bg-blue-500/20 text-blue-400 rounded-full border border-blue-500/30">
                Admin
              </span>
            </div>
            <WalletConnect />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-200 mb-2">Admin Dashboard</h1>
          <p className="text-slate-400">Manage banks, customers, and authorization requests</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-700">
          <button
            onClick={() => setActiveTab('bank')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'bank'
                ? 'text-blue-400 border-b-2 border-blue-400'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            Add Bank
          </button>
          <button
            onClick={() => setActiveTab('customer')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'customer'
                ? 'text-blue-400 border-b-2 border-blue-400'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            Add Customer
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'requests'
                ? 'text-blue-400 border-b-2 border-blue-400'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            Manage Requests
          </button>
        </div>

        {/* Tab Content */}
        <div className="max-w-2xl">
          {activeTab === 'bank' && (
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-slate-200 mb-6">Add New Bank</h2>
              <form onSubmit={handleAddBank} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Bank Name
                  </label>
                  <input
                    type="text"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    placeholder="Enter bank name"
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Bank Wallet Address
                  </label>
                  <input
                    type="text"
                    value={bankAddress}
                    onChange={(e) => setBankAddress(e.target.value)}
                    placeholder="0x..."
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={isPending || isConfirming}
                  className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-lg font-medium transition-colors"
                >
                  {isPending || isConfirming ? 'Adding Bank...' : 'Add Bank'}
                </button>
              </form>
              
              {error && (
                <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <p className="text-red-400 text-sm">Error: {error.message}</p>
                </div>
              )}
              
              {isSuccess && (
                <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                  <p className="text-green-400 text-sm">Bank added successfully!</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'customer' && (
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-slate-200 mb-6">Add New Customer</h2>
              <form onSubmit={handleAddCustomer} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Customer Name
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter customer name"
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    PAN Number
                  </label>
                  <input
                    type="text"
                    value={customerPan}
                    onChange={(e) => setCustomerPan(e.target.value)}
                    placeholder="Enter PAN number"
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent uppercase"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    KYC ID
                  </label>
                  <input
                    type="text"
                    value={customerKycId}
                    onChange={(e) => setCustomerKycId(e.target.value)}
                    placeholder="Enter unique KYC ID"
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    IPFS Aadhar Hash (Optional)
                  </label>
                  <input
                    type="text"
                    value={ipfsAadhar}
                    onChange={(e) => setIpfsAadhar(e.target.value)}
                    placeholder="Qm..."
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    IPFS PAN Hash (Optional)
                  </label>
                  <input
                    type="text"
                    value={ipfsPan}
                    onChange={(e) => setIpfsPan(e.target.value)}
                    placeholder="Qm..."
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isPending || isConfirming}
                  className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-lg font-medium transition-colors"
                >
                  {isPending || isConfirming ? 'Adding Customer...' : 'Add Customer'}
                </button>
              </form>
              
              {error && (
                <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <p className="text-red-400 text-sm">Error: {error.message}</p>
                </div>
              )}
              
              {isSuccess && (
                <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                  <p className="text-green-400 text-sm">Customer added successfully!</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'requests' && (
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-slate-200 mb-6">Manage Access Requests</h2>
              <p className="text-slate-400">
                Request management functionality will display pending requests from banks and allow you to approve or reject them.
              </p>
              <div className="mt-8 p-8 bg-slate-900/50 rounded-lg border border-slate-700 text-center">
                <p className="text-slate-500">No pending requests</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
