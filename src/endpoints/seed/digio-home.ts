/**
 * WARNING: overwrites the `home` page of the Digio property and its header; initial load only,
 * never run it once editors own the content (docs/digio-home-v2.md).
 *
 * Digio home in the new layout (Orbital), built block by block from the design PDFs. Images are
 * crops of the PDF capture (provisional, low resolution): replace them with the originals.
 * Texts in [brackets] are placeholders of the design and need legal confirmation.
 */
import type { Payload, Where } from 'payload'

import { seedDigioBlog } from './digio-posts'
import { creditFaqGroups } from './digio-credit-faqs'
import { digioSeo } from './digio-seo'
import { digioWhatsapp } from './digio-whatsapp'
import { TRACKED, URLS, withFooterLinks, withHeaderLinks, withHomeLinks } from './digio-links'
import { block, custom, digioTenant, heading2, node, tenantContent } from './digio-shared'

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
          node('O banco digital '),
          { type: 'linebreak', version: 1 } as never,
          node('do '),
          node('Bradesco', true),
        ]),
        block('paragraph', { textFormat: 0 }, [node('Cuidar do seu dinheiro ficou mais simples.')]),
      ],
    },
  }) as never

export async function seedDigioHome(payload: Payload) {
  const tenant = await digioTenant(payload)
  const { media, ensure } = tenantContent(payload, tenant)

  // Same FAQ as the Crédito do Trabalhador page.
  const faqGroups = await creditFaqGroups(payload, ensure)
  const whatsapp = await digioWhatsapp(media)

  // Example blog posts (shaped like the migrated ones): the blog blocks of this page show them.
  await seedDigioBlog(payload)

  const where: Where = { and: [{ slug: { equals: 'home' } }, { tenant: { equals: tenant.id } }] }
  const {
    docs: [home],
  } = await payload.find({ collection: 'pages', where, limit: 1, depth: 0 })
  // Videos of the section: the ones of the repository, unless the environment already has its own.
  const videoSteps = home?.layout?.find((item) => item.blockType === 'videoSteps')
  const desktopFile = await media('home-video-steps.mp4', 'Vídeo do app do Digio')
  const phoneFile = await media('home-video-steps-mobile.mp4', 'Vídeo dos cartões Digio')
  const video = videoSteps?.video ?? desktopFile
  const mobileVideo = videoSteps?.mobileVideo ?? phoneFile

  const hero = {
    type: 'brand' as const,
    eyebrow: 'Somos o Digio',
    eyebrowStyle: 'plain' as const,
    headerTone: 'grey' as const,
    richText: heroText(),
    links: [{ link: custom('Conheça nossos produtos', '#produtos') }],
    media: await media(
      'hero-home.jpg',
      'Mulher sorrindo segurando um celular e uma caneca vermelha',
    ),
    // Crop of the same photo with the woman centered, for screens below 1024px.
    mediaMobile: await media(
      'hero-home-mobile.jpg',
      'Mulher sorrindo segurando um celular e uma caneca vermelha',
    ),
    // The 2026-12 design has no legal notice in the hero and no simulator (add the "Simulador de
    // crédito" block after the hero to bring it back).
    disclaimer: '',
  }

  const layout = [
    {
      blockType: 'quickLinks' as const,
      eyebrow: 'Produtos pra você',
      heading: 'Do que você precisa?',
      items: [
        { label: 'Empréstimos', icon: 'banknote' as const, link: custom('Empréstimos', '/') },
        {
          label: 'Cartão de Crédito',
          icon: 'credit-card' as const,
          link: custom('Cartão de Crédito', '/'),
        },
        { label: 'Consignados', icon: 'wrench' as const, link: custom('Consignados', '/') },
        {
          label: 'Benefícios',
          icon: 'install-mobile' as const,
          link: custom('Benefícios', '#beneficios'),
        },
      ],
      enableSearch: true,
      faqSearch: true,
      helpBaseUrl: URLS.helpBase,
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
        {
          title: 'Uber Conta',
          text: 'Abra a sua conta e receba imediatamente por suas corridas.',
          image: await media(
            'home-uber-conta.png',
            'Mão segurando um celular com o app Uber Conta',
          ),
          background: 'navy' as const,
          enableLink: true,
          link: custom('Abrir conta', 'https://ubercontabrasil.com.br/'),
        },
      ],
    },
    {
      blockType: 'videoSteps' as const,
      eyebrow: 'Empréstimos com o Digio',
      heading: 'Simule o valor\ne as condições\nque **cabem no**\n**seu bolso**.',
      // The last frame of the desktop video.
      image: await media('video-steps-poster.jpg', 'Celular com o app do Digio'),
      ...(video ? { video } : {}),
      ...(mobileVideo ? { mobileVideo } : {}),
      mobileImage: await media('home-video-mobile.jpg', 'Cartões Digio'),
      mobileText: 'A contratação é 100% digital e acontece em poucos passos.',
      mobileLabel: 'Conhecer',
      steps: [
        { icon: 'smartphone' as const, text: '1. Simule e confirme seus dados\npelo celular' },
        { icon: 'bell' as const, text: '2. Acompanhe a análise\npor notificação.' },
        { icon: 'circle-check' as const, text: '3. Receba na conta, se aprovado.' },
      ],
      enableLink: true,
      link: custom('Simular Crédito', TRACKED.workerCreditBanner),
    },
    {
      blockType: 'carousel' as const,
      anchor: 'beneficios',
      heading: 'Benefícios **pra você**',
      showDescription: true,
      // Circular row: the last card is the one that peeks at the left of the first.
      items: [
        {
          title: 'Teatro Bradesco',
          subtitle: 'Com 50% Off',
          description: 'Solicite pelo app, de forma 100% digital.',
          image: await media('home-teatro.jpg', 'Poltronas vermelhas de um teatro'),
          icon: 'credit-card' as const,
          tone: 'onDark' as const,
          buttonLabel: 'Solicitar cartão',
          link: custom('Teatro Bradesco', '/'),
        },
        {
          title: 'Cinemark',
          subtitle: 'Metade do preço',
          description: 'Simule no app e pague em parcelas na fatura do cartão Digio, em até 24x.',
          image: await media('home-cinemark.jpg', 'Casal comendo pipoca no cinema'),
          icon: 'dollar-sign' as const,
          tone: 'onDark' as const,
          buttonLabel: 'Indicar',
          link: custom('Cinemark', '/'),
        },
        {
          title: 'Tag Veloe',
          subtitle: 'Oferta exclusiva para clientes',
          description: 'Pague com o cartão Digio e receba descontos em lojas parceiras.',
          image: await media('home-veloe.jpg', 'Homem usando o celular dentro do carro'),
          tone: 'onDark' as const,
          buttonLabel: 'Conhecer',
          link: custom('Tag Veloe', '/'),
        },
        {
          title: 'MGM',
          subtitle: 'Tudo começa',
          description: 'Empréstimos para servidores públicos.',
          image: await media('home-mgm-laptop.png', 'Casal olhando um notebook no sofá'),
          icon: 'banknote' as const,
          tone: 'onDark' as const,
          buttonLabel: 'Conhecer',
          link: custom('MGM', '/'),
        },
        {
          title: 'Plano Odonto',
          subtitle: 'Tudo começa com um sorriso.\nPlanos a partir de R$ 1,32 ao dia.',
          description: 'Contrate para você ou para quem você quiser, pagando com o cartão Digio.',
          image: await media('home-plano-odonto.png', 'Mulher sorrindo de olhos fechados'),
          icon: 'tooth' as const,
          tone: 'onDark' as const,
          buttonLabel: 'Conhecer',
          link: custom('Plano Odonto', '/'),
        },
      ],
    },
    {
      blockType: 'spotlight' as const,
      image: await media('spotlight-shield.png', 'Digio com um selo de proteção'),
      // The art has no red circle to protect from the blue glow.
      keepCircle: false,
      heading: '**A praticidade do**\n**Digio.**\nA solidez do Bradesco.',
      // Phones show this text instead of the list of benefits.
      text: 'Crédito acessível e descomplicado, com a agilidade de um banco digital e a segurança de quem entende do assunto.',
      features: [
        {
          icon: 'bar-chart' as const,
          title: 'Seu dinheiro sob controle',
          text: 'Gerencie sua conta com autonomia e proteção.',
        },
        {
          icon: 'smartphone' as const,
          title: 'Crédito acessível e descomplicado',
          text: 'Com a agilidade de um banco digital e a segurança de quem entende do assunto.',
        },
      ],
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
      // The blog is still on the current site.
      postsBaseUrl: URLS.blog,
      limit: 3,
      enableMoreLink: true,
      moreLink: custom('Ir para o Blog', '/blog/'),
    },
    {
      blockType: 'faqTabs' as const,
      // Same look as the product page (decision of 30/12/2026); the home design draws pills.
      appearance: 'folder' as const,
      heading: 'Perguntas Frequentes',
      groups: faqGroups,
      enableMoreLink: true,
      moreLink: custom('Outras dúvidas', '/central-de-ajuda/'),
    },
    {
      blockType: 'finalCta' as const,
      heading: 'Seu banco na\n**palma da mão**',
      text: 'Abra sua conta pelo app. É rápido e fácil.',
    },
  ]

  const data = withHomeLinks({
    title: 'Home',
    slug: 'home',
    tenant: tenant.id,
    _status: 'published' as const,
    hero,
    layout,
    whatsapp,
    // Share preview: the hero photo with the logo (1200x630).
    meta: {
      ...digioSeo('home', tenant),
      image: await media('home-share.jpg', 'Logo do Digio ao lado de uma mulher com um celular'),
    },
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
    socials: ['instagram', 'tiktok', 'x', 'facebook', 'linkedin', 'youtube', 'spotify']
      .map((network) => ({ network, url: `https://www.${network}.com/` }))
      .concat({ network: 'blog', url: URLS.blog }),
    socialsTitle: 'Siga o Digio:',
    appTitle: 'Baixe o App',
    // One address for both stores: it sends each phone to its own.
    googlePlayUrl: URLS.app,
    appStoreUrl: URLS.app,
    whatsappUrl: whatsapp.url,
    whatsappMobileUrl: whatsapp.mobileUrl,
    whatsappQr: whatsapp.qr,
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
    address: 'Av. Alphaville, 779, 9° andar - Empresarial 18 do Forte, Barueri',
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
