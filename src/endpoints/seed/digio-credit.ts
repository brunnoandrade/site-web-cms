/**
 * WARNING: overwrites the `credito-do-trabalhador` page of the Digio property; initial load only,
 * never run it once editors own the content (docs/digio-credito-do-trabalhador.md).
 *
 * "Crédito do Trabalhador" product page, built block by block from the design PDF. Photos are the
 * originals embedded in the PDF. Texts in [brackets] are placeholders of the design and need legal
 * confirmation.
 */
import type { Payload, Where } from 'payload'

import { TRACKED, URLS } from './digio-links'
import {
  block,
  custom,
  digioTenant,
  heading2,
  node,
  paragraph,
  tenantContent,
} from './digio-shared'

const NOTE = 'Sujeito à análise de crédito e elegibilidade.'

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
          node('Crédito do '),
          { type: 'linebreak', version: 1 } as never,
          node('Trabalhador', true),
        ]),
        block('paragraph', { textFormat: 0 }, [
          node(
            'Empréstimo para quem faz acontecer, com parcelas descontadas direto na folha de pagamento.',
          ),
        ]),
      ],
    },
  }) as never

export async function seedDigioCredit(payload: Payload) {
  const tenant = await digioTenant(payload)
  const { media, ensure } = tenantContent(payload, tenant)

  const simulate = (label: string) => custom(label, TRACKED.workerCreditBanner)
  const whatsapp = custom('Simular pelo WhatsApp', URLS.whatsappWorkerCredit)

  const faq = (question: string, answer: string) =>
    ensure('faqs', 'question', question, { question, answer: paragraph(answer) })
  const faqs = [
    await faq(
      'Quem pode contratar o Crédito do Trabalhador?',
      'Quem tem carteira assinada. [Confirmar regras de tempo de emprego e tipo de empresa.]',
    ),
    await faq(
      'Como são descontadas as parcelas?',
      'As parcelas são descontadas diretamente da folha de pagamento.',
    ),
    await faq(
      'Posso ver as condições antes de contratar?',
      'Sim. A simulação mostra valor, parcela e prazo antes de você confirmar.',
    ),
    await faq(
      'Como funciona a portabilidade',
      'Você traz para o Digio um empréstimo de outro banco. Simule e confira as condições antes de decidir.',
    ),
    await faq(
      'Como funciona o refinanciamento?',
      'O contrato atual é trocado por um novo, com prazo e parcela definidos na simulação.',
    ),
  ]

  const hero = {
    type: 'brand' as const,
    headerTone: 'grey' as const,
    photoCover: true,
    eyebrow: 'Consignado privado',
    eyebrowStyle: 'pill' as const,
    richText: heroText(),
    links: [
      { link: simulate('Simular crédito') },
      { link: { ...whatsapp, appearance: 'outline' } },
    ],
    media: await media(
      'credit-hero-wide.jpg',
      'Homem de suéter vermelho com um notebook, diante de prédios',
    ),
    mediaMobile: await media(
      'credit-hero-mobile.jpg',
      'Homem de suéter vermelho com um notebook, diante de prédios',
    ),
    disclaimer: NOTE,
  }

  const layout = [
    {
      // Right after the hero: floats over its bottom right on desktop.
      blockType: 'loanSimulator' as const,
      title: 'Simulador do\nCrédito do Trabalhador',
      question: 'Informe seu salário bruto',
      example: 'R$ 1.500,00',
      resultLabel: 'Você recebe até',
      resultValue: 'R$ 14.850,00',
      // Placeholders, to be confirmed with the product and legal teams (as on the home).
      marginPercent: 35,
      monthlyRatePercent: 2.4,
      termMonths: 48,
      button: custom('Simular', TRACKED.workerCreditBanner),
    },
    {
      blockType: 'benefits' as const,
      layout: 'row' as const,
      eyebrow: 'Vantagens',
      heading: 'Crédito do Trabalhador no **Digio**',
      items: [
        {
          title: 'Desconto em folha',
          text: 'A parcela é descontada direto do seu salário, e você não se preocupa com boleto.',
          tone: 'grey' as const,
          image: await media(
            'credit-payroll.jpg',
            'Exemplo de holerite com o desconto do Crédito do Trabalhador',
          ),
        },
        {
          title: 'Disponível para negativados',
          text: 'Simule mesmo com o nome negativado. A contratação segue a análise de crédito.',
          tone: 'blue' as const,
          icon: 'bookmark-check' as const,
        },
        {
          title: 'Taxa transparente',
          text: 'Taxa a partir de [X]% ao mês. Você vê a taxa e o CET antes de contratar.',
          tone: 'dark' as const,
          image: await media('credit-rate.jpg', 'Mãos segurando um celular'),
        },
        {
          title: 'Você escolhe o prazo',
          text: 'Parcele em até [X] vezes e escolha o valor que cabe no seu orçamento.',
          tone: 'white' as const,
          icon: 'calendar' as const,
        },
        {
          title: 'Contratação 100% digital',
          text: 'Simule e contrate pelo celular, sem filas e sem papelada.',
          tone: 'navy' as const,
          icon: 'smartphone' as const,
        },
        {
          title: 'Atendimento humano',
          text: 'Tire dúvidas por WhatsApp e telefone, de segunda a sexta, das 8h às 20h. O SAC atende 24 horas por dia, 7 dias por semana.',
          tone: 'dark' as const,
          image: await media('credit-support.jpg', 'Atendente com fone de ouvido'),
        },
      ],
      enableLink: true,
      link: simulate('Simular crédito'),
      note: NOTE,
    },
    {
      blockType: 'intro' as const,
      eyebrow: 'O que é',
      heading: 'O Crédito do\n**Trabalhador**',
      summary:
        'Ele também é chamado de consignado privado ou consignado CLT. As parcelas são descontadas direto do seu salário.',
      text: 'Antes, o crédito consignado do trabalhador dependia de convênio entre banco e empresa. Por isso, era preciso procurar o setor de RH. Agora, você autoriza o uso dos seus dados e escolhe a instituição que preferir. Tudo isso sem intermediação do empregador.',
      enableLink: true,
      link: whatsapp,
      image: await media('credit-intro.jpg', 'Casal usando um notebook em um sofá vermelho'),
    },
    {
      blockType: 'stepsPanel' as const,
      eyebrow: 'Como funciona',
      heading: 'Veja como pegar o **Crédito do Trabalhador** com a gente.',
      intro: 'A simulação leva poucos minutos.',
      // The design only shows the first step open: texts 2 to 5 and their pictures are missing.
      steps: [
        {
          title: 'Simule',
          text: 'Clique em “Simular crédito agora”, informe seu salário bruto e descubra quanto pode receber.',
          image: await media('credit-simulate.jpg', 'Simulador do Crédito do Trabalhador'),
        },
        {
          title: 'Autorize a consulta',
          text: '[Texto a confirmar: autorização de uso dos dados.]',
        },
        { title: 'Escolha e contrate', text: '[Texto a confirmar: escolha da oferta e contrato.]' },
        { title: 'Receba na conta', text: '[Texto a confirmar: prazo para o dinheiro cair.]' },
        { title: 'Acompanhe', text: '[Texto a confirmar: acompanhamento das parcelas.]' },
      ],
      enableLink: true,
      link: simulate('Simular crédito agora'),
    },
    {
      blockType: 'photoBanner' as const,
      eyebrow: 'Por que contratar no Digio',
      heading: 'Somos o banco\ndigital do grupo\n**Bradesco**',
      text: 'Unimos a praticidade de um banco digital à solidez de uma instituição conhecida.',
      image: await media('credit-team.jpg', 'Mulher de óculos sorrindo em uma conversa'),
      items: [
        {
          icon: 'headset' as const,
          title: 'Atendimento feito por pessoas',
          text: 'Para dúvidas sobre o crédito, atendemos por WhatsApp e telefone, de segunda a sexta, das 8h às 20h.',
        },
        {
          icon: 'clock' as const,
          title: 'SAC 24 horas por dia',
          text: '7 dias por semana, para informações institucionais, reclamações e elogios.',
        },
      ],
      enableLink: true,
      link: whatsapp,
    },
    {
      blockType: 'benefits' as const,
      layout: 'grid' as const,
      eyebrow: 'Condições',
      heading: 'Condições do **Crédito do Trabalhador**',
      items: [
        {
          icon: 'user' as const,
          title: 'Quem pode contratar',
          text: 'Trabalhadores com carteira assinada, domésticos e rurais.',
        },
        {
          icon: 'calendar' as const,
          title: 'Limite das parcelas',
          text: 'A soma respeita o limite de 35%.',
        },
        {
          icon: 'file-text' as const,
          title: 'Mais de um contrato',
          text: 'Até 9 operações por vínculo empregatício, sujeito à análise.',
        },
        {
          icon: 'shield-check' as const,
          title: 'Garantia prevista em Lei',
          text: 'Em demissão sem justa causa, a lei permite usar até 10% do saldo do FGTS e 100% da multa rescisória.',
        },
        {
          icon: 'log-out' as const,
          title: 'Desistência',
          text: 'Você tem 7 dias, após receber o Crédito, para desistir.',
        },
        {
          icon: 'bookmark-check' as const,
          title: 'Quitação antecipada',
          text: 'Você pode antecipar parcelas ou quitar o contrato quando quiser.',
        },
      ],
    },
    {
      blockType: 'mediaTabs' as const,
      imageSide: 'left' as const,
      items: [
        {
          tabLabel: 'Portabilidade',
          heading: 'Já tem um Crédito do Trabalhador em **outro banco?**',
          text: 'Transfira seu empréstimo para o Digio com a portabilidade. Simule, conheça as condições disponíveis e escolha a melhor para o seu momento financeiro.',
          note: NOTE,
          enableLink: true,
          link: simulate('Simular portabilidade'),
          image: await media('credit-portability.jpg', 'Mulher subindo uma escada com um notebook'),
        },
        {
          // The design only shows the first tab.
          tabLabel: 'Refinanciamento',
          heading: 'Quer rever o seu **contrato atual?**',
          text: 'O contrato atual é trocado por um novo, com prazo e parcela definidos na simulação. [Texto a confirmar.]',
          note: NOTE,
          enableLink: true,
          link: simulate('Simular refinanciamento'),
          image: await media('credit-portability.jpg', 'Mulher subindo uma escada com um notebook'),
        },
      ],
    },
    {
      blockType: 'mediaTabs' as const,
      imageSide: 'right' as const,
      // Placeholder section of the design ("Seção adicional" / "Título").
      items: [
        {
          eyebrow: 'Seção adicional',
          heading: 'Título',
          text: 'Você pode pedir a portabilidade para o Digio. Assim, passamos a cuidar do seu contrato, e você confere as novas condições antes de decidir.',
          enableLink: true,
          link: simulate('Simular'),
          image: await media('credit-card-man.jpg', 'Homem sorrindo com o cartão Digio na mão'),
        },
      ],
    },
    {
      blockType: 'archive' as const,
      variant: 'editorial' as const,
      eyebrow: 'Segurança',
      introContent: heading2([
        ['O Digio nunca pede sua senha', false],
        ['\n', false],
        ['ou código por telefone.', false],
      ]),
      populateBy: 'collection' as const,
      relationTo: 'posts' as const,
      limit: 3,
      enableMoreLink: true,
      moreLink: custom('Ir para o Blog', URLS.blog),
    },
    {
      blockType: 'faqTabs' as const,
      heading: 'Perguntas Frequentes',
      groups: [{ label: 'Crédito do Trabalhador', faqs }],
      expandAll: true,
      enableMoreLink: true,
      moreLink: custom('Outras dúvidas', '/central-de-ajuda/'),
    },
    {
      blockType: 'support' as const,
      eyebrow: 'Canais de atendimento',
      heading: '**Fale** com a gente',
      text: 'Estamos disponíveis 24 horas por dia para te ajudar via chat no aplicativo ou por telefone.',
      highlight: { title: 'WhatsApp', text: '[Horário a confirmar]' },
      enableLink: true,
      link: whatsapp,
      // Phones and hours come from the design: to be confirmed.
      channels: [
        {
          icon: 'briefcase' as const,
          title: 'Crédito do Trabalhador',
          hours: 'De segunda a sexta, das 8h às 20h',
          lines: [
            { value: '3004-7224', detail: 'Capitais e regiões metropolitanas' },
            { value: '0800 055 7222', detail: 'Demais regiões' },
          ],
        },
        {
          icon: 'smartphone' as const,
          title: 'SAC',
          hours: '24 horas por dia, 7 dias por semana.',
          lines: [
            { value: '0800 333 8735' },
            {
              value: 'Chat do SAC',
              enableLink: true,
              // Placeholder: the chat address is still to be confirmed.
              link: custom('Acessar', '/'),
            },
          ],
        },
        {
          icon: 'headset' as const,
          title: 'Ouvidoria',
          hours: 'Segunda a sexta, das 10h às 16h, exceto feriados.',
          lines: [{ value: '0800 333 1474' }],
        },
        {
          icon: 'hand' as const,
          title: 'Atendimento em Libras',
          hours: 'Segunda a sexta, das 8h às 20h, exceto feriados.',
          enableLink: true,
          link: custom('Acessar', URLS.libras),
        },
      ],
    },
    {
      blockType: 'finalCta' as const,
      heading: 'Veja quanto você pode\n**receber**',
      text: 'Simule em poucos minutos e decida com o valor da parcela na tela.',
      link: simulate('Simular crédito'),
    },
  ]

  const slug = 'credito-do-trabalhador'
  const where: Where = { and: [{ slug: { equals: slug } }, { tenant: { equals: tenant.id } }] }
  const {
    docs: [page],
  } = await payload.find({ collection: 'pages', where, limit: 1, depth: 0, draft: true })
  const data = {
    title: 'Crédito do Trabalhador',
    slug,
    tenant: tenant.id,
    _status: 'published' as const,
    hero,
    layout,
    meta: {
      title: 'Crédito do Trabalhador',
      description:
        'Empréstimo para quem tem carteira assinada, com parcelas descontadas direto na folha de pagamento. Simule no Digio.',
    },
  }
  if (page) await payload.update({ collection: 'pages', id: page.id, data: data as never })
  else await payload.create({ collection: 'pages', data: data as never })
}
