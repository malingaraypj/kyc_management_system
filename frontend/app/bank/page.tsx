'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { KYC_ABI, KYC_CONTRACT_ADDRESS } from '@/lib/contract'
import { WalletConnect } from '@/components/wallet-connect'

export default function BankPage() {
  const { address } = useAccount()
  const [activeTab, setActiveTab] = useState<'request' | 'update'>('request')
  
  // Request form state
  const [requestKycId, setRequestKycId] = useState('')
  
  // Update KYC form state
  const [kycId, setKycId] = useState('')
  const [bankName, setBankName] = useState('')
  const [remarks, setRemarks] = useState('')
  const [verdict, setVerdict] = useState<string>('1') // 1: Accepted, 2: Rejected, 3: Revoked
  
  const { writeContract, data: hash, isPending, error } = useWriteContract()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  const handleAddRequest = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!requestKycId) return
    
    writeContract({
      address: KYC_CONTRACT_ADDRESS,
      abi: KYC_ABI,
      functionName: 'addRequest',
      args: [requestKycId],
    })
  }

  const handleUpdateKycStatus = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!kycId || !bankName || !remarks) return
    
    const timestamp = BigInt(Math.floor(Date.now() / 1000))
    
    writeContract({
      address: KYC_CONTRACT_ADDRESS,
      abi: KYC_ABI,
      functionName: 'updateKycStatus',
      args: [
        kycId,
        bankName,
        remarks,
        timestamp,
        BigInt(verdict),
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
              <span className="px-3 py-1 text-xs bg-purple-500/20 text-purple-400 rounded-full border border-purple-500/30">
                Bank
              </span>
            </div>
            <WalletConnect />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-200 mb-2">Bank Dashboard</h1>
          <p className="text-slate-400">Request customer access and manage KYC verifications</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-700">
          <button
            onClick={() => setActiveTab('request')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'request'
                ? 'text-purple-400 border-b-2 border-purple-400'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            Request Access
          </button>
          <button
            onClick={() => setActiveTab('update')}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === 'update'
                ? 'text-purple-400 border-b-2 border-purple-400'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            Update KYC Status
          </button>
        </div>

        {/* Tab Content */}
        <div className="max-w-2xl">
          {activeTab === 'request' && (
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-slate-200 mb-6">Request Customer Access</h2>
              <p className="text-slate-400 text-sm mb-6">
                Request authorization to access customer KYC details. The admin will review and approve your request.
              </p>
              <form onSubmit={handleAddRequest} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Customer KYC ID
                  </label>
                  <input
                    type="text"
                    value={requestKycId}
                    onChange={(e) => setRequestKycId(e.target.value)}
                    placeholder="Enter customer KYC ID"
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                  <p className="text-slate-500 text-xs mt-2">
                    You must know the customer's KYC ID to request access
                  </p>
                </div>
                <button
                  type="submit"
                  disabled={isPending || isConfirming}
                  className="w-full px-4 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-lg font-medium transition-colors"
                >
                  {isPending || isConfirming ? 'Submitting Request...' : 'Request Access'}
                </button>
              </form>
              
              {error && (
                <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <p className="text-red-400 text-sm">Error: {error.message}</p>
                </div>
              )}
              
              {isSuccess && (
                <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                  <p className="text-green-400 text-sm">Access request submitted successfully!</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'update' && (
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <h2 className="text-xl font-semibold text-slate-200 mb-6">Update KYC Status</h2>
              <p className="text-slate-400 text-sm mb-6">
                Update the KYC verification status for customers you have been authorized to access.
              </p>
              <form onSubmit={handleUpdateKycStatus} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Customer KYC ID
                  </label>
                  <input
                    type="text"
                    value={kycId}
                    onChange={(e) => setKycId(e.target.value)}
                    placeholder="Enter customer KYC ID"
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Bank Name
                  </label>
                  <input
                    type="text"
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    placeholder="Enter your bank name"
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Verification Status
                  </label>
                  <select
                    value={verdict}
                    onChange={(e) => setVerdict(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                    <option value="1">Accepted</option>
                    <option value="2">Rejected</option>
                    <option value="3">Revoked</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Remarks
                  </label>
                  <textarea
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Enter verification remarks"
                    rows={4}
                    className="w-full px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={isPending || isConfirming}
                  className="w-full px-4 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-lg font-medium transition-colors"
                >
                  {isPending || isConfirming ? 'Updating Status...' : 'Update KYC Status'}
                </button>
              </form>
              
              {error && (
                <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <p className="text-red-400 text-sm">Error: {error.message}</p>
                </div>
              )}
              
              {isSuccess && (
                <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                  <p className="text-green-400 text-sm">KYC status updated successfully!</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
