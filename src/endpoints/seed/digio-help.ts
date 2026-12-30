/**
 * Digio help center from the data of the current site (digio-help-data/faq.json): one help
 * category, one topic per theme (with its icon), one FAQ per question with its answer and images,
 * and the help search turned on in the home. Written through the Local API; safe to run again
 * (found by slug). It overwrites the questions and topics it finds (docs/central-de-ajuda-digio.md).
 */
import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'
import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import type { Payload, RichTextField, Where } from 'payload'
import sharp from 'sharp'

import type { HelpTopic } from '../../payload-types'
import { toSlug } from '../../routes'
import {
  countHtml,
  countLexical,
  describeLoss,
  numericUploadIDs,
} from '../../wordpress/contentCheck'
import { attachMediaToImages } from '../../wordpress/html'
import { fetchPublicImage } from '../../wordpress/safeFetch'
import { cleanHelpHtml, htmlText, lexicalPlainText } from './digio-help-html'
import { skipAssets } from '../../utilities/contentSync'

export type SourceQuestion = {
  title: string
  subject: string
  body: string
  active: boolean
  text_button?: string | null
  external_link?: string | null
}

export type SourceTheme = {
  subject: string
  icon: string
  questions: SourceQuestion[]
}

/** Vector icon of each theme (by slug); a theme not listed keeps the image of the file. */
const THEME_ICONS: Record<string, NonNullable<HelpTopic['iconName']>> = {
  'entenda-a-sua-fatura': 'receipt-text',
  'cartao-virtual': 'monitor-smartphone',
  'conta-digio': 'wallet',
  'cartao-digio': 'credit-card',
  'limite-do-cartao': 'gauge',
  digioloja: 'shopping-bag',
  'entrega-do-cartao': 'truck',
  'qr-code-cielo': 'qr-code',
  'meu-app': 'smartphone',
  'recarga-de-celular': 'smartphone-charging',
  'pagamento-de-contas': 'scan-barcode',
  contactless: 'nfc',
  'carteiras-digitais': 'wallet-cards',
  receber: 'hand-coins',
  'rendimento-da-digioconta': 'trending-up',
  'sacar-dinheiro': 'banknote',
  transferencias: 'arrow-left-right',
  'precisa-fazer-um-acordo': 'handshake',
  pix: 'diamond',
  'nao-reconheco-uma-compra': 'shield-alert',
  digiocashback: 'badge-percent',
  'grana-extra': 'coins',
  'open-finance': 'landmark',
  'debito-automatico-da-fatura': 'calendar-check',
  'credito-rotativo': 'refresh-cw',
  'digio-one': 'gem',
  'debitos-veiculares': 'car',
  'pix-automatico': 'repeat',
}

const CATEGORY = {
  title: 'Central de autoatendimento Digio, selecione um tema:',
  slug: 'temas',
}

// The seed runs outside the server: one revalidation at the end instead of one per document.
const context = { disableRevalidate: true }

const escapeHtml = (value: string) => value.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)

export const readSource = async (): Promise<SourceTheme[]> =>
  JSON.parse(
    await readFile(fileURLToPath(new URL('./digio-help-data/faq.json', import.meta.url)), 'utf8'),
  ) as SourceTheme[]

export async function seedDigioHelp(payload: Payload, { dryRun = false } = {}) {
  const themes = await readSource()
  const {
    docs: [tenant],
  } = await payload.find({ collection: 'tenants', where: { slug: { equals: 'digio' } }, limit: 1 })
  if (!tenant) throw new Error('Tenant digio not found (run bootstrap:dev first)')

  const warnings: string[] = []
  const byTenant = (where: Where): Where => ({ and: [{ tenant: { equals: tenant.id } }, where] })

  const media = new Map<string, number | null>()
  /** Uploads an image once (data URI or address); null when it cannot be obtained. */
  const imageId = async (src: string, alt: string, width?: number): Promise<number | null> => {
    const key = `${width ?? ''}:${src}`
    const cached = media.get(key)
    if (cached !== undefined) return cached
    try {
      let data = src.startsWith('data:')
        ? Buffer.from(src.slice(src.indexOf(',') + 1), 'base64')
        : (await fetchPublicImage(src, { trustedOrigins: [] })).data
      // Small icons are shown at the size the current site gives them.
      if (width && width <= 200)
        data = await sharp(data)
          .resize({ width: width * 2 })
          .toBuffer()
      const { format } = await sharp(data).metadata()
      if (!format || !['png', 'jpeg', 'webp', 'gif'].includes(format)) {
        throw new Error(`formato não aceito (${format ?? 'desconhecido'})`)
      }
      const name = `digio-ajuda-${createHash('sha256').update(data).digest('hex').slice(0, 16)}.${format === 'jpeg' ? 'jpg' : format}`
      const { docs } = await payload.find({
        collection: 'media',
        where: byTenant({ filename: { equals: name } }),
        depth: 0,
        limit: 1,
      })
      if (!docs[0] && skipAssets()) throw new Error('sem asset no ambiente (--no-assets)')
      const id =
        docs[0]?.id ??
        (
          await payload.create({
            collection: 'media',
            data: { alt, tenant: tenant.id },
            file: { name, data, mimetype: `image/${format}`, size: data.byteLength },
            context,
          })
        ).id
      media.set(key, id)
      return id
    } catch (err) {
      warnings.push(`imagem de "${alt}" (${src.slice(0, 80)}): ${(err as Error).message}`)
      media.set(key, null)
      return null
    }
  }

  const answerField = payload.collections.faqs.config.flattenedFields.find(
    (field) => field.name === 'answer',
  ) as RichTextField
  const editorConfig = await editorConfigFactory.fromField({ field: answerField })

  const answerOf = async (question: SourceQuestion) => {
    const link = question.external_link
      ? `<p><a href="${escapeHtml(question.external_link)}">${escapeHtml(question.text_button || question.external_link)}</a></p>`
      : ''
    const html = cleanHelpHtml(question.body + link)

    const ids = new Map<string, number>()
    const { document } = new JSDOM(html).window
    for (const img of [...document.querySelectorAll('img[src]')]) {
      const src = img.getAttribute('src')!
      if (dryRun) continue
      const width = Number.parseInt(img.getAttribute('width') ?? '', 10) || undefined
      const alt = img.getAttribute('alt') || question.title.trim()
      const id = await imageId(src, alt, width)
      if (id !== null) ids.set(src, id)
    }
    // In a dry run images are not uploaded, so they are not expected in the result.
    const prepared = dryRun ? html.replace(/<img[^>]*>/g, '') : attachMediaToImages(html, ids)
    const content = numericUploadIDs(convertHTMLToLexical({ editorConfig, html: prepared, JSDOM }))

    const lost = describeLoss(countHtml(prepared), countLexical(content as never))
    if (htmlText(question.body + link) !== lexicalPlainText(content)) lost.push('texto diferente')
    if (lost.length > 0) warnings.push(`conversão de "${question.title}": ${lost.join(', ')}`)
    return content
  }

  const upsert = async (
    collection: 'help-categories' | 'help-topics' | 'faqs',
    where: Where,
    data: Record<string, unknown>,
  ): Promise<number> => {
    if (dryRun) return 0
    const { docs } = await payload.find({
      collection,
      where: byTenant(where),
      depth: 0,
      limit: 1,
      draft: true,
    })
    const body = { ...data, tenant: tenant.id } as never
    const doc = docs[0]
      ? await payload.update({ collection, id: docs[0].id, data: body, depth: 0, context })
      : await payload.create({ collection, data: body, depth: 0, context })
    return doc.id
  }

  const category = await upsert(
    'help-categories',
    { slug: { equals: CATEGORY.slug } },
    { ...CATEGORY, order: 0 },
  )

  let questions = 0
  for (const [order, theme] of themes.entries()) {
    const title = theme.subject.trim()
    const slug = toSlug(title)
    const icon = !dryRun && theme.icon.startsWith('http') ? await imageId(theme.icon, title) : null
    if (!theme.icon.startsWith('http')) warnings.push(`tema "${title}" sem ícone no arquivo`)

    const faqs: number[] = []
    for (const question of theme.questions.filter((item) => item.active)) {
      const text = question.title.trim()
      const faqSlug = toSlug(text)
      faqs.push(
        await upsert(
          'faqs',
          // The same slug may exist in another category (a topic has its own questions).
          { and: [{ slug: { equals: faqSlug } }, { category: { equals: category } }] },
          { question: text, slug: faqSlug, category, answer: await answerOf(question) },
        ),
      )
      questions++
    }

    await upsert(
      'help-topics',
      { slug: { equals: slug } },
      {
        title,
        slug,
        category,
        order,
        ...(icon ? { icon } : {}),
        ...(THEME_ICONS[slug] ? { iconName: THEME_ICONS[slug] } : {}),
        iconType: !THEME_ICONS[slug] && icon ? 'image' : 'icon',
        // The current site has no text on its themes (drops the demo texts of the base seed).
        summary: null,
        content: null,
        faqs,
        _status: 'published',
      },
    )
    payload.logger.info(`${title}: ${faqs.length} perguntas`)
  }

  if (!dryRun) await enableHomeSearch(payload, tenant.id)

  payload.logger.info(`${themes.length} temas, ${questions} perguntas`)
  for (const warning of warnings) payload.logger.warn(warning)
  return { themes: themes.length, questions, warnings }
}

/** Points the search box of the home shortcut bar to the help center, keeping everything else. */
async function enableHomeSearch(payload: Payload, tenant: number) {
  const where: Where = { and: [{ tenant: { equals: tenant } }, { slug: { equals: 'home' } }] }
  const {
    docs: [home],
  } = await payload.find({ collection: 'pages', where, depth: 0, limit: 1, draft: true })
  const layout = home?.layout ?? []
  if (!layout.some((block) => block.blockType === 'quickLinks' && !block.faqSearch)) return
  if (home!._status === 'draft') {
    payload.logger.warn(
      'Home com rascunho não publicado: ligue "Buscar na Central de Ajuda" na barra de atalhos.',
    )
    return
  }
  await payload.update({
    collection: 'pages',
    id: home!.id,
    data: {
      layout: layout.map((block) =>
        block.blockType === 'quickLinks'
          ? { ...block, enableSearch: true, faqSearch: true }
          : block,
      ),
      _status: 'published',
    },
    context,
  })
  payload.logger.info('Home: busca da Central de Ajuda ligada')
}
