import Link from 'next/link'

const FEATURES = [
  { title: '5 Professional Templates', desc: 'Classic, Modern, Minimal, Executive, Creative — pick the look that fits you.' },
  { title: 'Real-time Preview', desc: 'See changes as you type. What you see is what you get.' },
  { title: 'PDF & DOCX Export', desc: 'Download your resume in any format, ready to send.' },
  { title: 'Shareable Link', desc: 'Share a live hosted version of your resume with one click.' },
  { title: 'Import Existing Resume', desc: 'Upload a PDF or DOCX and we\'ll parse it into editable fields.' },
  { title: 'LinkedIn Import', desc: 'Export your LinkedIn profile as PDF and import it directly.' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-bold text-blue-600 text-lg">ResumeBuilder</span>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm text-gray-600 hover:text-gray-900">Sign in</Link>
            <Link href="/signup" className="text-sm bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 transition-colors">
              Get started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-bold text-gray-900 tracking-tight leading-tight">
          Build a resume that<br />
          <span className="text-blue-600">gets you hired</span>
        </h1>
        <p className="mt-4 text-lg text-gray-500 max-w-xl mx-auto">
          Create, customize, and share professional resumes in minutes.
          Multiple templates, real-time preview, PDF & DOCX export.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
          <Link
            href="/signup"
            className="bg-blue-600 text-white rounded-xl px-6 py-3 font-medium hover:bg-blue-700 transition-colors"
          >
            Create your resume — free
          </Link>
          <Link
            href="/login"
            className="border border-gray-200 text-gray-700 rounded-xl px-6 py-3 font-medium hover:bg-gray-50 transition-colors"
          >
            Sign in
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 py-16 border-t border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Everything you need</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map(f => (
            <div key={f.title} className="p-5 border border-gray-100 rounded-xl hover:border-blue-200 transition-colors">
              <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
              <p className="text-sm text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 mt-10 py-16 text-center text-white">
        <h2 className="text-3xl font-bold mb-3">Ready to build your resume?</h2>
        <p className="text-blue-100 mb-6">Free to use. No credit card required.</p>
        <Link href="/signup" className="bg-white text-blue-600 font-medium rounded-xl px-6 py-3 hover:bg-blue-50 transition-colors">
          Get started for free
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-6 text-center text-xs text-gray-400">
        ResumeBuilder — built with Next.js & Supabase
      </footer>
    </div>
  )
}
