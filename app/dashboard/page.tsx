import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import ResumeList from '@/components/dashboard/ResumeList'
import type { Resume } from '@/types/resume'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: resumes } = await supabase
    .from('resumes')
    .select('*')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false })

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Resumes</h1>
          <p className="mt-1 text-sm text-gray-500">
            {resumes?.length ?? 0} resume{resumes?.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>
      <ResumeList initialResumes={(resumes ?? []) as Resume[]} userId={user.id} />
    </div>
  )
}
