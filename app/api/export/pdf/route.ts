import { NextRequest, NextResponse } from 'next/server'
import chromium from '@sparticuz/chromium-min'
import puppeteer from 'puppeteer-core'
import { createClient } from '@/lib/supabase/server'
import type { Resume, ResumeSection } from '@/types/resume'

function renderResumeHtml(resume: Resume, sections: ResumeSection[]): string {
  const p = resume.personal_info
  const contact = [p.email, p.phone, p.location, p.website, p.linkedin].filter(Boolean).join(' · ')

  function dateRange(start: string, end: string, current: boolean) {
    return [start, current ? 'Present' : end].filter(Boolean).join(' – ')
  }

  function renderSections(sections: ResumeSection[]): string {
    return sections.map(section => {
      let content = ''

      if (section.section_type === 'summary') {
        content = `<p style="font-size:11px;color:#444;line-height:1.6;">${section.content as string}</p>`
      } else if (section.section_type === 'skills') {
        const items = section.content as { id: string; name: string; level: string }[]
        content = `<div style="display:flex;flex-wrap:wrap;gap:6px;">${items.map(i =>
          `<span style="background:#f3f4f6;padding:2px 8px;border-radius:4px;font-size:10px;">${i.name}${i.level ? ` · ${i.level}` : ''}</span>`
        ).join('')}</div>`
      } else if (section.section_type === 'experience') {
        const items = section.content as { id: string; position: string; company: string; location: string; start_date: string; end_date: string; is_current: boolean; description: string }[]
        content = items.map(i => `
          <div style="margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:baseline;">
              <div>
                <span style="font-size:11px;font-weight:600;">${i.position}</span>
                ${i.company ? `<span style="font-size:10px;color:#666;"> · ${i.company}</span>` : ''}
                ${i.location ? `<span style="font-size:10px;color:#888;"> · ${i.location}</span>` : ''}
              </div>
              <span style="font-size:10px;color:#888;">${dateRange(i.start_date, i.end_date, i.is_current)}</span>
            </div>
            ${i.description ? `<div style="margin-top:4px;">${i.description.split('\n').filter(Boolean).map(l =>
              `<div style="font-size:10px;color:#555;padding-left:12px;">• ${l.replace(/^[•\-]\s*/, '')}</div>`
            ).join('')}</div>` : ''}
          </div>`).join('')
      } else if (section.section_type === 'education') {
        const items = section.content as { id: string; institution: string; degree: string; field: string; start_date: string; end_date: string; is_current: boolean; gpa: string }[]
        content = items.map(i => `
          <div style="margin-bottom:8px;display:flex;justify-content:space-between;">
            <div>
              <div style="font-size:11px;font-weight:600;">${i.institution}</div>
              <div style="font-size:10px;color:#666;">${[i.degree, i.field].filter(Boolean).join(', ')}${i.gpa ? ` · GPA: ${i.gpa}` : ''}</div>
            </div>
            <span style="font-size:10px;color:#888;">${dateRange(i.start_date, i.end_date, i.is_current)}</span>
          </div>`).join('')
      } else if (section.section_type === 'certifications') {
        const items = section.content as { id: string; name: string; issuer: string; date: string }[]
        content = items.map(i => `
          <div style="margin-bottom:6px;display:flex;justify-content:space-between;">
            <div>
              <span style="font-size:11px;font-weight:600;">${i.name}</span>
              ${i.issuer ? `<span style="font-size:10px;color:#666;"> · ${i.issuer}</span>` : ''}
            </div>
            <span style="font-size:10px;color:#888;">${i.date}</span>
          </div>`).join('')
      } else if (section.section_type === 'languages') {
        const items = section.content as { id: string; language: string; proficiency: string }[]
        content = items.map(i => `<span style="font-size:10px;margin-right:12px;">${i.language}${i.proficiency ? ` (${i.proficiency})` : ''}</span>`).join('')
      } else if (section.section_type === 'projects') {
        const items = section.content as { id: string; name: string; technologies: string; start_date: string; end_date: string; description: string }[]
        content = items.map(i => `
          <div style="margin-bottom:8px;">
            <div style="display:flex;justify-content:space-between;">
              <span style="font-size:11px;font-weight:600;">${i.name}${i.technologies ? ` <span style="font-weight:400;color:#888;">· ${i.technologies}</span>` : ''}</span>
              <span style="font-size:10px;color:#888;">${dateRange(i.start_date, i.end_date, false)}</span>
            </div>
            ${i.description ? `<div style="font-size:10px;color:#555;margin-top:3px;">${i.description}</div>` : ''}
          </div>`).join('')
      } else {
        // Generic fallback
        const items = section.content as { id: string; title?: string; description?: string }[]
        if (Array.isArray(items)) {
          content = items.map(i => `<div style="font-size:10px;margin-bottom:4px;"><strong>${i.title ?? ''}</strong>${i.description ? ` — ${i.description}` : ''}</div>`).join('')
        }
      }

      return `
        <div style="margin-bottom:16px;">
          <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#222;border-bottom:1px solid #e5e7eb;padding-bottom:3px;margin-bottom:8px;">${section.title}</div>
          ${content}
        </div>`
    }).join('')
  }

  const headerStyle = resume.template_id === 'modern'
    ? `background:#2563eb;color:#fff;padding:28px 40px 20px;`
    : resume.template_id === 'creative'
    ? `background:#6d28d9;color:#fff;padding:28px 40px 20px;`
    : `padding:28px 40px 20px;border-bottom:2px solid #1f2937;`

  const nameColor = ['modern', 'creative'].includes(resume.template_id) ? '#fff' : '#111'
  const subColor = ['modern', 'creative'].includes(resume.template_id) ? 'rgba(255,255,255,0.8)' : '#666'
  const contactColor = ['modern', 'creative'].includes(resume.template_id) ? 'rgba(255,255,255,0.7)' : '#555'

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: system-ui, -apple-system, sans-serif; background: white; }
  @page { margin: 0; size: A4; }
</style>
</head>
<body>
  <div style="${headerStyle}">
    <div style="font-size:22px;font-weight:700;color:${nameColor};">${p.full_name || 'Your Name'}</div>
    ${p.summary_headline ? `<div style="font-size:12px;color:${subColor};margin-top:3px;">${p.summary_headline}</div>` : ''}
    ${contact ? `<div style="font-size:10px;color:${contactColor};margin-top:8px;">${contact}</div>` : ''}
  </div>
  <div style="padding:20px 40px;">
    ${renderSections(sections)}
  </div>
</body>
</html>`
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')

  if (!id) {
    return NextResponse.json({ error: 'id required' }, { status: 400 })
  }

  const supabase = await createClient()
  const { data: resume } = await supabase.from('resumes').select('*').eq('id', id).single()
  if (!resume) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const { data: sections } = await supabase
    .from('resume_sections').select('*').eq('resume_id', id).order('order_index')

  const html = renderResumeHtml(resume as Resume, (sections ?? []) as ResumeSection[])

  let browser
  try {
    browser = await puppeteer.launch({
      args: chromium.args,
      executablePath: process.env.CHROME_EXECUTABLE_PATH || await chromium.executablePath(
        'https://github.com/Sparticuz/chromium/releases/download/v131.0.1/chromium-v131.0.1-pack.tar'
      ),
      headless: true,
    })
    const page = await browser.newPage()
    await page.setContent(html, { waitUntil: 'networkidle0' })

    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '0', right: '0', bottom: '0', left: '0' },
    })

    return new NextResponse(pdf as unknown as BodyInit, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="resume.pdf"`,
      },
    })
  } catch (err) {
    console.error('PDF export error:', err)
    return NextResponse.json({ error: 'PDF generation failed' }, { status: 500 })
  } finally {
    if (browser) await browser.close()
  }
}
