/**
 * Example posts of the Digio blog, shaped like the posts the WordPress migration creates
 * (src/wordpress/migrate.ts), so the home, the credit page and the blog look the same before and
 * after the migration:
 * - author "Digio" (same slug the migration uses for the posts signed by the service account);
 * - one of the real blog categories (same slugs as WordPress, so the URL is /blog/<categoria>/<post>/);
 * - featured image repeated as the SEO image, SEO title and description;
 * - body with headings, a list and an image; one post with FAQ structured data.
 * The migration finds the author and the categories by slug and fills in the WordPress IDs; these
 * posts have fake slugs, so they never collide with the migrated ones.
 */
import type { Payload } from 'payload'

import { block, digioTenant, node, tenantContent } from './digio-shared'

type Section = { heading: string; paragraphs: string[]; list?: string[] }

type Example = {
  slug: string
  title: string
  category: { slug: string; title: string }
  description: string
  image: string
  intro: string[]
  sections: Section[]
  faq?: { question: string; answer: string }[]
}

const examples: Example[] = [
  {
    slug: 'como-economizar-nas-compras-do-mercado',
    title: 'Como economizar nas compras do mercado diante da inflação',
    category: { slug: 'salvando-grana', title: 'Salvando Grana' },
    description:
      'Planejar a lista, comparar preços e escolher o melhor dia para ir ao mercado ajuda a gastar menos sem abrir mão do essencial.',
    image: 'blog-1.png',
    intro: [
      'Com os preços subindo, o mercado é um dos lugares onde o orçamento mais sente. A boa notícia é que pequenos hábitos fazem diferença no fim do mês.',
    ],
    sections: [
      {
        heading: 'Planeje antes de sair de casa',
        paragraphs: [
          'Uma lista feita com calma evita compras por impulso e desperdício de comida.',
        ],
        list: [
          'Confira o que já tem na despensa e na geladeira.',
          'Monte o cardápio da semana e liste só o necessário.',
          'Defina um valor máximo e acompanhe o total enquanto compra.',
        ],
      },
      {
        heading: 'Compare preços e marcas',
        paragraphs: [
          'Olhe o preço por quilo ou por litro, não só o valor da embalagem. Marcas próprias do mercado costumam sair mais baratas com qualidade parecida.',
        ],
      },
    ],
  },
  {
    slug: 'bets-o-que-sao-quais-os-riscos',
    title: 'Bets: o que são, quais os riscos e como afetam o orçamento familiar',
    category: { slug: 'noticias', title: 'Notícias' },
    description:
      'Entenda como funcionam as apostas online, os riscos para as finanças e os sinais de alerta para quem joga.',
    image: 'blog-2.png',
    intro: [
      'As apostas online ficaram populares e chegam ao celular em poucos toques. Por isso, vale entender como funcionam e o que elas podem causar nas contas de casa.',
    ],
    sections: [
      {
        heading: 'Como as bets funcionam',
        paragraphs: [
          'Nas apostas, a casa sempre tem vantagem matemática: a chance de ganhar a longo prazo é menor do que a de perder.',
        ],
      },
      {
        heading: 'Sinais de alerta',
        paragraphs: ['Alguns comportamentos indicam que o jogo deixou de ser diversão.'],
        list: [
          'Apostar dinheiro que estava reservado para contas.',
          'Tentar recuperar o que perdeu apostando mais.',
          'Esconder gastos de familiares.',
        ],
      },
    ],
  },
  {
    slug: '10-tipos-de-golpes-com-pix',
    title: '10 tipos de golpes com Pix e como se proteger',
    category: { slug: 'seguranca', title: 'Segurança' },
    description:
      'Conheça os golpes mais comuns com Pix e veja o que fazer para não cair nem perder dinheiro.',
    image: 'blog-3.png',
    intro: [
      'O Pix é rápido, e os golpistas também. Saber como eles agem é a melhor forma de se proteger.',
    ],
    sections: [
      {
        heading: 'Golpes mais comuns',
        paragraphs: [
          'Desconfie sempre de pressa, de ofertas boas demais e de pedidos de dinheiro.',
        ],
        list: [
          'Falso atendente que pede senha ou código por telefone ou mensagem.',
          'Chave Pix de um parente "com número novo".',
          'Link de cobrança ou de prêmio que chega por SMS.',
        ],
      },
      {
        heading: 'Como se proteger',
        paragraphs: [
          'O Digio nunca pede sua senha ou código por telefone. Em caso de dúvida, encerre a conversa e fale com a gente pelos canais oficiais do app.',
        ],
      },
    ],
    faq: [
      {
        question: 'O Digio pede senha ou código por telefone?',
        answer:
          'Não. O Digio nunca pede sua senha ou códigos de acesso por telefone, e-mail ou mensagem.',
      },
      {
        question: 'O que fazer se caí em um golpe com Pix?',
        answer:
          'Procure o atendimento do banco o quanto antes pelo app e registre um boletim de ocorrência.',
      },
    ],
  },
]

const text = (value: string) => node(value)
const paragraph = (value: string) => block('paragraph', { textFormat: 0 }, [text(value)])
const heading = (value: string) => block('heading', { tag: 'h2' }, [text(value)])
const list = (items: string[]) =>
  block(
    'list',
    { listType: 'bullet', start: 1, tag: 'ul' },
    items.map((item, i) => block('listitem', { value: i + 1 }, [text(item)])),
  )
const upload = (id: number) => ({
  type: 'upload',
  version: 3,
  format: '',
  id: `image-${id}`,
  relationTo: 'media',
  value: id,
  fields: null,
})

const lexical = (children: unknown[]) => ({
  root: { type: 'root', direction: 'ltr', format: '', indent: 0, version: 1, children },
})

/** Creates (or refreshes) the example posts, their author and categories. Safe to run again. */
export async function seedDigioBlog(payload: Payload) {
  const tenant = await digioTenant(payload)
  const { media, ensure } = tenantContent(payload, tenant)
  const context = { disableRevalidate: true }

  const findOne = async (collection: 'authors' | 'posts', slug: string) => {
    const { docs } = await payload.find({
      collection,
      where: { and: [{ slug: { equals: slug } }, { tenant: { equals: tenant.id } }] },
      limit: 1,
      depth: 0,
      ...(collection === 'posts' ? { draft: true } : {}),
    })
    return docs[0]
  }

  // The migration signs the posts of the service account as "Digio" with this slug.
  const author =
    (await findOne('authors', 'digio')) ??
    (await payload.create({
      collection: 'authors',
      context,
      data: { name: 'Digio', slug: 'digio', tenant: tenant.id },
    }))

  let daysAgo = 0
  for (const example of examples) {
    // The first post is the newest, so the home and the credit page show them in this order.
    const publishedAt = new Date(Date.now() - daysAgo++ * 86_400_000).toISOString()
    const category = await ensure('categories', 'slug', example.category.slug, example.category)
    const image = await media(example.image, example.title)

    const data = {
      title: example.title,
      slug: example.slug,
      category,
      authors: [author.id],
      publishedAt,
      heroImage: image,
      content: lexical([
        ...example.intro.map(paragraph),
        ...(image ? [upload(image)] : []),
        ...example.sections.flatMap((section) => [
          heading(section.heading),
          ...section.paragraphs.map(paragraph),
          ...(section.list ? [list(section.list)] : []),
        ]),
      ]),
      faq: example.faq ?? [],
      meta: { title: example.title, description: example.description, image },
      tenant: tenant.id,
      _status: 'published' as const,
    }

    const existing = await findOne('posts', example.slug)
    if (existing) {
      await payload.update({ collection: 'posts', id: existing.id, data: data as never, context })
    } else {
      await payload.create({ collection: 'posts', data: data as never, context })
    }
  }
}
