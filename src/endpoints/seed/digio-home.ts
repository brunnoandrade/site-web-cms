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
import { withFooterLinks, withHeaderLinks, withHomeLinks } from './digio-links'
import {
  block,
  custom,
  digioTenant,
  heading2,
  node,
  paragraph,
  tenantContent,
} from './digio-shared'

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
          node('Cuidar do seu '),
          { type: 'linebreak', version: 1 } as never,
          node('dinheiro ficou '),
          { type: 'linebreak', version: 1 } as never,
          node('mais simples.', true),
        ]),
        block('paragraph', { textFormat: 0 }, [
          node('O Digio é um banco 100% digital.'),
          { type: 'linebreak', version: 1 } as never,
          node('Resolva tudo pelo app, sem burocracia.'),
        ]),
      ],
    },
  }) as never

export async function seedDigioHome(payload: Payload) {
  const tenant = await digioTenant(payload)
  const { media, ensure } = tenantContent(payload, tenant)

  // Creates the question or, when it already exists, refreshes its answer (this seed is the initial
  // load: it overwrites the home content).
  const faq = async (question: string, answer: string, link?: { label: string; url: string }) => {
    const data = { question, answer: paragraph(answer, link) }
    const id = await ensure('faqs', 'question', question, data)
    await payload.update({ collection: 'faqs', id, data: data as never })
    return id
  }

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
    // Legal to confirm: the mechanics of the payroll discount.
    await faq(
      'Meu empregador fica sabendo do empréstimo?',
      'Você simula e contrata direto com o Digio, pelo celular, sem intermediação do seu empregador. Como as parcelas são descontadas direto da folha de pagamento, a empresa recebe a informação do desconto para repassar o valor ao banco.',
    ),
    // Source: Central de Ajuda ("O Cartão Digio tem anuidade?"). Legal to confirm for the Gold card.
    await faq(
      'O cartão Digio Gold tem anuidade?',
      'O cartão Digio pode ter anuidade, de acordo com o seu perfil. Confira as condições na Central de Ajuda.',
      { label: 'Ver condições', url: '/central-de-ajuda/' },
    ),
    await faq('Como abrir a conta Digio?', 'Baixe o app do Digio e siga o passo a passo.'),
    await faq(
      'O Digio pede senha ou código por telefone?',
      'Não. O Digio nunca pede sua senha ou código por telefone, mensagem ou e-mail.',
    ),
    await faq('Como falar com o Digio?', 'Pelo app, pela Central de Atendimento ou pelo SAC.'),
  ]
  // Sources: Central de Ajuda (fatura, ajuste de limite, perda e roubo do cartão).
  const customerFaqs = [
    await faq(
      'Como acesso minha fatura?',
      'Na página inicial do app, role a página até a área Fatura, abaixo de Meus cartões. Ali você vê os lançamentos e o vencimento, e pode pagar ou parcelar.',
    ),
    await faq(
      'Como altero meu limite?',
      'No app, abra o Menu e escolha Ajuste de limite. Lá você pede um novo limite máximo, enviando um comprovante de renda, e liga ou desliga o limite automático. A análise leva até 7 dias úteis e a resposta chega por e-mail.',
    ),
    await faq(
      'Como peço a segunda via do cartão?',
      'Se você perdeu o cartão ou ele foi roubado, abra o Menu do app e escolha Perda/Roubo. O cartão atual é cancelado na hora e um novo é enviado ao endereço cadastrado.',
    ),
  ]

  // Example blog posts (shaped like the migrated ones): the blog blocks of this page show them.
  await seedDigioBlog(payload)

  const hero = {
    type: 'brand' as const,
    eyebrow: 'Somos o Digio',
    eyebrowStyle: 'plain' as const,
    headerTone: 'grey' as const,
    richText: heroText(),
    links: [{ link: custom('Conhecer os produtos', '#produtos') }],
    media: await media(
      'hero-home.jpg',
      'Mulher sorrindo segurando um celular e uma caneca vermelha',
    ),
    // Crop of the same photo with the woman centered, for screens below 1024px.
    mediaMobile: await media(
      'hero-home-mobile.jpg',
      'Mulher sorrindo segurando um celular e uma caneca vermelha',
    ),
    // The 2026-12 design has no simulator and no legal notice in the hero; the simulator data stays
    // here so it can be turned back on in the admin (hero > Simulador > Mostrar o simulador).
    disclaimer: '',
    simulator: {
      enabled: false,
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
        { label: 'Oportunidades', icon: 'install-mobile' as const, link: custom('Oportunidades', '/') },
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
      heading: 'Simule o valor\ne as condições\nque **cabem no**\n**seu bolso**.',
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
      heading: 'Oportunidades **pra você**',
      // Circular row: the last card is the one that peeks at the left of the first.
      items: [
        {
          title: 'MGM - Indique seus amigos',
          image: await media('home-mgm.jpg', 'Homem sorrindo sentado em uma colina'),
          icon: 'dollar-sign' as const,
          tone: 'onDark' as const,
          buttonLabel: 'Indicar',
          link: custom('MGM - Indique seus amigos', '/'),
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
          title: 'Benefícios exclusivos',
          image: await media('solution-credito.jpg', 'Casal usando um notebook no sofá'),
          icon: 'banknote' as const,
          tone: 'onDark' as const,
          buttonLabel: 'Conhecer',
          link: custom('Benefícios exclusivos', '/'),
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
          title: 'Cartão de crédito',
          image: await media('home-cartao-credito.jpg', 'Cartões Digio'),
          icon: 'credit-card' as const,
          tone: 'onDark' as const,
          buttonLabel: 'Solicitar cartão',
          link: custom('Cartão de crédito', '/'),
        },
      ],
    },
    {
      blockType: 'spotlight' as const,
      image: await media('spotlight-bradesco.png', 'Digio e Bradesco'),
      heading: '**A praticidade**\n**do digio.**\nA solidez do\nBradesco.',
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
