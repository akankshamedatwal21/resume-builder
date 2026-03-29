'use client'

import { useState } from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'
import SectionItem from './SectionItem'
import AddSectionMenu from './AddSectionMenu'
import type { ResumeSection } from '@/types/resume'

interface Props {
  resumeId: string
  sections: ResumeSection[]
  onChange: (section: ResumeSection) => void
  onReorder: (sections: ResumeSection[]) => void
  onAdd: (section: Omit<ResumeSection, 'id'>) => void
  onDelete: (id: string) => void
}

export default function SectionList({ resumeId, sections, onChange, onReorder, onAdd, onDelete }: Props) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = sections.findIndex(s => s.id === active.id)
    const newIndex = sections.findIndex(s => s.id === over.id)
    const reordered = arrayMove(sections, oldIndex, newIndex).map((s, i) => ({ ...s, order_index: i }))
    onReorder(reordered)
  }

  return (
    <div className="p-4 space-y-2">
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={sections.map(s => s.id)} strategy={verticalListSortingStrategy}>
          {sections.map(section => (
            <SectionItem
              key={section.id}
              section={section}
              onChange={onChange}
              onDelete={onDelete}
            />
          ))}
        </SortableContext>
      </DndContext>

      <AddSectionMenu
        resumeId={resumeId}
        existingTypes={sections.map(s => s.section_type)}
        nextIndex={sections.length}
        onAdd={onAdd}
      />
    </div>
  )
}
