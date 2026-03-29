import { createClient } from '@/lib/supabase/server'
import { notFound, redirect } from 'next/navigation'
import EditorLayout from '@/components/editor/EditorLayout'
import type { Resume, ResumeSection } from '@/types/resume'

export default async function EditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: resume } = await supabase
    .from('resumes')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)
    .single()

  if (!resume) notFound()

  const { data: sections } = await supabase
    .from('resume_sections')
    .select('*')
    .eq('resume_id', id)
    .order('order_index', { ascending: true })

  return (
    <EditorLayout
      resume={resume as Resume}
      initialSections={(sections ?? []) as ResumeSection[]}
    />
  )
}
