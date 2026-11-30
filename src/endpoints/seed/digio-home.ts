/**
 * WARNING: overwrites the `home` page of the Digio property and its header; initial load only,
 * never run it once editors own the content (docs/digio-home-v2.md).
 *
 * Digio home in the new layout (Orbital), built block by block from the design PDFs. Images are
 * crops of the PDF capture (provisional, low resolution): replace them with the originals.
 * Texts in [brackets] are placeholders of the design and need legal confirmation.
 */
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import type { Payload, Where } from 'payload'

import { withFooterLinks, withHeaderLinks, withHomeLinks } from './digio-links'

const dir = path.resolve(process.cwd(), 'src/endpoints/seed/digio-assets')

const node = (text: string, bold = false) => ({
  type: 'text',
  detail: 0,
  format: bold ? 1 : 0,
  mode: 'normal',
  style: '',
  text,
  version: 1,
})

const block = (type: string, extra: Record<string, unknown>, children: unknown[]) => ({
  type,
  direction: 'ltr',
  format: '',
  indent: 0,
  version: 1,
  children,
  ...extra,
})

const heroText = () =>
  ({
    root: {
      type: 'root',
      direction: 'ltr',
      format: '',
      indent: 0,
      version: 1,
      children: [
        block('heading', { tag: 'h1' }, [
          node('Simule seu '),
          { type: 'linebreak', version: 1 } as never,
          node('crédito ', true),
          { type: 'linebreak', version: 1 } as never,
          node('pelo celular'),
        ]),
        block('paragraph', { textFormat: 0 }, [
          node(
            'O Digio é um banco 100% digital. Abra sua conta e resolva tudo pelo app, sem burocracia.',
          ),
        ]),
      ],
    },
  }) as never

const paragraph = (text: string, link?: { label: string; url: string }) => ({
  root: {
    type: 'root',
    direction: 'ltr',
    format: '',
    indent: 0,
    version: 1,
    children: [
      block('paragraph', { textFormat: 0 }, [
        node(text),
        ...(link
          ? [
              node(' '),
              {
                type: 'link',
                direction: 'ltr',
                format: '',
                indent: 0,
                version: 3,
                fields: { linkType: 'custom', newTab: false, url: link.url },
                children: [node(link.label)],
              },
            ]
          : []),
      ]),
    ],
  },
})

const heading2 = (parts: [string, boolean][]) => ({
  root: {
    type: 'root',
    direction: 'ltr',
    format: '',
    indent: 0,
    version: 1,
    children: [
      block(
        'heading',
        { tag: 'h2' },
        parts.map(([text, bold]) =>
          text === '\n' ? { type: 'linebreak', version: 1 } : node(text, bold),
        ),
      ),
    ],
  },
})

const custom = (label: string, url: string) => ({ type: 'custom' as const, label, url })

export async function seedDigioHome(payload: Payload) {
  const {
    docs: [tenant],
  } = await payload.find({ collection: 'tenants', where: { slug: { equals: 'digio' } }, limit: 1 })
  if (!tenant) throw new Error('Tenant digio not found')

  /** Media of the tenant by file name (uploaded once; later runs reuse it). */
  const media = async (file: string, alt: string) => {
    const { docs } = await payload.find({
      collection: 'media',
      where: { and: [{ filename: { equals: file } }, { tenant: { equals: tenant.id } }] },
      limit: 1,
      depth: 0,
    })
    if (docs[0]) return docs[0].id
    const data = await readFile(path.join(dir, file))
    const doc = await payload.create({
      collection: 'media',
      data: { alt, tenant: tenant.id },
      file: {
        name: file,
        data,
        mimetype: file.endsWith('.webp')
          ? 'image/webp'
          : file.endsWith('.jpg')
            ? 'image/jpeg'
            : 'image/png',
        size: data.byteLength,
      },
    })
    return doc.id
  }

  /** Finds a document of the tenant by slug/question or creates it. */
  const ensure = async (
    collection: 'faqs' | 'posts' | 'categories',
    field: string,
    value: string,
    data: Record<string, unknown>,
  ) => {
    const { docs } = await payload.find({
      collection,
      where: { and: [{ [field]: { equals: value } }, { tenant: { equals: tenant.id } }] },
      limit: 1,
      depth: 0,
    })
    if (docs[0]) return docs[0].id
    const doc = await payload.create({
      collection,
      data: { ...data, tenant: tenant.id } as never,
    })
    return doc.id
  }

  const faq = (question: string, answer: string, link?: { label: string; url: string }) =>
    ensure('faqs', 'question', question, { question, answer: paragraph(answer, link) })

  const clientFaqs = [
    await faq(
      'O que é o Digio?',
      'O Digio é um banco digital do Grupo Bradesco, com conta, cartão de crédito, empréstimos, seguros e investimentos. Você contrata e resolve tudo pelo app.',
      { label: 'Conhecer o Digio', url: 'https://www.digio.com.br/conheca-o-digio' },
    ),
    await faq(
      'O Digio é confiável?',
      'Sim. O Digio é uma instituição financeira do Grupo Bradesco.',
    ),
    await faq(
      'Meu empregador fica sabendo do empréstimo?',
      '[Texto a confirmar com o jurídico: regras do Crédito do Trabalhador.]',
    ),
    await faq('O cartão Digio Gold tem anuidade?', '[Texto a confirmar: condições da anuidade.]'),
    await faq('Como abrir a conta Digio?', 'Baixe o app do Digio e siga o passo a passo.'),
    await faq(
      'O Digio pede senha ou código por telefone?',
      'Não. O Digio nunca pede sua senha ou código por telefone, mensagem ou e-mail.',
    ),
    await faq('Como falar com o Digio?', 'Pelo app, pela Central de Atendimento ou pelo SAC.'),
  ]
  // Placeholder: the second tab is not in the design capture.
  const customerFaqs = [
    await faq('Como acesso minha fatura?', '[Placeholder: resposta da aba "Já sou cliente".]'),
    await faq('Como altero meu limite?', '[Placeholder: resposta da aba "Já sou cliente".]'),
    await faq(
      'Como peço a segunda via do cartão?',
      '[Placeholder: resposta da aba "Já sou cliente".]',
    ),
  ]

  const category = await ensure('categories', 'slug', 'noticias', {
    title: 'Notícias',
    slug: 'noticias',
  })
  let daysAgo = 0
  const post = async (slug: string, title: string, description: string, file: string) => {
    // The first post is the newest.
    const publishedAt = new Date(Date.now() - daysAgo++ * 86_400_000).toISOString()
    const id = await ensure('posts', 'slug', slug, {
      title,
      slug,
      category,
      _status: 'published',
      publishedAt,
      content: paragraph(description),
      meta: { description, image: await media(file, title) },
    })
    await payload.update({ collection: 'posts', id, data: { publishedAt } })
  }
  await post(
    'como-economizar-nas-compras-do-mercado',
    'Como economizar nas compras do mercado diante da inflação',
    'O Digio nunca pede sua senha ou código por telefone.',
    'blog-1.png',
  )
  await post(
    'bets-o-que-sao-quais-os-riscos',
    'Bets: o que são, quais os riscos e como afetam o orçamento familiar',
    'Description',
    'blog-2.png',
  )
  await post(
    '10-tipos-de-golpes-com-pix',
    '10 tipos de golpes com Pix e como se proteger',
    'Description',
    'blog-3.png',
  )

  const hero = {
    type: 'brand' as const,
    richText: heroText(),
    links: [
      { link: custom('Abrir conta', '/') },
      { link: custom('Conhecer os produtos', '#produtos') },
    ],
    media: await media('hero-full.jpg', 'Mulher segurando um celular com a capinha do Digio'),
    // Crop of the same photo with the woman centered, for screens below 1024px.
    mediaMobile: await media(
      'hero-full-mobile.jpg',
      'Mulher segurando um celular com a capinha do Digio',
    ),
    disclaimer:
      'Sujeito à análise de crédito e elegibilidade. A parcela respeita o limite de [35%] do salário líquido. Simulação com [prazo] meses, taxa de [x]% ao mês e CET (Custo Efetivo Total) de [x]% ao mês. Atualizado em [data].',
    simulator: {
      enabled: true,
      title: 'Crédito do Trabalhador',
      question: 'Qual é o seu salário bruto?',
      example: 'R$ 1.500,00',
      resultLabel: 'Você recebe até',
      resultValue: 'R$ 14.850,00',
      // Placeholders, to be confirmed with the product and legal teams.
      marginPercent: 35,
      monthlyRatePercent: 2.4,
      termMonths: 48,
      button: custom('Simular', '/'),
    },
  }

  const layout = [
    {
      blockType: 'quickLinks' as const,
      eyebrow: 'Temos tudo pra você',
      heading: 'Do que você precisa?',
      items: [
        { label: 'Empréstimos', icon: 'banknote' as const, link: custom('Empréstimos', '/') },
        {
          label: 'Cartão e Conta',
          icon: 'credit-card' as const,
          link: custom('Cartão e Conta', '/'),
        },
        {
          label: 'Seguros e Assistências',
          icon: 'wrench' as const,
          link: custom('Seguros e Assistências', '/'),
        },
        { label: 'Baixar o app', icon: 'smartphone' as const, link: custom('Baixar o app', '/') },
      ],
      enableSearch: true,
      faqSearch: true,
    },
    {
      blockType: 'showcase' as const,
      anchor: 'produtos',
      heading: 'Tudo o que você precisa,\n**tem no Digio**',
      items: [
        {
          eyebrow: 'Empréstimos',
          icon: 'dollar-sign' as const,
          title: 'Crédito do\nTrabalhador',
          text: 'Para quem tem carteira assinada, com parcelas descontadas direto na folha de pagamento.',
          image: await media('home-credito-trabalhador.jpg', 'Homem caminhando com um notebook'),
          background: 'lilac' as const,
          enableLink: true,
          link: custom('Conhecer', '/'),
        },
        {
          title: 'Consignado INSS',
          text: 'Para aposentados e pensionistas do INSS, com parcelas descontadas direto do benefício.',
          image: await media(
            'home-consignado-inss.jpg',
            'Celular mostrando um empréstimo aprovado',
          ),
          background: 'navy' as const,
          enableLink: true,
          link: custom('Simular', '/'),
        },
        {
          title: 'Cartão de crédito',
          text: 'Peça pelo app, com solicitação simples e 100% digital.',
          image: await media('home-cartao-credito.jpg', 'Cartões Digio'),
          background: 'navy' as const,
          enableLink: true,
          link: custom('Solicitar cartão', '/'),
        },
        {
          title: 'Conta digital',
          text: 'Pix e pagamentos no app, para o seu dia a dia.',
          image: await media('home-conta-digital-card.jpg', 'Celular com o saldo da conta Digio'),
          background: 'navy' as const,
          enableLink: true,
          link: custom('Abrir conta', '/'),
        },
      ],
    },
    {
      blockType: 'videoSteps' as const,
      eyebrow: 'Empréstimos com o Digio',
      heading: 'Simule o valor e\nas condições\nque **cabem no**\n**seu bolso**.',
      // The video is uploaded in the admin (not in the repository); this is its last frame.
      image: await media('video-steps-poster.jpg', 'Celular com o app do Digio'),
      steps: [
        { icon: 'smartphone' as const, text: '1. Simule e confirme seus dados\npelo celular' },
        { icon: 'bell' as const, text: '2. Acompanhe a análise\npor notificação.' },
        { icon: 'circle-check' as const, text: '3. Receba na conta, se aprovado.' },
      ],
      enableLink: true,
      // Placeholder: the WhatsApp number is still to be confirmed.
      link: custom('Simular pelo WhatsApp', 'https://wa.me/'),
    },
    {
      blockType: 'carousel' as const,
      heading: 'Mais produtos **pra você**',
      // Circular row: the last card is the one that peeks at the left of the first.
      items: [
        {
          title: 'Consignado Público',
          description: 'Empréstimo para servidores públicos.',
          image: await media('home-consignado-publico.jpg', 'Casal usando um notebook no sofá'),
          icon: 'banknote' as const,
          tone: 'onDark' as const,
          buttonLabel: 'Simular',
          link: custom('Consignado Público', '/'),
        },
        {
          title: 'Cartão de crédito',
          image: await media('home-cartao-credito.jpg', 'Cartões Digio'),
          icon: 'credit-card' as const,
          tone: 'onDark' as const,
          buttonLabel: 'Solicitar cartão',
          link: custom('Cartão de crédito', '/'),
        },
        {
          title: 'Conta digital',
          image: await media('home-conta-digital.jpg', 'Celular com o app do Digio'),
          icon: 'smartphone' as const,
          tone: 'onDark' as const,
          buttonLabel: 'Abrir conta',
          link: custom('Conta digital', '/'),
        },
        {
          title: 'Descontinho',
          description: 'Pagou com o Digio? Ganhou. Até 90%** de desconto em nossos parceiros.',
          image: await media('solution-descontinho.jpg', 'Logos de lojas parceiras'),
          icon: 'percent' as const,
          tone: 'onLight' as const,
          buttonLabel: 'Conhecer',
          link: custom('Descontinho', '/'),
        },
        {
          title: 'Plano odontológico',
          description: 'Cuide do sorriso com uma mensalidade que cabe no seu bolso.',
          image: await media('solution-plano.jpg', 'Mulher sorrindo'),
          icon: 'tooth' as const,
          tone: 'onDark' as const,
          buttonLabel: 'Conhecer',
          link: custom('Plano odontológico', '/'),
        },
        {
          title: 'Empréstimo pessoal',
          description: 'Simule pelo computador e receba o dinheiro na conta, sem burocracia.',
          image: await media('solution-credito.jpg', 'Casal usando um notebook no sofá'),
          icon: 'laptop' as const,
          tone: 'onDark' as const,
          buttonLabel: 'Conhecer',
          link: custom('Empréstimo pessoal', '/'),
        },
        {
          title: 'Antecipação do FGTS',
          description: 'Antecipe o saque-aniversário do FGTS.',
          image: await media('solution-fgts.jpg', 'Homem sorrindo'),
          icon: 'dollar-sign' as const,
          tone: 'onDark' as const,
          buttonLabel: 'Conhecer',
          link: custom('Antecipação do FGTS', '/'),
        },
      ],
    },
    {
      blockType: 'appPromo' as const,
      image: await media('app.png', 'Homem sorrindo usando o app do Digio no celular'),
      avatars: await media('avatars.png', 'Clientes do Digio: mais de 3 mil'),
      heading: 'Seu banco na\n**palma da mão**',
      features: [
        {
          icon: 'smartphone' as const,
          title: 'Tudo em um só lugar',
          text: 'Faça pagamentos, transferências e acompanhe sua conta pelo celular.',
        },
        {
          icon: 'bar-chart' as const,
          title: 'Seu dinheiro sob controle',
          text: 'Gerencie sua conta com autonomia e proteção.',
        },
      ],
      enableLink: true,
      link: custom('Baixar o app', '/'),
    },
    {
      blockType: 'spotlight' as const,
      image: await media('spotlight-bradesco.png', 'Digio e Bradesco'),
      heading: 'A solidez do\nBradesco.\n**A praticidade**\n**do Digio.**',
      text: 'Crédito acessível e descomplicado, com a agilidade de um banco digital e a segurança de quem entende do assunto.',
      enableLink: true,
      link: custom('Baixar o app', '/'),
    },
    {
      blockType: 'archive' as const,
      variant: 'editorial' as const,
      eyebrow: 'Conteúdo',
      introContent: heading2([
        ['Acompanhe o Digio', false],
        ['\n', false],
        ['onde você estiver', true],
      ]),
      populateBy: 'collection' as const,
      relationTo: 'posts' as const,
      limit: 3,
      enableMoreLink: true,
      moreLink: custom('Ir para o Blog', '/blog/'),
    },
    {
      blockType: 'faqTabs' as const,
      heading: 'Perguntas Frequentes',
      groups: [
        { label: 'Ainda não sou cliente', faqs: clientFaqs },
        { label: 'Já sou cliente', faqs: customerFaqs },
      ],
      enableMoreLink: true,
      moreLink: custom('Outras dúvidas', '/central-de-ajuda/'),
    },
    {
      blockType: 'finalCta' as const,
      heading: 'Seu banco na\n**palma da mão**',
      text: 'Abra sua conta pelo app. É rápido e fácil.',
      link: custom('Baixar app', '/'),
    },
  ]

  const where: Where = { and: [{ slug: { equals: 'home' } }, { tenant: { equals: tenant.id } }] }
  const {
    docs: [home],
  } = await payload.find({ collection: 'pages', where, limit: 1, depth: 0 })
  const data = withHomeLinks({
    title: 'Home',
    slug: 'home',
    tenant: tenant.id,
    _status: 'published' as const,
    hero,
    layout,
  })
  if (home) await payload.update({ collection: 'pages', id: home.id, data: data as never })
  else await payload.create({ collection: 'pages', data: data as never })

  // Header: mega menus of the design and the CTA (destinations in digio-links.ts).
  type Entry = [title: string, icon: string, description: string]
  const entry = ([title, icon, description]: Entry) => ({
    icon,
    description,
    link: custom(title, '/'),
  })
  const loans: [string, Entry[]][] = [
    [
      'Empréstimos',
      [
        [
          'Crédito do Trabalhador',
          'briefcase',
          'Crédito para quem trabalha com carteira assinada.',
        ],
        ['Consignado Público', 'users', 'Crédito exclusivo para servidores públicos.'],
        ['Consignado INSS', 'id-card', 'Crédito para aposentados e pensionistas do INSS.'],
        ['Antecipação FGTS', 'dollar-sign', 'Antecipe parcelas do seu saque-aniversário.'],
      ],
    ],
    [
      'Cartão e Conta',
      [
        ['Cartão de Crédito', 'credit-card', 'Mais praticidade para suas compras do dia a dia.'],
        ['Conta Digital', 'smartphone', 'Cuide do seu dinheiro de forma simples e prática.'],
      ],
    ],
    [
      'Seguros e Assistências',
      [
        ['Seguro Prestamista', 'shield-check', 'Mais proteção financeira em imprevistos.'],
        ['Assistências', 'wrench', 'Serviços e suporte para facilitar seu dia a dia.'],
      ],
    ],
  ]
  const mega = (label: string, categories: [string, Entry[]][], footerLabel?: string) => ({
    kind: 'mega' as const,
    mega: {
      label,
      title: label,
      categories: categories.map(([name, items]) => ({ label: name, items: items.map(entry) })),
      enableFooterLink: Boolean(footerLabel),
      ...(footerLabel ? { footerLink: custom(footerLabel, '/') } : {}),
    },
  })
  const header = withHeaderLinks({
    _status: 'published' as const,
    tenant: tenant.id,
    enableCta: true,
    cta: custom('Crédito do Trabalhador', '/'),
    promo: {
      enable: true,
      image: await media('menu-promo-card.png', 'Cartão Digio sobre notas de 100 reais'),
      icon: 'dollar-sign',
      title: 'Antecipação do FGTS',
      link: custom('Conhecer', '/'),
    },
    navItems: [
      mega('Pra você', loans),
      mega('Simule', [
        ['Consignado', [loans[0][1][0], loans[0][1][2], loans[0][1][1]]],
        ['FGTS', [loans[0][1][3]]],
      ]),
      mega('Aprenda', loans, 'Ver tudo'),
      mega(
        'Segurança',
        [
          [
            'Emergências',
            [
              ['Fraude Pix', 'diamond', 'Como agir em caso de golpes ou transferências suspeitas.'],
              [
                'Compra não reconhecida',
                'triangle-alert',
                'O que fazer ao identificar uma compra desconhecida.',
              ],
              ['Golpe consignado', 'banknote', 'Saiba como se proteger de fraudes em empréstimos.'],
              [
                'Celular roubado',
                'smartphone',
                'Veja como proteger sua conta em caso de roubo ou perda.',
              ],
            ],
          ],
        ],
        'Central de segurança',
      ),
      mega(
        'Ajuda',
        [
          [
            'Autoatendimento',
            [
              [
                'Minha Conta',
                'smartphone',
                'Tire dúvidas sobre acesso, cadastro e sua conta Digio.',
              ],
              ['Meu Cartão', 'credit-card', 'Encontre ajuda sobre faturas, limites e cartões.'],
              ['Meus Empréstimos', 'banknote', 'Dúvidas sobre contratos, parcelas e pagamentos.'],
              [
                'Seguros e Assistências',
                'wrench',
                'Tire dúvidas sobre coberturas, serviços e benefícios.',
              ],
            ],
          ],
        ],
        'Central de segurança',
      ),
      mega('Institucional', [
        ['Sobre', [['Digio', 'heart', 'Conheça a história e o universo Digio.']]],
        [
          'Transparência',
          [
            ['Financeiro', 'briefcase', 'Confira nossos resultados e informações financeiras.'],
            ['Regulatório', 'users', 'Acesse documentos e informações regulatórias.'],
          ],
        ],
        [
          'Seus direitos',
          [
            ['Privacidade e LGPD', 'lock', 'Saiba como cuidamos e protegemos seus dados.'],
            ['Acessibilidade', 'accessibility', 'Nossos recursos para uma experiência inclusiva.'],
            ['Mapa do Site', 'laptop', 'Encontre páginas e informações do Digio.'],
          ],
        ],
      ]),
    ],
  })
  const {
    docs: [existing],
  } = await payload.find({
    collection: 'header',
    where: { tenant: { equals: tenant.id } },
    limit: 1,
    depth: 0,
  })
  if (existing)
    await payload.update({ collection: 'header', id: existing.id, data: header as never })
  else await payload.create({ collection: 'header', data: header as never })

  // Footer: columns, service channels and legal line of the design (phones to be confirmed).
  const col = (title: string, labels: string[], stack = false) => ({
    title,
    stack,
    links: labels.map((label) => ({ link: custom(label, '/') })),
  })
  const footer = withFooterLinks({
    _status: 'published' as const,
    tenant: tenant.id,
    socials: ['instagram', 'tiktok', 'x', 'facebook', 'linkedin', 'youtube', 'spotify'].map(
      (network) => ({ network, url: `https://www.${network}.com/` }),
    ),
    columns: [
      col('Empréstimos', [
        'Crédito do Trabalhador',
        'Consignado INSS',
        'Consignado Público',
        'Antecipação FGTS',
      ]),
      col('Cartão e Conta', ['Cartão de Crédito', 'Conta Digital'], true),
      col('Seguros e Assistências', ['Seguro Prestamista', 'Assistências']),
      col('Segurança', ['Central de Segurança'], true),
      col('Institucional', [
        'Digio',
        'Blog',
        'Ajuda',
        'Regulatório',
        'Privacidade e LGPD',
        'Acessibilidade',
        'Mapa do site',
      ]),
    ],
    serviceGroups: [
      {
        title: 'Central de Atendimento',
        items: [
          {
            name: 'Empréstimos',
            hours: '8h às 22h - Seg a sex',
            lines: [
              { label: 'Capitais e regiões metropolitanas', phone: '3003 8734' },
              { label: 'Demais regiões', phone: '0800 333 8734' },
            ],
          },
          {
            name: 'Ibi Card',
            hours: '8h às 22h - Seg a sex',
            lines: [
              { label: 'Capitais e regiões metropolitanas', phone: '4004 0127' },
              { label: 'Demais regiões', phone: '0800 701 0127' },
            ],
          },
          {
            name: 'Cartão Digio',
            hours: '24 horas',
            lines: [
              { label: 'Capitais e regiões metropolitanas', phone: '3004 9920' },
              { label: 'Demais regiões', phone: '0800 721 9920' },
            ],
          },
        ],
      },
      {
        title: 'SAC Digio',
        items: [{ hours: '24 horas', lines: [{ phone: '0800 333 8735' }] }],
      },
      {
        title: 'Ouvidoria',
        items: [
          {
            hours: '10h às 16h - Seg a Sex, exceto feriados.',
            lines: [{ phone: '0800 333 1474' }],
          },
        ],
      },
      {
        title: 'Atendimento em Libras',
        items: [{ hours: '8h às 20h - Seg a sáb', linkLabel: 'Acessar pelo link', linkUrl: '/' }],
      },
      {
        title: 'Chat app',
        items: [
          {
            name: 'Aplicativo Digio',
            hours: '24 horas',
            linkLabel: 'Acessar pelo link',
            linkUrl: '/',
          },
        ],
      },
      {
        title: 'Canal de negociações',
        items: [
          {
            name: 'Acordo de Cartão de crédito Digio',
            linkLabel: 'Negocie agora',
            linkUrl: '/',
          },
        ],
      },
    ],
    legalText: '© 2026 Banco Digio S.A. - Instituição financeira. 27.098.060/0001-45.',
    address: 'Alameda Xingu, 512 Alphaville/SP - 7° andar',
    credit: 'Em parceria com a **Orbital**',
  })
  const {
    docs: [existingFooter],
  } = await payload.find({
    collection: 'footer',
    where: { tenant: { equals: tenant.id } },
    limit: 1,
    depth: 0,
  })
  if (existingFooter)
    await payload.update({ collection: 'footer', id: existingFooter.id, data: footer as never })
  else await payload.create({ collection: 'footer', data: footer as never })
}
