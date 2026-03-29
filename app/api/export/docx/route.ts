import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import {
  Document, Packer, Paragraph, TextRun, HeadingLevel,
  AlignmentType, BorderStyle, Table, TableRow, TableCell, WidthType
} from 'docx'
import type {
  Resume, ResumeSection, ExperienceItem, EducationItem,
  SkillItem, ProjectItem, CertificationItem, LanguageItem
} from '@/types/resume'

function dateRange(start: string, end: string, current: boolean) {
  return [start, current ? 'Present' : end].filter(Boolean).join(' – ')
}

function buildSectionParagraphs(section: ResumeSection): Paragraph[] {
  const paras: Paragraph[] = [
    new Paragraph({
      text: section.title.toUpperCase(),
      heading: HeadingLevel.HEADING_2,
      thematicBreak: true,
      spacing: { before: 200, after: 100 },
    })
  ]

  switch (section.section_type) {
    case 'summary':
      paras.push(new Paragraph({ text: section.content as string, spacing: { after: 100 } }))
      break

    case 'experience':
      for (const item of section.content as ExperienceItem[]) {
        paras.push(new Paragraph({
          children: [
            new TextRun({ text: item.position, bold: true }),
            new TextRun({ text: item.company ? ` · ${item.company}` : '', color: '555555' }),
          ],
          spacing: { before: 120, after: 0 },
        }))
        paras.push(new Paragraph({
          text: dateRange(item.start_date, item.end_date, item.is_current),
          style: 'aside',
          spacing: { after: 60 },
        }))
        if (item.description) {
          item.description.split('\n').filter(Boolean).forEach(line => {
            paras.push(new Paragraph({
              text: (line.startsWith('•') || line.startsWith('-')) ? line.slice(1).trim() : line,
              bullet: { level: 0 },
              spacing: { after: 40 },
            }))
          })
        }
      }
      break

    case 'education':
      for (const item of section.content as EducationItem[]) {
        paras.push(new Paragraph({
          children: [new TextRun({ text: item.institution, bold: true })],
          spacing: { before: 120, after: 0 },
        }))
        paras.push(new Paragraph({
          text: [item.degree, item.field].filter(Boolean).join(', '),
          spacing: { after: 40 },
        }))
        paras.push(new Paragraph({
          text: dateRange(item.start_date, item.end_date, item.is_current),
          spacing: { after: 60 },
        }))
      }
      break

    case 'skills':
      paras.push(new Paragraph({
        text: (section.content as SkillItem[]).map(s => s.name).join(', '),
        spacing: { after: 100 },
      }))
      break

    case 'certifications':
      for (const item of section.content as CertificationItem[]) {
        paras.push(new Paragraph({
          children: [
            new TextRun({ text: item.name, bold: true }),
            new TextRun({ text: item.issuer ? ` · ${item.issuer}` : '', color: '555555' }),
            new TextRun({ text: item.date ? ` (${item.date})` : '', color: '555555' }),
          ],
          spacing: { before: 80, after: 40 },
        }))
      }
      break

    case 'languages':
      paras.push(new Paragraph({
        text: (section.content as LanguageItem[]).map(l => l.language + (l.proficiency ? ` (${l.proficiency})` : '')).join(', '),
        spacing: { after: 100 },
      }))
      break

    default:
      paras.push(new Paragraph({ text: JSON.stringify(section.content), spacing: { after: 100 } }))
  }

  return paras
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'id required' }, { status: 400 })

  const supabase = await createClient()
  const { data: resume } = await supabase.from('resumes').select('*').eq('id', id).single()
  if (!resume) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const { data: sections } = await supabase
    .from('resume_sections').select('*').eq('resume_id', id).order('order_index')

  const r = resume as Resume
  const p = r.personal_info

  const contactLine = [p.email, p.phone, p.location, p.website, p.linkedin].filter(Boolean).join(' | ')

  const doc = new Document({
    sections: [{
      children: [
        new Paragraph({
          text: p.full_name || 'Your Name',
          heading: HeadingLevel.HEADING_1,
          alignment: AlignmentType.CENTER,
        }),
        ...(p.summary_headline ? [new Paragraph({ text: p.summary_headline, alignment: AlignmentType.CENTER, spacing: { after: 40 } })] : []),
        new Paragraph({ text: contactLine, alignment: AlignmentType.CENTER, spacing: { after: 200 } }),
        ...((sections ?? []) as ResumeSection[]).flatMap(buildSectionParagraphs),
      ]
    }]
  })

  const buffer = await Packer.toBuffer(doc)

  return new NextResponse(buffer as unknown as BodyInit, {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': `attachment; filename="resume.docx"`,
    },
  })
}
