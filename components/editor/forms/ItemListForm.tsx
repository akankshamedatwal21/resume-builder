'use client'

import { useState } from 'react'
import { PlusIcon, ChevronDownIcon, ChevronUpIcon, Trash2Icon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props<T> {
  items: T[]
  onChange: (items: T[]) => void
  createNew: () => T
  getLabel: (item: T) => string
  renderFields: (item: T, onChange: (item: T) => void) => React.ReactNode
  addLabel?: string
}

export default function ItemListForm<T extends { id: string }>({
  items,
  onChange,
  createNew,
  getLabel,
  renderFields,
  addLabel = 'Add item',
}: Props<T>) {
  const [expanded, setExpanded] = useState<string | null>(items.length === 0 ? null : items[items.length - 1]?.id ?? null)

  function add() {
    const newItem = createNew()
    onChange([...items, newItem])
    setExpanded(newItem.id)
  }

  function update(id: string, updated: T) {
    onChange(items.map(i => i.id === id ? updated : i))
  }

  function remove(id: string) {
    onChange(items.filter(i => i.id !== id))
    if (expanded === id) setExpanded(null)
  }

  return (
    <div className="space-y-2">
      {items.map(item => (
        <div key={item.id} className="border border-gray-200 rounded-lg overflow-hidden">
          <div
            className="flex items-center justify-between px-3 py-2 bg-gray-50 cursor-pointer"
            onClick={() => setExpanded(expanded === item.id ? null : item.id)}
          >
            <span className="text-xs font-medium text-gray-700 truncate flex-1 mr-2">
              {getLabel(item) || 'Untitled'}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={e => { e.stopPropagation(); remove(item.id) }}
                className="text-gray-300 hover:text-red-400 transition-colors p-0.5"
              >
                <Trash2Icon className="w-3.5 h-3.5" />
              </button>
              {expanded === item.id
                ? <ChevronUpIcon className="w-3.5 h-3.5 text-gray-400" />
                : <ChevronDownIcon className="w-3.5 h-3.5 text-gray-400" />
              }
            </div>
          </div>
          {expanded === item.id && (
            <div className="p-3 space-y-2 border-t border-gray-100">
              {renderFields(item, updated => update(item.id, updated))}
            </div>
          )}
        </div>
      ))}

      <button
        onClick={add}
        className="w-full flex items-center justify-center gap-1.5 border border-dashed border-gray-200 rounded-lg py-2 text-xs text-gray-400 hover:text-blue-500 hover:border-blue-300 transition-colors"
      >
        <PlusIcon className="w-3.5 h-3.5" />
        {addLabel}
      </button>
    </div>
  )
}
