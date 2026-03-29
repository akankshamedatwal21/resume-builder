'use client'

import { useState } from 'react'
import { GlobeIcon, LockIcon, CopyIcon, CheckIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props {
  isPublic: boolean
  slug: string
  onChange: (isPublic: boolean) => void
}

export default function ShareToggle({ isPublic, slug, onChange }: Props) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const publicUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/resume/${slug}`

  async function copyLink() {
    await navigator.clipboard.writeText(publicUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        className={cn(
          'flex items-center gap-1.5 border rounded-lg px-3 py-1.5 text-xs font-medium transition-colors',
          isPublic
            ? 'border-green-200 bg-green-50 text-green-700 hover:bg-green-100'
            : 'border-gray-200 text-gray-700 hover:bg-gray-50'
        )}
      >
        {isPublic ? <GlobeIcon className="w-3.5 h-3.5" /> : <LockIcon className="w-3.5 h-3.5" />}
        {isPublic ? 'Public' : 'Private'}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-72 bg-white border border-gray-200 rounded-xl shadow-lg z-20 p-4">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Share settings</h4>

            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm text-gray-700">{isPublic ? 'Public' : 'Private'}</p>
                <p className="text-xs text-gray-400">
                  {isPublic ? 'Anyone with the link can view' : 'Only you can view'}
                </p>
              </div>
              <button
                onClick={() => onChange(!isPublic)}
                className={cn(
                  'relative inline-flex h-5 w-9 items-center rounded-full transition-colors',
                  isPublic ? 'bg-blue-600' : 'bg-gray-200'
                )}
              >
                <span className={cn('inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform', isPublic ? 'translate-x-4' : 'translate-x-0.5')} />
              </button>
            </div>

            {isPublic && (
              <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-2">
                <span className="flex-1 text-xs text-gray-500 truncate">{publicUrl}</span>
                <button
                  onClick={copyLink}
                  className="text-gray-400 hover:text-gray-600 flex-shrink-0"
                >
                  {copied ? <CheckIcon className="w-4 h-4 text-green-500" /> : <CopyIcon className="w-4 h-4" />}
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}
